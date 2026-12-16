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
    const btnAudioToggle = document.getElementById('btn-audio-toggle');
    const labelAudioToggle = document.getElementById('label-audio-toggle');
    const btnAudioTour = document.getElementById('btn-audio-tour');
    const labelAudioTour = document.getElementById('label-audio-tour');
    const hudAudioTime = document.getElementById('hud-audio-time');
    const hudAudioProgressFill = document.getElementById('hud-audio-progress-fill');
    let audioEl = document.getElementById('deck-audio');
    if (!audioEl) {
      audioEl = document.createElement('audio');
      audioEl.id = 'deck-audio';
      audioEl.preload = 'none';
      audioEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(audioEl);
    }
    audioEl.preload = 'none';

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
    let audioPlaying = false;
    let audioErrorMsg = '';
    let tourActive = false;
    let tourAdvanceTimer = null;
    let prefetchedHref = '';
    let audioPlayGen = 0;
    const TOUR_ADVANCE_DELAY_MS = 750;

    function formatClock(sec) {
      if (!Number.isFinite(sec) || sec < 0) return '00:00';
      const s = Math.floor(sec);
      return `${pad2(Math.floor(s / 60))}:${pad2(s % 60)}`;
    }

    function getAudioSrc(index) {
      const num = pad2(index + 1);
      const map = global.MANSOUB_AUDIO_MAP;
      if (map && typeof map[num] === 'string' && map[num].length > 0) {
        return map[num];
      }
      return `./assets/audio/slide_${num}.mp3`;
    }

    function prefetchNextAudio(index) {
      // Skip prefetch in bundled offline mode (base64 already in memory) or on final slide
      if (global.MANSOUB_AUDIO_MAP || index + 1 >= slides.length) return;
      const nextSrc = getAudioSrc(index + 1);
      if (!nextSrc || nextSrc === prefetchedHref) return;
      prefetchedHref = nextSrc;
      let link = document.getElementById('deck-audio-prefetch');
      if (!link) {
        link = document.createElement('link');
        link.id = 'deck-audio-prefetch';
        link.rel = 'prefetch';
        link.as = 'audio';
        document.head.appendChild(link);
      }
      link.href = nextSrc;
    }

    function clearTourTimer() {
      if (tourAdvanceTimer !== null) {
        clearTimeout(tourAdvanceTimer);
        tourAdvanceTimer = null;
      }
    }

    function syncAudioUI() {
      if (btnAudioToggle) {
        btnAudioToggle.classList.toggle('is-playing', audioPlaying);
        btnAudioToggle.setAttribute('aria-pressed', String(audioPlaying));
        btnAudioToggle.setAttribute('aria-label', audioPlaying ? 'إيقاف شرح الشريحة' : 'تشغيل شرح الشريحة');
      }
      if (labelAudioToggle) {
        labelAudioToggle.textContent = audioPlaying ? 'إيقاف الشرح' : 'شرح الشريحة';
      }
      if (btnAudioTour) {
        btnAudioTour.classList.toggle('is-touring', tourActive);
        btnAudioTour.setAttribute('aria-pressed', String(tourActive));
        btnAudioTour.setAttribute('aria-label', tourActive ? 'إيقاف الجولة الصوتية' : 'تشغيل الجولة الصوتية');
      }
      if (labelAudioTour) {
        labelAudioTour.textContent = tourActive ? 'إيقاف الجولة' : 'جولة صوتية';
      }
      if (hudAudioTime) {
        if (audioErrorMsg) {
          hudAudioTime.hidden = false;
          hudAudioTime.classList.add('is-error');
          hudAudioTime.textContent = audioErrorMsg;
        } else if (audioPlaying) {
          hudAudioTime.hidden = false;
          hudAudioTime.classList.remove('is-error');
          const cur = formatClock(audioEl.currentTime);
          const dur = Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? formatClock(audioEl.duration) : '--:--';
          hudAudioTime.textContent = `${cur} / ${dur}`;
        } else {
          hudAudioTime.hidden = true;
          hudAudioTime.classList.remove('is-error');
          hudAudioTime.textContent = '00:00';
        }
      }
      if (hudAudioProgressFill) {
        const pct = audioPlaying && Number.isFinite(audioEl.duration) && audioEl.duration > 0
          ? Math.min(100, (audioEl.currentTime / audioEl.duration) * 100)
          : 0;
        hudAudioProgressFill.style.width = `${pct.toFixed(1)}%`;
      }
    }

    function disengageTour() {
      clearTourTimer();
      if (tourActive) {
        tourActive = false;
        syncAudioUI();
      }
    }

    function stopAudio(opts) {
      const resetTime = !opts || opts.resetTime !== false;
      const clearError = !opts || opts.clearError !== false;
      audioPlayGen += 1;
      clearTourTimer();
      audioPlaying = false;
      if (clearError) audioErrorMsg = '';
      try {
        audioEl.pause();
        if (resetTime && audioEl.readyState > 0) {
          audioEl.currentTime = 0;
        }
      } catch (_) {
        // Ignore media reset errors before metadata loads
      }
      syncAudioUI();
    }

    function playCurrentSlide() {
      clearTourTimer();
      audioErrorMsg = '';
      const gen = ++audioPlayGen;
      const slideIdx = currentIndex;
      const src = getAudioSrc(slideIdx);

      if (audioEl.getAttribute('data-loaded-src') !== src) {
        audioEl.setAttribute('data-loaded-src', src);
        audioEl.src = src;
        try {
          audioEl.load();
        } catch (_) {
          // Proceed to play attempt
        }
      } else if (audioEl.ended && audioEl.readyState > 0) {
        try {
          audioEl.currentTime = 0;
        } catch (_) {}
      }

      audioPlaying = true;
      syncAudioUI();
      prefetchNextAudio(slideIdx);

      let playPromise;
      try {
        playPromise = audioEl.play();
      } catch (err) {
        if (gen !== audioPlayGen) return;
        audioPlaying = false;
        tourActive = false;
        audioErrorMsg = 'تعذر تشغيل الصوت. اضغط لإعادة المحاولة.';
        syncAudioUI();
        return;
      }

      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          if (gen !== audioPlayGen) {
            try { audioEl.pause(); } catch (_) {}
            return;
          }
          audioPlaying = true;
          audioErrorMsg = '';
          syncAudioUI();
        }).catch(() => {
          if (gen !== audioPlayGen) return;
          audioPlaying = false;
          tourActive = false;
          audioErrorMsg = 'تعذر تشغيل الصوت. اضغط لإعادة المحاولة.';
          syncAudioUI();
        });
      }
    }

    function toggleSlideAudio() {
      if (audioPlaying) {
        disengageTour();
        stopAudio({ resetTime: false });
      } else {
        disengageTour();
        playCurrentSlide();
      }
    }

    function toggleGuidedTour() {
      if (tourActive) {
        disengageTour();
        stopAudio({ resetTime: false });
      } else {
        tourActive = true;
        playCurrentSlide();
      }
    }

    audioEl.addEventListener('timeupdate', () => {
      if (audioPlaying) syncAudioUI();
    });

    audioEl.addEventListener('loadedmetadata', () => {
      if (audioPlaying) syncAudioUI();
    });

    audioEl.addEventListener('ended', () => {
      const endedSlideIdx = currentIndex;
      audioPlaying = false;
      if (hudAudioProgressFill) hudAudioProgressFill.style.width = '100%';
      if (tourActive && endedSlideIdx < slides.length - 1) {
        clearTourTimer();
        syncAudioUI();
        tourAdvanceTimer = setTimeout(() => {
          tourAdvanceTimer = null;
          if (!tourActive || currentIndex !== endedSlideIdx) return;
          goTo(currentIndex + 1, 'next', { fromTour: true });
          playCurrentSlide();
        }, TOUR_ADVANCE_DELAY_MS);
      } else {
        tourActive = false;
        syncAudioUI();
      }
    });

    audioEl.addEventListener('error', () => {
      if (!audioPlaying && !tourActive) return;
      audioPlaying = false;
      tourActive = false;
      audioErrorMsg = 'ملف الصوت غير متاح. اضغط لإعادة المحاولة.';
      syncAudioUI();
    });

    function openLightbox(src, title) {
      if (!lightboxModal || !lightboxImg) return;
      disengageTour();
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

    global.MansoubAudio = {
      getState: () => ({
        slideIndex: currentIndex,
        playing: audioPlaying,
        paused: audioEl.paused,
        tourActive,
        srcLoaded: audioEl.getAttribute('data-loaded-src') ? true : false,
        isEmbedded: Boolean(global.MANSOUB_AUDIO_MAP),
        error: audioErrorMsg,
        audioElementCount: document.querySelectorAll('audio').length
      }),
      stop: () => stopAudio({ resetTime: true }),
      disengageTour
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

    function goTo(targetIndex, directionHint, opts) {
      if (slides.length === 0) return;
      const fromTour = Boolean(opts && opts.fromTour);
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
      if (clamped === currentIndex && slideElements[clamped].classList.contains('is-active')) {
        return;
      }

      if (!fromTour) {
        disengageTour();
        stopAudio({ resetTime: true });
      } else {
        stopAudio({ resetTime: true });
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

    if (btnNext) btnNext.addEventListener('click', () => { disengageTour(); goNext(); });
    if (btnPrev) btnPrev.addEventListener('click', () => { disengageTour(); goPrev(); });
    if (btnNotes) btnNotes.addEventListener('click', () => toggleNotes());
    if (btnOverview) btnOverview.addEventListener('click', () => toggleOverview());
    if (btnFullscreen) btnFullscreen.addEventListener('click', toggleFullscreen);
    if (btnAudioToggle) btnAudioToggle.addEventListener('click', toggleSlideAudio);
    if (btnAudioTour) btnAudioTour.addEventListener('click', toggleGuidedTour);
    if (btnCloseOverview) btnCloseOverview.addEventListener('click', () => toggleOverview(false));
    if (btnCloseNotes) btnCloseNotes.addEventListener('click', () => toggleNotes(false));
    if (btnCloseLightbox) btnCloseLightbox.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

    // Disengage Guided Tour auto-advance when judge interacts with Slide 05/07/08/09 controls
    const INTERACTIVE_TOUR_CANCEL_SELECTOR = [
      '[data-eq-idx]',
      '#sim-brent',
      '#sim-rate',
      '#sim-fx',
      '#sim-gw',
      '[data-preset]',
      '[data-bundle]',
      '[data-proof-tab]',
      '[data-lightbox-src]',
      '.proof-hero-frame',
      '[data-brief-lang]'
    ].join(', ');

    function maybeCancelTourFromTarget(target) {
      if (tourActive && target && target.closest && target.closest(INTERACTIVE_TOUR_CANCEL_SELECTOR)) {
        disengageTour();
      }
    }

    stage.addEventListener('click', (e) => maybeCancelTourFromTarget(e.target), true);
    stage.addEventListener('input', (e) => maybeCancelTourFromTarget(e.target), true);
    stage.addEventListener('change', (e) => maybeCancelTourFromTarget(e.target), true);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        maybeCancelTourFromTarget(e.target);
      }
    }, true);

    function isEditableTarget(target) {
      if (!target) return false;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (target.isContentEditable) return true;
      if (target.closest && target.closest('[contenteditable="true"], [contenteditable=""]')) return true;
      return false;
    }

    document.addEventListener('keydown', function (e) {
      if (isEditableTarget(e.target)) {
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

      // Never intercept browser/system modifier chords (e.g., Ctrl+A, Cmd+T, Alt+F)
      if (e.ctrlKey || e.metaKey || e.altKey) {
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
        if (e.target && e.target.closest && e.target.closest('button, a, [data-bundle], [data-lightbox-src]')) {
          return;
        }
        e.preventDefault();
        if (e.shiftKey) goPrev();
        else goNext();
      } else if (key === 'Home') {
        e.preventDefault();
        goTo(0, 'prev');
      } else if (key === 'End') {
        e.preventDefault();
        goTo(slides.length - 1, 'next');
      } else if (lower === 'a') {
        e.preventDefault();
        toggleSlideAudio();
      } else if (lower === 't') {
        e.preventDefault();
        toggleGuidedTour();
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
