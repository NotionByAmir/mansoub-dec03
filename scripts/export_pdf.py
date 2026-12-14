#!/usr/bin/env python3
"""
Bousla OS v3.3 Executive Pitch Deck | Playwright Vector PDF & Full 14-Slide Audit
Serves ~/bousla-pitch-deck/ on an ephemeral 127.0.0.1 HTTP server, verifies
zero em/en-dashes, zero emojis, local fonts, zero bounding-box text overlaps,
zero console/network errors, tests interactive Slide 07/08/G/N controls,
captures 1920x1080 PNGs, and exports the 14-page vector PDF.
"""

from __future__ import annotations

import functools
import http.server
import re
import socketserver
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT_DIR = Path(__file__).resolve().parent.parent
EXPORTS_DIR = ROOT_DIR / "exports"
SLIDES_PNG_DIR = EXPORTS_DIR / "slides"
PDF_OUTPUT = EXPORTS_DIR / "Bousla_OS_DEC03_Stage1_Pitch_AR.pdf"

EMOJI_RE = re.compile(
    "[\U0001F300-\U0001F6FF\U0001F900-\U0001FAFF\u2600-\u27BF]",
    flags=re.UNICODE,
)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:
        return


class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True


def start_local_server(directory: Path) -> tuple[ThreadedHTTPServer, int]:
    handler = functools.partial(QuietHandler, directory=str(directory))
    server = ThreadedHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


def scan_source_anti_slop() -> dict[str, int]:
    targets = [
        ROOT_DIR / "index.html",
        ROOT_DIR / "css" / "deck.css",
        ROOT_DIR / "js" / "compass.js",
        ROOT_DIR / "js" / "slides-data.js",
        ROOT_DIR / "js" / "deck-engine.js",
    ]
    em_count = 0
    en_count = 0
    emoji_count = 0
    for path in targets:
        txt = path.read_text(encoding="utf-8")
        em_count += txt.count("\u2014")
        en_count += txt.count("\u2013")
        emoji_count += len(EMOJI_RE.findall(txt))
    return {"em_dashes": em_count, "en_dashes": en_count, "emojis": emoji_count}


def count_pdf_pages(pdf_path: Path) -> int:
    try:
        import pypdf  # type: ignore

        reader = pypdf.PdfReader(str(pdf_path))
        return len(reader.pages)
    except Exception:
        pass
    try:
        import fitz  # type: ignore

        with fitz.open(str(pdf_path)) as doc:
            return len(doc)
    except Exception:
        pass
    data = pdf_path.read_bytes()
    return len(re.findall(rb"/Type\s*/Page\b", data))


