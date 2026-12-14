/* ==========================================================================
   Mansoub (DEC-03) Executive Pitch Deck | Slides Data (Slides 01 to 14)
   Post-IMF Sovereign Edition | Zero-LLM-Math | 14 Institutions | 54 Docs
   ========================================================================== */

(function (global) {
  'use strict';

  const DRIVE_PROOF_PACK_URL = 'https://drive.google.com/drive/folders/1gDtamy2RC9NROa_cHtqH3uPqdmCBagLv?usp=sharing';
  const LIVE_DECK_URL = 'https://notionbyamir.github.io/mansoub-dec03/';

  // Crisp 1.5px monochrome inline SVGs (zero AI cliche icons)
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
          <span class="slide-footer-badge">MANSOUB // DEC-03</span>
          <span>14 DEC 2026</span>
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
     SLIDE 01 (Dark Obsidian): Cover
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
              مَنْسوب <bdi dir="ltr" class="brand-latin">(Mansoub)</bdi>
            </h1>

            <p class="hero-subtitle">
              منظومة السياسات المالية الكلية والإنذار المبكر لوزارة المالية المصرية · مسار ما بعد الصندوق (<bdi dir="ltr" class="ltr-token">2027-2030</bdi>) وسقف دين <bdi dir="ltr" class="mono-tabular">69.5%</bdi>
            </p>

            <div class="hero-rule-divider" aria-hidden="true"></div>

            <div class="proof-pills-grid">
              <div class="proof-pill">
                <div class="proof-pill-icon is-brass">
                  ${ICONS.equationsKernel}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value"><bdi dir="ltr" class="mono-tabular">6</bdi> معادلات حتمية | <bdi dir="ltr" class="ltr-token">&lt; 15 ms (8.6 ms)</bdi></div>
                  <div class="proof-pill-meta">ZERO-LLM-MATH // HIGHS OPTIMIZATION</div>
                </div>
              </div>

              <div class="proof-pill">
                <div class="proof-pill-icon">
                  ${ICONS.institutionsGrid}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value"><bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة | <bdi dir="ltr" class="mono-tabular">54</bdi> وثيقة رسمية</div>
                  <div class="proof-pill-meta">782 TOC NODES // SOVEREIGN ARCHIVE</div>
                </div>
              </div>

              <div class="proof-pill">
                <div class="proof-pill-icon">
                  ${ICONS.visualProofReticle}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value"><bdi dir="ltr" class="mono-tabular">63</bdi> إثباتاً بالصفحة | <bdi dir="ltr" class="mono-tabular">18</bdi> تبايناً</div>
                  <div class="proof-pill-meta">2PX CRIMSON PROOFS // WHY REGISTER</div>
                </div>
              </div>

              <div class="proof-pill">
                <div class="proof-pill-icon is-brass">
                  ${ICONS.ministerialPdf}
                </div>
                <div class="proof-pill-body">
                  <div class="proof-pill-value">مذكرة وزارية <bdi dir="ltr" class="mono-tabular">4</bdi> صفحات (<bdi dir="ltr" class="ltr-token">AR / EN</bdi>)</div>
                  <div class="proof-pill-meta">11 SECTIONS // SURGICAL PARAGRAPH EDIT</div>
                </div>
              </div>
            </div>
          </div>

          <div class="hero-compass-col">
            ${compassMarkup}
          </div>
        </div>

        ${renderSlideFooter('01', 'وزارة المالية المصرية | هيئة تنمية صناعة تكنولوجيا المعلومات (<bdi dir="ltr" class="ltr-token">ITIDA</bdi>) | إي فاينانس | المرحلة الأولى (14 ديسمبر <bdi dir="ltr" class="mono-tabular">2026</bdi>)')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 02 (Warm Paper): Post-IMF Dec 14, 2026 Strategic Fiscal Reality
     ======================================================================== */
  function buildSlide02Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.trendUpShock,
          eyebrow: 'الفجوة الاستراتيجية | واقع 14 ديسمبر 2026 والأثر المالي (<bdi dir="ltr" class="mono-tabular">30%</bdi>)',
          tag: 'SLIDE 02 // POST-IMF FISCAL REALITY',
          headline: 'خروج مصر من برنامج الصندوق بسقف دين <bdi dir="ltr" class="mono-tabular">69.5%</bdi> يفرض تسعير الصدمات الليلية لحظياً قبل قفل الموازنة'
        })}

        <div class="slide-body-stage">
          <div class="gap-cards-grid">
            <article class="gap-card is-lead">
              <div>
                <div class="gap-card-head">
                  <span class="gap-card-badge is-crimson">جدار استحقاق الأذون والفائدة</span>
                  <div class="gap-card-icon">${ICONS.trendUpShock}</div>
                </div>
                <div class="gap-kpi-figure">
                  <bdi dir="ltr" class="gap-kpi-unit">43%</bdi> خلال عام
                </div>
              </div>
              <p class="gap-card-desc">
                استحقاق <bdi dir="ltr" class="mono-tabular">43%</bdi> من الدين المحلي في عام واحد مع عائد عملية رئيسية <bdi dir="ltr" class="ltr-token">20.50%</bdi> يجعل كل <bdi dir="ltr" class="mono-tabular">1%</bdi> زيادة فائدة تكلف الموازنة <bdi dir="ltr" class="mono-tabular">120</bdi> مليار جنيه.
              </p>
              <div class="gap-card-impact">
                <span class="gap-impact-label">CHAPTER 3 // ROLLOVER WALL</span>
                <span class="gap-impact-text">الفوائد تستهلك <bdi dir="ltr" class="mono-tabular">70.87%</bdi> من الإيرادات في سيناريو الصدمة المركب.</span>
              </div>
              <div class="gap-card-source">
                <span>استراتيجية الدين والبنك المركزي</span>
                <bdi dir="ltr" class="ltr-token">MTDS P.37 // CBE 20.50%</bdi>
              </div>
            </article>

            <article class="gap-card">
              <div>
                <div class="gap-card-head">
                  <span class="gap-card-badge is-teal">الوقود والجريدة الرسمية 275 مكرر ب</span>
                  <div class="gap-card-icon">${ICONS.oilSpreadBars}</div>
                </div>
                <div class="gap-kpi-figure">
                  <bdi dir="ltr" class="gap-kpi-unit">$200M</bdi> / جيجاوات
                </div>
              </div>
              <p class="gap-card-desc">
                تحريك الوقود في <bdi dir="ltr" class="mono-tabular">10</bdi> ديسمبر (<bdi dir="ltr" class="ltr-token">26.50</bdi> بنزين <bdi dir="ltr" class="mono-tabular">95</bdi> وسولار <bdi dir="ltr" class="ltr-token">22.50</bdi>) مع صرف <bdi dir="ltr" class="ltr-token">54.00</bdi> وتضخم <bdi dir="ltr" class="ltr-token">14.3%</bdi> يربط الموازنة بوفر <bdi dir="ltr" class="ltr-token">200</bdi> مليون دولار سنوياً لكل جيجاوات متجدد.
              </p>
              <div class="gap-card-impact">
                <span class="gap-impact-label">GAZETTE 275-BIS B // NIR $57.57B</span>
                <span class="gap-impact-text">اختبار مسار الحيز المالي <bdi dir="ltr" class="ltr-token">4.8</bdi> تريليون جنيه حتى <bdi dir="ltr" class="mono-tabular">2030</bdi> مقابل فجوة الوقود.</span>
              </div>
              <div class="gap-card-source">
                <span>قرار رئيس الوزراء ومؤشر الصدمات</span>
                <bdi dir="ltr" class="ltr-token">GAZETTE DEC 10 // IMF PR 26/406</bdi>
              </div>
            </article>

            <article class="gap-card">
              <div>
                <div class="gap-card-head">
                  <span class="gap-card-badge">تباين المراجعات والموازنة الوطنية</span>
                  <div class="gap-card-icon">${ICONS.balanceScale}</div>
                </div>
                <div class="gap-kpi-figure">
                  <bdi dir="ltr" class="gap-kpi-unit">4.9%</bdi> مقابل <bdi dir="ltr" class="gap-kpi-unit">7.1%</bdi>
                </div>
              </div>
              <p class="gap-card-desc">
                اكتمال المراجعة الثامنة والأخيرة (<bdi dir="ltr" class="ltr-token">PR 26/406</bdi> بقيمة <bdi dir="ltr" class="ltr-token">$2.3B</bdi> منها <bdi dir="ltr" class="ltr-token">$800M</bdi> مرونة مناخية) يترك <bdi dir="ltr" class="mono-tabular">18</bdi> تبايناً بين البيان المالي ومعيار <bdi dir="ltr" class="ltr-token">GFSM 2014</bdi>.
              </p>
              <div class="gap-card-impact">
                <span class="gap-impact-label">METHODOLOGICAL BRIDGE // 18 LEDGERS</span>
                <span class="gap-impact-text">تفسير فوري أمام البرلمان لانتقال السقف من توقعات الصندوق إلى <bdi dir="ltr" class="ltr-token">69.5%</bdi>.</span>
              </div>
              <div class="gap-card-source">
                <span>مواءمة البيان المالي وتقارير الصندوق</span>
                <bdi dir="ltr" class="ltr-token">MOF BUDGET // IMF PR 26/406</bdi>
              </div>
            </article>
          </div>

          <div class="gap-callout">
            <div class="gap-callout-main">
              <div class="gap-callout-icon">${ICONS.alertTriangle}</div>
              <span>إدارة مرحلة ما بعد الصندوق تتطلب حسابات حتمية خالية من الهلوسة وتوحيداً فورياً بين السنة المالية المصرية والميلادية.</span>
            </div>
            <span class="gap-callout-tag">POST-IMF 2027-2030 GOVERNANCE</span>
          </div>
        </div>

        ${renderSlideFooter('02')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 03 (Dark Obsidian): الحل السيادي + Mansoub War Room Capture
     ======================================================================== */
  function buildSlide03Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.sovereignCompassMark,
          eyebrow: 'الحل السيادي | الأثر (<bdi dir="ltr" class="mono-tabular">30%</bdi>) + الابتكار (<bdi dir="ltr" class="mono-tabular">20%</bdi>)',
          tag: 'SLIDE 03 // MANSOUB WAR ROOM',
          headline: 'مَنْسوب يضع غرفة عمليات ما بعد الصندوق في يد وكيل الوزارة في أقل من <bdi dir="ltr" class="mono-tabular">15</bdi> مللي ثانية'
        })}

        <div class="solution-layout">
          <div class="pillars-stack">
            <article class="pillar-card">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon">${ICONS.equationsKernel}</div>
                  <h3 class="pillar-title">حسابات حتمية <bdi dir="ltr" class="ltr-token">Zero-LLM-Math</bdi> في <bdi dir="ltr" class="ltr-token">&lt; 15 ms (8.6 ms)</bdi></h3>
                </div>
                <span class="pillar-index">01</span>
              </div>
              <p class="pillar-desc">
                تنفيذ <bdi dir="ltr" class="mono-tabular">6</bdi> معادلات مالية كلية ومحرك بحوث العمليات <bdi dir="ltr" class="ltr-token">HiGHS</bdi> لمقارنة <bdi dir="ltr" class="mono-tabular">3</bdi> حزم سياسات وإظهار المسار الأخضر نحو سقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi>.
              </p>
            </article>

            <article class="pillar-card">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon">${ICONS.visualProofReticle}</div>
                  <h3 class="pillar-title">ذاكرة <bdi dir="ltr" class="mono-tabular">54</bdi> وثيقة و <bdi dir="ltr" class="mono-tabular">63</bdi> إثباتاً و <bdi dir="ltr" class="mono-tabular">782</bdi> عقدة فهرسة</h3>
                </div>
                <span class="pillar-index">02</span>
              </div>
              <p class="pillar-desc">
                ربط كل رقم في <bdi dir="ltr" class="mono-tabular">14</bdi> جهة وطنية ودولية بسطره الأصلي بإطار أحمر <bdi dir="ltr" class="ltr-token">2px</bdi> وتفسير <bdi dir="ltr" class="mono-tabular">18</bdi> تبايناً منهجياً وسوقياً بلا بحث متجهي مبهم.
              </p>
            </article>

            <article class="pillar-card">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon">${ICONS.ministerialPdf}</div>
                  <h3 class="pillar-title">مذكرة من <bdi dir="ltr" class="mono-tabular">11</bdi> قسماً في <bdi dir="ltr" class="mono-tabular">4</bdi> صفحات مع تعديل جراحي</h3>
                </div>
                <span class="pillar-index">03</span>
              </div>
              <p class="pillar-desc">
                تصدير فوري بالعربية والإنجليزية (<bdi dir="ltr" class="mono-tabular">4</bdi> صفحات متطابقة) مع تعديل أو اختصار أي فقرة منفردة دون المساس ببقية الأرقام المعتمدة.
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
                <span class="stageshow-url"><bdi dir="ltr" class="ltr-token">MANSOUB // DEC-03</bdi><span style="opacity:0.45;">|</span><span>غرفة الموقف المالي ومسار 2030</span></span>
                <span class="stageshow-live-pill">LIVE CAPTURE :8095</span>
              </div>
              <div class="stageshow-viewport">
                <img src="./assets/mansoub/ui_war_room_ar.png" alt="لقطة حية من غرفة عمليات مَنْسوب لمتابعة مسار ما بعد الصندوق وسقف دين 2030" />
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
          headline: 'صفر تدخل للنماذج اللغوية في الأرقام: عزل حسابي كامل يسبق أي صياغة نصية'
        })}

        <div class="slide-body-stage">
          <div class="pipeline-svg-wrap">
            <svg class="pipeline-svg" direction="ltr" viewBox="0 0 1680 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مخطط تدفق البيانات الحتمي من الاستيعاب إلى مخرجات صانع القرار">
              <line x1="210" y1="82" x2="1470" y2="82" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5 5" />

              <line x1="1296" y1="82" x2="1244" y2="82" stroke="#0B7285" stroke-width="2" />
              <polygon points="1244,76 1230,82 1244,88" fill="#0B7285" />

              <line x1="880" y1="82" x2="828" y2="82" stroke="#0B7285" stroke-width="2" />
              <polygon points="828,76 814,82 828,88" fill="#0B7285" />

              <line x1="464" y1="82" x2="412" y2="82" stroke="#C8A24E" stroke-width="2" />
              <polygon points="412,76 398,82 412,88" fill="#C8A24E" />

              <line x1="844" y1="30" x2="844" y2="146" stroke="#B91C1C" stroke-width="1.5" stroke-dasharray="4 4" />
              <rect x="764" y="6" width="160" height="24" rx="3" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1" />
              <text x="844" y="22" fill="#B91C1C" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" text-anchor="middle">ZERO-LLM-MATH GATE</text>

              <rect x="1296" y="38" width="344" height="88" rx="8" fill="#FFFFFF" stroke="#D8E0EA" stroke-width="1.2" />
              <circle cx="1612" cy="64" r="12" fill="#0A1B33" />
              <text x="1612" y="68" fill="#C8A24E" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">01</text>
              <text x="1454" y="69" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="19" font-weight="700" text-anchor="middle">الاستيعاب وفهرسة الشجرة</text>
              <text x="1468" y="102" fill="#475569" font-family="JetBrains Mono, monospace" font-size="12" text-anchor="middle">54 DOCS // 782 TOC NODES // 63 PROOFS</text>

              <rect x="880" y="38" width="344" height="88" rx="8" fill="#FFFFFF" stroke="#D8E0EA" stroke-width="1.2" />
              <circle cx="1196" cy="64" r="12" fill="#0A1B33" />
              <text x="1196" y="68" fill="#C8A24E" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">02</text>
              <text x="1038" y="69" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="19" font-weight="700" text-anchor="middle">خزينة SQLite FTS5</text>
              <text x="1052" y="102" fill="#475569" font-family="JetBrains Mono, monospace" font-size="12" text-anchor="middle">FY/CY CROSSWALK // 18 DIVERGENCES</text>

              <rect x="464" y="38" width="344" height="88" rx="8" fill="#F0F9FA" stroke="#0B7285" stroke-width="1.5" />
              <circle cx="780" cy="64" r="12" fill="#0B7285" />
              <text x="780" y="68" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">03</text>
              <text x="622" y="69" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="18.5" font-weight="700" text-anchor="middle">المحرك الكمي وبحوث العمليات</text>
              <text x="636" y="102" fill="#0B7285" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" text-anchor="middle">SCIPY + HIGHS // &lt;15 MS (8.6 MS)</text>

              <rect x="48" y="38" width="344" height="88" rx="8" fill="#0A1B33" stroke="#C8A24E" stroke-width="1.2" />
              <circle cx="364" cy="64" r="12" fill="#C8A24E" />
              <text x="364" y="68" fill="#0A1B33" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">04</text>
              <text x="206" y="69" fill="#F8FAFC" font-family="Alexandria, sans-serif" font-size="19" font-weight="700" text-anchor="middle">المذكرة الوزارية والتصدير</text>
              <text x="220" y="102" fill="#D8B563" font-family="JetBrains Mono, monospace" font-size="12" text-anchor="middle">11 SECTIONS // 4P AR &amp; 4P EN // SURGICAL</text>

              <text x="840" y="160" fill="#64748B" font-family="JetBrains Mono, monospace" font-size="11.5" letter-spacing="0.08em" text-anchor="middle">DETERMINISTIC EXECUTION FLOW (RIGHT TO LEFT RTL) // ZERO FLOATING-POINT LLM INTERVENTION</text>
            </svg>
          </div>

          <div class="pipeline-cards-grid">
            <article class="pipeline-card">
              <div class="pipeline-card-top">
                <h3 class="pipeline-card-title">الاستيعاب والفهرسة</h3>
                <span class="pipeline-step-num">STAGE 01</span>
              </div>
              <p class="pipeline-card-desc">
                تحليل <bdi dir="ltr" class="mono-tabular">54</bdi> وثيقة رسمية عبر شجرة موضوعات من <bdi dir="ltr" class="mono-tabular">782</bdi> عقدة بدون قواعد متجهية مع تنقية خطوط العربية.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>الوثائق المفهرسة</span><span class="pipeline-spec-val">54 DOCS</span></div>
                <div class="pipeline-spec-row"><span>الإثباتات المقصوصة</span><span class="pipeline-spec-val">63 PROOFS</span></div>
              </div>
              <div class="pipeline-card-tag">VECTORLESS TOC TREE // INGEST GATE</div>
            </article>

            <article class="pipeline-card">
              <div class="pipeline-card-top">
                <h3 class="pipeline-card-title">خزينة <bdi dir="ltr" class="ltr-token">SQLite WAL</bdi></h3>
                <span class="pipeline-step-num">STAGE 02</span>
              </div>
              <p class="pipeline-card-desc">
                مواءمة السنة المالية المصرية والميلادية مع استرجاع هجين (<bdi dir="ltr" class="ltr-token">FTS5 + RRF</bdi>) وسجل التباينات.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>التباينات المفسرة</span><span class="pipeline-spec-val">18 BRIDGED</span></div>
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
                تشغيل نماذج الموازنة والمخاطر وبحوث العمليات <bdi dir="ltr" class="ltr-token">HiGHS</bdi> حتمياً في أقل من <bdi dir="ltr" class="mono-tabular">15</bdi> مللي ثانية.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>زمن الحل المرجعي</span><span class="pipeline-spec-val">8.6 MS</span></div>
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
                مذكرة من <bdi dir="ltr" class="mono-tabular">11</bdi> قسماً في <bdi dir="ltr" class="mono-tabular">4</bdi> صفحات عربية وإنجليزية مع تعديل جراحي لكل فقرة دون مساس بالأرقام.
              </p>
              <div class="pipeline-specs">
                <div class="pipeline-spec-row"><span>القوالب الوزارية</span><span class="pipeline-spec-val">8 TEMPLATES</span></div>
                <div class="pipeline-spec-row"><span>تصدير التقرير</span><span class="pipeline-spec-val">4 AR / 4 EN</span></div>
              </div>
              <div class="pipeline-card-tag">SURGICAL PARAGRAPH EDIT // TYPST</div>
            </article>
          </div>

          <div class="pipeline-audit-strip">
            <span>الضمان الهندسي: كل رقم في المذكرة الوزارية ناتج عن الحساب الحتمي ومربوط بصفحة الإثبات في الأرشيف السيادي.</span>
            <span class="pipeline-audit-badge">AUDITABILITY: 100% TRACEABLE</span>
          </div>
        </div>

        ${renderSlideFooter('04')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 05 (Dark Obsidian): 6 Equations + Interactive Calibration Inspector
     ======================================================================== */
  const EQUATION_ITEMS = [
    {
      num: 'EQ 01',
      source: 'MOF FY 26/27',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">1</bdi>: قانون تطور الدين',
      desc: 'ربط دين أجهزة الموازنة بإعادة تقييم الصرف (<bdi dir="ltr" class="mono-tabular">26%</bdi> دين خارجي، صدمة <bdi dir="ltr" class="mono-tabular">81.31%</bdi> في السنة الأولى).',
      formula: 'd<sub>t</sub> = ((1 + i) / (1 + g)) &times; d<sub>t&minus;1</sub> &minus; pb<sub>t</sub> + SFA<sub>fx</sub>',
      inspectorText: 'معايرة 14 ديسمبر: الدين من 81.31% بالسنة الأولى، والفائض المثبت للدين 4.92% بمعدل نمو اسمي يفوق تكلفة الدين في مسار الأساس.',
      inspectorMeta: 'FY26/27 DEBT 81.31% // PB* 4.92%'
    },
    {
      num: 'EQ 02',
      source: 'MTDS 2026-2029',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">2</bdi>: جدار الاستحقاق <bdi dir="ltr" class="ltr-inline">(MTDS)</bdi>',
      desc: 'تمرير صدمة العائد على <bdi dir="ltr" class="mono-tabular">43%</bdi> من الدين المحلي المستحق خلال سنة (<bdi dir="ltr" class="mono-tabular">74%</bdi> محلي / <bdi dir="ltr" class="mono-tabular">26%</bdi> خارجي).',
      formula: 'i<sub>d,t</sub> = (1 &minus; &mu;) &times; i<sub>d,t&minus;1</sub> + &mu; &times; (i<sub>CBE</sub> + spread)',
      inspectorText: 'فجوة الاستحقاق: إعادة تسعير 43% سنوياً ترفع نسبة الفوائد للإيرادات إلى 70.87% عند تسعير العائد الأساسي عند 20.50%.',
      inspectorMeta: 'ROLLOVER 43% // INT/REV 70.87%'
    },
    {
      num: 'EQ 03',
      source: 'QMFF ENGINE',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">3</bdi>: دالة التضخم والنمو <bdi dir="ltr" class="ltr-inline">(QMFF)</bdi>',
      desc: 'تمرير الوقود (<bdi dir="ltr" class="mono-tabular">0.11</bdi>) والصرف (<bdi dir="ltr" class="mono-tabular">0.23</bdi>) للتضخم (<bdi dir="ltr" class="mono-tabular">15.17%</bdi>) والنمو (<bdi dir="ltr" class="mono-tabular">4.57%</bdi>) في سيناريو الصدمة.',
      formula: '&pi;<sub>t</sub> = 0.62 &times; &pi;<sub>t&minus;1</sub> + 0.38 &times; &pi;<sup>*</sup> + 0.23 &times; e<sub>t</sub> + &phi; &times; W<sub>t</sub>',
      inspectorText: 'تمرير الأسعار: يدمج القراءة الفعلية للتضخم (14.3% نوفمبر) مع قفزة الوقود بالجريدة الرسمية 275 مكرر ب وحساسية الصرف عند 54.00.',
      inspectorMeta: 'NOV CPI 14.3% -> SHOCK 15.17%'
    },
    {
      num: 'EQ 04',
      source: 'IMF WP 2025/086',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">4</bdi>: سقف المخاطر <bdi dir="ltr" class="ltr-inline">(DaR95 + CQR)</bdi>',
      desc: 'توزيع <bdi dir="ltr" class="ltr-token">Skewed-t</bdi> عند ذيل <bdi dir="ltr" class="mono-tabular">95%</bdi> (<bdi dir="ltr" class="mono-tabular">93.55%</bdi>) مع نطاق تنبؤ تكيفي <bdi dir="ltr" class="ltr-token">ACI-CQR 90%</bdi> بين <bdi dir="ltr" class="ltr-token">[73.29%, 95.88%]</bdi>.',
      formula: 'DaR<sub>95</sub> = Q<sub>0.95</sub>(Skewed-t | FCI, Oil, FX) // [73.29%, 95.88%]',
      inspectorText: 'مخاطر الذيل المتشدد: تغطي 85.0% من الأرباع التاريخية وتضع سقف المخاطر في السنة الأولى عند 93.55% مقابل خط الأساس 86.55%.',
      inspectorMeta: 'DAR95 93.55% // ACI-CQR 90%'
    },
    {
      num: 'EQ 05',
      source: 'IMF WP 2026/042',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">5</bdi>: بحوث العمليات <bdi dir="ltr" class="ltr-inline">(HiGHS)</bdi>',
      desc: 'إنتاج <bdi dir="ltr" class="mono-tabular">3</bdi> حزم مثلى تحت قيد الفائض الأولي <bdi dir="ltr" class="ltr-token">(&ge; 5.0%)</bdi> وسقف <bdi dir="ltr" class="ltr-token">GFN</bdi> <bdi dir="ltr" class="ltr-token">(&le; 34.0%)</bdi> وسقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi>.',
      formula: 'min (w<sub>1</sub>&times;d<sub>t</sub> + w<sub>2</sub>&times;&pi;<sub>t</sub>) &nbsp;s.t.&nbsp; PB &ge; 5.0%, GFN &le; 34.0%',
      inspectorText: 'الحزمة المتوازنة الموصى بها: فائض أولي 5.00%، احتياجات تمويلية 31.99%، دين 69.26% في 2029/2030، وحيز مالي تراكمي 7.26 تريليون جنيه متخطياً مستهدف 4.8 تريليون.',
      inspectorMeta: 'FY29/30 69.26% // 4Y SPACE 7.26T'
    },
    {
      num: 'EQ 06',
      source: 'DAILY MIDAS',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">6</bdi>: الإنذار اليومي <bdi dir="ltr" class="ltr-inline">(MIDAS)</bdi>',
      desc: 'مؤشر ضغط يومي (<bdi dir="ltr" class="mono-tabular">0.781</bdi> مراقبة متوسطة) يلتقط برنت المرجح (<bdi dir="ltr" class="ltr-token">$91.39</bdi>) والقمح والفائدة ووكر الطاقة المتجددة.',
      formula: 'P<sub>MIDAS</sub> = &Sigma; w<sub>k</sub>(&theta;) &times; Z<sub>t&minus;k</sub> &rarr; 0.781 WATCH',
      inspectorText: 'حساسية الطاقة: إضافة 5 جيجاوات طاقة متجددة توفر 1.0 مليار دولار سنوياً من واردات الغاز (بواقع 200 مليون دولار لكل جيجاوات).',
      inspectorMeta: 'EWS 0.781 // $200M/GW SAVED'
    }
  ];

  function buildSlide05Html() {
    const cardsHtml = EQUATION_ITEMS.map((eq, idx) => `
      <button type="button" class="eq-card ${idx === 0 ? 'is-selected' : ''}" data-eq-idx="${idx}">
        <div>
          <div class="eq-card-header">
            <span class="eq-num-pill">${eq.num}</span>
            <span class="eq-source-tag">${eq.source}</span>
          </div>
          <h3 class="eq-title" style="margin-top:10px;">${eq.title}</h3>
        </div>
        <p class="eq-desc">${eq.desc}</p>
        <div class="eq-formula-bar">${eq.formula}</div>
      </button>
    `).join('');

    const lead = EQUATION_ITEMS[0];
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.equationsKernel,
          eyebrow: 'الهيكل الرياضي المعتمد | الابتكار (<bdi dir="ltr" class="mono-tabular">20%</bdi>)',
          tag: 'SLIDE 05 // SIX-EQUATION KERNEL',
          headline: 'ست معادلات حتمية وبحوث عمليات موثقة بأوراق صندوق النقد <span style="white-space:nowrap;">(<bdi dir="ltr" class="mono-tabular">2025</bdi> و <bdi dir="ltr" class="mono-tabular">2026</bdi>)</span> والبيان المالي'
        })}

        <div class="equations-bento">
          ${cardsHtml}
        </div>

        <div class="eq-inspector-strip" id="eq-inspector">
          <div class="eq-inspector-main">
            <span class="eq-inspector-pill" data-eq-pill>${lead.num}</span>
            <span class="eq-inspector-text" data-eq-text>${lead.inspectorText}</span>
          </div>
          <span class="eq-inspector-meta" data-eq-meta>${lead.inspectorMeta}</span>
        </div>

        ${renderSlideFooter('05')}
      </div>
    `;
  }

  function mountSlide05Equations(section, exportMode) {
    if (exportMode || !section) return;
    const cards = Array.from(section.querySelectorAll('[data-eq-idx]'));
    const pillEl = section.querySelector('[data-eq-pill]');
    const textEl = section.querySelector('[data-eq-text]');
    const metaEl = section.querySelector('[data-eq-meta]');
    cards.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-eq-idx'), 10);
        const item = EQUATION_ITEMS[idx];
        if (!item) return;
        cards.forEach((c) => c.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        if (pillEl) pillEl.textContent = item.num;
        if (textEl) textEl.textContent = item.inspectorText;
        if (metaEl) metaEl.textContent = item.inspectorMeta;
      });
    });
  }

  /* ========================================================================
     SLIDE 06 (Warm Paper): التغطية المؤسسية (14 مؤسسة · 54 وثيقة · 63 إثباتاً)
     ======================================================================== */
  function buildSlide06Html() {
    const nationalInst = [
      {
        code: 'MOF // EGYPT',
        name: 'وزارة المالية المصرية',
        scope: 'برنامج ما بعد الصندوق (<bdi dir="ltr" class="ltr-token">2027-2030</bdi>) والبيان المالي <bdi dir="ltr" class="ltr-token">26/27</bdi> واستراتيجية <bdi dir="ltr" class="ltr-token">MTDS</bdi>'
      },
      {
        code: 'CBE // EGYPT',
        name: 'البنك المركزي المصري',
        scope: 'عائد <bdi dir="ltr" class="ltr-token">20.50%</bdi> واحتياطيات <bdi dir="ltr" class="ltr-token">$57.57B</bdi> والتضخم الأساسي الشهري'
      },
      {
        code: 'CAPMAS // EGYPT',
        name: 'الجهاز المركزي للتعبئة العامة والإحصاء',
        scope: 'سلاسل الرقم القياسي لأسعار المستهلكين وتضخم نوفمبر <bdi dir="ltr" class="ltr-token">14.3%</bdi>'
      }
    ];

    const intlInst = [
      { code: 'IMF',      name: 'صندوق النقد الدولي',          scope: '<bdi dir="ltr" class="ltr-flow">PR 26/406, CR 26/69, CR 26/224, WP 2025/086</bdi>' },
      { code: 'WB',       name: 'البنك الدولي',                scope: 'أسعار السلع (<bdi dir="ltr" class="ltr-token">Pink Sheet Nov $95.3</bdi>) والنمو' },
      { code: 'FAO',      name: 'منظمة الأغذية والزراعة',      scope: 'مؤشر أسعار الغذاء العالمي والحبوب' },
      { code: 'AMIS',     name: 'نظام معلومات الأسواق الزراعية', scope: 'رصد إمدادات ومخزون القمح والذرة' },
      { code: 'USDA',     name: 'وزارة الزراعة الأمريكية',     scope: 'تقديرات العرض والطلب العالمي للقمح' },
      { code: 'U.S. EIA', name: 'إدارة معلومات الطاقة الأمريكية', scope: 'التوقعات الفورية والشهرية لخام برنت' },
      { code: 'IEA',      name: 'وكالة الطاقة الدولية',        scope: 'توازنات سوق النفط والغاز والتحول النظيف' },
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
          <span class="inst-name" style="color:#F8FAFC;">شجرة الفهرسة بدون متجهات</span>
          <span class="inst-code" style="color:#C8A24E;">782 NODES</span>
        </div>
        <div class="inst-scope" style="color:#CBD5E1;">مواءمة السنة المالية والميلادية عبر <bdi dir="ltr" class="mono-tabular">782</bdi> عقدة موضوعية</div>
      </div>
    `;

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.institutionsGrid,
          eyebrow: 'التغطية المؤسسية | الملاءمة التقنية (<bdi dir="ltr" class="mono-tabular">20%</bdi>)',
          tag: 'SLIDE 06 // SOVEREIGN ARCHIVE COVERAGE',
          headline: 'أرشيف سيادي يغطي <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة و <bdi dir="ltr" class="mono-tabular">54</bdi> وثيقة رسمية عبر <bdi dir="ltr" class="mono-tabular">63</bdi> إثباتاً بالصفحة'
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
              <span class="inst-stat-label">وثيقة رسمية مفهرسة</span>
              <span class="inst-stat-num">54</span>
            </div>
            <div class="inst-stat-card">
              <span class="inst-stat-label">عقدة فهرسة هرمية (<bdi dir="ltr" class="ltr-token">ToC</bdi>)</span>
              <span class="inst-stat-num">782</span>
            </div>
            <div class="inst-stat-card">
              <span class="inst-stat-label">إثباتاً بصرياً (مربع أحمر <bdi dir="ltr" class="ltr-token">2px</bdi>)</span>
              <span class="inst-stat-num">63</span>
            </div>
            <div class="inst-stat-card">
              <span class="inst-stat-label">تبايناً منهجياً وسوقياً</span>
              <span class="inst-stat-num">18</span>
            </div>
          </div>
        </div>

        ${renderSlideFooter('06')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 07 (Dark Obsidian): Live Post-IMF Shock & 69.5% Ceiling Simulator
     ======================================================================== */
  function lerpArr(a, b, t) {
    return a.map((v, i) => +(v + (b[i] - v) * t).toFixed(2));
  }

  function computeSimulationState(brent, rateBps, fxPct, renewGw, selectedBundleKey) {
    const isExactBase = Math.abs(brent) < 0.1 && Math.abs(rateBps) < 1 && Math.abs(fxPct) < 0.1 && Math.abs(renewGw) < 0.1;
    const isExactPostImf = Math.abs(brent - 18) < 0.1 && Math.abs(rateBps - 25) < 1 && Math.abs(fxPct - 10) < 0.1 && Math.abs(renewGw - 5) < 0.1;
    const isExactSevere = Math.abs(brent - 30) < 0.1 && Math.abs(rateBps - 200) < 1 && Math.abs(fxPct - 10) < 0.1 && Math.abs(renewGw) < 0.1;

    const officialBaseline = [78.15, 74.98, 72.19, 69.32, 66.35];
    const baseShock = officialBaseline;
    const postImfShock = [81.31, 79.82, 78.31, 76.32, 73.96];
    const severeShock = [82.24, 81.57, 80.88, 79.63, 77.85];

    const postImfCf = {
      fiscal:   [80.72, 76.51, 71.98, 66.65, 60.61],
      balanced: [81.18, 77.69, 73.86, 69.26, 63.92],
      social:   [81.18, 77.98, 74.65, 70.67, 66.07]
    };
    const severeCf = {
      fiscal:   [81.11, 77.28, 73.22, 68.36, 62.70],
      balanced: [81.57, 78.33, 74.85, 70.59, 65.54],
      social:   [81.57, 78.74, 75.90, 72.41, 68.25]
    };

    const sevRaw = Math.max(0, Math.min(1.5, (brent / 18) * 0.42 + (rateBps / 100) * 0.25 + (fxPct / 10) * 0.38 - (renewGw / 10) * 0.08));
    let debt, dar95, fiscalSpace, gfn, primarySurplus, overallDeficit, inflation, realGrowth;
    let shockCurve, cfCurves, bundles;

    if (isExactBase) {
      debt = 78.15; dar95 = 86.55; fiscalSpace = 1467.6; gfn = 30.56;
      primarySurplus = 5.00; overallDeficit = 5.56; inflation = 13.90; realGrowth = 5.40;
      shockCurve = baseShock;
      cfCurves = { fiscal: baseShock, balanced: baseShock, social: baseShock };
      bundles = {
        fiscal:   { fuel: 'دون تعديل (0%)', takaful: '0.00%', capex: '0.00%', tax: '0.00%', maturity: '0.0%', pb: '5.00%', gfn: '30.56%', space4y: '8.35 ت', inf: '+0.00 نقطة' },
        balanced: { fuel: 'دون تعديل (0%)', takaful: '0.00%', capex: '0.00%', tax: '0.00%', maturity: '0.0%', pb: '5.00%', gfn: '30.56%', space4y: '8.35 ت', inf: '+0.00 نقطة' },
        social:   { fuel: 'دون تعديل (0%)', takaful: '0.00%', capex: '0.00%', tax: '0.00%', maturity: '0.0%', pb: '5.00%', gfn: '30.56%', space4y: '8.35 ت', inf: '+0.00 نقطة' }
      };
    } else if (isExactPostImf) {
      debt = 81.31; dar95 = 93.55; fiscalSpace = 1147.5; gfn = 32.12;
      primarySurplus = 4.87; overallDeficit = 6.86; inflation = 15.17; realGrowth = 4.57;
      shockCurve = postImfShock;
      cfCurves = postImfCf;
      bundles = {
        fiscal:   { fuel: '11.1%', takaful: '0.12%', capex: '0.0%', tax: '0.35%', maturity: '1.5%', pb: '5.45%', gfn: '30.62%', space4y: '7.84 ت', inf: '+1.22 نقطة' },
        balanced: { fuel: '5.6%',  takaful: '0.08%', capex: '0.0%', tax: '0.03%', maturity: '0.0%', pb: '5.00%', gfn: '31.99%', space4y: '7.26 ت', inf: '+0.61 نقطة' },
        social:   { fuel: '0.0%',  takaful: '0.22%', capex: '0.0%', tax: '0.35%', maturity: '0.0%', pb: '5.00%', gfn: '31.99%', space4y: '7.35 ت', inf: '+0.00 نقطة' }
      };
    } else if (isExactSevere) {
      debt = 82.24; dar95 = 97.70; fiscalSpace = 944.0; gfn = 32.99;
      primarySurplus = 4.33; overallDeficit = 7.70; inflation = 15.01; realGrowth = 4.53;
      shockCurve = severeShock;
      cfCurves = severeCf;
      bundles = {
        fiscal:   { fuel: '37.0%', takaful: '0.41%', capex: '0.0%',  tax: '0.35%', maturity: '0.6%', pb: '5.45%', gfn: '31.49%', space4y: '7.10 ت', inf: '+4.07 نقطة' },
        balanced: { fuel: '14.0%', takaful: '0.20%', capex: '0.08%', tax: '0.35%', maturity: '0.0%', pb: '5.00%', gfn: '32.32%', space4y: '6.86 ت', inf: '+1.54 نقطة' },
        social:   { fuel: '0.0%',  takaful: '0.22%', capex: '0.62%', tax: '0.35%', maturity: '0.0%', pb: '5.00%', gfn: '32.32%', space4y: '6.60 ت', inf: '+0.00 نقطة' }
      };
    } else {
      const t = Math.min(1, sevRaw);
      const t2 = Math.max(0, Math.min(1, (sevRaw - 0.72) / 0.55));
      const renewLift = (renewGw - 5) * 0.08;
      debt = 78.15 + 3.16 * t + 0.93 * t2 - renewLift * 0.5;
      dar95 = 86.55 + 7.00 * t + 4.15 * t2;
      fiscalSpace = 1467.6 - 320.1 * t - 203.5 * t2 + renewGw * 6.5;
      gfn = 30.56 + 1.56 * t + 0.87 * t2;
      primarySurplus = Math.max(4.25, 5.00 - 0.13 * t - 0.54 * t2);
      overallDeficit = 5.56 + 1.30 * t + 0.84 * t2;
      inflation = 13.90 + 1.27 * t + 0.15 * t2;
      realGrowth = Math.max(4.30, 5.40 - 0.83 * t - 0.04 * t2);
      shockCurve = lerpArr(baseShock, postImfShock, t).map((v, idx) => +(v + (severeShock[idx] - postImfShock[idx]) * t2 - renewLift * 0.25).toFixed(2));
      cfCurves = {
        fiscal:   lerpArr(baseShock, postImfCf.fiscal, t).map((v, idx) => +(v + (severeCf.fiscal[idx] - postImfCf.fiscal[idx]) * t2 - renewLift * 0.3).toFixed(2)),
        balanced: lerpArr(baseShock, postImfCf.balanced, t).map((v, idx) => +(v + (severeCf.balanced[idx] - postImfCf.balanced[idx]) * t2 - renewLift * 0.3).toFixed(2)),
        social:   lerpArr(baseShock, postImfCf.social, t).map((v, idx) => +(v + (severeCf.social[idx] - postImfCf.social[idx]) * t2 - renewLift * 0.3).toFixed(2))
      };
      const fFuel = (11.1 * t + 25.9 * t2).toFixed(1) + '%';
      const bFuel = (5.6 * t + 8.4 * t2).toFixed(1) + '%';
      const fsBal = Math.max(5.50, 8.35 - 1.09 * t - 0.40 * t2 + renewGw * 0.03).toFixed(2);
      bundles = {
        fiscal:   { fuel: fFuel, takaful: (0.12 * t + 0.29 * t2).toFixed(2) + '%', capex: '0.0%', tax: (0.35 * Math.min(1, t * 1.2)).toFixed(2) + '%', maturity: (1.5 * t).toFixed(1) + '%', pb: (5.00 + 0.45 * Math.min(1, t + 0.2)).toFixed(2) + '%', gfn: (30.56 + 0.93 * t2).toFixed(2) + '%', space4y: (+fsBal + 0.58 * t - 0.34 * t2).toFixed(2) + ' ت', inf: '+' + (1.22 * t + 2.85 * t2).toFixed(2) + ' نقطة' },
        balanced: { fuel: bFuel, takaful: (0.08 * t + 0.12 * t2).toFixed(2) + '%', capex: (0.08 * t2).toFixed(2) + '%', tax: (0.03 + 0.32 * t2).toFixed(2) + '%', maturity: '0.0%', pb: '5.00%', gfn: (30.56 + 1.43 * t + 0.33 * t2).toFixed(2) + '%', space4y: fsBal + ' ت', inf: '+' + (0.61 * t + 0.93 * t2).toFixed(2) + ' نقطة' },
        social:   { fuel: '0.0%', takaful: (0.22 * Math.min(1, t + 0.15)).toFixed(2) + '%', capex: (0.62 * t2).toFixed(2) + '%', tax: (0.35 * Math.min(1, t * 1.2)).toFixed(2) + '%', maturity: '0.0%', pb: '5.00%', gfn: (30.56 + 1.43 * t + 0.33 * t2).toFixed(2) + '%', space4y: (+fsBal + 0.09 * t - 0.35 * t2).toFixed(2) + ' ت', inf: '+0.00 نقطة' }
      };
    }

    const fmtComma = (val, dec) => {
      const parts = val.toFixed(dec).split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    };

    const bundleKey = selectedBundleKey || 'balanced';
    const activeGreenCurve = cfCurves[bundleKey] || cfCurves.balanced;

    return {
      debt: `<bdi dir="ltr" class="ltr-token">${debt.toFixed(2)}%</bdi>`,
      dar95: `<bdi dir="ltr" class="ltr-token">${dar95.toFixed(2)}%</bdi>`,
      fiscalSpace: `<bdi dir="ltr" class="ltr-token">${fmtComma(fiscalSpace, 1)}</bdi> <span style="font-size:14px;">م.ج</span>`,
      gfn: `<bdi dir="ltr" class="ltr-token">${gfn.toFixed(2)}%</bdi>`,
      surplusDeficit: `<bdi dir="ltr" class="ltr-token">${primarySurplus.toFixed(2)}% / ${overallDeficit.toFixed(2)}%</bdi>`,
      inflation: `<bdi dir="ltr" class="ltr-token">${inflation.toFixed(2)}%</bdi>`,
      realGrowth: realGrowth.toFixed(2) + '%',
      gasSavingsUsdM: Math.round(renewGw * 200),
      baselineCurve: officialBaseline,
      shockCurve: shockCurve,
      greenCurve: activeGreenCurve,
      bundles: bundles
    };
  }

  function renderDebtChartSvgContent(shockCurve, greenCurve, baselineCurve) {
    const base = baselineCurve || [78.15, 74.98, 72.19, 69.32, 66.35];
    const xs = [46, 152, 258, 364, 470];
    const minY = 58.0;
    const maxY = 85.0;
    const mapY = (val) => +(98 - ((Math.max(minY, Math.min(maxY, val)) - minY) / (maxY - minY)) * 84).toFixed(1);
    const yCeil = mapY(69.5);
    const basePts = base.map((v, i) => `${xs[i]},${mapY(v)}`).join(' ');
    const shockPts = shockCurve.map((v, i) => `${xs[i]},${mapY(v)}`).join(' ');
    const greenPts = greenCurve.map((v, i) => `${xs[i]},${mapY(v)}`).join(' ');
    const labels = ['26/27', '27/28', '28/29', '29/30', '30/31'];

    return `
      <line x1="34" y1="${yCeil}" x2="492" y2="${yCeil}" stroke="#C8A24E" stroke-width="1.3" stroke-dasharray="5 4" />
      <text x="38" y="${(yCeil - 4).toFixed(1)}" fill="#D8B563" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">69.5% 2030 CEILING</text>
      <polyline points="${basePts}" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" opacity="0.82" />
      <polyline points="${shockPts}" fill="none" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${greenPts}" fill="none" stroke="#10B981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      ${shockCurve.map((v, i) => `<circle cx="${xs[i]}" cy="${mapY(v)}" r="3" fill="#EF4444" />`).join('')}
      ${greenCurve.map((v, i) => `<circle cx="${xs[i]}" cy="${mapY(v)}" r="3.4" fill="#10B981" stroke="#07111F" stroke-width="1" />`).join('')}
      ${labels.map((lbl, i) => `<text x="${xs[i]}" y="114" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">${lbl}</text>`).join('')}
      <text x="364" y="${Math.min(102, mapY(greenCurve[3]) + 11).toFixed(1)}" fill="#A7F3D0" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" text-anchor="middle">${greenCurve[3].toFixed(2)}%</text>
      <text x="488" y="${Math.max(12, mapY(shockCurve[4]) - 5).toFixed(1)}" fill="#FCA5A5" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="end">${shockCurve[4].toFixed(2)}%</text>
      <text x="488" y="${Math.min(104, mapY(greenCurve[4]) + 11).toFixed(1)}" fill="#6EE7B7" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="end">${greenCurve[4].toFixed(2)}%</text>
    `;
  }

  function formatBidiLeverHtml(valStr) {
    return String(valStr)
      .replace(/([+\-]?\d+(?:\.\d+)?%?)/g, '<bdi dir="ltr" class="ltr-token">$1</bdi>');
  }

  function buildSlide07Html() {
    const initial = computeSimulationState(18, 25, 10, 5, 'balanced');
    const b = initial.bundles;

    const fmtInfHtml = (valStr) => {
      const m = valStr.match(/^([+\-]?\d+(?:\.\d+)?)\s*(.*)$/);
      return m ? `<bdi dir="ltr" class="ltr-token">${m[1]}</bdi> ${m[2]}` : valStr;
    };

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.slidersControl,
          eyebrow: 'المحاكاة التفاعلية وبحوث العمليات (<bdi dir="ltr" class="ltr-token">HiGHS</bdi>) | الأثر (<bdi dir="ltr" class="mono-tabular">30%</bdi>)',
          tag: 'SLIDE 07 // POST-IMF SIMULATOR',
          headline: 'محاكاة واقع ما بعد الصندوق ومفاضلة <bdi dir="ltr" class="mono-tabular">3</bdi> حزم مثلى لثني منحنى الدين نحو سقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi>'
        })}

        <div class="sim-layout">
          <div class="sim-controls-panel">
            <div>
              <div class="sim-panel-head" style="margin-bottom:8px;">
                <h3 class="sim-panel-title">محاكي صدمات ما بعد الصندوق</h3>
                <span class="slide-criterion-tag">SOLVE: &lt;15 MS (8.6 MS)</span>
              </div>

              <div class="sim-presets-row" role="group" aria-label="سيناريوهات جاهزة">
                <button type="button" class="sim-preset-btn" data-preset="baseline">مسار الأساس <bdi dir="ltr" class="ltr-token">26/27</bdi></button>
                <button type="button" class="sim-preset-btn is-active" data-preset="post_imf">ما بعد الصندوق (<bdi dir="ltr" class="mono-tabular">14</bdi> ديسمبر)</button>
                <button type="button" class="sim-preset-btn" data-preset="severe">تصعيد حاد</button>
              </div>
            </div>

            <div class="sim-sliders-group">
              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-brent">صدمة برنت (<bdi dir="ltr" class="mono-tabular">0</bdi> إلى <bdi dir="ltr" class="mono-tabular">+30</bdi> دولار)</label>
                  <span class="sim-slider-val" id="sim-brent-val">+18 $/bbl</span>
                </div>
                <input class="sim-range" id="sim-brent" type="range" min="0" max="30" step="1" value="18" />
              </div>

              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-rate">الفائدة العالمية (<bdi dir="ltr" class="mono-tabular">0</bdi> إلى <bdi dir="ltr" class="mono-tabular">+200</bdi> نقطة أساس)</label>
                  <span class="sim-slider-val" id="sim-rate-val">+25 bps</span>
                </div>
                <input class="sim-range" id="sim-rate" type="range" min="0" max="200" step="5" value="25" />
              </div>

              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-fx">تغير الصرف (<bdi dir="ltr" class="mono-tabular">0%</bdi> إلى <bdi dir="ltr" class="mono-tabular">+10%</bdi>)</label>
                  <span class="sim-slider-val" id="sim-fx-val">+10.0%</span>
                </div>
                <input class="sim-range" id="sim-fx" type="range" min="0" max="10" step="0.5" value="10" />
              </div>

              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-gw">طاقة متجددة مضافة (<bdi dir="ltr" class="mono-tabular">$200M/GW</bdi> وفر غاز)</label>
                  <span class="sim-slider-val" id="sim-gw-val">+5 GW ($1,000M/yr)</span>
                </div>
                <input class="sim-range" id="sim-gw" type="range" min="0" max="10" step="1" value="5" />
              </div>
            </div>

            <div class="sim-chart-box">
              <div class="sim-chart-head">
                <span>مسار دين أجهزة الموازنة (<bdi dir="ltr" class="mono-tabular">5</bdi> سنوات حتى <bdi dir="ltr" class="ltr-token">30/31</bdi>)</span>
                <div class="sim-chart-legend">
                  <span><i class="sim-legend-dot" style="background:#94A3B8;"></i>الأساس</span>
                  <span><i class="sim-legend-dot" style="background:#EF4444;"></i>صدمة</span>
                  <span><i class="sim-legend-dot" style="background:#10B981;"></i>الحزمة</span>
                  <span><i class="sim-legend-dot" style="background:#C8A24E;"></i>سقف 69.5%</span>
                </div>
              </div>
              <svg class="sim-chart-svg" id="sim-debt-svg" direction="ltr" viewBox="0 0 510 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="منحنى الدين لخمس سنوات مقابل سقف 2030 البالغ 69.5%">
                ${renderDebtChartSvgContent(initial.shockCurve, initial.greenCurve, initial.baselineCurve)}
              </svg>
            </div>

            <div class="sim-kpi-grid">
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">دين السنة الأولى</span>
                <span class="sim-kpi-num is-accent" data-kpi="debt">${initial.debt}</span>
                <span class="sim-kpi-sub">BUDGET DEBT / GDP</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">سقف <bdi dir="ltr" class="ltr-token">DaR95</bdi></span>
                <span class="sim-kpi-num" data-kpi="dar95">${initial.dar95}</span>
                <span class="sim-kpi-sub">IMF SKEWED-T 95%</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">الحيز المالي (س<bdi dir="ltr" class="mono-tabular">1</bdi>)</span>
                <span class="sim-kpi-num is-teal" data-kpi="fiscalSpace">${initial.fiscalSpace}</span>
                <span class="sim-kpi-sub">PRIMARY SPACE</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">الاحتياجات <bdi dir="ltr" class="ltr-token">GFN</bdi></span>
                <span class="sim-kpi-num" data-kpi="gfn">${initial.gfn}</span>
                <span class="sim-kpi-sub">CEILING &le; 34.0%</span>
              </div>
              <div class="sim-kpi-box">
                <span class="sim-kpi-label">الفائض / العجز</span>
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

          <div class="bundles-col">
            <article class="bundle-card" data-bundle="fiscal" role="button" tabindex="0">
              <div class="bundle-head">
                <h3 class="bundle-title"><bdi dir="ltr" class="mono-tabular">1.</bdi> الاستدامة المالية</h3>
                <span class="bundle-badge">أولوية خفض المديونية المتسارع</span>
              </div>
              <div class="bundle-levers">
                <span class="bundle-lever-chip">وقود: <strong data-field="fuel">${formatBidiLeverHtml(b.fiscal.fuel)}</strong></span>
                <span class="bundle-lever-chip">تكافل: <strong data-field="takaful">${formatBidiLeverHtml(b.fiscal.takaful)}</strong></span>
                <span class="bundle-lever-chip">تيسيرات: <strong data-field="tax">${formatBidiLeverHtml(b.fiscal.tax)}</strong></span>
                <span class="bundle-lever-chip">إطالة آجال: <strong data-field="maturity">${formatBidiLeverHtml(b.fiscal.maturity)}</strong></span>
                <span class="bundle-lever-chip">حيز <bdi dir="ltr" class="mono-tabular">4</bdi> سنوات: <strong data-field="space4y">${formatBidiLeverHtml(b.fiscal.space4y)}</strong></span>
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

            <article class="bundle-card is-recommended is-selected" data-bundle="balanced" role="button" tabindex="0">
              <div class="bundle-head">
                <h3 class="bundle-title"><bdi dir="ltr" class="mono-tabular">2.</bdi> الحزمة المتوازنة (موصى بها)</h3>
                <span class="bundle-badge is-gold">توازن أمثل // <bdi dir="ltr" class="ltr-token">HIGHS OPTIMAL</bdi></span>
              </div>
              <div class="bundle-levers">
                <span class="bundle-lever-chip">وقود: <strong data-field="fuel">${formatBidiLeverHtml(b.balanced.fuel)}</strong></span>
                <span class="bundle-lever-chip">تكافل: <strong data-field="takaful">${formatBidiLeverHtml(b.balanced.takaful)}</strong></span>
                <span class="bundle-lever-chip">تيسيرات: <strong data-field="tax">${formatBidiLeverHtml(b.balanced.tax)}</strong></span>
                <span class="bundle-lever-chip">إطالة آجال: <strong data-field="maturity">${formatBidiLeverHtml(b.balanced.maturity)}</strong></span>
                <span class="bundle-lever-chip">حيز <bdi dir="ltr" class="mono-tabular">4</bdi> سنوات: <strong data-field="space4y">${formatBidiLeverHtml(b.balanced.space4y)}</strong></span>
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

            <article class="bundle-card" data-bundle="social" role="button" tabindex="0">
              <div class="bundle-head">
                <h3 class="bundle-title"><bdi dir="ltr" class="mono-tabular">3.</bdi> الحماية الاجتماعية <bdi dir="ltr" class="ltr-inline">(IMF WP 2026/042)</bdi></h3>
                <span class="bundle-badge">أولوية كبح التضخم وحماية الفئات</span>
              </div>
              <div class="bundle-levers">
                <span class="bundle-lever-chip">وقود: <strong data-field="fuel">${formatBidiLeverHtml(b.social.fuel)}</strong></span>
                <span class="bundle-lever-chip">تكافل: <strong data-field="takaful">${formatBidiLeverHtml(b.social.takaful)}</strong></span>
                <span class="bundle-lever-chip">تيسيرات: <strong data-field="tax">${formatBidiLeverHtml(b.social.tax)}</strong></span>
                <span class="bundle-lever-chip">استثمارات: <strong data-field="capex">${formatBidiLeverHtml(b.social.capex)}</strong></span>
                <span class="bundle-lever-chip">حيز <bdi dir="ltr" class="mono-tabular">4</bdi> سنوات: <strong data-field="space4y">${formatBidiLeverHtml(b.social.space4y)}</strong></span>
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
    const gwInput = section.querySelector('#sim-gw');
    const brentValEl = section.querySelector('#sim-brent-val');
    const rateValEl = section.querySelector('#sim-rate-val');
    const fxValEl = section.querySelector('#sim-fx-val');
    const gwValEl = section.querySelector('#sim-gw-val');
    const svgEl = section.querySelector('#sim-debt-svg');
    const presetButtons = Array.from(section.querySelectorAll('[data-preset]'));
    const bundleCards = Array.from(section.querySelectorAll('[data-bundle]'));

    if (!brentInput || !rateInput || !fxInput || !gwInput) return;

    let selectedBundle = 'balanced';

    const PRESETS = {
      baseline: { brent: 0,  rate: 0,   fx: 0,  gw: 0 },
      post_imf: { brent: 18, rate: 25,  fx: 10, gw: 5 },
      severe:   { brent: 30, rate: 200, fx: 10, gw: 0 }
    };

    function syncUI(activePresetKey) {
      const brent = parseFloat(brentInput.value) || 0;
      const rate = parseFloat(rateInput.value) || 0;
      const fx = parseFloat(fxInput.value) || 0;
      const gw = parseFloat(gwInput.value) || 0;

      const state = computeSimulationState(brent, rate, fx, gw, selectedBundle);

      if (brentValEl) brentValEl.textContent = `+${brent.toFixed(0)} $/bbl`;
      if (rateValEl) rateValEl.textContent = `+${rate.toFixed(0)} bps`;
      if (fxValEl) fxValEl.textContent = `+${fx.toFixed(1)}%`;
      if (gwValEl) gwValEl.textContent = `+${gw.toFixed(0)} GW ($${state.gasSavingsUsdM.toLocaleString('en-US')}M/yr)`;

      if (svgEl) {
        svgEl.innerHTML = renderDebtChartSvgContent(state.shockCurve, state.greenCurve, state.baselineCurve);
      }

      ['debt', 'dar95', 'fiscalSpace', 'gfn', 'surplusDeficit', 'inflation', 'realGrowth'].forEach((k) => {
        const el = section.querySelector(`[data-kpi="${k}"]`);
        if (el) el.innerHTML = state[k];
      });

      ['fiscal', 'balanced', 'social'].forEach((bKey) => {
        const card = section.querySelector(`[data-bundle="${bKey}"]`);
        if (!card) return;
        card.classList.toggle('is-selected', bKey === selectedBundle);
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
          : (p && Math.abs(p.brent - brent) < 0.01 && Math.abs(p.rate - rate) < 0.01 && Math.abs(p.fx - fx) < 0.01 && Math.abs(p.gw - gw) < 0.01);
        btn.classList.toggle('is-active', Boolean(matches));
      });
    }

    [brentInput, rateInput, fxInput, gwInput].forEach((input) => {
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
        gwInput.value = String(p.gw);
        syncUI(key);
      });
    });

    bundleCards.forEach((card) => {
      const pick = () => {
        selectedBundle = card.getAttribute('data-bundle') || 'balanced';
        syncUI(null);
      };
      card.addEventListener('click', pick);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      });
    });

    syncUI('post_imf');
  }

  /* ========================================================================
     SLIDE 08 (Warm Paper + Proof Lightbox): 63 Crimson Proofs & 18 Divergences
     ======================================================================== */
  const PROOF_TABS = [
    {
      id: 'mof',
      label: 'استراتيجية الدين MOF',
      code: 'P.10 // 78.1%',
      src: './assets/mansoub/crops/proof_mof.png',
      barTitle: 'إثبات وزارة المالية: استراتيجية الدين MTDS 2026-2029 (ص 10)',
      lightboxTitle: 'الإثبات البصري بالمربع الأحمر: استراتيجية الدين MTDS 2026-2029 (78.1%)',
      calloutTitle: 'تباين سقف 2030: 69.5% وطني مقابل مسار المراجعة السابقة',
      calloutSub: 'توثيق الانتقال إلى البرنامج الوطني 2027-2030 بعد المراجعة الثامنة (PR 26/406)',
      calloutMetric: '+2.2 / 69.5%'
    },
    {
      id: 'imf',
      label: 'مراجعة صندوق النقد IMF',
      code: 'P.11 // 73.0%',
      src: './assets/mansoub/crops/proof_imf.png',
      barTitle: 'إثبات صندوق النقد الدولي: تقرير CR 26/69 (ص 11 - الفوائد للإيرادات)',
      lightboxTitle: 'الإثبات البصري بالمربع الأحمر: تقرير صندوق النقد CR 26/69 (ص 11)',
      calloutTitle: 'سجل «السبب» | GFSM 2014: 4.9% وطني مقابل 7.1% صندوق النقد',
      calloutSub: 'فارق تبويب محاسبي موثق (IMF CR 26/69 & 26/224) لصافي الحيازة المالية',
      calloutMetric: '+2.2 نقطة'
    },
    {
      id: 'cbe',
      label: 'تقرير المركزي CBE',
      code: 'P.10 // $96.7',
      src: './assets/mansoub/crops/proof_cbe.png',
      barTitle: 'إثبات البنك المركزي المصري: تقرير السياسة النقدية Q2 2026 (ص 10)',
      lightboxTitle: 'الإثبات البصري بالمربع الأحمر: تقرير السياسة النقدية CBE Q2 2026 (ص 10)',
      calloutTitle: 'تباين تسعير الوقود: الجريدة 275 مكرر ب مقابل فرضية $75',
      calloutSub: 'تحديث تسعير أكتوبر/ديسمبر 2026 وفجوة سعر برنت بين الموازنة والسوق الفوري',
      calloutMetric: '$75 vs $95.3'
    }
  ];

  function buildSlide08Html() {
    const lead = PROOF_TABS[0];
    const tabsHtml = PROOF_TABS.map((t, idx) => `
      <button type="button" class="proof-tab-btn ${idx === 0 ? 'is-active' : ''}" data-proof-tab="${t.id}">
        <span>${t.label}</span>
        <span class="proof-tab-code">${t.code}</span>
      </button>
    `).join('');

    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.visualProofReticle,
          eyebrow: 'الذاكرة المؤسسية والإثبات البصري | الابتكار (<bdi dir="ltr" class="mono-tabular">20%</bdi>) + الأثر (<bdi dir="ltr" class="mono-tabular">30%</bdi>)',
          tag: 'SLIDE 08 // 63 PROOFS & 18 DIVERGENCES',
          headline: 'كل رقم موثق بمربع أحمر <bdi dir="ltr" class="ltr-token">2px</bdi> على صفحته الأصلية مع تفسير <bdi dir="ltr" class="mono-tabular">18</bdi> تبايناً منهجياً وسوقياً'
        })}

        <div class="proof-slide-layout">
          <div class="pillars-stack">
            <article class="pillar-card is-light-proof" style="background:#FFFFFF;border-color:#D8E0EA;">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon" style="background:rgba(11,114,133,0.08);border-color:rgba(11,114,133,0.3);color:#0B7285;">${ICONS.calendarTrack}</div>
                  <h3 class="pillar-title" style="color:#0A1B33;">فهرسة شجرية وتوحيد تقويمي (<bdi dir="ltr" class="ltr-token">FY/CY</bdi>)</h3>
                </div>
                <span class="pillar-index" style="color:#0B7285;">01</span>
              </div>
              <p class="pillar-desc" style="color:#475569;">
                شجرة موضوعات من <bdi dir="ltr" class="mono-tabular">782</bdi> عقدة بدون متجهات توحد السنة المالية المصرية والميلادية وترصد <bdi dir="ltr" class="mono-tabular">18</bdi> تبايناً مؤرخاً.
              </p>
              <span class="pillar-evidence-chip"><bdi dir="ltr" class="mono-tabular">782</bdi> عقدة فهرسة + <bdi dir="ltr" class="mono-tabular">18</bdi> تبايناً</span>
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
                تفكيك أي اختلاف رقمي إلى تباين محاسبي (<bdi dir="ltr" class="ltr-token">GFSM 2014</bdi>) أو مراجعة زمنية (<bdi dir="ltr" class="ltr-token">Vintage</bdi>) أو فجوة سوقية موثقة.
              </p>
              <span class="pillar-evidence-chip"><bdi dir="ltr" class="mono-tabular">3</bdi> مستويات تفسير برلمانية</span>
            </article>

            <article class="pillar-card is-light-proof" style="background:#FFFFFF;border-color:rgba(185,28,28,0.35);">
              <div class="pillar-card-top">
                <div class="pillar-title-group">
                  <div class="pillar-icon" style="background:rgba(185,28,28,0.08);border-color:rgba(185,28,28,0.35);color:#B91C1C;">${ICONS.visualProofReticle}</div>
                  <h3 class="pillar-title" style="color:#0A1B33;">إثبات بصري بالسطر والصفحة</h3>
                </div>
                <span class="pillar-index" style="color:#B91C1C;">03</span>
              </div>
              <p class="pillar-desc" style="color:#475569;">
                قص آلي للفقرة والجدول من الوثيقة الأصلية بإطار قرمزي <bdi dir="ltr" class="ltr-token">2px</bdi> عبر <bdi dir="ltr" class="mono-tabular">54</bdi> وثيقة و <bdi dir="ltr" class="mono-tabular">14</bdi> جهة.
              </p>
              <span class="pillar-evidence-chip is-crimson"><bdi dir="ltr" class="mono-tabular">63</bdi> إثباتاً عبر <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة</span>
            </article>
          </div>

          <div class="proof-visual-col">
            <div class="proof-switcher-row" role="tablist" aria-label="معاينة الإثباتات القرمزية">
              ${tabsHtml}
            </div>

            <div class="proof-hero-frame" id="proof-hero-trigger" role="button" tabindex="0" data-lightbox-src="${lead.src}" data-lightbox-title="${lead.lightboxTitle}">
              <div class="proof-frame-bar">
                <span id="proof-bar-title">${lead.barTitle}</span>
                <span class="proof-crimson-tag">2PX CRIMSON PROOF</span>
              </div>
              <div class="proof-hero-img-wrap">
                <img id="proof-hero-img" src="${lead.src}" alt="لقطة صفحة الوثيقة الأصلية مع المربع الأحمر للإثبات البصري" />
              </div>
            </div>

            <div class="proof-bottom-strip">
              <span class="proof-zoom-hint">انقر على الإثبات للمعاينة المكبرة</span>

              <div class="proof-callout-card" role="button" tabindex="0" data-lightbox-src="./assets/bousla/02c_v32_why_modal_dark.png" data-lightbox-title="منظومة «السبب»: تفسير التباين المنهجي لبيانات العجز الكلي (4.9% مقابل 7.1%)">
                <div class="proof-callout-copy">
                  <div class="proof-callout-title" id="proof-callout-title">${lead.calloutTitle}</div>
                  <div class="proof-callout-sub" id="proof-callout-sub">${lead.calloutSub}</div>
                </div>
                <div class="proof-callout-metrics">
                  <span class="proof-callout-val" id="proof-callout-metric">${lead.calloutMetric}</span>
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
    const tabs = Array.from(section.querySelectorAll('[data-proof-tab]'));
    const heroTrigger = section.querySelector('#proof-hero-trigger');
    const heroImg = section.querySelector('#proof-hero-img');
    const barTitle = section.querySelector('#proof-bar-title');
    const calloutTitle = section.querySelector('#proof-callout-title');
    const calloutSub = section.querySelector('#proof-callout-sub');
    const calloutMetric = section.querySelector('#proof-callout-metric');

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-proof-tab');
        const item = PROOF_TABS.find((p) => p.id === id);
        if (!item) return;
        tabs.forEach((t) => t.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (heroImg) heroImg.src = item.src;
        if (heroTrigger) {
          heroTrigger.setAttribute('data-lightbox-src', item.src);
          heroTrigger.setAttribute('data-lightbox-title', item.lightboxTitle);
        }
        if (barTitle) barTitle.textContent = item.barTitle;
        if (calloutTitle) calloutTitle.textContent = item.calloutTitle;
        if (calloutSub) calloutSub.textContent = item.calloutSub;
        if (calloutMetric) calloutMetric.textContent = item.calloutMetric;
      });
    });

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
     SLIDE 09 (Dark Obsidian): 4-Page AR/EN Ministerial Brief + Surgical Edit
     ======================================================================== */
  function buildSlide09Html() {
    const takeaways = [
      {
        code: '01 // 11 SECTIONS',
        title: '<bdi dir="ltr" class="mono-tabular">11</bdi> قسماً في <bdi dir="ltr" class="mono-tabular">4</bdi> صفحات مركزة',
        desc: 'صياغة تنفيذية مدمجة تغطي الصدمة وتطور الدين وسقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi> وحزم السياسات في <bdi dir="ltr" class="mono-tabular">4</bdi> صفحات جاهزة للاجتماع.'
      },
      {
        code: '02 // SURGICAL EDIT',
        title: 'تعديل جراحي لكل فقرة منفردة',
        desc: 'توجيه أو اختصار أو إعادة صياغة أي قسم بعينه مع إبقاء جميع الأرقام والجداول الحتمية محمية بالكامل.'
      },
      {
        code: '03 // PARLIAMENT Q&A',
        title: 'ملحق الردود البرلمانية والفوارق',
        desc: 'إجابات موثقة بأرقام الصفحات حول فوارق التبويب المحاسبي وإحلال الطاقة المتجددة أمام اللجان المختصة.'
      },
      {
        code: '04 // BILINGUAL TYPST',
        title: 'تطابق فوري (<bdi dir="ltr" class="ltr-token">4 AR / 4 EN</bdi>)',
        desc: 'تصدير <bdi dir="ltr" class="ltr-token">Typst PDF</bdi> عربي وإنجليزي بنفس البنية الرقمية (<bdi dir="ltr" class="ltr-token">Ref 718_852aa6</bdi>) دون تحذيرات أو أصفار آلية.'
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
          tag: 'SLIDE 09 // 4-PAGE MINISTERIAL BRIEF',
          headline: 'من المحاكاة الحية إلى مذكرة عرض وزارية من <bdi dir="ltr" class="mono-tabular">4</bdi> صفحات (<bdi dir="ltr" class="ltr-token">AR / EN</bdi>) بتعديل جراحي آمن'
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
                <span class="stageshow-url"><bdi dir="ltr" class="ltr-token">MANSOUB STUDIO</bdi><span style="opacity:0.45;">|</span><span>تعديل جراحي لكل قسم</span></span>
                <span class="stageshow-live-pill">TYPST ENGINE</span>
              </div>
              <div class="memo-ui-img-wrap">
                <img src="./assets/mansoub/ui_memo_studio_ar.png" alt="واجهة استوديو المذكرة الوزارية ذات التعديل الجراحي في منظومة مَنْسوب" />
              </div>
            </div>

            <div class="memo-pdf-stack" aria-label="معاينة صفحة المذكرة الوزارية PDF">
              <div class="memo-lang-bar" role="group" aria-label="تبديل لغة المذكرة الوزارية">
                <button type="button" class="memo-lang-btn is-active" data-brief-lang="ar">النسخة العربية</button>
                <button type="button" class="memo-lang-btn" data-brief-lang="en">English Parity</button>
              </div>
              <div class="memo-pdf-front">
                <img id="memo-brief-img" src="./assets/mansoub/brief_post_imf_ar_p01.png" alt="الصفحة الأولى من المذكرة الوزارية الرسمية لما بعد الصندوق بصيغة PDF" />
              </div>
              <span class="memo-pdf-caption" id="memo-brief-caption">TYPST VECTOR A4 // 4 PAGES AR (REF 718_852aa6)</span>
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

  function mountSlide09BriefToggle(section, exportMode) {
    if (exportMode || !section) return;
    const btns = Array.from(section.querySelectorAll('[data-brief-lang]'));
    const imgEl = section.querySelector('#memo-brief-img');
    const capEl = section.querySelector('#memo-brief-caption');
    const ASSETS = {
      ar: {
        src: './assets/mansoub/brief_post_imf_ar_p01.png',
        cap: 'TYPST VECTOR A4 // 4 PAGES AR (REF 718_852aa6)',
        alt: 'الصفحة الأولى من المذكرة الوزارية العربية الرسمية لما بعد الصندوق'
      },
      en: {
        src: './assets/mansoub/brief_post_imf_en_p01.png',
        cap: 'TYPST VECTOR A4 // 4 PAGES EN (REF 718_852aa6)',
        alt: 'Page 1 of the English Ministerial Brief for Egypt Post-IMF 2027-2030 Program'
      }
    };
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-brief-lang');
        const cfg = ASSETS[lang];
        if (!cfg) return;
        btns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (imgEl) {
          imgEl.src = cfg.src;
          imgEl.alt = cfg.alt;
        }
        if (capEl) capEl.textContent = cfg.cap;
      });
    });
  }

  /* ========================================================================
     SLIDE 10 (Warm Paper): Security, Law 151/2020, INQ-TE-2026-13 OSS & APIs
     ======================================================================== */
  function buildSlide10Html() {
    const cards = [
      {
        icon: ICONS.shieldLock,
        phase: 'LAW 151/2020',
        sovereign: true,
        title: 'حوكمة البيانات وقانون <bdi dir="ltr" class="ltr-inline">151/2020</bdi>',
        desc: 'صفر بيانات شخصية (<bdi dir="ltr" class="ltr-token">Zero-PII</bdi>) داخل جميع الجداول، وسجل تدقيق سيادي غير قابل للتعديل لكل محاكاة.',
        checks: [
          'قصر النطاق على المؤشرات المالية الكلية فقط',
          'توثيق آلي ببصمة زمنية ومصدر كل رقم (<bdi dir="ltr" class="ltr-token">audit_logs</bdi>)'
        ],
        meta: 'ZERO PII // IMMUTABLE AUDIT LOG'
      },
      {
        icon: ICONS.serverAirgap,
        phase: 'AIR-GAP READY',
        sovereign: true,
        title: 'تشغيل محلي معزول بالكامل',
        desc: 'خادم محلي وخزينة <bdi dir="ltr" class="ltr-token">SQLite WAL</bdi> بحاوية <bdi dir="ltr" class="ltr-token">Docker</bdi> جاهزة للنشر داخل الشبكة الحكومية دون أي اعتماد سحابي متكرر.',
        checks: [
          'يعمل بكامل كفاءته دون اتصال إنترنت خارجي',
          'مسار ترقية سلس لقواعد البيانات المركزية داخل إي فاينانس'
        ],
        meta: '100% LOCAL // ZERO RECURRING CLOUD'
      },
      {
        icon: ICONS.checkVerified,
        phase: 'INQ-TE-2026-13',
        sovereign: false,
        title: 'إفصاح التراخيص مفتوحة المصدر',
        desc: 'مبني بالكامل على برمجيات وأوزان مفتوحة ومعلنة التراخيص دون أي مكوّن مغلق أو مقيد الملكية.',
        checks: [
          '<bdi dir="ltr" class="ltr-flow">Python (PSF), FastAPI (MIT), SciPy HiGHS (BSD)</bdi>',
          '<bdi dir="ltr" class="ltr-flow">SQLite FTS5 (PD), Typst (Apache-2.0), PyMuPDF (AGPL-3.0)</bdi>'
        ],
        meta: 'FULL OSS COMPLIANCE // INQ-TE-2026-13'
      },
      {
        icon: ICONS.apiNetwork,
        phase: 'POST-HACKATHON API',
        sovereign: false,
        title: 'جاهزية التكامل المؤسسي القياسي',
        desc: 'عقود واجهات برمجة قياسية جاهزة للتكامل بعد الهاكاثون مع منظومات الوزارة داخل الشبكة المؤمّنة.',
        checks: [
          'ربط مباشر مع <bdi dir="ltr" class="ltr-token">GFMIS</bdi> وجدار استحقاقات وحدة إدارة الدين',
          'دعم تقارير موازنة البرامج والأداء <bdi dir="ltr" class="ltr-token">FY 2027/28 PBB</bdi>'
        ],
        meta: 'GFMIS // DEBT UNIT // FY27/28 PBB'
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
          eyebrow: 'الأمان السيادي والملكية المفتوحة | الملاءمة التقنية (<bdi dir="ltr" class="mono-tabular">20%</bdi>) + الجدوى (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 10 // SOVEREIGN SECURITY & INQ-TE-2026-13',
          headline: 'تشغيل محلي معزول متوافق مع قانون <bdi dir="ltr" class="mono-tabular">151/2020</bdi> وإفصاح كامل للتراخيص مفتوحة المصدر'
        })}

        <div class="slide-body-stage">
          <div class="readiness-grid-4">
            ${gridHtml}
          </div>

          <div class="pipeline-audit-strip">
            <span>السيادة الكاملة للبيانات: لا تغادر أي بيانات مالية خوادم الدولة، وجميع المكونات مفتوحة المصدر وفق إفصاح التراخيص المعتمد.</span>
            <span class="pipeline-audit-badge">HOSTING: SOVEREIGN AIR-GAP / E-FINANCE</span>
          </div>
        </div>

        ${renderSlideFooter('10')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 11 (Dark Obsidian): نتائج التحقق الفعلي (3b0af07 Ground Truth)
     ======================================================================== */
  function buildSlide11Html() {
    const metrics = [
      {
        tag: 'SOLVER LATENCY',
        num: '<bdi dir="ltr" class="ltr-token">&lt; 15 ms (8.6 ms)</bdi>',
        desc: 'زمن الحل الحتمي الكامل للمعادلات الست وبحوث العمليات <bdi dir="ltr" class="ltr-token">HiGHS</bdi>.',
        sub: 'ZERO-LLM-MATH // SCIPY + HIGHS'
      },
      {
        tag: 'ARCHIVE COVERAGE',
        num: '<bdi dir="ltr" class="mono-tabular">54</bdi> وثيقة و <bdi dir="ltr" class="mono-tabular">63</bdi> إثباتاً',
        desc: 'تغطية فعلية عبر <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة وطنية ودولية بإطار قرمزي <bdi dir="ltr" class="ltr-token">2px</bdi>.',
        sub: '14 / 14 INSTITUTIONS VERIFIED'
      },
      {
        tag: 'TOC & DIVERGENCES',
        num: '<bdi dir="ltr" class="mono-tabular">782</bdi> عقدة و <bdi dir="ltr" class="mono-tabular">18</bdi> تبايناً',
        desc: 'فهرسة شجرية بدون متجهات ورصد موثق للفوارق المنهجية والزمنية.',
        sub: 'VECTORLESS TOC + WHY REGISTER'
      },
      {
        tag: 'MINISTERIAL DOSSIER',
        num: '<bdi dir="ltr" class="mono-tabular">4</bdi> صفحات (<bdi dir="ltr" class="ltr-token">AR / EN</bdi>)',
        desc: 'تصدير <bdi dir="ltr" class="ltr-token">Typst PDF</bdi> من <bdi dir="ltr" class="mono-tabular">11</bdi> قسماً مع تعديل جراحي لكل فقرة منفردة.',
        sub: '4 AR / 4 EN // REF 718_852AA6'
      },
      {
        tag: 'POST-IMF HORIZON',
        num: '<bdi dir="ltr" class="mono-tabular">69.5%</bdi> و <bdi dir="ltr" class="mono-tabular">4.8</bdi> تريليون',
        desc: 'معايرة دقيقة لمسار <bdi dir="ltr" class="ltr-token">2027-2030</bdi> والجريدة الرسمية <bdi dir="ltr" class="mono-tabular">275</bdi> مكرر ب.',
        sub: 'PR 26/406 // $200M/GW OFFSET'
      },
      {
        tag: 'OFFLINE SOVEREIGNTY',
        num: '<bdi dir="ltr" class="ltr-token">100%</bdi> تشغيل محلي',
        desc: 'صفر بيانات شخصية مع بديل حتمي كامل عند انقطاع الشبكة الخارجية.',
        sub: 'LAW 151/2020 // AIR-GAP PROVEN'
      }
    ];

    const bentoHtml = metrics.map((m) => `
      <article class="audit-card">
        <div class="audit-card-top">
          <span class="audit-tag">${m.tag}</span>
          <span class="eq-num-pill">VERIFIED 3B0AF07</span>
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
          eyebrow: 'نتائج التحقق الفعلي | الجاهزية والجدوى (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 11 // VERIFIED TELEMETRY',
          headline: 'منظومة مَنْسوب عاملة فعلياً ومختبرة على بيانات <bdi dir="ltr" class="mono-tabular">14</bdi> ديسمبر <bdi dir="ltr" class="mono-tabular">2026</bdi> قبل بدء المرحلة الثانية'
        })}

        <div class="audit-bento-grid">
          ${bentoHtml}
        </div>

        ${renderSlideFooter('11')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 12 (Light Paper): 100% Open-Data 4-Week Stage 2 Execution Plan
     ======================================================================== */
  function buildSlide12Html() {
    const weeks = [
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">1</bdi>',
        dates: 'OPEN DATA FEEDS',
        desc: 'توحيد مسارات واجهات البيانات الرسمية المفتوحة للجمهور دون الحاجة لأي بيانات مقيدة.',
        tasks: [
          'ربط موصلات البنك الدولي وبنك التسويات والمنظمة الاقتصادية',
          'سحب إصدارات الطاقة الأمريكية وصندوق النقد وتوحيد التقويم'
        ],
        deliverable: 'INQ-DEC-03-2026-01 // 100% OPEN DATA'
      },
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">2</bdi>',
        dates: 'EWS & OCR SCALE',
        desc: 'معايرة مؤشرات الإنذار المبكر اليومية وتوسيع فحص صفحات الأرشيف عبر <bdi dir="ltr" class="mono-tabular">14</bdi> جهة.',
        tasks: [
          'تحسين قراءة الجداول العربية في الإصدارات المنشورة رسمياً',
          'توسيع تغطية الإثباتات القرمزية وسجل الفوارق الزمنية'
        ],
        deliverable: '14 INSTITUTIONS // PAGE-PROOF AUDIT'
      },
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">3</bdi>',
        dates: 'POLICY LAB TESTS',
        desc: 'اختبار سيناريوهات الطاقة والغذاء والفائدة وإحلال الطاقة المتجددة مع لجان السياسات.',
        tasks: [
          'محاكاة حساسية سقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi> وحيز <bdi dir="ltr" class="mono-tabular">4.8</bdi> تريليون جنيه',
          'مراجعة ردود اللجان البرلمانية في المذكرات العربية والإنجليزية'
        ],
        deliverable: 'STRESS MATRIX // RENEWABLES OFFSET'
      },
      {
        week: 'الأسبوع <bdi dir="ltr" class="mono-tabular">4</bdi>',
        dates: 'AIR-GAP HANDOFF',
        desc: 'تسليم حزمة النشر المحلي وتوثيق الواجهات القياسية للتكامل بعد الهاكاثون.',
        tasks: [
          'إعداد عقود الربط مع <bdi dir="ltr" class="ltr-token">GFMIS</bdi> ووحدة إدارة الدين',
          'تجهيز نموذج موازنة البرامج والأداء <bdi dir="ltr" class="ltr-token">FY 2027/28</bdi>'
        ],
        deliverable: 'SOVEREIGN PACKAGE // POST-HACKATHON READY'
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
          eyebrow: 'خطة التنفيذ للمرحلة الثانية | الجدوى (<bdi dir="ltr" class="mono-tabular">15%</bdi>) + الاستدامة (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 12 // 100% OPEN-DATA STAGE 2 PLAN',
          headline: 'خطة تنفيذ من <bdi dir="ltr" class="mono-tabular">4</bdi> أسابيع تعتمد <bdi dir="ltr" class="mono-tabular">100%</bdi> على البيانات الرسمية المفتوحة للجمهور (<bdi dir="ltr" class="ltr-token">INQ-DEC-03-2026-01</bdi>)'
        })}

        <div class="slide-body-stage">
          <div class="roadmap-svg-wrap">
            <svg class="roadmap-svg" direction="ltr" viewBox="0 0 1680 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="الخط الزمني لتنفيذ المرحلة الثانية في 4 أسابيع بالبيانات المفتوحة">
              <line x1="180" y1="54" x2="1500" y2="54" stroke="#CBD5E1" stroke-width="2" />
              <line x1="1460" y1="54" x2="1080" y2="54" stroke="#0B7285" stroke-width="2.5" />
              <line x1="1040" y1="54" x2="660" y2="54" stroke="#0B7285" stroke-width="2.5" />
              <line x1="620" y1="54" x2="240" y2="54" stroke="#C8A24E" stroke-width="2.5" />

              <circle cx="1470" cy="54" r="18" fill="#0A1B33" stroke="#0B7285" stroke-width="2.5" />
              <text x="1470" y="59" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W1</text>
              <text x="1470" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">توحيد المصادر المفتوحة</text>

              <circle cx="1050" cy="54" r="18" fill="#0A1B33" stroke="#0B7285" stroke-width="2.5" />
              <text x="1050" y="59" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W2</text>
              <text x="1050" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">معايرة الإنذار والإثباتات</text>

              <circle cx="630" cy="54" r="18" fill="#0A1B33" stroke="#0B7285" stroke-width="2.5" />
              <text x="630" y="59" fill="#F8FAFC" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W3</text>
              <text x="630" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">اختبار سيناريوهات 2030</text>

              <circle cx="210" cy="54" r="18" fill="#C8A24E" stroke="#0A1B33" stroke-width="2.5" />
              <text x="210" y="59" fill="#0A1B33" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">W4</text>
              <text x="210" y="96" fill="#0A1B33" font-family="Alexandria, sans-serif" font-size="15" font-weight="700" text-anchor="middle">حزمة النشر وجاهزية GFMIS</text>

              <text x="840" y="22" fill="#0B7285" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" letter-spacing="0.08em" text-anchor="middle">STAGE 2 EXECUTION: 100% PUBLIC OPEN DATA (ZERO RESTRICTED FEEDS) // RTL TIMELINE</text>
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
     SLIDE 13 (Dark Obsidian): Real 3-Engineer Egyptian Team & Sustainability
     ======================================================================== */
  function buildSlide13Html() {
    return `
      <div class="slide-grid-bg" aria-hidden="true"></div>
      <div class="slide-inner">
        ${renderSlideHeader({
          icon: ICONS.teamProfile,
          eyebrow: 'الفريق المتكامل والاستدامة | الفريق والاستدامة (<bdi dir="ltr" class="mono-tabular">15%</bdi>)',
          tag: 'SLIDE 13 // TEAM & SUSTAINABILITY',
          headline: 'فريق مصري ثلاثي التخصص يجمع معمارية السياسات المالية وبحوث العمليات وأمن النظم'
        })}

        <div class="slide-body-stage">
          <div class="team-grid-3">
            <article class="team-card is-lead">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.teamProfile}</div>
                  <span class="team-role-tag">ROLE 01 // LEAD ARCHITECT</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">قائد الفريق ومعماري منظومات السياسات المالية</h3>
                <div class="team-member-name" style="margin-top:10px;">د. محمد أمير</div>
                <span class="team-member-origin">EGYPT // DR. MOHAMED AMIR</span>
              </div>
              <p class="team-scope">
                معمارية منظومات الرقابة المالية والسياسات الكلية، التحقق الحتمي، وبناء التنفيذ المؤسسي القابل للاعتماد الحكومي.
              </p>
              <ul class="team-deliverables">
                <li><span>تصميم عزل <bdi dir="ltr" class="ltr-inline">Zero-LLM-Math</bdi> ومعايرة المعادلات الست على البيان المالي <bdi dir="ltr" class="ltr-inline">FY 26/27</bdi></span></li>
                <li><span>هندسة شجرة الفهرسة (<bdi dir="ltr" class="mono-tabular">782</bdi> عقدة) والإثباتات القرمزية عبر <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة</span></li>
                <li><span>تطوير استوديو المذكرة الوزارية (<bdi dir="ltr" class="mono-tabular">4</bdi> صفحات <bdi dir="ltr" class="ltr-inline">AR / EN</bdi>) والتعديل الجراحي</span></li>
              </ul>
              <div class="team-footer-tag">FINANCIAL CONTROL // DETERMINISTIC AUDIT</div>
            </article>

            <article class="team-card">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.balanceScale}</div>
                  <span class="team-role-tag">ROLE 02 // QUANT &amp; OR</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">مسؤول النمذجة الكمية وبحوث العمليات</h3>
                <div class="team-member-name" style="margin-top:10px;">م. أحمد سلطان</div>
                <span class="team-member-origin">JAPAN // ENG. AHMED SOULTAN</span>
              </div>
              <p class="team-scope">
                هندسة كيميائية ونمذجة رياضية متقدمة، تحسين بدائل السياسات بمحرك <bdi dir="ltr" class="ltr-inline">HiGHS</bdi>، وموازنات الطاقة والسلع الأساسية.
              </p>
              <ul class="team-deliverables">
                <li><span>صياغة نموذج المفاضلة <bdi dir="ltr" class="ltr-inline">HiGHS MILP</bdi> لثني منحنى الدين نحو سقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi></span></li>
                <li><span>معايرة توازن الطاقة وإحلال المتجددة (<bdi dir="ltr" class="ltr-inline">$200M/yr per 1 GW</bdi>)</span></li>
                <li><span>تحقق سلاسل القمح وبرنت والفارق المنهجي مع معيار <bdi dir="ltr" class="ltr-inline">GFSM 2014</bdi></span></li>
              </ul>
              <div class="team-footer-tag">CHEMICAL ENG // HIGHS OR // ENERGY BALANCE</div>
            </article>

            <article class="team-card">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.serverAirgap}</div>
                  <span class="team-role-tag">ROLE 03 // SECURITY &amp; GOV</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">مسؤول أمن النظم وحوكمة البيانات والاستدامة</h3>
                <div class="team-member-name" style="margin-top:10px;">م. محمد شاور</div>
                <span class="team-member-origin">GERMANY // ENG. MOHAMED SHAWER</span>
              </div>
              <p class="team-scope">
                هندسة ميكاترونكس وأمن نظم صفري الثقة، حوكمة البيانات وفق قانون <bdi dir="ltr" class="ltr-inline">151/2020</bdi>، واستدامة النشر المؤسسي.
              </p>
              <ul class="team-deliverables">
                <li><span>تدقيق حوكمة <bdi dir="ltr" class="ltr-inline">Zero-PII</bdi> وسجل المراجعة غير القابل للتلاعب لقانون <bdi dir="ltr" class="ltr-inline">151/2020</bdi></span></li>
                <li><span>مراجعة بيئة التشغيل المغلق (<bdi dir="ltr" class="ltr-inline">Air-Gap</bdi>) وإفصاح التراخيص <bdi dir="ltr" class="ltr-inline">INQ-TE-2026-13</bdi></span></li>
                <li><span>تصميم مسار التكامل المستدام مع <bdi dir="ltr" class="ltr-inline">GFMIS</bdi> وموازنة البرامج <bdi dir="ltr" class="ltr-inline">2027/28</bdi></span></li>
              </ul>
              <div class="team-footer-tag">MECHATRONICS // ZERO-TRUST // LAW 151/2020</div>
            </article>
          </div>

          <div class="sustainability-strip">
            <div class="sustain-pill">
              <span>ملكية فكرية مصرية <bdi dir="ltr" class="mono-tabular">100%</bdi></span>
              <span class="sustain-pill-code">SOVEREIGN IP</span>
            </div>
            <div class="sustain-pill">
              <span>تشغيل محلي بدون اشتراكات سحابية متكررة</span>
              <span class="sustain-pill-code">ZERO CLOUD LOCK-IN</span>
            </div>
            <div class="sustain-pill">
              <span>جاهز للتكامل مع <bdi dir="ltr" class="ltr-token">GFMIS</bdi> ووحدة الدين</span>
              <span class="sustain-pill-code">STAGE 2 &amp; PILOT READY</span>
            </div>
          </div>
        </div>

        ${renderSlideFooter('13')}
      </div>
    `;
  }

  /* ========================================================================
     SLIDE 14 (Dark Obsidian + Sovereign Compass Finale): Live Links & Handoff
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

            <h1 class="hero-title" style="font-size:52px;">
              مَنْسوب: قرار مالي كلي حتمي لمرحلة ما بعد الصندوق وموثق بالصفحة لوزارة المالية
            </h1>

            <div class="hero-rule-divider" aria-hidden="true" style="margin-top:8px;margin-bottom:24px;"></div>

            <div class="finale-anchors-row">
              <div class="finale-anchor-card">
                <div class="finale-anchor-title">حسابات في <bdi dir="ltr" class="ltr-token">&lt; 15 ms (8.6 ms)</bdi></div>
                <div class="finale-anchor-sub">6 EQUATIONS // HIGHS MILP</div>
              </div>
              <div class="finale-anchor-card">
                <div class="finale-anchor-title"><bdi dir="ltr" class="mono-tabular">54</bdi> وثيقة و <bdi dir="ltr" class="mono-tabular">63</bdi> إثباتاً</div>
                <div class="finale-anchor-sub">14 INSTITUTIONS // 18 DIVERGENCES</div>
              </div>
              <div class="finale-anchor-card">
                <div class="finale-anchor-title">سقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi> وحيز <bdi dir="ltr" class="mono-tabular">4.8</bdi> تريليون</div>
                <div class="finale-anchor-sub">AIR-GAP // LAW 151/2020 READY</div>
              </div>
            </div>

            <div class="finale-closing-card">
              <div class="finale-closing-text">
                <div class="finale-closing-lead">
                  فريق منسوب مستعد للمرحلة الثانية والتشغيل التجريبي على البيانات المفتوحة مع وزارة المالية و <bdi dir="ltr" class="ltr-inline">ITIDA</bdi> وإي فاينانس
                </div>
                <div class="finale-contact-line">
                  MANSOUB TEAM: DR. MOHAMED AMIR · ENG. AHMED SOULTAN · ENG. MOHAMED SHAWER // DEC-03
                </div>
              </div>
              <a class="finale-qr-box" id="finale-proof-link" href="${DRIVE_PROOF_PACK_URL}" target="_blank" rel="noopener noreferrer" aria-label="فتح مجلد الإثباتات وفيديو الشرح على Google Drive">
                <span class="finale-qr-ar">حزمة الإثباتات &#8599;</span>
                <span>DRIVE PROOF PACK</span>
                <span>VIDEO + PDFS</span>
              </a>
            </div>
          </div>

          <div class="hero-compass-col">
            ${compassMarkup}
          </div>
        </div>

        ${renderSlideFooter('14', 'وزارة المالية المصرية | هيئة تنمية صناعة تكنولوجيا المعلومات (<bdi dir="ltr" class="ltr-token">ITIDA</bdi>) | مركز <bdi dir="ltr" class="ltr-token">SECC</bdi> | إي فاينانس')}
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
      title: 'مَنْسوب (Mansoub): منظومة السياسات المالية الكلية والإنذار المبكر',
      render: buildSlide01Html,
      notes: 'مساء الخير يا فندم، إحنا فريق منسوب ومش جايين نعرض شات بوت، إحنا جايين بغرفة عمليات مالية كاملة شغالة فعلياً على بيانات 14 ديسمبر 2026 وبداية مسار ما بعد الصندوق 2027-2030. منظومة منسوب بتحسب 6 معادلات حتمية مع بحوث العمليات HiGHS في أقل من 15 مللي ثانية، ومربوطة بعدد 54 وثيقة من 14 مؤسسة و63 إثباتاً بصرياً بالمربع الأحمر و18 تبايناً مفسراً، وبتصدر مذكرة وزارية من 4 صفحات باللغتين العربية والإنجليزية.'
    },
    {
      id: 'slide-02',
      number: 2,
      theme: 'light',
      title: 'الفجوة الاستراتيجية: واقع 14 ديسمبر 2026 ومسار 69.5%',
      render: buildSlide02Html,
      notes: 'بعد إتمام مصر المراجعة الثامنة والأخيرة مع صندوق النقد بقيمة 2.3 مليار دولار منها 800 مليون للصلابة المناخية، الدولة دخلت برنامج 2027-2030 بسقف دين 69.5% ومستهدف حيز مالي 4.8 تريليون جنيه. التحدي إن أي صدمة ليلية في الفائدة أو الوقود بتضرب الموازنة قبل نهاية الشهر لأن 43% من الدين المحلي بيستحق خلال سنة واحدة بعائد عملية رئيسية 20.50%، وقرار تحريك الوقود في الجريدة الرسمية 275 مكرر ب في 10 ديسمبر مع سعر صرف 54 وتضخم 14.3% بيخلي كل جيجاوات طاقة متجددة يوفر 200 مليون دولار غاز سنوياً، وفوق ده محتاجين تفسير فوري لعدد 18 تبايناً بين الموازنة وتقارير الصندوق.'
    },
    {
      id: 'slide-03',
      number: 3,
      theme: 'dark',
      title: 'الحل السيادي: غرفة عمليات مَنْسوب (DEC-03)',
      render: buildSlide03Html,
      notes: 'منسوب بيشتغل على 3 ركائز عملية: أولاً فصل كامل للحسابات عن الذكاء اللغوي في أقل من 15 مللي ثانية مع مقارنة 3 حزم سياسات مثلى عبر HiGHS؛ ثانياً ذاكرة مؤسسية من 54 وثيقة عبر 14 مؤسسة و782 عقدة فهرسة شجرية و63 إثباتاً بالمربع الأحمر؛ وثالثاً مذكرة وزارية من 11 قسماً في 4 صفحات عربي وإنجليزي مع تعديل جراحي لكل فقرة منفردة من غير ما يلمس ولا رقم. واللي قدامكم لقطة حية من النظام وهو شغال فعلياً.'
    },
    {
      id: 'slide-04',
      number: 4,
      theme: 'light',
      title: 'المعمارية الهندسية: عزل Zero-LLM-Math والفهرسة الشجرية',
      render: buildSlide04Html,
      notes: 'هندسياً عندنا بوابة عزل صارمة اسمها Zero-LLM-Math: يعني النموذج اللغوي ممنوع تماماً يحسب أي رقم. الخطوة الأولى بتستوعب 54 وثيقة وتفهرسها في 782 عقدة شجرية بدون قواعد متجهية مبهمة؛ الخطوة الثانية بتوحد السنة المالية المصرية والميلادية في خزينة SQLite WAL مع سجل 18 تبايناً؛ والخطوة الثالثة في Python وSciPy وHiGHS بتحل المعادلات الست في 8.6 مللي ثانية وتطلع المذكرة ذات الأربع صفحات.'
    },
    {
      id: 'slide-05',
      number: 5,
      theme: 'dark',
      title: 'الهيكل الرياضي المعتمد: 6 معادلات كمية + HiGHS',
      render: buildSlide05Html,
      onMount: mountSlide05Equations,
      notes: 'تقدروا تضغطوا على أي معادلة من الستة قدامكم لتشوفوا معايرتها الفعلية على بيانات 14 ديسمبر: قانون تطور الدين بيدينا 81.31% في السنة الأولى، وجدار الاستحقاق MTDS بيعكس إعادة تسعير 43% وفوائد إلى إيرادات 70.87%، ومعادلة QMFF بتربط التضخم 15.17% والنمو 4.57%، وسقف المخاطر Skewed-t مع ACI-CQR عند 93.55%، ومحرك HiGHS MILP بيختار بين 3 حزم سياسات، ومؤشر MIDAS اليومي عند 0.781 بيحسب أثر الوقود والطاقة المتجددة يوم بيوم.'
    },
    {
      id: 'slide-06',
      number: 6,
      theme: 'light',
      title: 'التغطية المؤسسية: 14 مؤسسة و 54 وثيقة و 63 إثباتاً',
      render: buildSlide06Html,
      notes: 'الأرشيف مبني بالكامل على 14 مؤسسة رسمية: 3 جهات وطنية هي وزارة المالية والبنك المركزي والجهاز المركزي للتعبئة العامة والإحصاء، مع 11 مؤسسة دولية من صندوق النقد والبنك الدولي للفاو وEIA وBIS وOECD وUNCTAD. بإجمالي 54 وثيقة رسمية، 782 عقدة فهرسة شجرية، 63 إثباتاً مقصوصاً بالمربع الأحمر، و18 تبايناً مفسراً.'
    },
    {
      id: 'slide-07',
      number: 7,
      theme: 'dark',
      title: 'المحاكاة الفورية: ثني منحنى الدين نحو سقف 69.5%',
      render: buildSlide07Html,
      onMount: mountSlide07Simulator,
      notes: 'هنا لحظة التشغيل الحي قدام اللجنة: في وضع ما بعد الصندوق 14 ديسمبر بنشوف دين السنة الأولى 81.31% وسقف المخاطر 93.55% وحيز السنة الأولى 1,147.5 مليار جنيه، وبنقدر نحرك منزلق الطاقة المتجددة عشان نشوف وفر الغاز 200 مليون دولار لكل جيجاوات. والأهم إن الرسم اللي تحت بيوضح بالخط الفضي مسار الموازنة (69.32% في 2029/2030)، وبالخط الأحمر مسار الصدمة دون استجابة (76.32%)، وبالخط الأخضر أثر حزمة HiGHS الموصى بها اللي بترجع الدين إلى 69.26% دون سقف 69.5%، مع حيز مالي تراكمي لأربع سنوات بيوصل 7.26 تريليون متخطياً مستهدف 4.8 تريليون.'
    },
    {
      id: 'slide-08',
      number: 8,
      theme: 'light',
      title: 'الإثباتات القرمزية (63) وسجل التباينات (18)',
      render: buildSlide08Html,
      onMount: mountSlide08Lightbox,
      notes: 'أي قيادي في الوزارة لما يشوف رقم بيسأل: مصدره فين وليه مختلف عن رقم الصندوق؟ تقدروا تبدلوا هنا بين إثبات وزارة المالية وصندوق النقد والبنك المركزي، وتضغطوا على أي إثبات فيفتح صفحة الوثيقة الأصلية مكبرة بالمربع الأحمر 2px، ومعاه سجل السبب اللي بيفصل بين فرق التبويب GFSM 2014 والمراجعة الزمنية والقفزة السوقية عبر 18 تبايناً موثقاً.'
    },
    {
      id: 'slide-09',
      number: 9,
      theme: 'dark',
      title: 'المذكرة الوزارية: 4 صفحات (عربي / إنجليزي) وتعديل جراحي',
      render: buildSlide09Html,
      onMount: mountSlide09BriefToggle,
      notes: 'بعد المحاكاة في أقل من ثانية، صانع القرار بيحصل على مذكرة عرض من 11 قسماً مضغوطة باحترافية في 4 صفحات فقط باللغتين العربية والإنجليزية. تقدروا تضغطوا على زر النسخة العربية أو English Parity عشان تشوفوا التطابق الكامل في نفس المرجع 718_852aa6، مع ميزة التعديل الجراحي لكل فقرة منفردة في الاستوديو من غير أي تغيير أو خطأ في الأرقام.'
    },
    {
      id: 'slide-10',
      number: 10,
      theme: 'light',
      title: 'الأمان السيادي، قانون 151/2020، والتراخيص المفتوحة',
      render: buildSlide10Html,
      notes: 'من ناحية الأمان والامتثال: منسوب شغال محلياً بالكامل بدون أي بيانات شخصية متوافقاً مع قانون 151 لسنة 2020 ومع سجل تدقيق غير قابل للتلاعب، وبدون أي اشتراكات سحابية متكررة. وكمان بنفصح عن كامل التراخيص مفتوحة المصدر وفق الاستفسار الرسمي INQ-TE-2026-13 من Python وFastAPI وSciPy HiGHS لحد Typst وSQLite FTS5 وPyMuPDF، ومع جاهزية واجهات قياسية للربط بعد الهاكاثون مع GFMIS ووحدة إدارة الدين وموازنة البرامج والأداء 2027/28.'
    },
    {
      id: 'slide-11',
      number: 11,
      theme: 'dark',
      title: 'نتائج التحقق الفعلي بالأرقام (3b0af07)',
      render: buildSlide11Html,
      notes: 'الأرقام اللي قدام حضراتكم كلها موثقة في التشغيل الفعلي للمنظومة: زمن حل دون 15 مللي ثانية (8.6 مللي ثانية مرجعياً)، 54 وثيقة عبر 14 مؤسسة، 63 إثباتاً بصرياً بالمربع الأحمر، 782 عقدة فهرسة شجرية، 18 تبايناً مفسراً، مذكرات 4 صفحات عربي وإنجليزي بصفر تحذيرات، واستقلال تشغيلي محلي 100%.'
    },
    {
      id: 'slide-12',
      number: 12,
      theme: 'light',
      title: 'خطة التنفيذ للمرحلة الثانية: 4 أسابيع بالبيانات المفتوحة',
      render: buildSlide12Html,
      notes: 'في المرحلة الثانية، خطتنا تمتد 4 أسابيع بالاعتماد 100% على البيانات الرسمية المفتوحة المتاحة للجمهور طبقاً للإيضاح الرسمي INQ-DEC-03-2026-01 دون الحاجة لأي بيانات مقيدة: الأسبوع الأول توحيد مسارات الواجهات المفتوحة الدولية؛ الأسبوع الثاني معايرة الإنذار اليومي وتوسيع الإثباتات عبر 14 جهة؛ الأسبوع الثالث اختبار سيناريوهات الطاقة والغذاء والفائدة والتحول المتجدد؛ والأسبوع الرابع تسليم حزمة النشر المحلي وتوثيق عقود الربط القياسية لما بعد الهاكاثون مع GFMIS ووحدة الدين وموازنة البرامج والأداء.'
    },
    {
      id: 'slide-13',
      number: 13,
      theme: 'dark',
      title: 'فريق منسوب المصري واستدامة التشغيل المؤسسي',
      render: buildSlide13Html,
      notes: 'فريق منسوب يجمع 3 مهندسين مصريين بتكامل واضح في التخصصات: أولاً د. محمد أمير قائد الفريق ومعماري منظومات السياسات المالية من مصر، المسؤول عن معمارية الرقابة المالية والتحقق الحتمي وبناء المنظومة والمذكرات؛ ثانياً م. أحمد سلطان من اليابان مسؤول النمذجة الكمية وبحوث العمليات بخبرته في الهندسة الكيميائية والنمذجة الرياضية وHiGHS وموازنات الطاقة والسلع؛ وثالثاً م. محمد شاور من ألمانيا مسؤول أمن النظم وحوكمة البيانات والاستدامة بخبرته في الميكاترونكس وأمن النظم الصفري الثقة وقانون 151/2020 وتكامل GFMIS. والمنظومة بملكية فكرية مصرية 100% وتكلفة سحابية صفرية.'
    },
    {
      id: 'slide-14',
      number: 14,
      theme: 'dark',
      title: 'الخاتمة والتوجيه الكريم',
      render: buildSlide14Html,
      notes: 'في الختام يا فندم: منسوب يقدم لوزارة المالية قراراً مالياً كلياً حتمياً في أقل من 15 مللي ثانية، وموثقاً بالصفحة عبر 54 وثيقة و14 مؤسسة لخدمة مسار 69.5% وحيز 4.8 تريليون جنيه لما بعد الصندوق. تقدروا تدخلوا مباشرة على مجلد الإثباتات وفيديو الشرح الصوتي من الرابط الظاهر، وإحنا جاهزين للمرحلة الثانية.'
    }
  ];

  const DECK_OUTLINE = SLIDES.map((s) => ({
    number: s.number,
    theme: s.theme,
    title: s.title
  }));

  global.MANSOUB_DECK_DATA = {
    SLIDES: SLIDES,
    DECK_OUTLINE: DECK_OUTLINE,
    ICONS: ICONS
  };
  global.BOUSLA_DECK_DATA = global.MANSOUB_DECK_DATA;
})(window);
