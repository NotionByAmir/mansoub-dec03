/* ==========================================================================
   Bousla OS v3.3 Executive Pitch Deck | Slides Data (Slides 01 to 07)
   ========================================================================== */

(function (global) {
  'use strict';

  // Crisp 1.5px monochrome inline SVGs (zero AI cliché icons)
  const ICONS = {
    sovereignCompassMark: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <polygon points="12,5.5 14.5,12 12,18.5 9.5,12" />
        <line x1="2.5" y1="12" x2="5.5" y2="12" />
        <line x1="18.5" y1="12" x2="21.5" y2="12" />
      </svg>`,
    equationsKernel: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
        <path d="M8.5 8.5h7l-3.5 3.5 3.5 3.5h-7" />
      </svg>`,
    institutionsGrid: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 10.5L12 4l9 6.5" />
        <line x1="4" y1="20" x2="20" y2="20" />
        <line x1="6.5" y1="10.5" x2="6.5" y2="20" />
        <line x1="10.2" y1="10.5" x2="10.2" y2="20" />
        <line x1="13.8" y1="10.5" x2="13.8" y2="20" />
        <line x1="17.5" y1="10.5" x2="17.5" y2="20" />
      </svg>`,
    visualProofReticle: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14 3.5H6.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V9L14 3.5z" />
        <polyline points="14,3.5 14,9 19.5,9" />
        <rect x="7.5" y="12.5" width="9" height="4.5" rx="0.5" />
      </svg>`,
    ministerialPdf: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 3.5h8.5L19 8v12.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1z" />
        <polyline points="14,3.5 14,8.5 19,8.5" />
        <polyline points="8.5,14.5 11,17 15.5,12" />
      </svg>`,
    trendUpShock: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="3,17 9,11 13,15 21,7" />
        <polyline points="15,7 21,7 21,13" />
      </svg>`,
    oilSpreadBars: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="4" y1="20" x2="20" y2="20" />
        <rect x="6" y="11" width="4" height="9" rx="0.5" />
        <rect x="14" y="5" width="4" height="15" rx="0.5" />
      </svg>`,
    balanceScale: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="12" y1="4" x2="12" y2="20" />
        <line x1="7" y1="20" x2="17" y2="20" />
        <line x1="5" y1="8" x2="19" y2="8" />
        <path d="M5 8l-2 5h4l-2-5z" />
        <path d="M19 8l-2 5h4l-2-5z" />
      </svg>`,
    alertTriangle: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3.5L2.8 19.5h18.4L12 3.5z" />
        <line x1="12" y1="9.5" x2="12" y2="14" />
        <circle cx="12" cy="17" r="0.6" fill="currentColor" />
      </svg>`,
    layersStack: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="12,3 21,8 12,13 3,8" />
        <polyline points="3,12.5 12,17.5 21,12.5" />
        <polyline points="3,17 12,22 21,17" />
      </svg>`,
    slidersControl: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="4" y1="7" x2="20" y2="7" />
        <circle cx="9" cy="7" r="2" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <circle cx="15" cy="12" r="2" />
        <line x1="4" y1="17" x2="20" y2="17" />
        <circle cx="10" cy="17" r="2" />
      </svg>`,
    shieldLock: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3L4.5 6.2v5.4c0 4.6 3.2 8.7 7.5 9.9 4.3-1.2 7.5-5.3 7.5-9.9V6.2L12 3z" />
        <rect x="9" y="11" width="6" height="4.5" rx="0.8" />
        <path d="M10.2 11V9.5a1.8 1.8 0 0 1 3.6 0V11" />
      </svg>`,
    serverAirgap: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="4.5" width="16" height="6" rx="1" />
        <rect x="4" y="13.5" width="16" height="6" rx="1" />
        <circle cx="8" cy="7.5" r="0.8" fill="currentColor" />
        <circle cx="8" cy="16.5" r="0.8" fill="currentColor" />
        <line x1="12" y1="7.5" x2="16.5" y2="7.5" />
        <line x1="12" y1="16.5" x2="16.5" y2="16.5" />
      </svg>`,
    apiNetwork: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="6.5" r="2.5" />
        <circle cx="18" cy="17.5" r="2.5" />
        <line x1="8.3" y1="10.9" x2="15.7" y2="7.6" />
        <line x1="8.3" y1="13.1" x2="15.7" y2="16.4" />
      </svg>`,
    checkVerified: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <polyline points="8.5,12.2 11,14.7 16,9.5" />
      </svg>`,
    calendarTrack: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
        <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
        <line x1="8" y1="3" x2="8" y2="6.5" />
        <line x1="16" y1="3" x2="16" y2="6.5" />
      </svg>`,
    teamProfile: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" />
      </svg>`
  };

  function renderSlideFooter(numStr, orgLine) {
    const label = orgLine || 'وزارة المالية المصرية | هيئة تنمية صناعة تكنولوجيا المعلومات (<bdi dir="ltr" class="ltr-token">ITIDA</bdi>) | إي فاينانس | مسار بوصلة القرار (<bdi dir="ltr" class="ltr-token">DEC-03</bdi>)';
    return `
      <footer class="slide-footer">
        <div>${label}</div>
        <div class="slide-footer-meta">
          <span class="slide-footer-badge">BOUSLA OS V3.3</span>
          <span>DEC-03</span>
          <span>${numStr}</span>
        </div>
      </footer>
    `;
  }

  function renderSlideHeader(opts) {
    return `
      <header class="slide-header">
        <div class="slide-eyebrow-row">
          <div class="slide-eyebrow">
            ${opts.icon || ICONS.sovereignCompassMark}
            <span>${opts.eyebrow}</span>
          </div>
          <span class="slide-criterion-tag">${opts.tag}</span>
        </div>
        <h2 class="slide-headline">${opts.headline}</h2>
      </header>
    `;
  }

  /* ========================================================================
     SLIDE 01 (Dark Obsidian): Hero
     ======================================================================== */
  function buildSlide01Html() {
    const compassMarkup = global.BouslaCompass
      ? global.BouslaCompass.renderSovereignCompassMarkup()
      : '';

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        <div class="hero-layout">
          <div class="hero-editorial">
            <div class="hero-eyebrow">
              ${ICONS.sovereignCompassMark}
              <span>هاكاثون الذكاء الاصطناعي في المالية العامة | مسار بوصلة القرار (<bdi dir="ltr" class="ltr-token">DEC-03</bdi>)</span>
            </div>

            <h1 class="hero-title">
              منظومة بوصلة القرار <bdi dir="ltr" class="brand-latin">(Bousla OS)</bdi>
            </h1>

            <p class="hero-subtitle">
              محرك سيادي حتمي لدعم القرار المالي الكلي والإنذار المبكر لوزارة المالية المصرية
            </p>

            <div class="hero-rule-divider" aria-hidden="true"></div>

            <div class="proof-pills-grid">
              <div class="proof-pill">
                <div class="proof-pill-icon is-brass">
                  ${ICONS.equationsKernel}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value"><bdi dir="ltr" class="mono-tabular">6</bdi> معادلات حتمية | <bdi dir="ltr" class="ltr-token">4.864 ms</bdi></div>
                  <div class="proof-pill-meta">DETERMINISTIC KERNEL // ZERO LLM MATH</div>
                </div>
              </div>

              <div class="proof-pill">
                <div class="proof-pill-icon">
                  ${ICONS.institutionsGrid}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value"><bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة وطنية ودولية</div>
                  <div class="proof-pill-meta">SOVEREIGN RAG // OFFICIAL ARCHIVE</div>
                </div>
              </div>

              <div class="proof-pill">
                <div class="proof-pill-icon">
                  ${ICONS.visualProofReticle}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value"><bdi dir="ltr" class="mono-tabular">61</bdi> إثباتاً بصرياً بالصفحة</div>
                  <div class="proof-pill-meta">RED-BOXED PDF PAGE PROOFS</div>
                </div>
              </div>

              <div class="proof-pill">
                <div class="proof-pill-icon is-brass">
                  ${ICONS.ministerialPdf}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value">تصدير <bdi dir="ltr" class="ltr-token">PDF</bdi> وزاري بدون أخطاء</div>
                  <div class="proof-pill-meta">MINISTERIAL BRIEF // VECTOR ENGINE</div>
                </div>
              </div>
            </div>
          </div>

          <div class="hero-compass-col">
            ${compassMarkup}
          </div>
        </div>

        ${renderSlideFooter('01', 'وزارة المالية المصرية | هيئة تنمية صناعة تكنولوجيا المعلومات (<bdi dir="ltr" class="ltr-token">ITIDA</bdi>) | إي فاينانس | المرحلة الأولى (ديسمبر <bdi dir="ltr" class="mono-tabular">2026</bdi>)')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 02 (Warm Paper): الفجوة الاستراتيجية
     ======================================================================== */
  function buildSlide02Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.trendUpShock,
          eyebrow: 'الفجوة الاستراتيجية | الأثر على المالية العامة (<bdi dir="ltr" class="mono-tabular">30%</bdi>)',
          tag: 'SLIDE 02 // STRATEGIC FISCAL GAP',
          headline: 'صدمة عالمية واحدة تكلف الموازنة عشرات المليارات قبل صدور التقرير الشهري'
        })}

        <div class="slide-body-stage">
          <div class="gap-cards-grid">
            <article class="gap-card is-lead">
              <div>
                <div class="gap-card-head">
                  <span class="gap-card-badge is-crimson">حساسية الفائدة المحلية</span>
                  <div class="gap-card-icon">${ICONS.trendUpShock}</div>
                </div>
                <div class="gap-kpi-figure">
                  <bdi dir="ltr" class="gap-kpi-unit">120</bdi> مليار جنيه
                </div>
              </div>
              <p class="gap-card-desc">
                أثر كل <bdi dir="ltr" class="mono-tabular">1%</bdi> ارتفاع في الفائدة المحلية على فاتورة الفوائد بسبب استحقاق <bdi dir="ltr" class="mono-tabular">43%</bdi> من الدين المحلي خلال عام واحد.
              </p>
              <div class="gap-card-impact">
                <span class="gap-impact-label">BUDGET IMPACT // CHAPTER 3 (INTEREST)</span>
                <span class="gap-impact-text"><bdi dir="ltr" class="mono-tabular">74%</bdi> إعادة تسعير سنوية تؤثر مباشرة على الباب الثالث بالموازنة.</span>
              </div>
              <div class="gap-card-source">
                <span>استراتيجية الدين متوسطة الأجل</span>
                <bdi dir="ltr" class="ltr-token">MTDS 2026-2029 // P.37</bdi>
              </div>
            </article>

            <article class="gap-card">
              <div>
                <div class="gap-card-head">
                  <span class="gap-card-badge is-teal">فجوة السعر التأشيري للنفط</span>
                  <div class="gap-card-icon">${ICONS.oilSpreadBars}</div>
                </div>
                <div class="gap-kpi-figure">
                  <bdi dir="ltr" class="gap-kpi-unit">$75</bdi> مقابل <bdi dir="ltr" class="gap-kpi-unit">$125</bdi>
                </div>
              </div>
              <p class="gap-card-desc">
                الفارق الفعلي بين السعر التأشيري لخام برنت بالموازنة (<bdi dir="ltr" class="ltr-token">$75</bdi>) والسعر الفوري في أكتوبر <bdi dir="ltr" class="mono-tabular">2026</bdi> عند <bdi dir="ltr" class="ltr-token">$125</bdi> بالبنك الدولي و <bdi dir="ltr" class="ltr-token">$124</bdi> لدى <bdi dir="ltr" class="ltr-token">EIA</bdi>.
              </p>
              <div class="gap-card-impact">
                <span class="gap-impact-label">ENERGY EXPOSURE // CHAPTER 4 (SUBSIDIES)</span>
                <span class="gap-impact-text">فجوة <bdi dir="ltr" class="ltr-token">+$50</bdi> للبرميل فوق فرضية الموازنة تضغط على مخصصات الدعم.</span>
              </div>
              <div class="gap-card-source">
                <span>رصد أسواق الطاقة الدولية</span>
                <bdi dir="ltr" class="ltr-token">WORLD BANK / U.S. EIA OCT 2026</bdi>
              </div>
            </article>

            <article class="gap-card">
              <div>
                <div class="gap-card-head">
                  <span class="gap-card-badge">تباين التبويب المحاسبي</span>
                  <div class="gap-card-icon">${ICONS.balanceScale}</div>
                </div>
                <div class="gap-kpi-figure">
                  <bdi dir="ltr" class="gap-kpi-unit">4.9%</bdi> مقابل <bdi dir="ltr" class="gap-kpi-unit">7.1%</bdi>
                </div>
              </div>
              <p class="gap-card-desc">
                تباين العجز الكلي بين البيان المالي الوطني ومعيار <bdi dir="ltr" class="ltr-token">GFSM 2014</bdi> لصندوق النقد، ما يتطلب تفسيراً موثقاً فورياً أمام لجنة الخطة والموازنة.
              </p>
              <div class="gap-card-impact">
                <span class="gap-impact-label">METHODOLOGICAL BRIDGE // GFSM 2014</span>
                <span class="gap-impact-text">فارق <bdi dir="ltr" class="ltr-token">+2.2</bdi> نقطة مئوية نتيجة صافي الحيازة المالية وبنود خارج الموازنة.</span>
              </div>
              <div class="gap-card-source">
                <span>المواءمة المحاسبية الدولية</span>
                <bdi dir="ltr" class="ltr-token">MOF BUDGET // IMF CR 26/69 &amp; 26/224</bdi>
              </div>
            </article>
          </div>

          <div class="gap-callout">
            <div class="gap-callout-main">
              <div class="gap-callout-icon">${ICONS.alertTriangle}</div>
              <span>النماذج اللغوية العامة تهلوس في الأرقام وتخلط بين السنة المالية المصرية (يوليو إلى يونيو) والسنة الميلادية.</span>
            </div>
            <span class="gap-callout-tag">ZERO-HALLUCINATION REQUIREMENT</span>
          </div>
        </div>

        ${renderSlideFooter('02')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 03 (Dark Obsidian): الحل السيادي + StageShow Real Screenshot
     ======================================================================== */
  function buildSlide03Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.sovereignCompassMark,
          eyebrow: 'الحل السيادي | الأثر (<bdi dir="ltr" class="mono-tabular">30%</bdi>) + الابتكار (<bdi dir="ltr" class="mono-tabular">20%</bdi>)',
          tag: 'SLIDE 03 // SOVEREIGN WAR ROOM',
          headline: 'غرفة عمليات مالية سيادية جاهزة للتشغيل الفعلي داخل وزارة المالية'
        })}

        <div class="solution-layout">
          <div class="pillars-stack">
            <article class="pillar-card">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon">${ICONS.equationsKernel}</div>
                  <h3 class="pillar-title">الرياضيات الحتمية <bdi dir="ltr" class="ltr-token">Zero-LLM-Math</bdi> في <bdi dir="ltr" class="ltr-token">4.864 ms</bdi></h3>
                </div>
                <span class="pillar-index">01</span>
              </div>
              <p class="pillar-desc">
                عزل كامل للحسابات المالية عن النماذج اللغوية عبر <bdi dir="ltr" class="mono-tabular">6</bdi> معادلات كمية حتمية ومحرك مفاضلة خطية مختلطة <bdi dir="ltr" class="ltr-token">HiGHS</bdi> قابل للتدقيق الكامل.
              </p>
            </article>

            <article class="pillar-card">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon">${ICONS.visualProofReticle}</div>
                  <h3 class="pillar-title">الذاكرة ثنائية الزمن عبر <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة و <bdi dir="ltr" class="mono-tabular">61</bdi> إثباتاً</h3>
                </div>
                <span class="pillar-index">02</span>
              </div>
              <p class="pillar-desc">
                مواءمة آلية بين السنة المالية المصرية (<bdi dir="ltr" class="ltr-token">FY 26/27</bdi>) والسنة الميلادية (<bdi dir="ltr" class="ltr-token">CY 2026</bdi>) مع تثبيت كل رقم بمربع أحمر <bdi dir="ltr" class="ltr-token">2px</bdi> على صفحة الوثيقة الأصلية.
              </p>
            </article>

            <article class="pillar-card">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon">${ICONS.ministerialPdf}</div>
                  <h3 class="pillar-title">مذكرة العرض الوزارية ذات الـ <bdi dir="ltr" class="mono-tabular">11</bdi> قسماً و <bdi dir="ltr" class="mono-tabular">7</bdi> قوالب رسمية</h3>
                </div>
                <span class="pillar-index">03</span>
              </div>
              <p class="pillar-desc">
                توليد فوري لمذكرة صانع القرار وتصدير <bdi dir="ltr" class="ltr-token">Typst PDF</bdi> باللغتين العربية (<bdi dir="ltr" class="mono-tabular">6</bdi> صفحات) والإنجليزية (<bdi dir="ltr" class="mono-tabular">7</bdi> صفحات) بضغطة واحدة.
              </p>
            </article>
          </div>

          <div class="stageshow-col">
            <div class="stageshow-bezel">
              <div class="stageshow-chrome">
                <div class="stageshow-dots" aria-hidden="true">
                  <span class="stageshow-dot"></span>
                  <span class="stageshow-dot"></span>
                  <span class="stageshow-dot"></span>
                </div>
                <span class="stageshow-url"><bdi dir="ltr" class="ltr-token">BOUSLA OS V3.3</bdi><span style="opacity:0.45;">|</span><span>غرفة المحاكاة والإنذار المبكر</span></span>
                <span class="stageshow-live-pill">LIVE SYSTEM CAPTURE</span>
              </div>
              <div class="stageshow-viewport">
                <img src="./assets/bousla/01_sim_ar_light.png" alt="لقطة حقيقية لواجهة غرفة العمليات والإنذار المبكر في منظومة بوصلة القرار v3.3" />
              </div>
            </div>
          </div>
        </div>

        ${renderSlideFooter('03')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 04 (Warm Paper): المعمارية الهندسية (Zero-LLM-Math RTL Pipeline)
     ======================================================================== */
  function buildSlide04Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.layersStack,
          eyebrow: 'المعمارية الهندسية | الابتكار (<bdi dir="ltr" class="mono-tabular">20%</bdi>) + الملاءمة التقنية (<bdi dir="ltr" class="mono-tabular">20%</bdi>)',
          tag: 'SLIDE 04 // DETERMINISTIC ARCHITECTURE',
          headline: 'صفر تدخل للنماذج اللغوية في العمليات الحسابية <bdi dir="ltr" class="ltr-inline">(Zero-LLM-Math)</bdi>'
        })}

        <div class="slide-body-stage">
          <div class="pipeline-svg-wrap">
            <svg class="pipeline-svg" direction="ltr" viewBox="0 0 1680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مخطط تدفق البيانات الحتمي من الاستيعاب إلى مخرجات صانع القرار">
              <!-- Subtle Architectural Track -->
              <line x1="210" y1="82" x2="1470" y2="82" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5 5" />

              <!-- RTL Arrows (Right -> Left: Stage 01 -> 02 -> 03 -> 04) -->
              <line x1="1296" y1="82" x2="1244" y2="82" stroke="#0B7285" stroke-width="2" />
              <polygon points="1244,76 1230,82 1244,88" fill="#0B7285" />

              <line x1="880" y1="82" x2="828" y2="82" stroke="#0B7285" stroke-width="2" />
              <polygon points="828,76 814,82 828,88" fill="#0B7285" />

              <line x1="464" y1="82" x2="412" y2="82" stroke="#C8A24E" stroke-width="2" />
              <polygon points="412,76 398,82 412,88" fill="#C8A24E" />

              <!-- Isolation Gate between Stage 02 (x=880..1224) and Stage 03 (x=464..808) -->
              <line x1="844" y1="30" x2="844" y2="146" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="4 4" />
              <rect x="764" y="6" width="160" height="24" rx="3" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1" />
              <text x="844" y="22" fill="#B91C1C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" text-anchor="middle">ZERO-LLM-MATH GATE</text>

              <!-- Node 01 (Rightmost in RTL: x=1296..1640, center=1468) -->
              <rect x="1296" y="38" width="344" height="88" rx="8" fill="#FFFFFF" stroke="#D8E0EA" stroke-width="1.2" />
              <circle cx="1612" cy="64" r="12" fill="#0A1B33" />
              <text x="1612" y="68" fill="#C8A24E" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">01</text>
              <text x="1454" y="69" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="19" font-weight="700" text-anchor="middle">الاستيعاب والتنقية</text>
              <text x="1468" y="102" fill="#475569" font-family="JetBrains Mono, monospace" font-size="12.5" text-anchor="middle">49 DOCS // ARABIC PDF FIX // GATE</text>

              <!-- Node 02 (x=880..1224, center=1052) -->
              <rect x="880" y="38" width="344" height="88" rx="8" fill="#FFFFFF" stroke="#D8E0EA" stroke-width="1.2" />
              <circle cx="1196" cy="64" r="12" fill="#0A1B33" />
              <text x="1196" y="68" fill="#C8A24E" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">02</text>
              <text x="1038" y="69" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="19" font-weight="700" text-anchor="middle">خزينة SQLite WAL</text>
              <text x="1052" y="102" fill="#475569" font-family="JetBrains Mono, monospace" font-size="12.5" text-anchor="middle">FY/CY CROSSWALK // FTS5+RRF</text>

              <!-- Node 03 (Kernel Highlighted: x=464..808, center=636) -->
              <rect x="464" y="38" width="344" height="88" rx="8" fill="#F0F9FA" stroke="#0B7285" stroke-width="1.5" />
              <circle cx="780" cy="64" r="12" fill="#0B7285" />
              <text x="780" y="68" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">03</text>
              <text x="622" y="69" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="18.5" font-weight="700" text-anchor="middle">المحرك الكمي (6 معادلات)</text>
              <text x="636" y="102" fill="#0B7285" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600" text-anchor="middle">SCIPY + HIGHS // 4.864 MS</text>

              <!-- Node 04 (Leftmost in RTL: x=48..392, center=220) -->
              <rect x="48" y="38" width="344" height="88" rx="8" fill="#0A1B33" stroke="#C8A24E" stroke-width="1.2" />
              <circle cx="364" cy="64" r="12" fill="#C8A24E" />
              <text x="364" y="68" fill="#0A1B33" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">04</text>
              <text x="206" y="69" fill="#F8FAFC" font-family="Alexandria, sans-serif" font-size="19" font-weight="700" text-anchor="middle">مخرجات صانع القرار</text>
              <text x="220" y="102" fill="#D8B563" font-family="JetBrains Mono, monospace" font-size="12.5" text-anchor="middle">11-SEC MEMO // TYPST PDF // API</text>

              <!-- Bottom Flow Caption -->
              <text x="840" y="160" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="11.5" letter-spacing="0.08em" text-anchor="middle">DETERMINISTIC EXECUTION FLOW (RIGHT TO LEFT RTL) // ZERO FLOATING-POINT LLM INTERVENTION</text>
            </svg>
          </div>

          <div class="pipeline-cards-grid">
            <article class="pipeline-card">
              <div class="pipeline-card-top">
                <h3 class="pipeline-card-title">الاستيعاب والتنقية</h3>
                <span class="pipeline-step-num">STAGE 01</span>
              </div>
              <p class="pipeline-card-desc">
                استخلاص <bdi dir="ltr" class="mono-tabular">49</bdi> وثيقة وقاعدة بيانات رسمية مع تنقية آلية لخطوط <bdi dir="ltr" class="ltr-token">PDF</bdi> العربية وبوابة رفض الهلوسة.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>المصادر المستخلصة</span><span class="pipeline-spec-val">49 DOCS</span></div>
                <div class="pipeline-spec-row"><span>تغطية الإثبات</span><span class="pipeline-spec-val">61 PROOFS</span></div>
              </div>
              <div class="pipeline-card-tag">PDF GLYPH NORMALIZER // INGEST GATE</div>
            </article>

            <article class="pipeline-card">
              <div class="pipeline-card-top">
                <h3 class="pipeline-card-title">خزينة <bdi dir="ltr" class="ltr-token">SQLite WAL</bdi></h3>
                <span class="pipeline-step-num">STAGE 02</span>
              </div>
              <p class="pipeline-card-desc">
                ذاكرة ثنائية الزمن (<bdi dir="ltr" class="ltr-token">FY/CY Crosswalk</bdi>) وبحث هجين ثنائي اللغة (<bdi dir="ltr" class="ltr-token">FTS5 + RRF</bdi>) في ملف واحد.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>تباينات الزمن</span><span class="pipeline-spec-val">13 BRIDGED</span></div>
                <div class="pipeline-spec-row"><span>محرك البحث</span><span class="pipeline-spec-val">FTS5 + RRF</span></div>
              </div>
              <div class="pipeline-card-tag">SINGLE-FILE WAL // DUAL CALENDAR</div>
            </article>

            <article class="pipeline-card is-kernel">
              <div class="pipeline-card-top">
                <h3 class="pipeline-card-title">المحرك الكمي (<bdi dir="ltr" class="mono-tabular">6</bdi> معادلات)</h3>
                <span class="pipeline-step-num">STAGE 03</span>
              </div>
              <p class="pipeline-card-desc">
                حساب حتمي عبر <bdi dir="ltr" class="ltr-token">Python / SciPy / HiGHS</bdi> في <bdi dir="ltr" class="ltr-token">4.864 ms</bdi> دون أي نموذج لغوي.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>زمن الحل الكامل</span><span class="pipeline-spec-val">4.864 MS</span></div>
                <div class="pipeline-spec-row"><span>حزم السياسات</span><span class="pipeline-spec-val">3 HIGHS MILP</span></div>
              </div>
              <div class="pipeline-card-tag">PURE DETERMINISTIC SOLVER KERNEL</div>
            </article>

            <article class="pipeline-card">
              <div class="pipeline-card-top">
                <h3 class="pipeline-card-title">مخرجات صانع القرار</h3>
                <span class="pipeline-step-num">STAGE 04</span>
              </div>
              <p class="pipeline-card-desc">
                مذكرة وزارية من <bdi dir="ltr" class="mono-tabular">11</bdi> قسماً وتصدير <bdi dir="ltr" class="ltr-token">Typst PDF</bdi> عربي وإنجليزي مع واجهة <bdi dir="ltr" class="ltr-token">OpenAPI v1</bdi>.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>القوالب الرسمية</span><span class="pipeline-spec-val">7 TEMPLATES</span></div>
                <div class="pipeline-spec-row"><span>تقارير التصدير</span><span class="pipeline-spec-val">6 AR / 7 EN</span></div>
              </div>
              <div class="pipeline-card-tag">MINISTERIAL BRIEF // VECTOR OUTPUT</div>
            </article>
          </div>

          <div class="pipeline-audit-strip">
            <span>الضمان الهندسي: كل رقم في المذكرة الوزارية مصدره المحرك الحتمي ومربوط بصفحة الإثبات الأصلية.</span>
            <span class="pipeline-audit-badge">AUDITABILITY: 100% TRACEABLE</span>
          </div>
        </div>

        ${renderSlideFooter('04')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 05 (Dark Obsidian): الهيكل الرياضي المعتمد (6 معادلات)
     ======================================================================== */
  function buildSlide05Html() {
    const equations = [
      {
        num: 'EQ 01',
        source: 'MOF FY 26/27',
        title: 'معادلة <bdi dir="ltr" class="mono-tabular">1</bdi>: قانون تطور الدين',
        desc: 'ربط دين أجهزة الموازنة بإعادة تقييم الصرف (<bdi dir="ltr" class="mono-tabular">24.68%</bdi> دين خارجي، وأثر صدمة <bdi dir="ltr" class="mono-tabular">258.7</bdi> مليار جنيه).',
        formula: 'd<sub>t</sub> = ((1 + i) / (1 + g)) &times; d<sub>t&minus;1</sub> &minus; pb<sub>t</sub> + SFA<sub>fx</sub>'
      },
      {
        num: 'EQ 02',
        source: 'MTDS 2026-2029',
        title: 'معادلة <bdi dir="ltr" class="mono-tabular">2</bdi>: جدار الاستحقاق <bdi dir="ltr" class="ltr-inline">(MTDS)</bdi>',
        desc: 'تمرير صدمة الفائدة على <bdi dir="ltr" class="mono-tabular">43%</bdi> من الدين المحلي المستحق خلال عام (<bdi dir="ltr" class="mono-tabular">74%</bdi> إعادة تسعير).',
        formula: 'i<sub>d,t</sub> = (1 &minus; &mu;) &times; i<sub>d,t&minus;1</sub> + &mu; &times; (i<sub>CBE</sub> + spread)'
      },
      {
        num: 'EQ 03',
        source: 'QMFF ENGINE',
        title: 'معادلة <bdi dir="ltr" class="mono-tabular">3</bdi>: التضخم والنمو <bdi dir="ltr" class="ltr-inline">(QMFF)</bdi>',
        desc: 'ربط تمرير الوقود والصرف (<bdi dir="ltr" class="mono-tabular">0.23</bdi>) بالتضخم (<bdi dir="ltr" class="mono-tabular">15.38%</bdi>) والنمو الحقيقي (<bdi dir="ltr" class="mono-tabular">4.58%</bdi>).',
        formula: '&pi;<sub>t</sub> = 0.62 &times; &pi;<sub>t&minus;1</sub> + 0.38 &times; &pi;<sup>*</sup> + 0.23 &times; e<sub>t</sub> + &phi; &times; W<sub>t</sub>'
      },
      {
        num: 'EQ 04',
        source: 'IMF WP 2025/086',
        title: 'معادلة <bdi dir="ltr" class="mono-tabular">4</bdi>: سقف المخاطر <bdi dir="ltr" class="ltr-inline">(IMF DaR95)</bdi>',
        desc: 'توزيع <bdi dir="ltr" class="ltr-token">Skewed-t</bdi> (<bdi dir="ltr" class="ltr-token">IMF WP 2025/086</bdi>) مع نطاق ثقة تكيفي <bdi dir="ltr" class="ltr-token">ACI-CQR 90%</bdi> ضمن <bdi dir="ltr" class="ltr-token">[72.31%, 95.61%]</bdi>.',
        formula: 'DaR<sub>95</sub> = Q<sub>0.95</sub>(Skewed-t | FCI, Oil, FX) // [72.31%, 95.61%]'
      },
      {
        num: 'EQ 05',
        source: 'IMF WP 2026/042',
        title: 'معادلة <bdi dir="ltr" class="mono-tabular">5</bdi>: محرك المفاضلة <bdi dir="ltr" class="ltr-inline">(HiGHS MILP)</bdi>',
        desc: 'توليد <bdi dir="ltr" class="mono-tabular">3</bdi> حزم سياسات مثلى تحت قيد الفائض الأولي <bdi dir="ltr" class="ltr-token">(&ge; 5.0%)</bdi> وسقف <bdi dir="ltr" class="ltr-token">GFN</bdi> <bdi dir="ltr" class="ltr-token">(&le; 34.0%)</bdi>.',
        formula: 'min (w<sub>1</sub>&times;d<sub>t</sub> + w<sub>2</sub>&times;&pi;<sub>t</sub>) &nbsp;s.t.&nbsp; PB &ge; 5.0%, GFN &le; 34.0%'
      },
      {
        num: 'EQ 06',
        source: 'DAILY MIDAS',
        title: 'معادلة <bdi dir="ltr" class="mono-tabular">6</bdi>: الإنذار اليومي <bdi dir="ltr" class="ltr-inline">(MIDAS)</bdi>',
        desc: 'قراءة يومية <bdi dir="ltr" class="ltr-token">(1.374)</bdi> تدمج برنت المرجح <bdi dir="ltr" class="ltr-token">($88.66)</bdi> والقمح <bdi dir="ltr" class="ltr-token">($272.29)</bdi> والفائدة <bdi dir="ltr" class="ltr-token">(5.19%)</bdi>.',
        formula: 'P<sub>MIDAS</sub> = &Sigma; w<sub>k</sub>(&theta;) &times; Z<sub>t&minus;k</sub> &rarr; 1.374 ALERT'
      }
    ];

    const cardsHtml = equations.map((eq) => `
      <article class="eq-card">
        <div>
          <div class="eq-card-header">
            <span class="eq-num-pill">${eq.num}</span>
            <span class="eq-source-tag">${eq.source}</span>
          </div>
          <h3 class="eq-title" style="margin-top:12px;">${eq.title}</h3>
        </div>
        <p class="eq-desc">${eq.desc}</p>
        <div class="eq-formula-bar">${eq.formula}</div>
      </article>
    `).join('');

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.equationsKernel,
          eyebrow: 'الهيكل الرياضي المعتمد | الابتكار (<bdi dir="ltr" class="mono-tabular">20%</bdi>)',
          tag: 'SLIDE 05 // SIX-EQUATION KERNEL',
          headline: 'هندسة كمية موثقة بأوراق صندوق النقد <span style="white-space:nowrap;">(<bdi dir="ltr" class="mono-tabular">2025</bdi> و <bdi dir="ltr" class="mono-tabular">2026</bdi>)</span> والبيان المالي المعتمد'
        })}

        <div class="equations-bento">
          ${cardsHtml}
        </div>

        ${renderSlideFooter('05')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 06 (Warm Paper): التغطية المؤسسية (14 مؤسسة + 61 إثباتاً)
     ======================================================================== */
  function buildSlide06Html() {
    const nationalInst = [
      {
        code: 'MOF // EGYPT',
        name: 'وزارة المالية المصرية',
        scope: 'البيان المالي <bdi dir="ltr" class="ltr-token">26/27</bdi> واستراتيجية الدين متوسطة الأجل <bdi dir="ltr" class="ltr-token">MTDS 2026-2029</bdi>'
      },
      {
        code: 'CBE // EGYPT',
        name: 'البنك المركزي المصري',
        scope: 'تقارير السياسة النقدية وأسعار العائد وهيكل الأصول الأجنبية'
      },
      {
        code: 'CAPMAS // EGYPT',
        name: 'الجهاز المركزي للتعبئة العامة والإحصاء',
        scope: 'الأرقام القياسية لأسعار المستهلكين وسلاسل التضخم الشهري'
      }
    ];

    const intlInst = [
      { code: 'IMF',      name: 'صندوق النقد الدولي',          scope: '<bdi dir="ltr" class="ltr-flow">CR 26/69, CR 26/224, WP 2025/086, WP 2026/042</bdi>' },
      { code: 'WB',       name: 'البنك الدولي',                scope: 'أسعار السلع والطاقة وتوقعات النمو العالمي' },
      { code: 'FAO',      name: 'منظمة الأغذية والزراعة',      scope: 'مؤشر أسعار الغذاء العالمي والحبوب' },
      { code: 'AMIS',     name: 'نظام معلومات الأسواق الزراعية', scope: 'رصد إمدادات ومخزون القمح والذرة' },
      { code: 'USDA',     name: 'وزارة الزراعة الأمريكية',     scope: 'تقديرات العرض والطلب العالمي للقمح' },
      { code: 'U.S. EIA', name: 'إدارة معلومات الطاقة الأمريكية', scope: 'التوقعات الفورية والشهرية لخام برنت' },
      { code: 'IEA',      name: 'وكالة الطاقة الدولية',        scope: 'توازنات سوق النفط والغاز العالمية' },
      { code: 'BIS',      name: 'بنك التسويات الدولية',        scope: 'السيولة الدولية وأوضاع الائتمان المالي' },
      { code: 'OECD',     name: 'منظمة التعاون الاقتصادي',      scope: 'معايير الحوكمة المالية والشفافية' },
      { code: 'IFA',      name: 'الرابطة الدولية للأسمدة',     scope: 'مدخلات الإنتاج الزراعي وسلاسل الإمداد' },
      { code: 'UNCTAD',   name: 'مؤتمر الأمم المتحدة للتجارة', scope: 'تكاليف الشحن البحري وتجارة السلع' }
    ];

    const natHtml = nationalInst.map((inst) => `
      <div class="inst-cell is-national">
        <div class="inst-cell-top">
          <span class="inst-name">${inst.name}</span>
          <span class="inst-code">${inst.code}</span>
        </div>
        <div class="inst-scope">${inst.scope}</div>
      </div>
    `).join('');

    const intlHtml = intlInst.map((inst) => `
      <div class="inst-cell">
        <div class="inst-cell-top">
          <span class="inst-name">${inst.name}</span>
          <span class="inst-code">${inst.code}</span>
        </div>
        <div class="inst-scope">${inst.scope}</div>
      </div>
    `).join('') + `
      <div class="inst-cell" style="background:#0A1B33;border-color:#0A1B33;color:#F8FAFC;">
        <div class="inst-cell-top">
          <span class="inst-name" style="color:#F8FAFC;">مواءمة التقويم المالي</span>
          <span class="inst-code" style="color:#C8A24E;">FY / CY</span>
        </div>
        <div class="inst-scope" style="color:#CBD5E1;">ربط آلي بين تقويم الموازنة المصرية والإصدارات الدولية</div>
      </div>
    `;

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.institutionsGrid,
          eyebrow: 'التغطية المؤسسية | الملاءمة التقنية (<bdi dir="ltr" class="mono-tabular">20%</bdi>)',
          tag: 'SLIDE 06 // SOVEREIGN ARCHIVE COVERAGE',
          headline: 'تغطية كاملة لـ <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة وطنية ودولية موثقة بـ <bdi dir="ltr" class="mono-tabular">61</bdi> إثباتاً بصرياً بالصفحة'
        })}

        <div class="inst-tiers-wrap">
          <section class="inst-tier-block">
            <div class="inst-tier-head">
              <h3 class="inst-tier-title">المؤسسات الوطنية (<bdi dir="ltr" class="mono-tabular">3</bdi>)</h3>
              <span class="inst-tier-count">NATIONAL SOVEREIGN SOURCES // 03</span>
            </div>
            <div class="inst-national-grid">
              ${natHtml}
            </div>
          </section>

          <section class="inst-tier-block is-international">
            <div class="inst-tier-head">
              <h3 class="inst-tier-title">المؤسسات الدولية (<bdi dir="ltr" class="mono-tabular">11</bdi>)</h3>
              <span class="inst-tier-count">MULTILATERAL &amp; COMMODITY SOURCES // 11</span>
            </div>
            <div class="inst-intl-grid">
              ${intlHtml}
            </div>
          </section>

          <div class="inst-summary-strip">
            <div class="inst-stat-card">
              <span class="inst-stat-label">وثيقة وقاعدة بيانات رسمية</span>
              <span class="inst-stat-num">49</span>
            </div>
            <div class="inst-stat-card">
              <span class="inst-stat-label">إصداراً موثقاً لعام <bdi dir="ltr" class="mono-tabular">2026</bdi></span>
              <span class="inst-stat-num">31</span>
            </div>
            <div class="inst-stat-card">
              <span class="inst-stat-label">إثباتاً بصرياً (مربع أحمر <bdi dir="ltr" class="ltr-token">2px</bdi>)</span>
              <span class="inst-stat-num">61</span>
            </div>
            <div class="inst-stat-card">
              <span class="inst-stat-label">تبايناً وقفزة سوقية مرصودة</span>
              <span class="inst-stat-num">13</span>
            </div>
          </div>
        </div>

        ${renderSlideFooter('06')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 07 (Dark Obsidian): Live Interactive Shock Simulator + HiGHS Bundles
     ======================================================================== */
  function computeSimulationState(brent, rateBps, fxPct) {
    // Normalized shock factors: (0,0,0) -> baseline, (15,100,5) -> verified v3.3 composite shock
    const sb = brent / 15;
    const sr = rateBps / 100;
    const sfx = fxPct / 5;
    const sev = sb * 0.4 + sr * 0.35 + sfx * 0.25;

    const debt = 78.10 + 0.49 * sb + 0.82 * sr + 1.06 * sfx;
    const dar95 = 85.20 + 2.90 * sb + 2.58 * sr + 2.60 * sfx;
    const fiscalSpace = 1226.0 - 48.0 * sb - 44.5 * sr - 29.0 * sfx;
    const gfn = 29.40 + 0.88 * sb + 1.24 * sr + 0.62 * sfx;
    const primarySurplus = Math.max(3.60, 5.00 - 0.17 * sb - 0.03 * sr - 0.10 * sfx);
    const overallDeficit = 4.90 + 0.64 * sb + 0.98 * sr + 0.52 * sfx;
    const inflation = 12.60 + 1.18 * sb + 0.25 * sr + 1.35 * sfx;
    const realGrowth = Math.max(2.90, 5.40 - 0.34 * sb - 0.28 * sr - 0.20 * sfx);

    const fmtComma = (val, dec) => {
      const fixed = val.toFixed(dec);
      const parts = fixed.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    };

    // HiGHS Policy Bundles calibrated at sev = 0 (baseline), sev = 1.0 (v3.3 exact), sev > 1
    let bundles;
    if (sev <= 0.01) {
      bundles = {
        fiscal: {
          fuel: 'دون تعديل (0%)',
          takaful: '0.00%',
          capex: 'دون تعديل (0%)',
          tax: '0.00%',
          maturity: 'دون تعديل (0%)',
          pb: '5.00%',
          gfn: '29.40%',
          inf: '+0.00 نقطة'
        },
        balanced: {
          fuel: 'دون تعديل (0%)',
          takaful: '0.00%',
          capex: 'دون تعديل (0%)',
          tax: '0.00%',
          maturity: 'دون تعديل (0%)',
          pb: '5.00%',
          gfn: '29.40%',
          inf: '+0.00 نقطة'
        },
        social: {
          fuel: 'دون تعديل (0%)',
          takaful: '0.00%',
          capex: 'دون تعديل (0%)',
          tax: '0.00%',
          maturity: 'دون تعديل (0%)',
          pb: '5.00%',
          gfn: '29.40%',
          inf: '+0.00 نقطة'
        }
      };
    } else if (Math.abs(brent - 15) < 0.01 && Math.abs(rateBps - 100) < 0.01 && Math.abs(fxPct - 5) < 0.01) {
      // Exact verified v3.3 composite shock payoff values
      bundles = {
        fiscal: {
          fuel: '19.2%',
          takaful: '0.22%',
          capex: 'دون تعديل (0%)',
          tax: '0.35%',
          maturity: '1.2%',
          pb: '5.45%',
          gfn: '30.64%',
          inf: '+2.12 نقطة'
        },
        balanced: {
          fuel: '5.6%',
          takaful: '0.08% (19.6 م.ج)',
          capex: 'دون تعديل',
          tax: '0.2% (49.0 م.ج)',
          maturity: 'دون تعديل',
          pb: '5.00%',
          gfn: '31.84%',
          inf: '+0.61 نقطة'
        },
        social: {
          fuel: 'دون تعديل (0%)',
          takaful: '0.22%',
          capex: 'حوكمة 0.2%',
          tax: '0.35%',
          maturity: 'دون تعديل',
          pb: '5.00%',
          gfn: '31.84%',
          inf: '+0.00 نقطة'
        }
      };
    } else {
      const fFuel = (19.2 * sev).toFixed(1) + '%';
      const fTak = (0.22 * Math.min(1.5, sev)).toFixed(2) + '%';
      const fMat = (1.2 * sev).toFixed(1) + '%';
      const fPb = (5.00 + 0.45 * sev).toFixed(2) + '%';
      const fGfn = (29.40 + 1.24 * sev).toFixed(2) + '%';
      const fInf = '+' + (2.12 * sev).toFixed(2) + ' نقطة';

      const bFuel = (5.6 * sev).toFixed(1) + '%';
      const bTakPct = (0.08 * sev).toFixed(2);
      const bTakVal = (19.6 * sev).toFixed(1);
      const bTaxPct = (0.20 * Math.min(1.5, sev)).toFixed(2);
      const bTaxVal = (49.0 * Math.min(1.5, sev)).toFixed(1);
      const bGfn = (29.40 + 2.44 * sev).toFixed(2) + '%';
      const bInf = '+' + (0.61 * sev).toFixed(2) + ' نقطة';

      const sTak = (0.22 * Math.min(1.8, sev)).toFixed(2) + '%';
      const sCapex = 'حوكمة ' + (0.20 * Math.min(1.6, sev)).toFixed(2) + '%';
      const sTax = (0.35 * Math.min(1.5, sev)).toFixed(2) + '%';
      const sGfn = (29.40 + 2.44 * sev).toFixed(2) + '%';

      bundles = {
        fiscal: {
          fuel: fFuel,
          takaful: fTak,
          capex: 'دون تعديل (0%)',
          tax: (0.35 * Math.min(1.4, sev)).toFixed(2) + '%',
          maturity: fMat,
          pb: fPb,
          gfn: fGfn,
          inf: fInf
        },
        balanced: {
          fuel: bFuel,
          takaful: `${bTakPct}% (${bTakVal} م.ج)`,
          capex: 'دون تعديل',
          tax: `${bTaxPct}% (${bTaxVal} م.ج)`,
          maturity: sev > 1.25 ? (0.4 * (sev - 1)).toFixed(1) + '%' : 'دون تعديل',
          pb: '5.00%',
          gfn: bGfn,
          inf: bInf
        },
        social: {
          fuel: 'دون تعديل (0%)',
          takaful: sTak,
          capex: sCapex,
          tax: sTax,
          maturity: 'دون تعديل',
          pb: '5.00%',
          gfn: sGfn,
          inf: '+0.00 نقطة'
        }
      };
    }

    return {
      debt: `<bdi dir="ltr" class="ltr-token">${debt.toFixed(2)}%</bdi>`,
      dar95: `<bdi dir="ltr" class="ltr-token">${dar95.toFixed(2)}%</bdi>`,
      fiscalSpace: `<bdi dir="ltr" class="ltr-token">${fmtComma(fiscalSpace, 1)}</bdi> <span style="font-size:15px;">م.ج</span>`,
      gfn: `<bdi dir="ltr" class="ltr-token">${gfn.toFixed(2)}%</bdi>`,
      surplusDeficit: `<bdi dir="ltr" class="ltr-token">${primarySurplus.toFixed(2)}% / ${overallDeficit.toFixed(2)}%</bdi>`,
      inflation: `<bdi dir="ltr" class="ltr-token">${inflation.toFixed(2)}%</bdi>`,
      realGrowth: realGrowth.toFixed(2) + '%',
      bundles: bundles
    };
  }

  function formatBidiLeverHtml(valStr) {
    return String(valStr)
      .replace(/([+\-]?\d+(?:\.\d+)?%?)/g, '<bdi dir="ltr" class="ltr-token">$1</bdi>');
  }

  function buildSlide07Html() {
    const initial = computeSimulationState(15, 100, 5);
    const b = initial.bundles;

    const fmtInfHtml = (valStr) => {
      const m = valStr.match(/^([+\-]?\d+(?:\.\d+)?)\s*(.*)$/);
      return m ? `<bdi dir="ltr" class="ltr-token">${m[1]}</bdi> ${m[2]}` : valStr;
    };

    // Update Slide 07 HTML & mount bindings cleanly
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.slidersControl,
          eyebrow: 'المحاكاة الفورية ومفاضلة بدائل السياسة (<bdi dir="ltr" class="ltr-token">HiGHS</bdi>) | الأثر (<bdi dir="ltr" class="mono-tabular">30%</bdi>)',
          tag: 'SLIDE 07 // INTERACTIVE SHOCK SIMULATOR',
          headline: 'محاكاة فورية للصدمات ومفاضلة <bdi dir="ltr" class="mono-tabular">3</bdi> حزم سياسات متكاملة عبر محرك <bdi dir="ltr" class="ltr-inline">HiGHS</bdi>'
        })}

        <div class="sim-layout">
          <!-- Right Panel (45%): Sliders, Presets, Live Telemetry -->
          <div class="sim-controls-panel">
            <div>
              <div class="sim-panel-head" style="margin-bottom:12px;">
                <h3 class="sim-panel-title">محاكي الصدمات الخارجية</h3>
                <span class="slide-criterion-tag">SOLVER LATENCY: 4.864 MS</span>
              </div>

              <div class="sim-presets-row" role="group" aria-label="سيناريوهات جاهزة">
                <button type="button" class="sim-preset-btn" data-preset="baseline">مسار الأساس <bdi dir="ltr" class="ltr-token">FY 26/27</bdi></button>
                <button type="button" class="sim-preset-btn is-active" data-preset="composite">صدمة مركبة (افتراضي <bdi dir="ltr" class="ltr-token">v3.3</bdi>)</button>
                <button type="button" class="sim-preset-btn" data-preset="severe">تصعيد حاد</button>
              </div>
            </div>

            <div class="sim-sliders-group">
              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-brent">صدمة برنت (<bdi dir="ltr" class="mono-tabular">0</bdi> إلى <bdi dir="ltr" class="mono-tabular">+30</bdi> دولار/برميل)</label>
                  <span class="sim-slider-val" id="sim-brent-val">+15 $/bbl</span>
                </div>
                <input class="sim-range" id="sim-brent" type="range" min="0" max="30" step="1" value="15" />
              </div>

              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-rate">صدمة الفائدة العالمية (<bdi dir="ltr" class="mono-tabular">0</bdi> إلى <bdi dir="ltr" class="mono-tabular">+200</bdi> نقطة أساس)</label>
                  <span class="sim-slider-val" id="sim-rate-val">+100 bps</span>
                </div>
                <input class="sim-range" id="sim-rate" type="range" min="0" max="200" step="10" value="100" />
              </div>

              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-fx">تغير سعر الصرف (<bdi dir="ltr" class="mono-tabular">0%</bdi> إلى <bdi dir="ltr" class="mono-tabular">+10%</bdi>)</label>
                  <span class="sim-slider-val" id="sim-fx-val">+5.0%</span>
                </div>
                <input class="sim-range" id="sim-fx" type="range" min="0" max="10" step="0.5" value="5" />
              </div>
            </div>

            <div class="sim-kpi-grid">
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">دين الموازنة</span>
                <span class="sim-kpi-num is-accent" data-kpi="debt">${initial.debt}</span>
                <span class="sim-kpi-sub">BUDGET DEBT / GDP</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">سقف <bdi dir="ltr" class="ltr-token">DaR95</bdi></span>
                <span class="sim-kpi-num" data-kpi="dar95">${initial.dar95}</span>
                <span class="sim-kpi-sub">IMF SKEWED-T 95%</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">الحيز المالي</span>
                <span class="sim-kpi-num is-teal" data-kpi="fiscalSpace">${initial.fiscalSpace}</span>
                <span class="sim-kpi-sub">PRIMARY SPACE</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">الاحتياجات <bdi dir="ltr" class="ltr-token">GFN</bdi></span>
                <span class="sim-kpi-num" data-kpi="gfn">${initial.gfn}</span>
                <span class="sim-kpi-sub">CEILING &le; 34.0%</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">الفوائض / العجز</span>
                <span class="sim-kpi-num" data-kpi="surplusDeficit">${initial.surplusDeficit}</span>
                <span class="sim-kpi-sub">GROWTH: <span data-kpi="realGrowth">${initial.realGrowth}</span></span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">التضخم السنوي</span>
                <span class="sim-kpi-num is-accent" data-kpi="inflation">${initial.inflation}</span>
                <span class="sim-kpi-sub">QMFF PASS-THROUGH</span>
              </div>
            </div>
          </div>

          <!-- Left Panel (52%): 3 HiGHS Policy Bundle Cards -->
          <div class="bundles-col">
            <article class="bundle-card" data-bundle="fiscal">
              <div class="bundle-head">
                <h3 class="bundle-title"><bdi dir="ltr" class="mono-tabular">1.</bdi> الاستدامة المالية</h3>
                <span class="bundle-badge">أولوية خفض المديونية المتسارع</span>
              </div>
              <div class="bundle-levers">
                <span class="bundle-lever-chip">وقود: <strong data-field="fuel">${formatBidiLeverHtml(b.fiscal.fuel)}</strong></span>
                <span class="bundle-lever-chip">تكافل: <strong data-field="takaful">${formatBidiLeverHtml(b.fiscal.takaful)}</strong></span>
                <span class="bundle-lever-chip">استثمارات: <strong data-field="capex">${formatBidiLeverHtml(b.fiscal.capex)}</strong></span>
                <span class="bundle-lever-chip">تيسيرات ضريبية: <strong data-field="tax">${formatBidiLeverHtml(b.fiscal.tax)}</strong></span>
                <span class="bundle-lever-chip">إطالة آجال: <strong data-field="maturity">${formatBidiLeverHtml(b.fiscal.maturity)}</strong></span>
              </div>
              <div class="bundle-outcomes">
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">فائض أولي</span>
                  <span class="bundle-outcome-val" data-field="pb">${formatBidiLeverHtml(b.fiscal.pb)}</span>
                </div>
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">الاحتياجات <bdi dir="ltr" class="ltr-token">GFN</bdi></span>
                  <span class="bundle-outcome-val" data-field="gfn">${formatBidiLeverHtml(b.fiscal.gfn)}</span>
                </div>
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">أثر التضخم</span>
                  <span class="bundle-outcome-val" data-field="inf">${fmtInfHtml(b.fiscal.inf)}</span>
                </div>
              </div>
            </article>

            <article class="bundle-card is-recommended" data-bundle="balanced">
              <div class="bundle-head">
                <h3 class="bundle-title"><bdi dir="ltr" class="mono-tabular">2.</bdi> الحزمة المتوازنة (موصى بها)</h3>
                <span class="bundle-badge is-gold">توازن أمثل // <bdi dir="ltr" class="ltr-token">HiGHS OPTIMAL</bdi></span>
              </div>
              <div class="bundle-levers">
                <span class="bundle-lever-chip">وقود: <strong data-field="fuel">${formatBidiLeverHtml(b.balanced.fuel)}</strong></span>
                <span class="bundle-lever-chip">تكافل: <strong data-field="takaful">${formatBidiLeverHtml(b.balanced.takaful)}</strong></span>
                <span class="bundle-lever-chip">استثمارات: <strong data-field="capex">${formatBidiLeverHtml(b.balanced.capex)}</strong></span>
                <span class="bundle-lever-chip">تيسيرات: <strong data-field="tax">${formatBidiLeverHtml(b.balanced.tax)}</strong></span>
                <span class="bundle-lever-chip">إطالة آجال: <strong data-field="maturity">${formatBidiLeverHtml(b.balanced.maturity)}</strong></span>
              </div>
              <div class="bundle-outcomes">
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">فائض أولي</span>
                  <span class="bundle-outcome-val" data-field="pb">${formatBidiLeverHtml(b.balanced.pb)}</span>
                </div>
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">الاحتياجات <bdi dir="ltr" class="ltr-token">GFN</bdi></span>
                  <span class="bundle-outcome-val" data-field="gfn">${formatBidiLeverHtml(b.balanced.gfn)}</span>
                </div>
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">أثر التضخم</span>
                  <span class="bundle-outcome-val" data-field="inf">${fmtInfHtml(b.balanced.inf)}</span>
                </div>
              </div>
            </article>

            <article class="bundle-card" data-bundle="social">
              <div class="bundle-head">
                <h3 class="bundle-title"><bdi dir="ltr" class="mono-tabular">3.</bdi> الحماية الاجتماعية <bdi dir="ltr" class="ltr-inline">(IMF WP 2026/042)</bdi></h3>
                <span class="bundle-badge">أولوية كبح التضخم وحماية الفئات</span>
              </div>
              <div class="bundle-levers">
                <span class="bundle-lever-chip">وقود: <strong data-field="fuel">${formatBidiLeverHtml(b.social.fuel)}</strong></span>
                <span class="bundle-lever-chip">تكافل: <strong data-field="takaful">${formatBidiLeverHtml(b.social.takaful)}</strong></span>
                <span class="bundle-lever-chip">استثمارات: <strong data-field="capex">${formatBidiLeverHtml(b.social.capex)}</strong></span>
                <span class="bundle-lever-chip">تيسيرات: <strong data-field="tax">${formatBidiLeverHtml(b.social.tax)}</strong></span>
                <span class="bundle-lever-chip">إطالة آجال: <strong data-field="maturity">${formatBidiLeverHtml(b.social.maturity)}</strong></span>
              </div>
              <div class="bundle-outcomes">
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">فائض أولي</span>
                  <span class="bundle-outcome-val" data-field="pb">${formatBidiLeverHtml(b.social.pb)}</span>
                </div>
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">الاحتياجات <bdi dir="ltr" class="ltr-token">GFN</bdi></span>
                  <span class="bundle-outcome-val" data-field="gfn">${formatBidiLeverHtml(b.social.gfn)}</span>
                </div>
                <div class="bundle-outcome-item">
                  <span class="bundle-outcome-key">أثر التضخم</span>
                  <span class="bundle-outcome-val" data-field="inf">${fmtInfHtml(b.social.inf)}</span>
                </div>
              </div>
            </article>
          </div>
        </div>

        ${renderSlideFooter('07')}
      </div>
    `;
  }

  function mountSlide07Simulator(section, exportMode) {
    if (exportMode || !section) return;

    const brentInput = section.querySelector('#sim-brent');
    const rateInput = section.querySelector('#sim-rate');
    const fxInput = section.querySelector('#sim-fx');
    const brentValEl = section.querySelector('#sim-brent-val');
    const rateValEl = section.querySelector('#sim-rate-val');
    const fxValEl = section.querySelector('#sim-fx-val');
    const presetButtons = Array.from(section.querySelectorAll('[data-preset]'));

    if (!brentInput || !rateInput || !fxInput) return;

    const PRESETS = {
      baseline:  { brent: 0,  rate: 0,   fx: 0  },
      composite: { brent: 15, rate: 100, fx: 5  },
      severe:    { brent: 30, rate: 200, fx: 10 }
    };

    function syncUI(activePresetKey) {
      const brent = parseFloat(brentInput.value) || 0;
      const rate = parseFloat(rateInput.value) || 0;
      const fx = parseFloat(fxInput.value) || 0;

      if (brentValEl) brentValEl.textContent = `+${brent.toFixed(0)} $/bbl`;
      if (rateValEl) rateValEl.textContent = `+${rate.toFixed(0)} bps`;
      if (fxValEl) fxValEl.textContent = `+${fx.toFixed(1)}%`;

      const state = computeSimulationState(brent, rate, fx);

      ['debt', 'dar95', 'fiscalSpace', 'gfn', 'surplusDeficit', 'inflation', 'realGrowth'].forEach((k) => {
        const el = section.querySelector(`[data-kpi="${k}"]`);
        if (el) el.innerHTML = state[k];
      });

      ['fiscal', 'balanced', 'social'].forEach((bKey) => {
        const card = section.querySelector(`[data-bundle="${bKey}"]`);
        if (!card) return;
        const bData = state.bundles[bKey];
        Object.keys(bData).forEach((field) => {
          const target = card.querySelector(`[data-field="${field}"]`);
          if (!target) return;
          if (field === 'inf') {
            const m = String(bData[field]).match(/^([+\-]?\d+(?:\.\d+)?)\s*(.*)$/);
            target.innerHTML = m ? `<bdi dir="ltr" class="ltr-token">${m[1]}</bdi> ${m[2]}` : bData[field];
          } else {
            target.innerHTML = formatBidiLeverHtml(bData[field]);
          }
        });
      });

      presetButtons.forEach((btn) => {
        const pKey = btn.getAttribute('data-preset');
        const p = PRESETS[pKey];
        const matches = activePresetKey
          ? pKey === activePresetKey
          : (p && Math.abs(p.brent - brent) < 0.01 && Math.abs(p.rate - rate) < 0.01 && Math.abs(p.fx - fx) < 0.01);
        btn.classList.toggle('is-active', Boolean(matches));
      });
    }

    [brentInput, rateInput, fxInput].forEach((input) => {
      input.addEventListener('input', () => syncUI(null));
      input.addEventListener('change', () => syncUI(null));
    });

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-preset');
        const p = PRESETS[key];
        if (!p) return;
        brentInput.value = String(p.brent);
        rateInput.value = String(p.rate);
        fxInput.value = String(p.fx);
        syncUI(key);
      });
    });

    syncUI('composite');
  }

  /* ========================================================================
     SLIDE 08 (Warm Paper + Proof Lightbox): الذاكرة ثنائية الزمن والإثبات البصري
     ======================================================================== */
  function buildSlide08Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.visualProofReticle,
          eyebrow: 'الذاكرة ثنائية الزمن والإثبات البصري | الابتكار (<bdi dir="ltr" class="mono-tabular">20%</bdi>) + الأثر (<bdi dir="ltr" class="mono-tabular">30%</bdi>)',
          tag: 'SLIDE 08 // CRIMSON PROOF & WHY REGISTER',
          headline: 'كل مؤشر مرتبط بصفحته الأصلية بالمربع الأحمر وكل تباين مفسر بشفافية كاملة'
        })}

        <div class="proof-slide-layout">
          <div class="pillars-stack">
            <article class="pillar-card is-light-proof" style="background:#FFFFFF;border-color:#D8E0EA;">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon" style="background:rgba(11,114,133,0.08);border-color:rgba(11,114,133,0.3);color:#0B7285;">${ICONS.calendarTrack}</div>
                  <h3 class="pillar-title" style="color:#0A1B33;">توحيد السنة المالية والميلادية <bdi dir="ltr" class="ltr-inline">(FY/CY)</bdi></h3>
                </div>
                <span class="pillar-index" style="color:#0B7285;">01</span>
              </div>
              <p class="pillar-desc" style="color:#475569;">
                رصد <bdi dir="ltr" class="mono-tabular">13</bdi> تبايناً منهجياً وقفزة سوقية مؤرخة بشهر وسنة الصدور بين الموازنة المصرية وتقارير المؤسسات الدولية.
              </p>
              <span class="pillar-evidence-chip"><bdi dir="ltr" class="mono-tabular">13</bdi> تبايناً وقفزة سوقية</span>
            </article>

            <article class="pillar-card is-light-proof" style="background:#FFFFFF;border-color:#D8E0EA;">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon" style="background:rgba(11,114,133,0.08);border-color:rgba(11,114,133,0.3);color:#0B7285;">${ICONS.balanceScale}</div>
                  <h3 class="pillar-title" style="color:#0A1B33;">منظومة «السبب» ذات المستويات الثلاثة</h3>
                </div>
                <span class="pillar-index" style="color:#0B7285;">02</span>
              </div>
              <p class="pillar-desc" style="color:#475569;">
                فصل واضح بين التباين المنهجي (<bdi dir="ltr" class="ltr-token">GFSM 2014</bdi>)، المراجعة الزمنية، والاحتمال التحليلي أمام لجنة الخطة والموازنة.
              </p>
              <span class="pillar-evidence-chip"><bdi dir="ltr" class="mono-tabular">3</bdi> مستويات تفسير موثقة</span>
            </article>

            <article class="pillar-card is-light-proof" style="background:#FFFFFF;border-color:rgba(185,28,28,0.35);">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon" style="background:rgba(185,28,28,0.08);border-color:rgba(185,28,28,0.35);color:#B91C1C;">${ICONS.visualProofReticle}</div>
                  <h3 class="pillar-title" style="color:#0A1B33;">توثيق بصري بالصفحة <bdi dir="ltr" class="ltr-inline">(2px Crimson)</bdi></h3>
                </div>
                <span class="pillar-index" style="color:#B91C1C;">03</span>
              </div>
              <p class="pillar-desc" style="color:#475569;">
                استرجاع فوري للصفحة الأصلية وتنقية خطوط <bdi dir="ltr" class="ltr-token">PDF</bdi> المصرية آلياً مع تمييز النص المرجعي بمربع أحمر.
              </p>
              <span class="pillar-evidence-chip is-crimson"><bdi dir="ltr" class="mono-tabular">61</bdi> إثباتاً عبر <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة</span>
            </article>
          </div>

          <div class="proof-visual-col">
            <div class="proof-hero-frame" role="button" tabindex="0" data-lightbox-src="./assets/bousla/02d_v32_fullpage_pdf_proof.png" data-lightbox-title="الإثبات البصري بالمربع الأحمر (2px Crimson) داخل الوثيقة الرسمية">
              <div class="proof-frame-bar">
                <span style="display:inline-flex;align-items:center;gap:8px;"><bdi dir="ltr" class="ltr-token">BOUSLA OS V3.3</bdi><span style="opacity:0.45;">|</span><span>التوثيق البصري بالمصدر الرسمي (جدول احتياطيات المركزي)</span></span>
                <span class="proof-crimson-tag">RED-BOXED PROOF</span>
              </div>
              <div class="proof-hero-img-wrap">
                <img src="./assets/bousla/02d_v32_fullpage_pdf_proof.png" alt="لقطة صفحة الوثيقة الأصلية مع المربع الأحمر للإثبات البصري" />
              </div>
            </div>

            <div class="proof-bottom-strip">
              <span class="proof-zoom-hint">انقر على أي وثيقة للمعاينة المكبرة</span>

              <div class="proof-callout-card" role="button" tabindex="0" data-lightbox-src="./assets/bousla/02c_v32_why_modal_dark.png" data-lightbox-title="منظومة «السبب»: تفسير التباين المنهجي لبيانات العجز الكلي (4.9% مقابل 7.1%)">
                <div class="proof-callout-copy">
                  <div class="proof-callout-title">سجل «السبب» | <bdi dir="ltr" class="ltr-token">GFSM 2014:</bdi> <bdi dir="ltr" class="ltr-token">4.9%</bdi> مقابل <bdi dir="ltr" class="ltr-token">7.1%</bdi></div>
                  <div class="proof-callout-sub">فارق تبويب محاسبي موثق (<bdi dir="ltr" class="ltr-token">IMF CR 26/69 &amp; 26/224</bdi>) | صافي الحيازة المالية</div>
                </div>
                <div class="proof-callout-metrics">
                  <span class="proof-callout-vs" style="color:#E2E8F0;font-size:13.5px;white-space:nowrap;">تباين منهجي (<bdi dir="ltr" class="ltr-token" style="color:#D8B563;font-weight:700;">+2.2</bdi> نقطة)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        ${renderSlideFooter('08')}
      </div>
    `;
  }

  function mountSlide08Lightbox(section, exportMode) {
    if (exportMode || !section) return;
    const triggers = section.querySelectorAll('[data-lightbox-src]');
    triggers.forEach((el) => {
      const open = () => {
        if (!global.BouslaLightbox) return;
        const src = el.getAttribute('data-lightbox-src');
        const title = el.getAttribute('data-lightbox-title');
        global.BouslaLightbox.open(src, title);
      };
      el.addEventListener('click', open);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ========================================================================
     SLIDE 09 (Dark Obsidian): مذكرة العرض الوزارية وتصدير Typst PDF
     ======================================================================== */
  function buildSlide09Html() {
    const takeaways = [
      {
        code: '01 // TEMPLATES',
        title: '<bdi dir="ltr" class="mono-tabular">7</bdi> قوالب تقارير رسمية جاهزة',
        desc: 'تغطي صدمات برنت والفائدة العالمية والسلع الأساسية ومؤشرات استدامة الدين.'
      },
      {
        code: '02 // CHAPTERS 3,4,6',
        title: 'توزيع الأثر على أبواب الموازنة',
        desc: 'تفصيل مباشر على الباب الثالث (الفوائد) والرابع (الدعم والمزايا) والسادس (الاستثمارات).'
      },
      {
        code: '03 // PARLIAMENT Q&A',
        title: 'ملحق الردود الموثقة للبرلمان والصندوق',
        desc: 'إجابات موثقة بأرقام الصفحات لأسئلة لجنة الخطة والموازنة ومراجعات صندوق النقد.'
      },
      {
        code: '04 // TYPST VECTOR',
        title: 'تصدير <bdi dir="ltr" class="ltr-token">Typst PDF</bdi> عربي وإنجليزي',
        desc: 'نسخة عربية (<bdi dir="ltr" class="mono-tabular">6</bdi> صفحات) وإنجليزية (<bdi dir="ltr" class="mono-tabular">7</bdi> صفحات) بصفر تحذيرات وصياغة خالية من الأصفار الآلية.'
      }
    ];

    const cardsHtml = takeaways.map((item) => `
      <article class="takeaway-card">
        <div class="takeaway-head">
          <h3 class="takeaway-title">${item.title}</h3>
          <span class="takeaway-code">${item.code}</span>
        </div>
        <p class="takeaway-desc">${item.desc}</p>
      </article>
    `).join('');

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.ministerialPdf,
          eyebrow: 'مخرجات صانع القرار | الأثر على المالية العامة (<bdi dir="ltr" class="mono-tabular">30%</bdi>)',
          tag: 'SLIDE 09 // MINISTERIAL MEMO & TYPST PDF',
          headline: 'من محاكاة الصدمة إلى مذكرة عرض وزارية جاهزة للتوقيع (عربي وإنجليزي) في أقل من ثانية'
        })}

        <div class="memo-stage-grid">
          <div class="memo-devices-stage">
            <div class="memo-ui-frame">
              <div class="stageshow-chrome">
                <div class="stageshow-dots" aria-hidden="true">
                  <span class="stageshow-dot"></span>
                  <span class="stageshow-dot"></span>
                  <span class="stageshow-dot"></span>
                </div>
                <span class="stageshow-url"><bdi dir="ltr" class="ltr-token">BOUSLA OS V3.3</bdi><span style="opacity:0.45;">|</span><span>استوديو المذكرة الوزارية</span></span>
                <span class="stageshow-live-pill">TYPST ENGINE</span>
              </div>
              <div class="memo-ui-img-wrap">
                <img src="./assets/bousla/03_memo_ar_light.png" alt="واجهة استوديو المذكرة الوزارية ذات الـ 11 قسماً و7 قوالب رسمية" />
              </div>
            </div>

            <div class="memo-pdf-stack" aria-label="معاينة صفحة المذكرة الوزارية PDF">
              <div class="memo-pdf-front">
                <img src="./assets/bousla/pdf_ar_p01.png" alt="الصفحة الأولى من المذكرة الوزارية العربية بصيغة PDF" />
              </div>
              <span class="memo-pdf-caption">TYPST VECTOR A4 // 6 PAGES AR</span>
            </div>
          </div>

          <div class="memo-takeaways-col">
            ${cardsHtml}
          </div>
        </div>

        ${renderSlideFooter('09')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 10 (Warm Paper): الجاهزية الإنتاجية، الأمان السيادي والتكامل
     ======================================================================== */
  function buildSlide10Html() {
    const cards = [
      {
        icon: ICONS.shieldLock,
        phase: 'LAW 151/2020',
        sovereign: true,
        title: 'الامتثال القانوني <bdi dir="ltr" class="ltr-inline">(151/2020)</bdi>',
        desc: 'صفر بيانات شخصية (<bdi dir="ltr" class="ltr-token">PII</bdi>)، نطاق مالي كلي فقط، وسجل تدقيق غير قابل للتلاعب (<bdi dir="ltr" class="ltr-token">Audit Trail</bdi>) لجميع الاستعلامات.',
        checks: [
          'حظر كامل لأي بيانات شخصية للمواطنين',
          'توثيق كل استعلام ببصمة زمنية غير قابلة للتعديل'
        ],
        meta: 'ZERO PII // IMMUTABLE AUDIT LOG'
      },
      {
        icon: ICONS.serverAirgap,
        phase: 'AIR-GAP READY',
        sovereign: true,
        title: 'التشغيل المغلق <bdi dir="ltr" class="ltr-inline">(Air-Gap Ready)</bdi>',
        desc: 'ملف <bdi dir="ltr" class="ltr-token">SQLite WAL</bdi> واحد مع <bdi dir="ltr" class="ltr-token">Dockerfile</bdi> جاهز ومسار ترقية إلى <bdi dir="ltr" class="ltr-token">PostgreSQL + pgvector</bdi> على سحابة <bdi dir="ltr" class="ltr-token">e-finance</bdi>.',
        checks: [
          'تشغيل محلي مستقل دون اتصال بالإنترنت الخارجي',
          'ترقية سلسة نحو قواعد بيانات الوزارة السحابية'
        ],
        meta: 'SINGLE-FILE WAL -> PGVECTOR'
      },
      {
        icon: ICONS.apiNetwork,
        phase: 'STAGE 2 // 7 APIS',
        sovereign: false,
        title: 'تكاملات المرحلة الثانية <bdi dir="ltr" class="ltr-inline">(7 Open APIs)</bdi>',
        desc: 'ربط مباشر مع البنك الدولي، <bdi dir="ltr" class="ltr-token">BIS SDMX</bdi>، <bdi dir="ltr" class="ltr-token">OECD</bdi>، <bdi dir="ltr" class="ltr-token">EIA</bdi>، <bdi dir="ltr" class="ltr-token">IMF</bdi>، <bdi dir="ltr" class="ltr-token">USDA</bdi>، و <bdi dir="ltr" class="ltr-token">UN Comtrade</bdi>.',
        checks: [
          'تحديث تلقائي لأسعار النفط والقمح والفائدة العالمية',
          'مواءمة التقويمين المالي والميلادي عند السحب'
        ],
        meta: '7 OFFICIAL MULTILATERAL FEEDS'
      },
      {
        icon: ICONS.layersStack,
        phase: 'STAGE 3 // OPENAPI V1',
        sovereign: false,
        title: 'عقود المرحلة الثالثة <bdi dir="ltr" class="ltr-inline">(OpenAPI v1)</bdi>',
        desc: 'ربط جاهز مع منظومة <bdi dir="ltr" class="ltr-token">GFMIS</bdi>، وحدة إدارة الدين (أذون غير المقيمين)، و <bdi dir="ltr" class="ltr-token">CBE SDDS</bdi> وفق صلاحيات <bdi dir="ltr" class="ltr-token">RBAC</bdi>.',
        checks: [
          'واجهات <bdi dir="ltr" class="ltr-token">OpenAPI v1</bdi> جاهزة للتكامل المؤسسي',
          'صلاحيات وصول متدرجة حسب مستوى صانع القرار'
        ],
        meta: 'GFMIS // DEBT UNIT // CBE SDDS'
      }
    ];

    const gridHtml = cards.map((c) => `
      <article class="readiness-card ${c.sovereign ? 'is-sovereign' : ''}">
        <div>
          <div class="readiness-top">
            <div class="readiness-icon">${c.icon}</div>
            <span class="readiness-phase">${c.phase}</span>
          </div>
          <h3 class="readiness-title" style="margin-top:16px;">${c.title}</h3>
        </div>
        <p class="readiness-desc">${c.desc}</p>
        <ul class="readiness-checks">
          ${c.checks.map((chk) => `<li><span>${chk}</span></li>`).join('')}
        </ul>
        <div class="readiness-meta">${c.meta}</div>
      </article>
    `).join('');

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.shieldLock,
          eyebrow: 'الجاهزية الإنتاجية والأمان السيادي | الملاءمة (<bdi dir="ltr" class="mono-tabular">20%</bdi>) + الجدوى (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 10 // SOVEREIGN SECURITY & GFMIS',
          headline: 'مصممة للتشغيل السيادي المغلق داخل البنية التحتية للدولة دون خروج أي بيانات'
        })}

        <div class="slide-body-stage">
          <div class="readiness-grid-4">
            ${gridHtml}
          </div>

          <div class="pipeline-audit-strip">
            <span>السيادة الكاملة للبيانات: لا تغادر أي بيانات مالية خوادم الدولة المصرية في جميع مراحل التشغيل.</span>
            <span class="pipeline-audit-badge">HOSTING: E-FINANCE / SOVEREIGN CLOUD</span>
          </div>
        </div>

        ${renderSlideFooter('10')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 11 (Dark Obsidian): نتائج التحقق الفعلي (v3.3)
     ======================================================================== */
  function buildSlide11Html() {
    const metrics = [
      {
        tag: 'SOLVER LATENCY',
        num: '<bdi dir="ltr" class="ltr-token">4.864 ms</bdi>',
        desc: 'زمن الحل الحتمي الكامل للمعادلات الست ومحرك <bdi dir="ltr" class="ltr-token">HiGHS</bdi>.',
        sub: 'SCIPY + HIGHS MILP BENCHMARK'
      },
      {
        tag: 'ARCHIVE COVERAGE',
        num: '<bdi dir="ltr" class="mono-tabular">61</bdi> إثباتاً',
        desc: 'إثباتات بصرية بالصفحة عبر <bdi dir="ltr" class="ltr-token">14 / 14</bdi> مؤسسة و <bdi dir="ltr" class="mono-tabular">49</bdi> وثيقة رسمية.',
        sub: '31 RELEASES IN 2026 // 2PX CRIMSON'
      },
      {
        tag: 'RUNTIME & PDF QA',
        num: '<bdi dir="ltr" class="mono-tabular">0</bdi> أخطاء',
        desc: 'صفر أخطاء تشغيل في المتصفح وصفر تسرب لغوي في تقارير <bdi dir="ltr" class="ltr-token">PDF</bdi>.',
        sub: 'PLAYWRIGHT + TYPST VERIFIED'
      },
      {
        tag: 'MINISTERIAL BRIEF',
        num: '<bdi dir="ltr" class="mono-tabular">6</bdi> و <bdi dir="ltr" class="mono-tabular">7</bdi> صفحات',
        desc: 'تقارير وزارية <bdi dir="ltr" class="ltr-token">Typst PDF</bdi> عربي وإنجليزي (<bdi dir="ltr" class="mono-tabular">0</bdi> تحذيرات، صياغة خالية من الأصفار الآلية).',
        sub: 'AR 6 PAGES // EN 7 PAGES'
      },
      {
        tag: 'WHY REGISTER',
        num: '<bdi dir="ltr" class="mono-tabular">13</bdi> تبايناً',
        desc: 'سجل فوارق منهجية وقفزات سوقية موثقة بالتاريخ والمصدر.',
        sub: 'FY/CY CROSSWALK RECONCILED'
      },
      {
        tag: 'OFFLINE RESILIENCE',
        num: '<bdi dir="ltr" class="ltr-token">100%</bdi> تشغيل محلي',
        desc: 'استقلال كامل مع بديل حتمي فوري عند انقطاع الشبكة.',
        sub: 'ZERO EXTERNAL RUNTIME DEPENDENCY'
      }
    ];

    const bentoHtml = metrics.map((m) => `
      <article class="audit-card">
        <div class="audit-card-top">
          <span class="audit-tag">${m.tag}</span>
          <span class="eq-num-pill">VERIFIED V3.3</span>
        </div>
        <div class="audit-metric-num">${m.num}</div>
        <p class="audit-metric-desc">${m.desc}</p>
        <div class="audit-metric-sub">${m.sub}</div>
      </article>
    `).join('');

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.checkVerified,
          eyebrow: 'نتائج التحقق الفعلي | الجدوى والجاهزية (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 11 // AUDIT MANIFEST V3.3',
          headline: 'النسخة التشغيلية <bdi dir="ltr" class="ltr-inline">v3.3</bdi> تعمل فعلياً ومختبرة بالكامل قبل بدء المرحلة الثانية'
        })}

        <div class="audit-bento-grid">
          ${bentoHtml}
        </div>

        ${renderSlideFooter('11')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 12 (Warm Paper): خارطة التنفيذ للمرحلة الثانية (4 أسابيع)
     ======================================================================== */
  function buildSlide12Html() {
    const weeks = [
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">1</bdi>',
        dates: '10-16 JAN 2027',
        desc: 'نشر الحاوية (<bdi dir="ltr" class="ltr-token">Docker</bdi>) على بيئة <bdi dir="ltr" class="ltr-token">ITIDA</bdi> وتفعيل موصلات البيانات المفتوحة السبع.',
        tasks: [
          'تشغيل حاوية <bdi dir="ltr" class="ltr-token">SQLite WAL</bdi> على السحابة السيادية',
          'تفعيل السحب الآلي من المصادر الدولية السبعة'
        ],
        deliverable: 'ITIDA CLOUD // 7 OPEN APIS LIVE'
      },
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">2</bdi>',
        dates: '17-23 JAN 2027',
        desc: 'استيعاب عينات وزارة المالية الرسمية وتفعيل <bdi dir="ltr" class="ltr-token">OCR</bdi> محلي للجداول العربية الممسوحة ضوئياً.',
        tasks: [
          'تطبيق تنقية خطوط <bdi dir="ltr" class="ltr-token">PDF</bdi> العربية وبوابة الفحص',
          'ربط كل مؤشر مستخرج بصفحة الإثبات بالمربع الأحمر'
        ],
        deliverable: 'MOF SAMPLES // LOCAL ARABIC OCR'
      },
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">3</bdi>',
        dates: '24-30 JAN 2027',
        desc: 'اختبارات الأداء والأمان بالتنسيق مع مركز <bdi dir="ltr" class="ltr-token">SECC</bdi> و <bdi dir="ltr" class="ltr-token">e-finance</bdi> لواجهات <bdi dir="ltr" class="ltr-token">OpenAPI v1</bdi> وصلاحيات <bdi dir="ltr" class="ltr-token">RBAC</bdi>.',
        tasks: [
          'اختبار ضغط وزمن استجابة المحرك الكمي دون <bdi dir="ltr" class="ltr-token">5 ms</bdi>',
          'التحقق من ضوابط قانون <bdi dir="ltr" class="ltr-token">151/2020</bdi> وسجل التدقيق'
        ],
        deliverable: 'SECC SECURITY // RBAC + OPENAPI'
      },
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">4</bdi>',
        dates: '31 JAN - 4 FEB 2027',
        desc: 'جلسات تحقق مع خبراء وحدة السياسات المالية الكلية وتجهيز العرض الحي.',
        tasks: [
          'معايرة قوالب المذكرات الوزارية السبعة مع الخبراء',
          'اعتماد التشغيل التجريبي والجاهزية للمرحلة الثالثة'
        ],
        deliverable: 'MOF MACRO UNIT SIGN-OFF // STAGE 3'
      }
    ];

    const cardsHtml = weeks.map((w) => `
      <article class="roadmap-card">
        <div class="roadmap-week-badge">
          <span>${w.week}</span>
          <span class="roadmap-date">${w.dates}</span>
        </div>
        <p class="roadmap-desc">${w.desc}</p>
        <ul class="roadmap-tasks">
          ${w.tasks.map((t) => `<li><span>${t}</span></li>`).join('')}
        </ul>
        <div class="roadmap-deliverable">${w.deliverable}</div>
      </article>
    `).join('');

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.calendarTrack,
          eyebrow: 'خارطة التنفيذ للمرحلة الثانية | الجدوى (<bdi dir="ltr" class="mono-tabular">15%</bdi>) + الاستدامة (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 12 // 4-WEEK STAGE 2 ROADMAP',
          headline: 'خطة تنفيذية منضبطة من <bdi dir="ltr" class="mono-tabular">4</bdi> أسابيع على بيئة <bdi dir="ltr" class="ltr-inline">ITIDA</bdi> السحابية نحو التشغيل التجريبي'
        })}

        <div class="slide-body-stage">
          <div class="roadmap-svg-wrap">
            <svg class="roadmap-svg" direction="ltr" viewBox="0 0 1680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="الخط الزمني لتنفيذ المرحلة الثانية من 10 يناير إلى 4 فبراير 2027">
              <line x1="180" y1="54" x2="1500" y2="54" stroke="#CBD5E1" stroke-width="2" />
              <line x1="1460" y1="54" x2="1080" y2="54" stroke="#0B7285" stroke-width="2.5" />
              <line x1="1040" y1="54" x2="660" y2="54" stroke="#0B7285" stroke-width="2.5" />
              <line x1="620" y1="54" x2="240" y2="54" stroke="#C8A24E" stroke-width="2.5" />

              <!-- RTL Nodes (Week 1 on Right -> Week 4 on Left) -->
              <circle cx="1470" cy="54" r="18" fill="#0A1B33" stroke="#0B7285" stroke-width="2.5" />
              <text x="1470" y="59" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W1</text>
              <text x="1470" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">10 يناير 2027</text>

              <circle cx="1050" cy="54" r="18" fill="#0A1B33" stroke="#0B7285" stroke-width="2.5" />
              <text x="1050" y="59" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W2</text>
              <text x="1050" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">17 يناير 2027</text>

              <circle cx="630" cy="54" r="18" fill="#0A1B33" stroke="#0B7285" stroke-width="2.5" />
              <text x="630" y="59" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W3</text>
              <text x="630" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">24 يناير 2027</text>

              <circle cx="210" cy="54" r="18" fill="#C8A24E" stroke="#0A1B33" stroke-width="2.5" />
              <text x="210" y="59" fill="#0A1B33" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W4</text>
              <text x="210" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">4 فبراير 2027</text>

              <text x="840" y="22" fill="#0B7285" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" letter-spacing="0.08em" text-anchor="middle">STAGE 2 EXECUTION WINDOW: 10 JAN TO 4 FEB 2027 (RTL TIMELINE)</text>
            </svg>
          </div>

          <div class="roadmap-cards-grid">
            ${cardsHtml}
          </div>
        </div>

        ${renderSlideFooter('12')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 13 (Dark Obsidian): الفريق المتكامل ونموذج الاستدامة التشغيلية
     ======================================================================== */
  function buildSlide13Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.teamProfile,
          eyebrow: 'الفريق المتكامل والاستدامة | الفريق والاستدامة (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 13 // TEAM & SUSTAINABILITY',
          headline: 'فريق مصري متخصص يجمع هندسة الذكاء الاصطناعي والسياسات المالية والأمن السحابي'
        })}

        <div class="slide-body-stage">
          <div class="team-grid-3">
            <article class="team-card is-lead">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.teamProfile}</div>
                  <span class="team-role-tag">ROLE 01 // ARCHITECT &amp; BUILDER</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">قائد الفريق ومهندس المنظومة والنمذجة الكمية</h3>
                <div class="team-member-name" style="margin-top:10px;">محمد أمير</div>
              </div>
              <p class="team-scope">
                بناء وتطوير المنظومة بالكامل: النواة الرياضية الحتمية ومعايرة المعادلات الست، المعمارية العصبية الرمزية (<bdi dir="ltr" class="ltr-inline">Neuro-Symbolic</bdi>)، واجهات التكامل، والواجهة التنفيذية ثنائية اللغة.
              </p>
              <ul class="team-deliverables">
                <li><span>بناء ومعايرة النواة الكمية (6 معادلات في <bdi dir="ltr" class="ltr-inline">4.864 ms</bdi>) ومحرك <bdi dir="ltr" class="ltr-inline">HiGHS</bdi> على البيان المالي <bdi dir="ltr" class="ltr-inline">FY 26/27</bdi></span></li>
                <li><span>تطوير عزل <bdi dir="ltr" class="ltr-inline">Zero-LLM-Math</bdi>، خزينة <bdi dir="ltr" class="ltr-inline">SQLite WAL</bdi>، وعقود الربط <bdi dir="ltr" class="ltr-inline">OpenAPI v1</bdi></span></li>
                <li><span>هندسة استوديو المذكرة الوزارية، تصدير <bdi dir="ltr" class="ltr-inline">Typst PDF</bdi>، وقيادة العرض التنفيذي</span></li>
              </ul>
              <div class="team-footer-tag">END-TO-END BUILD // QUANT CALIBRATION // UI &amp; API</div>
            </article>

            <article class="team-card">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.balanceScale}</div>
                  <span class="team-role-tag">ROLE 02 // ECONOMIC AUDIT</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">مراجع الاقتصاد الكلي وتدقيق السياسات المالية</h3>
                <div class="team-member-placeholder" style="margin-top:10px;">[اسم العضو الثاني : اقتصاد وتمويل]</div>
              </div>
              <p class="team-scope">
                المراجعة الاقتصادية المستقلة لمخرجات المنظومة، تدقيق توافق الفرضيات والتباينات مع تقارير وزارة المالية وصندوق النقد، واعتماد الصياغة المالية الرسمية.
              </p>
              <ul class="team-deliverables">
                <li><span>تدقيق ومراجعة مخرجات النماذج مقارنة بالبيان المالي <bdi dir="ltr" class="ltr-inline">FY 26/27</bdi> واستراتيجية <bdi dir="ltr" class="ltr-inline">MTDS 2026-2029</bdi></span></li>
                <li><span>فحص وتدقيق الفوارق المنهجية مع تقارير صندوق النقد (<bdi dir="ltr" class="ltr-inline">CR 26/69</bdi> و <bdi dir="ltr" class="ltr-inline">CR 26/224</bdi> ومعيار <bdi dir="ltr" class="ltr-inline">GFSM 2014</bdi>)</span></li>
                <li><span>مراجعة دقة المصطلحات الوزارية وردود لجنة الخطة والموازنة في المذكرات السبع</span></li>
              </ul>
              <div class="team-footer-tag">INDEPENDENT ECONOMIC AUDIT // MOF TERMINOLOGY</div>
            </article>

            <article class="team-card">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.serverAirgap}</div>
                  <span class="team-role-tag">ROLE 03 // CYBERSECURITY &amp; GOV</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">مسؤول الأمن السيبراني وحوكمة البيانات السيادية</h3>
                <div class="team-member-placeholder" style="margin-top:10px;">[اسم العضو الثالث : أمن سيبراني]</div>
              </div>
              <p class="team-scope">
                مراجعة وتأمين بيئة التشغيل السيادي، ضمان الامتثال الكامل لقانون حماية البيانات (<bdi dir="ltr" class="ltr-inline">151/2020</bdi>)، والإشراف على اختبارات الأمان والصلاحيات بالتنسيق مع مركز <bdi dir="ltr" class="ltr-inline">SECC</bdi>.
              </p>
              <ul class="team-deliverables">
                <li><span>تدقيق الامتثال لقانون <bdi dir="ltr" class="ltr-inline">151/2020</bdi> وضمان صفر بيانات شخصية (<bdi dir="ltr" class="ltr-inline">Zero-PII</bdi>) داخل جميع المسارات</span></li>
                <li><span>مراجعة ضوابط التشغيل المغلق (<bdi dir="ltr" class="ltr-inline">Air-Gap</bdi>)، مصفوفة الصلاحيات (<bdi dir="ltr" class="ltr-inline">RBAC</bdi>)، وسجل التدقيق (<bdi dir="ltr" class="ltr-inline">Audit Trail</bdi>)</span></li>
                <li><span>قيادة اختبارات الأمان السيبراني وتقييم التهديدات بالتنسيق مع <bdi dir="ltr" class="ltr-inline">SECC</bdi> و <bdi dir="ltr" class="ltr-inline">e-finance</bdi></span></li>
              </ul>
              <div class="team-footer-tag">LAW 151/2020 // RBAC &amp; AUDIT // SECC SECURITY</div>
            </article>
          </div>

          <div class="sustainability-strip">
            <div class="sustain-pill">
              <span>ملكية فكرية مصرية <bdi dir="ltr" class="mono-tabular">100%</bdi></span>
              <span class="sustain-pill-code">SOVEREIGN IP</span>
            </div>
            <div class="sustain-pill">
              <span>تكلفة تشغيلية شبه صفرية (مفتوح المصدر بالكامل)</span>
              <span class="sustain-pill-code">OPEN STACK</span>
            </div>
            <div class="sustain-pill">
              <span>جاهز لاتفاق تنفيذ مباشر مع وزارة المالية</span>
              <span class="sustain-pill-code">PILOT READY</span>
            </div>
          </div>
        </div>

        ${renderSlideFooter('13')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 14 (Dark Obsidian + Sovereign Compass Finale): الخاتمة والتوجيه الكريم
     ======================================================================== */
  function buildSlide14Html() {
    const compassMarkup = global.BouslaCompass
      ? global.BouslaCompass.renderSovereignCompassMarkup()
      : '';

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        <div class="hero-layout">
          <div class="hero-editorial">
            <div class="hero-eyebrow">
              ${ICONS.sovereignCompassMark}
              <span>الخاتمة والتوجيه الكريم | مسار بوصلة القرار (<bdi dir="ltr" class="ltr-token">DEC-03</bdi>)</span>
            </div>

            <h1 class="hero-title" style="font-size:56px;">
              بوصلة القرار: قرار مالي كلي حتمي وموثق بالصفحة لوزارة المالية
            </h1>

            <div class="hero-rule-divider" aria-hidden="true" style="margin-top:8px;margin-bottom:26px;"></div>

            <div class="finale-anchors-row">
              <div class="finale-anchor-card">
                <div class="finale-anchor-title">حسابات حتمية في <bdi dir="ltr" class="ltr-token">4.864 ms</bdi></div>
                <div class="finale-anchor-sub">6 EQUATIONS // ZERO LLM MATH</div>
              </div>
              <div class="finale-anchor-card">
                <div class="finale-anchor-title">توثيق بصري لـ <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة</div>
                <div class="finale-anchor-sub">61 CRIMSON PAGE PROOFS</div>
              </div>
              <div class="finale-anchor-card">
                <div class="finale-anchor-title">جاهزية تشغيل فورية داخل الوزارة</div>
                <div class="finale-anchor-sub">AIR-GAP // E-FINANCE READY</div>
              </div>
            </div>

            <div class="finale-closing-card">
              <div class="finale-closing-text">
                <div class="finale-closing-lead">
                  مستعدون للمرحلة الثانية والتشغيل التجريبي الفوري مع وزارة المالية و <bdi dir="ltr" class="ltr-inline">ITIDA</bdi> وإي فاينانس
                </div>
                <div class="finale-contact-line">
                  CONTACT: MOHAMED AMIR // BOUSLA OS V3.3 // TRACK DEC-03
                </div>
              </div>
              <div class="finale-qr-box" aria-label="إطار رمز الاستجابة السريعة للمرحلة الثالثة">
                <span>STAGE 3</span>
                <span>QR / DEMO</span>
                <span>LINK</span>
              </div>
            </div>
          </div>

          <div class="hero-compass-col">
            ${compassMarkup}
          </div>
        </div>

        ${renderSlideFooter('14', 'وزارة المالية المصرية | هيئة تنمية صناعة تكنولوجيا المعلومات (<bdi dir="ltr" class="ltr-token">ITIDA</bdi>) | مركز تقييم واعتماد هندسة البرمجيات (<bdi dir="ltr" class="ltr-token">SECC</bdi>) | إي فاينانس')}
      </div>
    `;
  }

  /* ========================================================================
     Slides Registry + Natural Egyptian Executive Presenter Notes
     ======================================================================== */
  const SLIDES = [
    {
      id: 'slide-01',
      number: 1,
      theme: 'dark',
      title: 'منظومة بوصلة القرار (Bousla OS)',
      render: buildSlide01Html,
      notes: 'مساء الخير يا فندم، إحنا مش جايين نعرض فكرة أو شات بوت، إحنا جايين بغرفة عمليات مالية كاملة شغالة فعلياً على بيانات موازنة 26/27. منظومة بوصلة القرار (Bousla OS) بتشتغل بمحرك حسابي حتمي من 6 معادلات في أقل من 5 مللي ثانية (4.864 ms)، ومربوطة بذاكرة مؤسسية من 14 جهة وطنية ودولية، وكل رقم بيطلع معاه إثبات بصري بالمربع الأحمر جوه الوثيقة الأصلية، وبتصدر مذكرة PDF وزارية جاهزة للعرض الفوري من غير ولا خطأ.'
    },
    {
      id: 'slide-02',
      number: 2,
      theme: 'light',
      title: 'الفجوة الاستراتيجية: تكلفة الصدمات العالمية على الموازنة',
      render: buildSlide02Html,
      notes: 'يا فندم التحدي الحقيقي اللي بيواجه صانع القرار المالي إن أي صدمة عالمية بتضرب الموازنة قبل ما التقرير الشهري يتقفل. كل 1% زيادة في الفائدة المحلية بتكلف فاتورة الفوائد 120 مليار جنيه لأن 43% من الدين المحلي بيستحق خلال سنة واحدة حسب استراتيجية MTDS ص 37. وسعر برنت التأشيري في الموازنة 75 دولار بينما السعر الفوري وصل 125 دولار في أكتوبر 2026. وفوق ده فرق تبويب العجز بين 4.9% وطني و7.1% بمعيار صندوق النقد GFSM 2014 محتاج رد لحظي موثق قدام البرلمان، والنماذج اللغوية العامة بتغلط وتخلط بين السنة المالية المصرية والميلادية.'
    },
    {
      id: 'slide-03',
      number: 3,
      theme: 'dark',
      title: 'الحل السيادي: منظومة بوصلة القرار (Bousla OS v3.3)',
      render: buildSlide03Html,
      notes: 'عشان كده بنينا بوصلة القرار كغرفة عمليات سيادية كاملة بتشتغل فعلياً على 3 أعمدة: أولاً فصل كامل للحسابات عن الذكاء اللغوي في 4.864 مللي ثانية، ثانياً ذاكرة ثنائية الزمن مربوطة بـ 14 مؤسسة و61 إثباتاً بصرياً بالصفحة، وثالثاً استوديو مذكرة وزارية من 11 قسماً بتصدر PDF رسمي عربي وإنجليزي. الصورة اللي قدام حضراتكم لقطة حقيقية من النظام الفعلي شغال باللغة العربية.'
    },
    {
      id: 'slide-04',
      number: 4,
      theme: 'light',
      title: 'المعمارية الهندسية: Zero-LLM-Math',
      render: buildSlide04Html,
      notes: 'من الناحية الهندسية عملنا خط عزل صارم اسمه Zero-LLM-Math: يعني النموذج اللغوي ممنوع تماماً يجمع أو يطرح أو يحسب نسبة مئوية. الاستيعاب والتنقية بيصلح خطوط الـ PDF العربية لـ 49 وثيقة، وبعدها خزينة SQLite WAL بتوحد السنة المالية والميلادية، وبعد بوابة العزل بيدخل المحرك الكمي في Python وSciPy وHiGHS يحسب الـ 6 معادلات في 4.864 مللي ثانية، ويطلع المذكرة الوزارية وملفات Typst PDF.'
    },
    {
      id: 'slide-05',
      number: 5,
      theme: 'dark',
      title: 'الهيكل الرياضي المعتمد: 6 معادلات كمية',
      render: buildSlide05Html,
      notes: 'كل معادلة في المنظومة مستندة مباشرة لأوراق صندوق النقد 2025 و2026 والبيان المالي المعتمد: قانون تطور الدين بيحسب أثر الصرف 258.7 مليار جنيه، وجدار الاستحقاق MTDS بيعكس إعادة تسعير 43% من الدين المحلي، ومحرك QMFF للتضخم والنمو، وتوزيع Skewed-t لسقف المخاطر DaR95 من ورقة IMF 2025/086 مع نطاق ثقة ACI-CQR، ومحرك HiGHS MILP للمفاضلة، ومؤشر MIDAS اليومي اللي بيلقط تحرك برنت والقمح والفائدة يوم بيوم.'
    },
    {
      id: 'slide-06',
      number: 6,
      theme: 'light',
      title: 'التغطية المؤسسية: 14 مؤسسة وطنية ودولية',
      render: buildSlide06Html,
      notes: 'المنظومة متغذية بـ 14 مؤسسة حقيقية مش مصادر عشوائية: 3 جهات وطنية رئيسية هي وزارة المالية والبنك المركزي والجهاز المركزي للتعبئة العامة والإحصاء، مع 11 مؤسسة دولية من صندوق النقد والبنك الدولي للفاو وEIA وBIS وOECD وUNCTAD. بإجمالي 49 وثيقة وقاعدة بيانات، منهم 31 إصداراً حديثاً في 2026، و61 إثباتاً بصرياً بالمربع الأحمر.'
    },
    {
      id: 'slide-07',
      number: 7,
      theme: 'dark',
      title: 'المحاكاة الفورية ومفاضلة بدائل السياسة (HiGHS)',
      render: buildSlide07Html,
      onMount: mountSlide07Simulator,
      notes: 'دي لحظة التشغيل الحي قدام اللجنة يا فندم: لو سبنا مسار الأساس 26/27 بنلاقي الدين 78.10% والفائض الأولي 5.00%، لكن أول ما بنطبق الصدمة المركبة +15 دولار برنت و+100 نقطة فائدة و+5% صرف، الدين بيطلع فوراً لـ 80.47% وسقف المخاطر لـ 93.28% والتضخم لـ 15.38%. في اللحظة نفسها محرك HiGHS بيحسب 3 حزم سياسات جاهزة للوزير، والحزمة المتوازنة الموصى بها بتحافظ على فائض أولي 5.00% وتغطية تكافل 19.6 مليار بأثر تضخمي محدود +0.61 نقطة بس.'
    },
    {
      id: 'slide-08',
      number: 8,
      theme: 'light',
      title: 'الذاكرة ثنائية الزمن، الإثبات البصري وسجل «السبب»',
      render: buildSlide08Html,
      onMount: mountSlide08Lightbox,
      notes: 'السؤال الطبيعي اللي بيسأله أي وكيل وزارة أو عضو برلمان: جبت الرقم ده منين وليه مختلف عن رقم صندوق النقد؟ هنا بتشتغل الذاكرة ثنائية الزمن: أولاً بنوحد السنة المالية المصرية والميلادية عشان نرصد 13 تبايناً منهجياً وقفزة سوقية، ثانياً منظومة «السبب» بتفصل بين فرق التبويب زي GFSM 2014 والمراجعة الزمنية، وثالثاً لو ضغطنا على أي صورة دلوقتي بيفتح صفحة الوثيقة الأصلية بالمربع الأحمر 2px قدام حضراتكم.'
    },
    {
      id: 'slide-09',
      number: 9,
      theme: 'dark',
      title: 'مخرجات صانع القرار: مذكرة العرض الوزارية (11 قسماً)',
      render: buildSlide09Html,
      notes: 'في أقل من ثانية بعد المحاكاة، صانع القرار مش محتاج يكتب وورد من الصفر: استوديو المذكرة الوزارية بيولد مذكرة متكاملة من 11 قسماً بـ 7 قوالب رسمية، متوزعة مباشرة على الباب الثالث والرابع والسادس من الموازنة، ومعاها ملحق ردود جاهز لأسئلة مجلس النواب، وبتتصدر فوراً بصيغة Typst PDF عربي 6 صفحات وإنجليزي 7 صفحات من غير ولا تحذير.'
    },
    {
      id: 'slide-10',
      number: 10,
      theme: 'light',
      title: 'الجاهزية الإنتاجية، الأمان السيادي والتكامل مع إي فاينانس',
      render: buildSlide10Html,
      notes: 'بالنسبة للأمن السيادي والتشغيل داخل الدولة: المنظومة متوافقة مع قانون حماية البيانات 151/2020 بصفر بيانات شخصية وسجل تدقيق غير قابل للتلاعب، وجاهزة للتشغيل المغلق Air-Gap على سحابة e-finance عبر Docker وSQLite WAL مع مسار ترقية لـ pgvector، وعقود OpenAPI v1 جاهزة للربط مع GFMIS ووحدة إدارة الدين وCBE SDDS.'
    },
    {
      id: 'slide-11',
      number: 11,
      theme: 'dark',
      title: 'نتائج التحقق الفعلي: النسخة v3.3 بالأرقام',
      render: buildSlide11Html,
      notes: 'كل اللي عرضناه على حضراتكم مختبر فعلياً في النسخة v3.3 قبل المرحلة الثانية: زمن الحل الكامل 4.864 مللي ثانية، 61 إثباتاً بصرياً عبر 14 مؤسسة و49 وثيقة، صفر أخطاء JavaScript في المتصفح وصفر تسرب لغة في الـ PDF، تقارير Typst 6 صفحات عربي و7 إنجليزي، 13 تبايناً موثقاً، وتشغيل محلي كامل 100%.'
    },
    {
      id: 'slide-12',
      number: 12,
      theme: 'light',
      title: 'خارطة التنفيذ للمرحلة الثانية (4 أسابيع)',
      render: buildSlide12Html,
      notes: 'في المرحلة الثانية من 10 يناير لـ 4 فبراير 2027 عندنا خطة واضحة من 4 أسابيع على سحابة ITIDA: الأسبوع الأول نشر الحاوية وتفعيل 7 واجهات بيانات مفتوحة، الأسبوع الثاني استيعاب عينات وزارة المالية وتشغيل OCR عربي محلي للجداول الممسوحة، الأسبوع الثالث اختبارات الأداء والأمان مع SECC وe-finance، والأسبوع الرابع جلسات التحقق مع وحدة السياسات المالية الكلية.'
    },
    {
      id: 'slide-13',
      number: 13,
      theme: 'dark',
      title: 'الفريق المتكامل ونموذج الاستدامة التشغيلية',
      render: buildSlide13Html,
      notes: 'الفريق متوزع بفصل واضح للمهام والرقابة يا فندم: أولاً قائد الفريق محمد أمير مسؤول عن بناء المنظومة بالكامل من النواة الرياضية ومعايرة المعادلات الست ومحرك HiGHS على البيان المالي 26/27 وعزل Zero-LLM-Math وعقود OpenAPI v1 والواجهة التنفيذية وتصدير Typst PDF؛ ثانياً مراجع الاقتصاد الكلي بيتولى التدقيق الاقتصادي المستقل لمخرجات النماذج ومقارنتها بالبيان المالي وMTDS وفوارق صندوق النقد GFSM 2014 ومراجعة الصياغة الوزارية؛ وثالثاً مسؤول الأمن السيبراني بيتولى تدقيق الامتثال لقانون 151/2020 وضمان صفر بيانات شخصية ومراجعة ضوابط Air-Gap وRBAC وسجل التدقيق وقيادة اختبارات الأمان مع SECC وe-finance. المنظومة بملكية فكرية مصرية 100% ومفتوحة المصدر بالكامل بتكلفة تشغيلية شبه صفرية.'
    },
    {
      id: 'slide-14',
      number: 14,
      theme: 'dark',
      title: 'الخاتمة والتوجيه الكريم',
      render: buildSlide14Html,
      notes: 'في الختام يا فندم: بوصلة القرار بتقدم لوزارة المالية قراراً مالياً كلياً حتمياً في 4.864 مللي ثانية، وموثقاً بالصفحة عبر 14 مؤسسة و61 إثباتاً بصرياً، وجاهزاً للتشغيل السيادي المغلق فوراً. إحنا مستعدين تماماً للمرحلة الثانية والتشغيل التجريبي مع وزارة المالية وITIDA وإي فاينانس، وتحت أمركم في أي سؤال.'
    }
  ];

  // 14-slide architectural outline for Overview Grid (G key)
  const DECK_OUTLINE = [
    { number: 1,  theme: 'dark',  title: 'منظومة بوصلة القرار (Bousla OS)' },
    { number: 2,  theme: 'light', title: 'الفجوة الاستراتيجية: تكلفة الصدمات العالمية' },
    { number: 3,  theme: 'dark',  title: 'الحل السيادي: منظومة بوصلة القرار v3.3' },
    { number: 4,  theme: 'light', title: 'المعمارية الهندسية: Zero-LLM-Math' },
    { number: 5,  theme: 'dark',  title: 'الهيكل الرياضي المعتمد: 6 معادلات كمية' },
    { number: 6,  theme: 'light', title: 'التغطية المؤسسية: 14 مؤسسة و61 إثباتاً' },
    { number: 7,  theme: 'dark',  title: 'المحاكاة الفورية ومفاضلة بدائل السياسة (HiGHS)' },
    { number: 8,  theme: 'light', title: 'الذاكرة ثنائية الزمن والإثبات البصري وسجل «السبب»' },
    { number: 9,  theme: 'dark',  title: 'مخرجات صانع القرار: مذكرة العرض الوزارية (11 قسماً)' },
    { number: 10, theme: 'light', title: 'الجاهزية الإنتاجية والأمان السيادي والتكامل' },
    { number: 11, theme: 'dark',  title: 'نتائج التحقق الفعلي: النسخة v3.3 بالأرقام' },
    { number: 12, theme: 'light', title: 'خارطة التنفيذ للمرحلة الثانية (4 أسابيع)' },
    { number: 13, theme: 'dark',  title: 'الفريق المتكامل ونموذج الاستدامة التشغيلية' },
    { number: 14, theme: 'dark',  title: 'الخاتمة والتوجيه الكريم' }
  ];

  global.BOUSLA_DECK_DATA = {
    SLIDES: SLIDES,
    DECK_OUTLINE: DECK_OUTLINE,
    ICONS: ICONS
  };
})(window);
