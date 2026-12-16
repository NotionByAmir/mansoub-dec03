#!/usr/bin/env python3
"""
Mansoub (DEC-03) Executive Pitch Deck | Vector PDF (<9MB), Standalone HTML & 14-Slide Audit
Serves ~/bousla-pitch-deck/ on an ephemeral 127.0.0.1 HTTP server, verifies zero
em/en-dashes, zero tatweel, zero emojis, zero stale strings, local fonts, zero
bounding-box text overlaps, zero console/network errors, exercises interactive
Slide 05/07/08/09/G/N controls, exports <9MB 14-page vector PDF + standalone
offline HTML, renders QA PNGs to /tmp/mansoub_deck_qa/, and mirrors to the
Stage 1 Submission & Audit packs.
"""

from __future__ import annotations

import base64
import functools
import http.server
import re
import shutil
import socketserver
import sys
import threading
from pathlib import Path

import pymupdf
from playwright.sync_api import sync_playwright

ROOT_DIR = Path(__file__).resolve().parent.parent
EXPORTS_DIR = ROOT_DIR / "exports"
SLIDES_PNG_DIR = EXPORTS_DIR / "slides"
QA_PNG_DIR = Path("/tmp/mansoub_deck_qa")
PDF_OUTPUT = EXPORTS_DIR / "Mansoub_DEC03_Stage1_Pitch_AR.pdf"
HTML_STANDALONE = EXPORTS_DIR / "Mansoub_DEC03_Interactive_Pitch_Deck.html"

SUBMISSION_PACK_DIR = Path("/mnt/c/Users/medoa/Downloads/Bousla_DEC03_Stage1_Submission_Pack")
AUDIT_PACK_DIR = Path("/home/amir/.hermes/audits/mansoub_stage1_pack")

MAX_PDF_BYTES = 9_000_000

EMOJI_RE = re.compile(
    "[\U0001F300-\U0001F6FF\U0001F900-\U0001FAFF\u2600-\u27BF]",
    flags=re.UNICODE,
)

FORBIDDEN_LITERALS = [
    "[اسم العضو",
    "عينات وزارة المالية",
    "Bousla OS V3.3",
    "BOUSLA OS V3.3",
    "MOF SAMPLES",
    "80.21",
    "80.2%",
    "80.78",
    "5.59 ت",
]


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
    tatweel_count = 0
    emoji_count = 0
    forbidden_hits: list[str] = []
    for path in targets:
        txt = path.read_text(encoding="utf-8")
        em_count += txt.count("\u2014")
        en_count += txt.count("\u2013")
        tatweel_count += txt.count("\u0640")
        emoji_count += len(EMOJI_RE.findall(txt))
        for lit in FORBIDDEN_LITERALS:
            if lit in txt:
                forbidden_hits.append(f"{path.name}:{lit}")
    if forbidden_hits:
        raise RuntimeError(f"Forbidden literals detected: {forbidden_hits}")
    return {
        "em_dashes": em_count,
        "en_dashes": en_count,
        "tatweel": tatweel_count,
        "emojis": emoji_count,
    }


def inline_fonts_css() -> str:
    fonts_css = (ROOT_DIR / "assets" / "fonts" / "fonts.css").read_text(encoding="utf-8")
    fonts_dir = ROOT_DIR / "assets" / "fonts"

    def repl(match: re.Match[str]) -> str:
        rel = match.group(1).strip().lstrip("./")
        target = fonts_dir / Path(rel).name
        if not target.exists():
            return match.group(0)
        b64 = base64.b64encode(target.read_bytes()).decode("ascii")
        return f"url('data:font/woff2;base64,{b64}')"

    return re.sub(r"url\(['\"]?([^'\")]+)['\"]?\)", repl, fonts_css)