def main() -> int:
    EXPORTS_DIR.mkdir(parents=True, exist_ok=True)
    SLIDES_PNG_DIR.mkdir(parents=True, exist_ok=True)

    anti_slop = scan_source_anti_slop()
    if anti_slop["em_dashes"] or anti_slop["en_dashes"] or anti_slop["emojis"]:
        raise RuntimeError(f"Source anti-slop scan failed: {anti_slop}")

    server, port = start_local_server(ROOT_DIR)
    base_url = f"http://127.0.0.1:{port}"

    console_errors: list[str] = []
    page_errors: list[str] = []
    failed_requests: list[str] = []
    remote_requests: list[str] = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(
                viewport={"width": 1920, "height": 1080},
                device_scale_factor=1,
            )
            page = context.new_page()

            def on_console(msg) -> None:
                if msg.type == "error":
                    console_errors.append(msg.text)

            def on_pageerror(err) -> None:
                page_errors.append(str(err))

            def on_request(req) -> None:
                url = req.url
                if not (url.startswith(base_url) or url.startswith("data:") or url.startswith("blob:")):
                    remote_requests.append(url)

            def on_request_failed(req) -> None:
                failed_requests.append(f"{req.url} ({req.failure})")

            def on_response(resp) -> None:
                if resp.status >= 400:
                    failed_requests.append(f"{resp.url} -> HTTP {resp.status}")

            page.on("console", on_console)
            page.on("pageerror", on_pageerror)
            page.on("request", on_request)
            page.on("requestfailed", on_request_failed)
            page.on("response", on_response)

            export_url = f"{base_url}/index.html?export=pdf"
            page.goto(export_url, wait_until="networkidle")

            # Wait for all local fonts to finish loading
            font_info = page.evaluate(
                """async () => {
                    await document.fonts.ready;
                    const loaded = [];
                    for (const f of document.fonts) {
                        if (f.status === 'loaded') {
                            loaded.push(`${f.family}:${f.weight}`);
                        }
                    }
                    return {
                        loaded: Array.from(new Set(loaded)),
                        hasAlexandria: document.fonts.check("700 48px 'Alexandria'"),
                        hasAlexandria800: document.fonts.check("800 64px 'Alexandria'"),
                        hasIBMPlex: document.fonts.check("400 20px 'IBM Plex Sans Arabic'"),
                        hasJetBrains: document.fonts.check("500 14px 'JetBrains Mono'")
                    };
                }"""
            )

            if not (font_info["hasAlexandria"] and font_info["hasIBMPlex"]):
                raise RuntimeError(f"Required local fonts did not load: {font_info}")

            # Verify images, overflow, and bounding-box text overlaps across all slides
            dom_audit = page.evaluate(
                """() => {
                    const allImgs = Array.from(document.querySelectorAll('.slide img'));
                    const brokenImages = allImgs
                        .filter(img => !img.complete || img.naturalWidth === 0)
                        .map(img => img.src);

                    const docOverflowX = document.documentElement.scrollWidth > 1920;
                    const slides = Array.from(document.querySelectorAll('.slide')).map((el, idx) => {
                        const rect = el.getBoundingClientRect();

                        // Collect text node bounding boxes inside .slide-inner (excluding SVG & intentional back-layered preview)
                        const boxes = [];
                        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
                            acceptNode(node) {
                                if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                                const parent = node.parentElement;
                                if (!parent) return NodeFilter.FILTER_REJECT;
                                if (parent.closest('svg, .memo-pdf-back, .compass-telemetry-top, .compass-telemetry-bottom')) {
                                    return NodeFilter.FILTER_REJECT;
                                }
                                const style = window.getComputedStyle(parent);
                                if (style.display === 'none' || style.visibility === 'hidden') {
                                    return NodeFilter.FILTER_REJECT;
                                }
                                return NodeFilter.FILTER_ACCEPT;
                            }
                        });

                        let node;
                        while ((node = walker.nextNode())) {
                            const range = document.createRange();
                            range.selectNodeContents(node);
                            const r = range.getBoundingClientRect();
                            if (r.width > 2 && r.height > 2) {
                                boxes.push({
                                    text: node.nodeValue.trim().slice(0, 32),
                                    left: r.left,
                                    top: r.top,
                                    right: r.right,
                                    bottom: r.bottom,
                                    el: node.parentElement
                                });
                            }
                        }

                        const overlaps = [];
                        for (let i = 0; i < boxes.length; i++) {
                            for (let j = i + 1; j < boxes.length; j++) {
                                const a = boxes[i];
                                const b = boxes[j];
                                // Skip text fragments inside the same inline container (e.g., Arabic + ltr-token span)
                                if (a.el === b.el || a.el.parentElement === b.el.parentElement || a.el.contains(b.el) || b.el.contains(a.el)) {
                                    continue;
                                }
                                const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left);
                                const iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
                                if (ix > 4 && iy > 4) {
                                    overlaps.push(`${a.text} <-> ${b.text}`);
                                }
                            }
                        }

                        return {
                            index: idx + 1,
                            id: el.id,
                            width: Math.round(rect.width),
                            height: Math.round(rect.height),
                            scrollWidth: el.scrollWidth,
                            scrollHeight: el.scrollHeight,
                            overflowX: el.scrollWidth > 1920,
                            overflowY: el.scrollHeight > 1080,
                            textOverlapCount: overlaps.length,
                            textOverlaps: overlaps.slice(0, 5)
                        };
                    });

                    const text = document.body.innerText || '';
                    const hasEmDash = text.includes('\\u2014');
                    const hasEnDash = text.includes('\\u2013');

                    return {
                        totalImages: allImgs.length,
                        brokenImages,
                        docOverflowX,
                        docScrollWidth: document.documentElement.scrollWidth,
                        slides,
                        hasEmDash,
                        hasEnDash
                    };
                }"""
            )

            if dom_audit["brokenImages"]:
                raise RuntimeError(f"Broken images detected: {dom_audit['brokenImages']}")
            if dom_audit["docOverflowX"]:
                raise RuntimeError(f"Document horizontal overflow: scrollWidth={dom_audit['docScrollWidth']}")
            if dom_audit["hasEmDash"] or dom_audit["hasEnDash"]:
                raise RuntimeError("Forbidden em-dash or en-dash found in rendered DOM text")

            for s in dom_audit["slides"]:
                if s["overflowX"] or s["overflowY"]:
                    raise RuntimeError(f"Slide {s['id']} overflow: {s}")
                if s["textOverlapCount"] > 0:
                    raise RuntimeError(f"Slide {s['id']} text overlap detected: {s['textOverlaps']}")

            # Clean stale PNGs beyond slide count
            slide_count = len(dom_audit["slides"])
            for existing_png in SLIDES_PNG_DIR.glob("slide_*.png"):
                try:
                    num = int(existing_png.stem.split("_")[1])
                    if num > slide_count:
                        existing_png.unlink()
                except (IndexError, ValueError):
                    pass

            # Capture exact 1920x1080 PNG for each slide
            png_paths: list[Path] = []
            slide_locators = page.locator(".slide")
            for idx in range(slide_count):
                out_png = SLIDES_PNG_DIR / f"slide_{idx + 1:02d}.png"
                slide_locators.nth(idx).screenshot(path=str(out_png))
                png_paths.append(out_png)

            # Export infinite-DPI vector PDF
            page.emulate_media(media="print")
            page.pdf(
                path=str(PDF_OUTPUT),
                width="1920px",
                height="1080px",
                print_background=True,
                prefer_css_page_size=True,
                margin={"top": "0px", "right": "0px", "bottom": "0px", "left": "0px"},
            )

            # Live-mode interactive verification (1440x900)
            live_page = context.new_page()
            live_page.set_viewport_size({"width": 1440, "height": 900})
            live_page.on("console", on_console)
            live_page.on("pageerror", on_pageerror)
            live_page.on("request", on_request)
            live_page.on("requestfailed", on_request_failed)
            live_page.goto(f"{base_url}/index.html", wait_until="networkidle")
            live_state = live_page.evaluate(
                """async () => {
                    await document.fonts.ready;
                    const stage = document.getElementById('deck-stage');
                    const counter = document.getElementById('hud-counter')?.textContent?.trim();
                    return {
                        transform: stage ? stage.style.transform : '',
                        counter: counter || ''
                    };
                }"""
            )

            # Test Presenter Notes (N)
            live_page.keyboard.press("n")
            notes_open = live_page.locator("#notes-drawer.is-open").count() == 1
            live_page.keyboard.press("n")

            # Test Overview Grid (G)
            live_page.keyboard.press("g")
            overview_open = live_page.locator("#overview-modal.is-open").count() == 1
            overview_cards = live_page.locator("#overview-grid .overview-card:not(.is-pending)").count()
            live_page.keyboard.press("Escape")

            # Test Slide 07 Shock Simulator (presets + slider input)
            live_page.goto(f"{base_url}/index.html#slide-07", wait_until="networkidle")
            live_page.wait_for_timeout(550)
            default_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            live_page.locator('#slide-07 [data-preset="baseline"]').click()
            baseline_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            live_page.locator('#slide-07 [data-preset="severe"]').click()
            severe_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            live_page.locator('#slide-07 #sim-brent').fill("20")
            live_page.locator('#slide-07 #sim-brent').dispatch_event("input")
            slider_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            live_page.locator('#slide-07 [data-preset="composite"]').click()
            composite_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()

            if baseline_debt != "78.10%" or composite_debt != "80.47%":
                raise RuntimeError(
                    f"Slide 07 simulator check failed: baseline={baseline_debt}, composite={composite_debt}"
                )

            # Test Slide 08 Proof Lightbox open & Escape close
            live_page.goto(f"{base_url}/index.html#slide-08", wait_until="networkidle")
            live_page.wait_for_timeout(550)
            live_page.locator('#slide-08 .proof-hero-frame').click()
            lightbox_opened = live_page.locator("#proof-lightbox-modal.is-open").count() == 1
            lightbox_src = live_page.locator("#lightbox-img").get_attribute("src") or ""
            live_page.keyboard.press("Escape")
            lightbox_closed = live_page.locator("#proof-lightbox-modal.is-open").count() == 0
            if not (lightbox_opened and lightbox_closed and "02d_v32_fullpage_pdf_proof.png" in lightbox_src):
                raise RuntimeError(
                    f"Slide 08 lightbox check failed: opened={lightbox_opened}, closed={lightbox_closed}, src={lightbox_src}"
                )

            browser.close()

        if console_errors or page_errors or failed_requests or remote_requests:
            raise RuntimeError(
                f"Runtime errors detected: console={console_errors}, "
                f"page={page_errors}, failed={failed_requests}, remote={remote_requests}"
            )

        pdf_size = PDF_OUTPUT.stat().st_size
        pdf_pages = count_pdf_pages(PDF_OUTPUT)
        if pdf_pages != slide_count:
            raise RuntimeError(f"Expected {slide_count} PDF pages, got {pdf_pages}")
        if pdf_size >= 10 * 1024 * 1024:
            raise RuntimeError(f"PDF size exceeds 10 MB limit: {pdf_size} bytes")

        print("=== BOUSLA OS V3.3 FINAL 14-SLIDE AUDIT & EXPORT REPORT ===")
        print(f"Source AntiSlop : {anti_slop}")
        print(f"Slides Rendered : {slide_count}")
        print(f"Loaded Fonts    : {', '.join(sorted(font_info['loaded']))}")
        print(f"Images Checked  : {dom_audit['totalImages']} (broken={len(dom_audit['brokenImages'])})")
        print(f"Doc Overflow X  : {dom_audit['docOverflowX']} (scrollWidth={dom_audit['docScrollWidth']})")
        print(f"Text Overlaps   : {sum(s['textOverlapCount'] for s in dom_audit['slides'])}")
        print(f"PDF Output      : {PDF_OUTPUT} ({pdf_pages} pages, {pdf_size:,} bytes / {pdf_size / (1024*1024):.2f} MB)")
        print(f"Live Mode Check : scale={live_state['transform']} counter={live_state['counter']} notesToggle={notes_open} overviewToggle={overview_open} activeGridCards={overview_cards}")
        print(f"Slide 07 Test   : default={default_debt} baseline={baseline_debt} severe={severe_debt} slider20={slider_debt} composite={composite_debt}")
        print(f"Slide 08 Test   : lightboxOpened={lightbox_opened} lightboxClosed={lightbox_closed}")
        print(f"Console Errors  : {len(console_errors)}")
        print(f"Page Errors     : {len(page_errors)}")
        print(f"Remote Requests : {len(remote_requests)}")
        return 0
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    sys.exit(main())
