/* ==========================================================================
   Mansoub (DEC-03) Executive Pitch Deck | Core Engine
   Viewport Scaling, RTL Keyboard Navigation, Notes Drawer, Overview, Export
   ========================================================================== */

(function (global) {
  'use strict';

  const LOGICAL_W = 1920;
  const LOGICAL_H = 1080;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function isExportMode() {
    const params = new URLSearchParams(window.location.search);
    return params.get('export') === 'pdf';
  }

  function initDeck() {
    const data = global.MANSOUB_DECK_DATA || global.BOUSLA_DECK_DATA;
    if (!data || !Array.isArray(data.SLIDES)) return;

    const slides = data.SLIDES;
    const outline = data.DECK_OUTLINE || [];
    const exportMode = isExportMode();

    const stage = document.getElementById('deck-stage');
    const counterEl = document.getElementById('hud-counter');
    const progressFill = document.getElementById('progress-fill');
    const notesDrawer = document.getElementById('notes-drawer');
    const notesBody = document.getElementById('notes-body');
    const notesSlideTag = document.getElementById('notes-slide-tag');
    const overviewModal = document.getElementById('overview-modal');
    const overviewGrid = document.getElementById('overview-grid');

    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnOverview = document.getElementById('btn-overview');
    const btnNotes = document.getElementById('btn-notes');
    const btnFullscreen = document.getElementById('btn-fullscreen');
    const btnCloseOverview = document.getElementById('btn-close-overview');
    const btnCloseNotes = document.getElementById('btn-close-notes');
    const lightboxModal = document.getElementById('proof-lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const btnCloseLightbox = document.getElementById('btn-close-lightbox');
    const lightboxBackdrop = document.getElementById('lightbox-backdrop');

    if (exportMode) {
      document.documentElement.classList.add('export-mode');
      document.body.classList.add('export-mode');
    }

    // Render slides into #deck-stage
    const slideElements = [];
    stage.innerHTML = '';

    slides.forEach((slideDef, index) => {
      const section = document.createElement('section');
      section.className = 'slide';
      section.id = slideDef.id || `slide-${pad2(index + 1)}`;
      section.setAttribute('data-theme', slideDef.theme || 'dark');
      section.setAttribute('data-slide-index', String(index));
      section.setAttribute('aria-label', slideDef.title || `شريحة ${pad2(index + 1)}`);
      section.innerHTML = typeof slideDef.render === 'function' ? slideDef.render() : '';

      stage.appendChild(section);
      slideElements.push(section);

      if (typeof slideDef.onMount === 'function') {
        slideDef.onMount(section, exportMode);
      }

      if (!exportMode && global.BouslaCompass && section.querySelector('[data-compass-root="true"]')) {
        global.BouslaCompass.attachCompassParallax(section);
      }
    });

    if (exportMode) {
      // Static export layout: mark all slides visible without transitions
      slideElements.forEach((el) => el.classList.add('is-active'));
      return;
    }

    // Live Mode State
    let currentIndex = 0;
    let notesOpen = false;
    let overviewOpen = false;
    let lightboxOpen = false;

    function openLightbox(src, title) {
      if (!lightboxModal || !lightboxImg) return;
      lightboxImg.src = src;
      if (lightboxTitle) lightboxTitle.textContent = title || 'معاينة الإثبات البصري';
      lightboxOpen = true;
      lightboxModal.classList.add('is-open');
      lightboxModal.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      if (!lightboxModal) return;
      lightboxOpen = false;
      lightboxModal.classList.remove('is-open');
      lightboxModal.setAttribute('aria-hidden', 'true');
      if (lightboxImg) lightboxImg.removeAttribute('src');
    }

    global.BouslaLightbox = {
      open: openLightbox,
      close: closeLightbox
    };

    // Parse initial hash if present (#slide=2 or #2)
    const hashMatch = window.location.hash.match(/(\d+)/);
    if (hashMatch) {
      const target = parseInt(hashMatch[1], 10) - 1;
      if (target >= 0 && target < slides.length) {
        currentIndex = target;
      }
    }

    function applyViewportScale() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const scale = Math.min(vw / LOGICAL_W, vh / LOGICAL_H);
      stage.style.transform = `scale(${scale.toFixed(6)})`;
    }

    function renderOverviewGrid() {
      if (!overviewGrid) return;
      const totalSlots = Math.max(slides.length, outline.length || 14);
      const cards = [];

      for (let i = 0; i < totalSlots; i++) {
        const activeSlide = slides[i];
        const planned = outline[i];
        const num = pad2(i + 1);

        if (activeSlide) {
          const isCurr = i === currentIndex;
          const themeClass = activeSlide.theme === 'light' ? 'is-light' : 'is-dark';
          cards.push(`
            <button type="button" class="overview-card ${isCurr ? 'is-current' : ''}" data-jump-index="${i}">
              <div class="overview-card-top">
                <span class="overview-num">${num}</span>
                <span class="overview-theme-dot ${themeClass}" title="${activeSlide.theme}"></span>
              </div>
              <div class="overview-card-title">${activeSlide.title}</div>
              <div class="overview-card-status">${isCurr ? 'الشريحة الحالية' : 'جاهزة للعرض'}</div>
            </button>
          `);
        } else {
          const title = planned ? planned.title : `شريحة ${num}`;
          const themeClass = planned && planned.theme === 'light' ? 'is-light' : 'is-dark';
          cards.push(`
            <div class="overview-card is-pending" aria-disabled="true">
              <div class="overview-card-top">
                <span class="overview-num">${num}</span>
                <span class="overview-theme-dot ${themeClass}"></span>
              </div>
              <div class="overview-card-title">${title}</div>
              <div class="overview-card-status">مخطط العرض الكامل</div>
            </div>
          `);
        }
      }

      overviewGrid.innerHTML = cards.join('');
      overviewGrid.querySelectorAll('[data-jump-index]').forEach((btn) => {
        btn.addEventListener('click', function () {
          const idx = parseInt(this.getAttribute('data-jump-index'), 10);
          goTo(idx);
          toggleOverview(false);
        });
      });
    }

    function updateChrome() {
      const total = slides.length;
      if (counterEl) {
        counterEl.textContent = `${pad2(currentIndex + 1)} / ${pad2(total)}`;
      }
      if (progressFill) {
        const pct = total > 0 ? ((currentIndex + 1) / total) * 100 : 100;
        progressFill.style.width = `${pct.toFixed(2)}%`;
      }
      const activeSlide = slides[currentIndex];
      if (notesBody && activeSlide) {
        notesBody.textContent = activeSlide.notes || 'لا توجد ملاحظات مسجلة لهذه الشريحة.';
      }
      if (notesSlideTag) {
        notesSlideTag.textContent = `SLIDE ${pad2(currentIndex + 1)} / ${pad2(total)}`;
      }
      if (overviewOpen) {
        renderOverviewGrid();
      }
      if (history.replaceState) {
        history.replaceState(null, '', `#slide-${pad2(currentIndex + 1)}`);
      }
    }

    function goTo(targetIndex, directionHint) {
      if (slides.length === 0) return;
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
      if (clamped === currentIndex && slideElements[clamped].classList.contains('is-active')) {
        return;
      }

      const prevIdx = currentIndex;
      const dir = directionHint || (clamped >= prevIdx ? 'next' : 'prev');
      currentIndex = clamped;

      slideElements.forEach((el, idx) => {
        el.classList.remove('is-active', 'is-exiting-next', 'is-exiting-prev');
        if (idx === currentIndex) {
          el.classList.add('is-active');
        } else if (idx === prevIdx && prevIdx !== currentIndex) {
          el.classList.add(dir === 'next' ? 'is-exiting-next' : 'is-exiting-prev');
        }
      });

      updateChrome();
    }

    function goNext() {
      if (currentIndex < slides.length - 1) {
        goTo(currentIndex + 1, 'next');
      }
    }

    function goPrev() {
      if (currentIndex > 0) {
        goTo(currentIndex - 1, 'prev');
      }
    }

    function toggleNotes(force) {
      notesOpen = typeof force === 'boolean' ? force : !notesOpen;
      if (notesDrawer) {
        notesDrawer.classList.toggle('is-open', notesOpen);
        notesDrawer.setAttribute('aria-hidden', String(!notesOpen));
      }
      if (btnNotes) {
        btnNotes.classList.toggle('is-active', notesOpen);
      }
    }

    function toggleOverview(force) {
      overviewOpen = typeof force === 'boolean' ? force : !overviewOpen;
      if (overviewOpen) {
        renderOverviewGrid();
      }
      if (overviewModal) {
        overviewModal.classList.toggle('is-open', overviewOpen);
        overviewModal.setAttribute('aria-hidden', String(!overviewOpen));
      }
      if (btnOverview) {
        btnOverview.classList.toggle('is-active', overviewOpen);
      }
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }

    // Event Bindings
    window.addEventListener('resize', applyViewportScale);
    applyViewportScale();

    window.addEventListener('hashchange', function () {
      const m = window.location.hash.match(/(\d+)/);
      if (m) {
        const idx = parseInt(m[1], 10) - 1;
        if (idx >= 0 && idx < slides.length) {
          goTo(idx);
        }
      }
    });

    if (btnNext) btnNext.addEventListener('click', goNext);
    if (btnPrev) btnPrev.addEventListener('click', goPrev);
    if (btnNotes) btnNotes.addEventListener('click', () => toggleNotes());
    if (btnOverview) btnOverview.addEventListener('click', () => toggleOverview());
    if (btnFullscreen) btnFullscreen.addEventListener('click', toggleFullscreen);
    if (btnCloseOverview) btnCloseOverview.addEventListener('click', () => toggleOverview(false));
    if (btnCloseNotes) btnCloseNotes.addEventListener('click', () => toggleNotes(false));
    if (btnCloseLightbox) btnCloseLightbox.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', function (e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
        return;
      }

      const key = e.key;
      const lower = key.toLowerCase();

      if (key === 'Escape') {
        if (lightboxOpen) {
          e.preventDefault();
          closeLightbox();
        } else if (overviewOpen) {
          e.preventDefault();
          toggleOverview(false);
        } else if (notesOpen) {
          e.preventDefault();
          toggleNotes(false);
        }
        return;
      }

      // RTL Navigation: ArrowLeft = Next, ArrowRight = Prev
      if (key === 'ArrowLeft') {
        e.preventDefault();
        goNext();
      } else if (key === 'ArrowRight') {
        e.preventDefault();
        goPrev();
      } else if (key === ' ' || key === 'Spacebar') {
        e.preventDefault();
        if (e.shiftKey) goPrev();
        else goNext();
      } else if (key === 'Home') {
        e.preventDefault();
        goTo(0, 'prev');
      } else if (key === 'End') {
        e.preventDefault();
        goTo(slides.length - 1, 'next');
      } else if (lower === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (lower === 'g') {
        e.preventDefault();
        toggleOverview();
      } else if (lower === 'n') {
        e.preventDefault();
        toggleNotes();
      }
    });

    // Activate initial slide
    goTo(currentIndex);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDeck);
  } else {
    initDeck();
  }
})(window);