def build_standalone_html() -> Path:
    html = (ROOT_DIR / "index.html").read_text(encoding="utf-8")
    css = (ROOT_DIR / "css" / "deck.css").read_text(encoding="utf-8")
    fonts_inlined = inline_fonts_css()

    js_compass = (ROOT_DIR / "js" / "compass.js").read_text(encoding="utf-8")
    js_slides = (ROOT_DIR / "js" / "slides-data.js").read_text(encoding="utf-8")
    js_engine = (ROOT_DIR / "js" / "deck-engine.js").read_text(encoding="utf-8")

    # Inline referenced image files inside js_slides and index.html
    def replace_img_paths(text: str) -> str:
        def repl(m: re.Match[str]) -> str:
            rel = m.group(1)
            fpath = ROOT_DIR / rel.lstrip("./")
            if not fpath.exists():
                return m.group(0)
            ext = fpath.suffix.lower().lstrip(".")
            mime = "image/png" if ext == "png" else f"image/{ext}"
            b64 = base64.b64encode(fpath.read_bytes()).decode("ascii")
            return f"data:{mime};base64,{b64}"

        return re.sub(r"(\./assets/(?:mansoub|bousla)/[A-Za-z0-9_./-]+\.png)", repl, text)

    js_slides_inlined = replace_img_paths(js_slides)

    # Inline mastered slide narration MP3s (01..14) as base64 map for offline HTML
    import json
    audio_map: dict[str, str] = {}
    audio_dir = ROOT_DIR / "assets" / "audio"
    for n in range(1, 15):
        mp3_path = audio_dir / f"slide_{n:02d}.mp3"
        if mp3_path.exists():
            b64 = base64.b64encode(mp3_path.read_bytes()).decode("ascii")
            audio_map[f"{n:02d}"] = f"data:audio/mpeg;base64,{b64}"
    audio_script = (
        f"<script>\nwindow.MANSOUB_AUDIO_MAP = {json.dumps(audio_map, ensure_ascii=True)};\n</script>\n"
        if audio_map
        else ""
    )

    # Escape </script> inside inline JS blocks defensively
    safe = lambda s: s.replace("</script>", "<\\/script>")

    html = html.replace(
        '<link rel="stylesheet" href="./assets/fonts/fonts.css" />',
        f"<style>\n{fonts_inlined}\n</style>",
    )
    html = html.replace(
        '<link rel="stylesheet" href="./css/deck.css" />',
        f"<style>\n{css}\n</style>",
    )
    html = html.replace(
        '<script src="./js/compass.js"></script>',
        f"<script>\n{safe(js_compass)}\n</script>",
    )
    html = html.replace(
        '<script src="./js/slides-data.js"></script>',
        f"<script>\n{safe(js_slides_inlined)}\n</script>",
    )
    html = html.replace(
        '<script src="./js/deck-engine.js"></script>',
        f"{audio_script}<script>\n{safe(js_engine)}\n</script>",
    )

    HTML_STANDALONE.write_text(html, encoding="utf-8")
    return HTML_STANDALONE


def verify_pdf_and_render_qa(pdf_path: Path) -> tuple[int, list[str]]:
    QA_PNG_DIR.mkdir(parents=True, exist_ok=True)
    for old in QA_PNG_DIR.glob("page_*.png"):
        old.unlink()

    titles: list[str] = []
    with pymupdf.open(str(pdf_path)) as doc:
        page_count = len(doc)
        for idx, page in enumerate(doc):
            txt = " ".join(page.get_text("text").split())
            if not re.search(r"[\u0600-\u06FF]", txt):
                raise RuntimeError(f"Page {idx + 1} missing searchable Arabic text!")
            titles.append(txt[:90])
            pix = page.get_pixmap(matrix=pymupdf.Matrix(0.75, 0.75), alpha=False)
            pix.save(str(QA_PNG_DIR / f"page_{idx + 1:02d}.png"))
    return page_count, titles


def main() -> int:
    EXPORTS_DIR.mkdir(parents=True, exist_ok=True)
    SLIDES_PNG_DIR.mkdir(parents=True, exist_ok=True)

    anti_slop = scan_source_anti_slop()
    if any(anti_slop.values()):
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
                if not (url.startswith(base_url) or url.startswith("data:") or url.startswith("blob:") or url.startswith("file:")):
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

            dom_audit = page.evaluate(
                """() => {
                    const allImgs = Array.from(document.querySelectorAll('.slide img'));
                    const brokenImages = allImgs
                        .filter(img => !img.complete || img.naturalWidth === 0)
                        .map(img => img.src);

                    const docOverflowX = document.documentElement.scrollWidth > 1920;
                    const slides = Array.from(document.querySelectorAll('.slide')).map((el, idx) => {
                        const rect = el.getBoundingClientRect();
                        const boxes = [];
                        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
                            acceptNode(node) {
                                if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                                const parent = node.parentElement;
                                if (!parent) return NodeFilter.FILTER_REJECT;
                                if (parent.closest('svg, .compass-telemetry-top, .compass-telemetry-bottom')) {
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
                    return {
                        totalImages: allImgs.length,
                        brokenImages,
                        docOverflowX,
                        docScrollWidth: document.documentElement.scrollWidth,
                        slides,
                        hasEmDash: text.includes('\\u2014'),
                        hasEnDash: text.includes('\\u2013'),
                        hasTatweel: text.includes('\\u0640')
                    };
                }"""
            )

            if dom_audit["brokenImages"]:
                raise RuntimeError(f"Broken images detected: {dom_audit['brokenImages']}")
            if dom_audit["docOverflowX"]:
                raise RuntimeError(f"Document horizontal overflow: scrollWidth={dom_audit['docScrollWidth']}")
            if dom_audit["hasEmDash"] or dom_audit["hasEnDash"] or dom_audit["hasTatweel"]:
                raise RuntimeError("Forbidden dash or tatweel found in rendered DOM text")

            for s in dom_audit["slides"]:
                if s["overflowX"] or s["overflowY"]:
                    raise RuntimeError(f"Slide {s['id']} overflow: {s}")
                if s["textOverlapCount"] > 0:
                    raise RuntimeError(f"Slide {s['id']} text overlap detected: {s['textOverlaps']}")

            slide_count = len(dom_audit["slides"])
            slide_locators = page.locator(".slide")
            for idx in range(slide_count):
                out_png = SLIDES_PNG_DIR / f"slide_{idx + 1:02d}.png"
                slide_locators.nth(idx).screenshot(path=str(out_png))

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

            # Notes (N) and Overview (G)
            live_page.keyboard.press("n")
            notes_open = live_page.locator("#notes-drawer.is-open").count() == 1
            live_page.keyboard.press("n")

            live_page.keyboard.press("g")
            overview_open = live_page.locator("#overview-modal.is-open").count() == 1
            overview_cards = live_page.locator("#overview-grid .overview-card:not(.is-pending)").count()
            live_page.keyboard.press("Escape")

            # Slide 05 Equation tabs
            live_page.goto(f"{base_url}/index.html#slide-05", wait_until="networkidle")
            live_page.wait_for_timeout(350)
            live_page.locator('#slide-05 [data-eq-idx="4"]').click()
            eq5_pill = live_page.locator('#slide-05 [data-eq-pill]').inner_text().strip()
            if eq5_pill != "EQ 05":
                raise RuntimeError(f"Slide 05 equation tab failed: {eq5_pill}")

            # Slide 07 Post-IMF Simulator
            live_page.goto(f"{base_url}/index.html#slide-07", wait_until="networkidle")
            live_page.wait_for_timeout(450)
            post_imf_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            post_imf_svg = (live_page.locator('#slide-07 #sim-debt-svg').text_content() or "").strip()
            post_imf_bal_fs = live_page.locator('#slide-07 [data-bundle="balanced"] [data-field="space4y"]').inner_text().strip()
            live_page.locator('#slide-07 [data-preset="baseline"]').click()
            baseline_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            baseline_svg = (live_page.locator('#slide-07 #sim-debt-svg').text_content() or "").strip()
            live_page.locator('#slide-07 [data-preset="oil_rate"]').click()
            oil_rate_debt = live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            oil_rate_svg = (live_page.locator('#slide-07 #sim-debt-svg').text_content() or "").strip()
            live_page.locator('#slide-07 [data-preset="severe"]').click()
            severe_debt = live_page.locator('#slide-07 [data-preset="severe"]').count() and live_page.locator('#slide-07 [data-kpi="debt"]').inner_text().strip()
            severe_svg = (live_page.locator('#slide-07 #sim-debt-svg').text_content() or "").strip()
            live_page.locator('#slide-07 [data-preset="post_imf"]').click()
            live_page.locator('#slide-07 #sim-gw').fill("10")
            live_page.locator('#slide-07 #sim-gw').dispatch_event("input")
            gw_val_txt = live_page.locator('#slide-07 #sim-gw-val').inner_text().strip()
            live_page.locator('#slide-07 [data-bundle="fiscal"]').click()
            fiscal_selected = live_page.locator('#slide-07 [data-bundle="fiscal"].is-selected').count() == 1

            if (
                post_imf_debt != "81.23%"
                or "68.30%" not in post_imf_svg
                or "7.37" not in post_imf_bal_fs
                or baseline_debt != "78.15%"
                or "69.39%" not in baseline_svg
                or oil_rate_debt != "80.59%"
                or "68.25%" not in oil_rate_svg
                or severe_debt != "84.37%"
                or "73.55%" not in severe_svg
                or "2,000M/yr" not in gw_val_txt
                or not fiscal_selected
            ):
                raise RuntimeError(
                    f"Slide 07 simulator check failed: post_imf={post_imf_debt} svg={post_imf_svg} fs={post_imf_bal_fs}, "
                    f"base={baseline_debt} base_svg={baseline_svg}, oil_rate={oil_rate_debt}, severe={severe_debt} sev_svg={severe_svg}, gw={gw_val_txt}"
                )

            # Slide 08 Proof Switcher & Lightbox
            live_page.goto(f"{base_url}/index.html#slide-08", wait_until="networkidle")
            live_page.wait_for_timeout(400)
            live_page.locator('#slide-08 [data-proof-tab="imf"]').click()
            imf_src = live_page.locator('#slide-08 #proof-hero-img').get_attribute("src") or ""
            live_page.locator('#slide-08 .proof-hero-frame').click()
            lightbox_opened = live_page.locator("#proof-lightbox-modal.is-open").count() == 1
            live_page.keyboard.press("Escape")
            lightbox_closed = live_page.locator("#proof-lightbox-modal.is-open").count() == 0
            if not ("proof_imf.png" in imf_src and lightbox_opened and lightbox_closed):
                raise RuntimeError(f"Slide 08 check failed: src={imf_src}, opened={lightbox_opened}, closed={lightbox_closed}")

            # Slide 09 AR <-> EN Brief Toggle
            live_page.goto(f"{base_url}/index.html#slide-09", wait_until="networkidle")
            live_page.wait_for_timeout(400)
            live_page.locator('#slide-09 [data-brief-lang="en"]').click()
            brief_cap = live_page.locator('#slide-09 #memo-brief-caption').inner_text().strip()
            if "4 PAGES EN" not in brief_cap:
                raise RuntimeError(f"Slide 09 brief toggle failed: {brief_cap}")

            # Build and test standalone offline HTML via file://
            standalone_path = build_standalone_html()
            offline_page = context.new_page()
            offline_page.set_viewport_size({"width": 1440, "height": 900})
            offline_page.on("console", on_console)
            offline_page.on("pageerror", on_pageerror)
            offline_page.goto(standalone_path.as_uri(), wait_until="load")
            offline_page.wait_for_timeout(400)
            offline_slides = offline_page.locator(".slide").count()
            if offline_slides != slide_count:
                raise RuntimeError(f"Standalone offline HTML expected {slide_count} slides, got {offline_slides}")

            browser.close()

        if console_errors or page_errors or failed_requests or remote_requests:
            raise RuntimeError(
                f"Runtime errors detected: console={console_errors}, "
                f"page={page_errors}, failed={failed_requests}, remote={remote_requests}"
            )

        pdf_size = PDF_OUTPUT.stat().st_size
        pdf_pages, pdf_titles = verify_pdf_and_render_qa(PDF_OUTPUT)
        if pdf_pages != slide_count:
            raise RuntimeError(f"Expected {slide_count} PDF pages, got {pdf_pages}")
        if pdf_size >= MAX_PDF_BYTES:
            raise RuntimeError(f"PDF size exceeds 9.0 MB gate: {pdf_size} bytes")

        # Mirror PDF and standalone HTML into Submission Pack & Audit Pack
        for dest_dir in (SUBMISSION_PACK_DIR, AUDIT_PACK_DIR):
            dest_dir.mkdir(parents=True, exist_ok=True)
            shutil.copy2(PDF_OUTPUT, dest_dir / PDF_OUTPUT.name)
            shutil.copy2(HTML_STANDALONE, dest_dir / HTML_STANDALONE.name)

        print("=== MANSOUB (DEC-03) 14-SLIDE AUDIT & EXPORT REPORT ===")
        print(f"Source AntiSlop : {anti_slop}")
        print(f"Slides Rendered : {slide_count}")
        print(f"Loaded Fonts    : {', '.join(sorted(font_info['loaded']))}")
        print(f"Images Checked  : {dom_audit['totalImages']} (broken={len(dom_audit['brokenImages'])})")
        print(f"Doc Overflow X  : {dom_audit['docOverflowX']} (scrollWidth={dom_audit['docScrollWidth']})")
        print(f"Text Overlaps   : {sum(s['textOverlapCount'] for s in dom_audit['slides'])}")
        print(f"PDF Output      : {PDF_OUTPUT} ({pdf_pages} pages, {pdf_size:,} bytes / {pdf_size / (1024*1024):.2f} MB)")
        print(f"Standalone HTML : {HTML_STANDALONE} ({HTML_STANDALONE.stat().st_size:,} bytes)")
        print(f"Live Mode Check : scale={live_state['transform']} counter={live_state['counter']} notes={notes_open} overview={overview_open} cards={overview_cards}")
        print(f"Interactive     : eq5={eq5_pill} post_imf={post_imf_debt} base={baseline_debt} severe={severe_debt} gw={gw_val_txt} brief={brief_cap}")
        print(f"Console Errors  : {len(console_errors)} | Page Errors: {len(page_errors)} | Remote: {len(remote_requests)}")
        return 0
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    sys.exit(main())
