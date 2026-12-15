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
                  <div class="proof-pill-value"><bdi dir="ltr" class="mono-tabular">6</bdi> معادلات حتمية | <bdi dir="ltr" class="ltr-token">&lt; 15 ms (5.6 ms)</bdi></div>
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
                <span class="gap-impact-text">الفوائد تستهلك <bdi dir="ltr" class="mono-tabular">70.01%</bdi> من الإيرادات في سيناريو الصدمة المركب.</span>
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
                  <h3 class="pillar-title">حسابات حتمية <bdi dir="ltr" class="ltr-token">Zero-LLM-Math</bdi> في <bdi dir="ltr" class="ltr-token">&lt; 15 ms (5.6 ms)</bdi></h3>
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
              <text x="636" y="102" fill="#0B7285" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" text-anchor="middle">SCIPY + HIGHS // &lt;15 MS (5.6 MS)</text>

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
                <div class="pipeline-spec-row"><span>زمن الحل المرجعي</span><span class="pipeline-spec-val">5.6 MS</span></div>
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
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">1</bdi>: قانون تطور الدين ومعادلة بلانشارد',
      desc: 'تتبع الدين المحلي والخارجي بأوزان بداية الفترة (<bdi dir="ltr" class="mono-tabular">26%</bdi> خارجي بداية، <bdi dir="ltr" class="mono-tabular">81.23%</bdi> بالسنة الأولى).',
      formula: 'd<sub>t</sub> = ((1 + i<sub>d</sub>)/(1 + g))(1&minus;&alpha;)d<sub>t&minus;1</sub> + ((1 + i<sub>f</sub>)(1+&epsilon;)/(1 + g))&alpha;d<sub>t&minus;1</sub> &minus; pb<sub>t</sub> + SFA',
      inspectorText: 'معايرة 14 ديسمبر: في الأساس i-g = -0.22 pp (دين 69.39% في 2030)، أما في الصدمة i-g = +3.79 pp والفائض المثبت PB* = 4.81% عند دين 81.23%.',
      inspectorMeta: 'FY26/27 DEBT 81.23% // PB* 4.81% // i-g +3.79 pp'
    },
    {
      num: 'EQ 02',
      source: 'MTDS 2026-2029',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">2</bdi>: جدار الاستحقاق وعلاوة المخاطر <bdi dir="ltr" class="ltr-inline">(MTDS)</bdi>',
      desc: 'تمرير صدمة العائد وعلاوة الدين (<bdi dir="ltr" class="mono-tabular">0.06</bdi>) والاحتياجات (<bdi dir="ltr" class="mono-tabular">0.08</bdi>) على <bdi dir="ltr" class="mono-tabular">43%</bdi> مستحقاً سنوياً.',
      formula: 'i<sub>d,t</sub> = i<sub>base,t</sub> + (1 &minus; &mu;)&Delta;i<sub>d,t&minus;1</sub> + &mu;(&Delta;i<sub>CBE</sub> + &kappa;<sub>d</sub>d<sub>ex</sub> + &kappa;<sub>gfn</sub>GFN<sub>ex</sub>)',
      inspectorText: 'فجوة الاستحقاق: إعادة تسعير 43% سنوياً بسلاسة حول الأساس ترفع نسبة الفوائد للإيرادات الديناميكية إلى 70.01% عند سعر أساسي 20.50%.',
      inspectorMeta: 'ROLLOVER 43% // INT/REV 70.01%'
    },
    {
      num: 'EQ 03',
      source: 'QMFF + COLLAR',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">3</bdi>: دالة التضخم ونطاق النفط <bdi dir="ltr" class="ltr-inline">(QMFF)</bdi>',
      desc: 'تمرير الصرف (<bdi dir="ltr" class="mono-tabular">0.23</bdi>) والوقود (<bdi dir="ltr" class="mono-tabular">0.11</bdi>) للتضخم (<bdi dir="ltr" class="mono-tabular">17.03%</bdi>) والنمو (<bdi dir="ltr" class="mono-tabular">4.38%</bdi>) مع نطاق تحوط <bdi dir="ltr" class="ltr-inline">$76.5-$96.5</bdi>.',
      formula: '&Delta;&pi;<sub>t</sub> = 0.62&Delta;&pi;<sub>t&minus;1</sub> + 0.23e<sub>t</sub> + 0.11&tau;<sub>t</sub> + 0.045W<sub>t</sub>',
      inspectorText: 'تمرير الأسعار: يدمج القراءة الفعلية (14.3% نوفمبر) وتحوط 50% بنطاق 76.5-96.5 دولار/برميل (ص 86) ليعطي تضخم 17.03% ونمو 4.38% بالسنة الأولى.',
      inspectorMeta: 'NOV CPI 14.3% -> SHOCK 17.03%'
    },
    {
      num: 'EQ 04',
      source: 'IMF WP 2025/086',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">4</bdi>: سقف المخاطر <bdi dir="ltr" class="ltr-inline">(DaR95 + CQR)</bdi>',
      desc: 'توزيع <bdi dir="ltr" class="ltr-token">Skewed-t</bdi> ممركز عند <bdi dir="ltr" class="ltr-token">Q50=d_t</bdi> عند ذيل <bdi dir="ltr" class="mono-tabular">95%</bdi> (<bdi dir="ltr" class="mono-tabular">93.47%</bdi>) مع نطاق <bdi dir="ltr" class="ltr-token">[73.21%, 95.80%]</bdi>.',
      formula: 'DaR<sub>95</sub> = Q<sub>0.95</sub>(Skewed-t | FCI, Oil, FX) // [73.21%, 95.80%]',
      inspectorText: 'مخاطر الذيل والمعايرة المعلنة: تغطية 85.0% (17/20 ربع صدمة مقابل هدف 90%) وتقليص 0.45 ومعامل أدنى 0.65 لتحديد سقف 93.47% بالسنة الأولى.',
      inspectorMeta: 'DAR95 93.47% // ACI-CQR 85.0% (17/20 Q)'
    },
    {
      num: 'EQ 05',
      source: 'IMF WP 2026/042',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">5</bdi>: بحوث العمليات <bdi dir="ltr" class="ltr-inline">(HiGHS LP)</bdi>',
      desc: 'إنتاج <bdi dir="ltr" class="mono-tabular">3</bdi> حزم مثلى تحت قيد الفائض الأولي <bdi dir="ltr" class="ltr-token">(&ge; 5.0%)</bdi> وسقف <bdi dir="ltr" class="ltr-token">GFN</bdi> <bdi dir="ltr" class="ltr-token">(&le; 34.0%)</bdi> وسقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi>.',
      formula: 'min c<sup>T</sup>x &nbsp;s.t.&nbsp; PB &ge; 5.0%, GFN &le; 34.0%, u<sub>1</sub> &ge; &theta;(3.2u<sub>0</sub>)',
      inspectorText: 'الحزمة المتوازنة الموصى بها: فائض أولي 5.00%، احتياجات تمويلية 31.75%، دين 68.30% في 2029/2030، وحيز مالي تراكمي 7.37 تريليون جنيه متخطياً 4.8 تريليون.',
      inspectorMeta: 'FY29/30 68.30% // 4Y SPACE 7.37T'
    },
    {
      num: 'EQ 06',
      source: 'DAILY MIDAS 22D',
      title: 'معادلة <bdi dir="ltr" class="mono-tabular">6</bdi>: الإنذار اليومي <bdi dir="ltr" class="ltr-inline">(MIDAS 22d)</bdi>',
      desc: 'نبض السيناريو (<bdi dir="ltr" class="mono-tabular">0.781</bdi>، برنت <bdi dir="ltr" class="ltr-token">$91.39</bdi>) مقابل نبض السوق الحي (<bdi dir="ltr" class="mono-tabular">0.833</bdi>) ووكر الطاقة المتجددة.',
      formula: 'P<sub>MIDAS</sub> = &Sigma;<sub>k=0</sub><sup>21</sup> w<sub>k</sub>(&theta;) &times; Z<sub>t&minus;k</sub> &rarr; 0.781 SCEN / 0.833 DB',
      inspectorText: 'حساسية الطاقة (22 يوم تداول k=0..21): نبض السيناريو 0.781 مقابل نبض القاعدة الحية 0.833، وإضافة 5 جيجاوات متجددة توفر 1,000 مليون دولار غاز سنوياً.',
      inspectorMeta: 'SCEN 0.781 // DB 0.833 // $200M/GW'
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
     SLIDE 07 (Dark Obsidian): Live 7-Param Post-IMF Shock & 69.5% Simulator
     Exact 1:1 deterministic JS port of bousla_os/fiscal_core.py
     ======================================================================== */
  const SLIDE07_CFG = {
    gdp_t: 24.506, pb_base: 5.0, d_init: 81.2, alpha_fx_init: 0.26,
    mu_dom: 0.43, mu_fx: 0.14, i_dom_init: 0.18, i_fx_init: 0.064,
    i_cbe_init: 0.195, pi_init: 0.139, pi_target: 0.09,
    brent_base: 75.0, wheat_base: 245.0, egp_usd: 49.0,
    fuel_mmbbl: 85.0, wheat_mmt: 5.5, rev_gdp: 0.1655,
    oil_hedge: 0.5, collar_low: 76.5, collar_high: 96.5,
    ren_save_per_gw_m: 200.0,
    fuel_cpi_pt: 0.11, fx_cpi_pt: 0.23, wheat_cpi_pt: 0.045,
    rho_i: 0.45, phi_pi: 1.35, phi_y: 0.25,
    kappa_d: 0.0006, kappa_gfn: 0.0008, m_low: 0.45, m_high: 1.05,
    dar_base_sigma: 3.4,
    g_real_sched: [0.054, 0.058, 0.062, 0.065, 0.066],
    defl_sched: [0.093, 0.088, 0.075, 0.069, 0.065],
    sfa_sched: [2.10, 2.05, 1.95, 1.85, 1.75],
    i_dom_step: [0.0, 0.0040, 0.0042, 0.0042, 0.0042]
  };

  const SLIDE07_PRESETS = {
    baseline: { brent: 0,  wheat: 0,  rate: 0,   fx: 0,  tau: 0.00, fci: 0.0, gw: 0 },
    post_imf: { brent: 18, wheat: -6, rate: 25,  fx: 10, tau: 0.10, fci: 0.7, gw: 5 },
    oil_rate: { brent: 15, wheat: 12, rate: 100, fx: 5,  tau: 0.15, fci: 1.1, gw: 0 },
    severe:   { brent: 35, wheat: 28, rate: 200, fx: 15, tau: 0.20, fci: 2.2, gw: 0 }
  };

  function _cz(v, d = 2) {
    const f = Math.pow(10, d);
    const r = Math.round((v + Number.EPSILON * (v >= 0 ? 1 : -1)) * f) / f;
    return Math.abs(r) < 1e-12 ? 0.0 : r;
  }

  function _stateMult(z, ml = 0.45, mh = 1.05, gamma = 1.4) {
    return ml + (mh - ml) / (1.0 + Math.exp(-gamma * z));
  }

  function _lgamma(z) {
    const c = [
      76.18009172947146, -86.50532032941677, 24.01409824083091,
      -1.231739572450155, 0.001208650973866179, -0.000005395239384953
    ];
    let x = z, y = z, tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j < 6; j++) ser += c[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }

  function _betacf(a, b, x) {
    const MAXIT = 200, EPS = 3e-14, FPMIN = 1e-300;
    const qab = a + b, qap = a + 1.0, qam = a - 1.0;
    let c = 1.0, d = 1.0 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1.0 / d;
    let h = d;
    for (let m = 1; m <= MAXIT; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1.0 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1.0 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1.0 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1.0 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1.0 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1.0 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1.0) < EPS) break;
    }
    return h;
  }

  function _betainc(a, b, x) {
    if (x <= 0.0) return 0.0;
    if (x >= 1.0) return 1.0;
    const bt = Math.exp(_lgamma(a + b) - _lgamma(a) - _lgamma(b) + a * Math.log(x) + b * Math.log(1.0 - x));
    if (x < (a + 1.0) / (a + b + 2.0)) return bt * _betacf(a, b, x) / a;
    return 1.0 - bt * _betacf(b, a, 1.0 - x) / b;
  }

  function _studentTCdf(t, nu = 5.5) {
    if (t === 0) return 0.5;
    const x = nu / (nu + t * t);
    const ib = 0.5 * _betainc(nu / 2.0, 0.5, x);
    return t > 0 ? 1.0 - ib : ib;
  }

  function _studentTPpf(u, nu = 5.5) {
    if (u <= 0) return -1e9;
    if (u >= 1) return 1e9;
    if (Math.abs(u - 0.5) < 1e-15) return 0.0;
    const sign = u < 0.5 ? -1.0 : 1.0;
    const target = u < 0.5 ? 1.0 - u : u;
    let lo = 0.0, hi = 50.0;
    while (_studentTCdf(hi, nu) < target) hi *= 2.0;
    for (let i = 0; i < 80; i++) {
      const mid = 0.5 * (lo + hi);
      if (_studentTCdf(mid, nu) < target) lo = mid; else hi = mid;
    }
    return sign * 0.5 * (lo + hi);
  }

  function _skewTQuantile(tau, xi, nu = 5.5) {
    const t = Math.min(Math.max(tau, 1e-6), 1.0 - 1e-6);
    const x = Math.max(xi, 0.25);
    const p0 = 1.0 / (1.0 + x * x);
    if (t < p0) return (1.0 / x) * _studentTPpf((t * (1.0 + x * x)) / 2.0, nu);
    return x * _studentTPpf(0.5 + (t - p0) / (2.0 * (1.0 - p0)), nu);
  }

  function _runTrajectoryJS(sc) {
    const c = SLIDE07_CFG;
    let gdp_b = c.gdp_t * 1000.0;
    let d_prev = c.d_init;
    let alpha_fx = c.alpha_fx_init;
    const mult = _stateMult(sc.fci, c.m_low, c.m_high);
    const decay = [1.0, 0.65, 0.42, 0.27, 0.18];

    let pi_base_curr = c.pi_init, i_cbe_base_curr = c.i_cbe_init, i_dom_base_curr = c.i_dom_init;
    let d_base_prev = c.d_init, alpha_fx_base = c.alpha_fx_init, gfn_prev = 30.56;
    let delta_pi_prev = 0.0, delta_i_cbe_prev = 0.0, delta_i_dom_prev = 0.0, delta_i_fx_prev = 0.0;
    const rows = [];

    for (let h = 0; h < 5; h++) {
      const w = decay[h];
      const brent_d = sc.brent * w;
      const wheat_dp = (sc.wheat / 100.0) * w;
      const glob_rate_d = (sc.rateBps / 10000.0) * w;
      const eps_fx = (sc.fxPct / 100.0) * (h === 0 ? 1.0 : 0.25 * w);
      const tau_pass = h === 0 ? sc.tau : sc.tau * 0.5;
      const egp_usd_t = c.egp_usd * (1.0 + eps_fx);

      if (h > 0) {
        pi_base_curr = Math.max(0.08, 0.62 * pi_base_curr + 0.38 * c.pi_target);
        i_cbe_base_curr = Math.max(0.115, i_cbe_base_curr - 0.014);
      }
      i_dom_base_curr = Math.max(0.135, i_dom_base_curr - c.i_dom_step[h]);
      const defl_ref = c.defl_sched[h], g_real_ref = c.g_real_sched[h], sfa_ref = c.sfa_sched[h];

      const pi_shock = c.fx_cpi_pt * eps_fx + c.fuel_cpi_pt * tau_pass + c.wheat_cpi_pt * wheat_dp;
      const delta_pi_t = 0.62 * delta_pi_prev + pi_shock;
      const pi_t = Math.max(0.05, pi_base_curr + delta_pi_t);
      const defl_t = defl_ref + 0.30 * Math.max(0.0, delta_pi_t);
      const y_hat = (
        -0.12 * Math.max(0.0, delta_i_cbe_prev - delta_pi_t)
        - 0.028 * mult * Math.max(0.0, tau_pass)
        - 0.00022 * Math.max(0.0, brent_d)
        - 0.015 * Math.max(0.0, eps_fx)
        - 0.08 * Math.max(0.0, glob_rate_d)
        - 0.003 * Math.max(0.0, sc.fci) * w
      );
      const g_real_t = Math.max(0.02, Math.min(0.075, g_real_ref + y_hat));
      const g_nom_t = (1.0 + g_real_t) * (1.0 + defl_t) - 1.0;

      if (h >= 1) gdp_b = gdp_b * (1.0 + g_nom_t);

      const brent_t = c.brent_base + brent_d;
      const collar_covered = Math.max(0.0, Math.min(brent_t, c.collar_high) - c.collar_low);
      const brent_net_d = brent_d - c.oil_hedge * collar_covered;
      const fuel_gross_b = (brent_net_d * egp_usd_t + c.brent_base * (egp_usd_t - c.egp_usd)) * (c.fuel_mmbbl / 1000.0) * 1.12;
      const fuel_base_pool = c.brent_base * c.egp_usd * (c.fuel_mmbbl / 1000.0) * 0.35;
      const fuel_sav_tau = tau_pass * (fuel_base_pool + Math.max(0.0, fuel_gross_b));
      const net_fuel_b = fuel_gross_b - fuel_sav_tau;
      const wheat_b = ((c.wheat_base * (1.0 + wheat_dp) * egp_usd_t) - (c.wheat_base * c.egp_usd)) * (c.wheat_mmt / 1000.0);
      const ren_usd_m = sc.renewGw > 0 ? sc.renewGw * c.ren_save_per_gw_m : 0.0;
      const ren_egp_b = sc.renewGw > 0 ? (ren_usd_m / 1000.0) * egp_usd_t : 0.0;
      const comm_cost_b = net_fuel_b + wheat_b - ren_egp_b;
      const comm_pct_gdp = (comm_cost_b / gdp_b) * 100.0;

      const taylor_dev = c.phi_pi * delta_pi_t + 0.65 * glob_rate_d + c.phi_y * Math.max(0.0, y_hat);
      const delta_i_cbe_t = c.rho_i * delta_i_cbe_prev + (1.0 - c.rho_i) * taylor_dev;
      const debt_excess = Math.max(0.0, d_prev - d_base_prev);
      const gfn_excess = Math.max(0.0, gfn_prev - 30.56);
      const prem_t = (
        c.kappa_d * debt_excess + c.kappa_gfn * gfn_excess
        + 0.0004 * Math.max(0.0, brent_d) + 0.006 * Math.max(0.0, eps_fx)
        + 0.002 * Math.max(0.0, sc.fci) * w
      );
      const delta_i_dom_t = (1.0 - c.mu_dom) * delta_i_dom_prev + c.mu_dom * (delta_i_cbe_t + prem_t);
      const i_dom_eff_t = Math.max(0.08, i_dom_base_curr + delta_i_dom_t);
      const delta_i_fx_t = (1.0 - c.mu_fx) * delta_i_fx_prev + c.mu_fx * (glob_rate_d + (h === 0 ? 0.80 : 0.56) * prem_t);
      const i_fx_eff_t = Math.max(0.02, c.i_fx_init + delta_i_fx_t);

      const rev_growth_delta_pct = c.rev_gdp * (g_real_t - g_real_ref) * 100.0;
      const revenues_pct_gdp = Math.max(5.0, c.rev_gdp * 100.0 + rev_growth_delta_pct);
      const pb_t = c.pb_base - comm_pct_gdp + rev_growth_delta_pct;
      const sfa_t = sfa_ref + 0.35 * Math.max(0.0, eps_fx);

      const alpha_prev = alpha_fx;
      const dom_share = 1.0 - alpha_prev;
      const dom_comp = ((1.0 + i_dom_eff_t) / (1.0 + g_nom_t)) * dom_share * d_prev;
      const fx_comp = (((1.0 + i_fx_eff_t) * (1.0 + eps_fx)) / (1.0 + g_nom_t)) * alpha_prev * d_prev;
      const d_t = Math.max(10.0, dom_comp + fx_comp - pb_t + sfa_t);
      const fx_debt_pct_gdp = Math.min(0.65 * d_t, Math.max(0.05 * d_t, fx_comp));
      alpha_fx = fx_debt_pct_gdp / d_t;

      const int_dom = i_dom_eff_t * dom_share * d_prev / (1.0 + g_nom_t);
      const int_fx = i_fx_eff_t * (1.0 + eps_fx) * alpha_prev * d_prev / (1.0 + g_nom_t);
      const tot_int = int_dom + int_fx;
      const overall_def = tot_int - pb_t;
      const amort_dom = c.mu_dom * dom_share * d_prev / (1.0 + g_nom_t);
      const amort_fx = c.mu_fx * alpha_prev * d_prev * (1.0 + eps_fx) / (1.0 + g_nom_t);
      const gfn_t = overall_def + amort_dom + amort_fx;

      const rev_egp_b = gdp_b * (revenues_pct_gdp / 100.0);
      const int_egp_b = gdp_b * (tot_int / 100.0);
      const fs_egp_b = Math.max(0.0, rev_egp_b - int_egp_b - Math.max(0.0, comm_cost_b));
      const int_rev = (tot_int / revenues_pct_gdp) * 100.0;

      rows.push({
        horizon_idx: h + 1, debt_pct_gdp: _cz(d_t, 2), primary_balance_pct_gdp: _cz(pb_t, 2),
        overall_deficit_pct_gdp: _cz(overall_def, 2), interest_pct_gdp: _cz(tot_int, 2),
        interest_to_revenue_pct: _cz(int_rev, 2), revenues_pct_gdp: _cz(revenues_pct_gdp, 2),
        fiscal_space_egp_b: _cz(fs_egp_b, 1), gfn_pct_gdp: _cz(gfn_t, 2),
        inflation_pct: _cz(pi_t * 100.0, 2), eff_dom_rate_pct: _cz(i_dom_eff_t * 100.0, 2),
        real_gdp_growth_pct: _cz(g_real_t * 100.0, 2), nom_gdp_growth_pct: _cz(g_nom_t * 100.0, 4),
        eff_fx_rate_pct: _cz(i_fx_eff_t * 100.0, 4), net_commodity_cost_egp_b: _cz(comm_cost_b, 2),
        fx_debt_share_pct: _cz(alpha_fx * 100.0, 2), sfa_pct_gdp: _cz(sfa_t, 2),
        deflator_pct: _cz(defl_t * 100.0, 3), renewable_gas_savings_usd_m: _cz(ren_usd_m, 1)
      });

      const g_nom_base = (1.0 + g_real_ref) * (1.0 + defl_ref) - 1.0;
      const dom_b = ((1.0 + i_dom_base_curr) / (1.0 + g_nom_base)) * (1.0 - alpha_fx_base) * d_base_prev;
      const fx_b = ((1.0 + c.i_fx_init) / (1.0 + g_nom_base)) * alpha_fx_base * d_base_prev;
      const d_base_next = Math.max(10.0, dom_b + fx_b - c.pb_base + sfa_ref);
      alpha_fx_base = Math.min(0.65 * d_base_next, Math.max(0.05 * d_base_next, fx_b)) / d_base_next;
      d_base_prev = d_base_next;

      d_prev = d_t; gfn_prev = gfn_t; delta_pi_prev = delta_pi_t;
      delta_i_cbe_prev = delta_i_cbe_t; delta_i_dom_prev = delta_i_dom_t; delta_i_fx_prev = delta_i_fx_t;
    }
    return rows;
  }

  function _computeDarJS(traj, sc) {
    const stress_score = Math.max(0.0, sc.fci) * 0.25 + Math.max(0.0, sc.brent) / 40.0 + Math.max(0.0, sc.rateBps) / 300.0 + Math.max(0.0, sc.fxPct) / 35.0;
    const xi = 1.32 + Math.min(0.65, stress_score * 0.35);
    const z50 = _skewTQuantile(0.50, xi, 5.5);
    const z95 = _skewTQuantile(0.95, xi, 5.5);
    return traj.map((row) => {
      const sigma_h = SLIDE07_CFG.dar_base_sigma * Math.sqrt(row.horizon_idx) * (1.0 + 0.18 * stress_score);
      return _cz(row.debt_pct_gdp + sigma_h * (z95 - z50), 2);
    });
  }

  function _solveSimplexLP(c_obj, rowsA, rhs, ub) {
    const nVars = c_obj.length, nGe = rowsA.length, nUb = nVars, m = nGe + nUb;
    const totalCols = nVars + nGe + nUb + nGe;
    const tab = Array.from({ length: m + 1 }, () => new Float64Array(totalCols + 1));
    for (let i = 0; i < nGe; i++) {
      const flip = rhs[i] < -1e-12;
      for (let j = 0; j < nVars; j++) tab[i][j] = flip ? -rowsA[i][j] : rowsA[i][j];
      tab[i][nVars + i] = flip ? 1.0 : -1.0;
      tab[i][nVars + nGe + nUb + i] = 1.0;
      tab[i][totalCols] = Math.abs(rhs[i]);
    }
    for (let j = 0; j < nVars; j++) {
      const r = nGe + j;
      tab[r][j] = 1.0;
      tab[r][nVars + nGe + j] = 1.0;
      tab[r][totalCols] = ub[j];
    }
    const basis = [];
    for (let i = 0; i < nGe; i++) basis.push(nVars + nGe + nUb + i);
    for (let j = 0; j < nVars; j++) basis.push(nVars + nGe + j);

    const pivot = (pr, pc) => {
      const piv = tab[pr][pc];
      for (let j = 0; j <= totalCols; j++) tab[pr][j] /= piv;
      for (let r = 0; r <= m; r++) {
        if (r === pr) continue;
        const f = tab[r][pc];
        if (Math.abs(f) < 1e-15) continue;
        for (let j = 0; j <= totalCols; j++) tab[r][j] -= f * tab[pr][j];
      }
      basis[pr] = pc;
    };

    const runSimplex = (maxCol) => {
      for (let iter = 0; iter < 500; iter++) {
        let pc = -1, minRc = -1e-11;
        for (let j = 0; j < maxCol; j++) {
          if (tab[m][j] < minRc) { minRc = tab[m][j]; pc = j; }
        }
        if (pc === -1) break;
        let pr = -1, minRatio = Infinity;
        for (let i = 0; i < m; i++) {
          const a = tab[i][pc];
          if (a > 1e-11) {
            const ratio = tab[i][totalCols] / a;
            if (ratio < minRatio - 1e-12) { minRatio = ratio; pr = i; }
          }
        }
        if (pr === -1) break;
        pivot(pr, pc);
      }
    };

    for (let j = 0; j < nVars + nGe + nUb; j++) {
      let s = 0;
      for (let i = 0; i < nGe; i++) s -= tab[i][j];
      tab[m][j] = s;
    }
    let sRhs = 0;
    for (let i = 0; i < nGe; i++) sRhs -= tab[i][totalCols];
    tab[m][totalCols] = sRhs;
    runSimplex(totalCols);

    for (let i = 0; i < m; i++) {
      if (basis[i] >= nVars + nGe + nUb) {
        for (let j = 0; j < nVars + nGe + nUb; j++) {
          if (Math.abs(tab[i][j]) > 1e-9) { pivot(i, j); break; }
        }
      }
    }

    tab[m].fill(0);
    for (let j = 0; j < nVars; j++) tab[m][j] = c_obj[j];
    for (let i = 0; i < m; i++) {
      const bCol = basis[i];
      const cb = bCol < nVars ? c_obj[bCol] : 0.0;
      if (Math.abs(cb) > 1e-15) {
        for (let j = 0; j < nVars + nGe + nUb; j++) tab[m][j] -= cb * tab[i][j];
        tab[m][totalCols] -= cb * tab[i][totalCols];
      }
    }
    runSimplex(nVars + nGe + nUb);

    const x = new Array(nVars).fill(0);
    for (let i = 0; i < m; i++) {
      if (basis[i] < nVars) x[basis[i]] = Math.max(0.0, tab[i][totalCols]);
    }
    return x;
  }

  function _solveParetoJS(y1, sc) {
    const c = SLIDE07_CFG;
    const mult = _stateMult(sc.fci, c.m_low, c.m_high);
    const a_fuel = 3.2, a_cash = -1.0, a_capex = Math.max(0.55, 1.0 - c.rev_gdp * mult), a_tax = 1.0;
    const dom_debt = y1.debt_pct_gdp * (1.0 - y1.fx_debt_share_pct / 100.0);
    const pb_gap = Math.max(0.0, 5.0 - y1.primary_balance_pct_gdp);
    const gfn_gap = Math.max(0.0, y1.gfn_pct_gdp - 34.0);
    const is_stressed = (pb_gap > 0.05) || (gfn_gap > 0.05);

    const profiles = {
      fiscal:   { u0_max: 0.45, u4_max: 0.35, shield: 0.35, extra_soc: 0.0, pb_bonus: is_stressed ? 0.45 : 0.0, gfn_tight: is_stressed ? 1.50 : 0.0, w: [0.85, 1.25, 3.40, 0.70, 0.55, 1000.0, 1000.0] },
      balanced: { u0_max: 0.14, u4_max: 0.35, shield: 0.45, extra_soc: is_stressed ? 0.08 : 0.0, pb_bonus: 0.0, gfn_tight: 0.0, w: [1.45, 0.95, 1.95 * Math.max(0.85, mult), 0.90, 0.55, 1000.0, 1000.0] },
      social:   { u0_max: 0.05, u4_max: 0.35, shield: 0.55, extra_soc: is_stressed ? 0.22 : 0.0, pb_bonus: 0.0, gfn_tight: 0.0, w: [8.50, 0.70, 1.45, 0.85, 0.50, 1000.0, 1000.0] }
    };

    const out = {};
    for (const [key, p] of Object.entries(profiles)) {
      const ub = [p.u0_max, 1.20 - p.extra_soc, 1.50, 0.25, p.u4_max, 15.0, 25.0];
      const rowsA = [
        [a_fuel, a_cash, a_capex, 0.0, a_tax, 1.0, 0.0],
        [a_fuel, a_cash, a_capex, dom_debt, a_tax, 0.0, 1.0],
        [-p.shield * a_fuel, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0]
      ];
      const rhs = [
        pb_gap + p.pb_bonus - a_cash * p.extra_soc,
        gfn_gap + p.gfn_tight - a_cash * p.extra_soc,
        -p.extra_soc
      ];
      const x = _solveSimplexLP(p.w, rowsA, rhs, ub);
      const u0 = x[0], u1 = x[1] + p.extra_soc, u2 = x[2], u3 = x[3], u4 = x[4];
      const pb_gain = a_fuel * u0 + a_cash * u1 + a_capex * u2 + a_tax * u4;
      const gfn_cut = pb_gain + dom_debt * u3;
      out[key] = {
        fuel_pct: _cz(u0 * 100.0, 1),
        takaful_pct: _cz(u1, 2),
        capex_pct: _cz(u2, 2),
        maturity_pct: _cz(u3 * 100.0, 1),
        tax_pct: _cz(u4, 2),
        new_pb: _cz(y1.primary_balance_pct_gdp + pb_gain, 2),
        new_gfn: _cz(Math.max(0.0, y1.gfn_pct_gdp - gfn_cut), 2),
        cpi_impact: _cz(u0 * 11.0, 2)
      };
    }
    return out;
  }

  function _computeCounterfactualsJS(traj, pMap, sc) {
    const c = SLIDE07_CFG;
    const gdp_b0 = c.gdp_t * 1000.0;
    const pb_persistence = [1.0, 0.90, 0.80, 0.72, 0.65];
    const decay = [1.0, 0.65, 0.42, 0.27, 0.18];
    const yr1_pb = traj[0].primary_balance_pct_gdp;
    const sfa_profiles = {
      fiscal:   [2.10, 1.25, 0.98, 0.78, 0.65],
      balanced: [2.10, 1.30, 1.00, 0.80, 0.65],
      social:   [2.10, 1.50, 1.25, 1.05, 0.90]
    };
    const pb_mt_bonus = {
      fiscal:   [0.0, 0.35, 0.45, 0.50, 0.50],
      balanced: [0.0, 0.25, 0.35, 0.40, 0.40],
      social:   [0.0, 0.10, 0.15, 0.20, 0.20]
    };
    const cred_bonus = { fiscal: 0.0125, balanced: 0.011, social: 0.008 };

    const out = {};
    for (const [key, b] of Object.entries(pMap)) {
      const pb_gain_1 = Math.max(0.0, b.new_pb - yr1_pb);
      const u3 = b.maturity_pct / 100.0, u4 = b.tax_pct / 100.0;
      const has_policy = pb_gain_1 > 1e-4 || u3 > 1e-4 || u4 > 1e-4 || b.fuel_pct > 1e-4 || b.capex_pct > 1e-4;
      const mu_dom_cf = Math.max(0.20, c.mu_dom * (1.0 - u3));
      const sfa_sched = sfa_profiles[key], pb_bonus = pb_mt_bonus[key], cred_step = cred_bonus[key];

      let d_prev = c.d_init, alpha_fx = c.alpha_fx_init, i_dom_cf_prev = c.i_dom_init, gdp_curr_b = gdp_b0;
      let cum_fs_4y_b = 0.0;
      const cf_debt = [];
      for (let h = 0; h < 5; h++) {
        const row = traj[h], w_p = pb_persistence[h], w_dec = decay[h];
        const eps_fx = (sc.fxPct / 100.0) * (h === 0 ? 1.0 : 0.25 * w_dec);
        const i_fx_eff_t = row.eff_fx_rate_pct / 100.0;
        let pb_cf, i_dom_eff_t, g_nom_t, sfa_t;
        if (!has_policy) {
          pb_cf = row.primary_balance_pct_gdp;
          i_dom_eff_t = row.eff_dom_rate_pct / 100.0;
          g_nom_t = row.nom_gdp_growth_pct / 100.0;
          sfa_t = row.sfa_pct_gdp;
        } else {
          const ren_pb_mt = h >= 1 ? 0.04 * sc.renewGw : 0.0;
          pb_cf = Math.max(5.0, row.primary_balance_pct_gdp + pb_gain_1 * w_p) + pb_bonus[h] + (h > 0 ? u4 * 100.0 * 0.40 : 0.0) + ren_pb_mt;
          if (h === 0) {
            i_dom_eff_t = Math.max(0.08, (row.eff_dom_rate_pct / 100.0) - (u3 > 0 ? 0.008 * u3 : 0.0));
            g_nom_t = row.nom_gdp_growth_pct / 100.0;
          } else {
            const cred_yield = Math.max(0.120, (row.eff_dom_rate_pct / 100.0) - cred_step * h - 0.008 * u3 * h);
            i_dom_eff_t = (1.0 - mu_dom_cf) * i_dom_cf_prev + mu_dom_cf * cred_yield;
            const g_real_cf = Math.min(0.072, Math.max(row.real_gdp_growth_pct / 100.0, c.g_real_sched[h] - 0.002 * w_dec));
            g_nom_t = (1.0 + g_real_cf) * (1.0 + row.deflator_pct / 100.0) - 1.0;
          }
          sfa_t = sfa_sched[h];
        }
        if (h >= 1) gdp_curr_b = gdp_curr_b * (1.0 + g_nom_t);
        const dom_share = 1.0 - alpha_fx;
        const dom_comp = ((1.0 + i_dom_eff_t) / (1.0 + g_nom_t)) * dom_share * d_prev;
        const fx_comp = (((1.0 + i_fx_eff_t) * (1.0 + eps_fx)) / (1.0 + g_nom_t)) * alpha_fx * d_prev;
        const d_cf = Math.max(10.0, dom_comp + fx_comp - pb_cf + sfa_t);
        alpha_fx = Math.min(0.65 * d_cf, Math.max(0.05 * d_cf, fx_comp)) / d_cf;

        const int_dom = i_dom_eff_t * dom_share * d_prev / (1.0 + g_nom_t);
        const int_fx = i_fx_eff_t * (1.0 + eps_fx) * (1.0 - dom_share) * d_prev / (1.0 + g_nom_t);
        const tot_int = int_dom + int_fx;
        const rev_cf_pct_gdp = row.revenues_pct_gdp + u4 * 100.0 * w_p;
        const rev_cf_b = gdp_curr_b * (rev_cf_pct_gdp / 100.0);
        const int_cf_b = gdp_curr_b * (tot_int / 100.0);
        const comm_b = Math.max(0.0, row.net_commodity_cost_egp_b);
        const fs_cf_b = Math.max(0.0, rev_cf_b - int_cf_b - comm_b * (h === 0 ? 0.85 : 0.75));
        if (h < 4) cum_fs_4y_b += fs_cf_b;
        cf_debt.push(_cz(d_cf, 2));
        d_prev = d_cf; i_dom_cf_prev = i_dom_eff_t;
      }
      out[key] = { curve: cf_debt, space4y_t: _cz(cum_fs_4y_b / 1000.0, 2) };
    }
    return out;
  }

  const OFFICIAL_BASELINE_CURVE = _runTrajectoryJS({ brent: 0, wheat: 0, rateBps: 0, fxPct: 0, tau: 0, fci: 0, renewGw: 0 }).map((r) => r.debt_pct_gdp);

  function computeSimulationState(brent, rateBps, fxPct, renewGw, selectedBundleKey, wheat = 0, tau = 0, fci = 0) {
    const sc = { brent: +brent || 0, wheat: +wheat || 0, rateBps: +rateBps || 0, fxPct: +fxPct || 0, tau: +tau || 0, fci: +fci || 0, renewGw: +renewGw || 0 };
    const traj = _runTrajectoryJS(sc);
    const dar = _computeDarJS(traj, sc);
    const pMap = _solveParetoJS(traj[0], sc);
    const cfs = _computeCounterfactualsJS(traj, pMap, sc);

    const y1 = traj[0], dar95 = dar[0];
    const isZero = Math.abs(sc.brent) < 1e-9 && Math.abs(sc.wheat) < 1e-9 && Math.abs(sc.rateBps) < 1e-9 && Math.abs(sc.fxPct) < 1e-9 && Math.abs(sc.tau) < 1e-9 && Math.abs(sc.renewGw) < 1e-9;

    const fmtBundle = (k) => {
      const b = pMap[k], cf = cfs[k];
      return {
        fuel: (isZero && b.fuel_pct === 0) ? 'دون تعديل (0%)' : `${b.fuel_pct.toFixed(1)}%`,
        takaful: `${b.takaful_pct.toFixed(2)}%`,
        capex: `${b.capex_pct.toFixed(2)}%`,
        tax: `${b.tax_pct.toFixed(2)}%`,
        maturity: `${b.maturity_pct.toFixed(1)}%`,
        pb: `${b.new_pb.toFixed(2)}%`,
        gfn: `${b.new_gfn.toFixed(2)}%`,
        space4y: `${cf.space4y_t.toFixed(2)} ت`,
        inf: `+${b.cpi_impact.toFixed(2)} نقطة`
      };
    };

    const bundles = { fiscal: fmtBundle('fiscal'), balanced: fmtBundle('balanced'), social: fmtBundle('social') };
    const fmtComma = (val, dec) => {
      const parts = val.toFixed(dec).split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    };
    const bundleKey = selectedBundleKey || 'balanced';
    const shockCurve = traj.map((r) => r.debt_pct_gdp);
    const cfCurves = { fiscal: cfs.fiscal.curve, balanced: cfs.balanced.curve, social: cfs.social.curve };
    const activeGreenCurve = cfCurves[bundleKey] || cfCurves.balanced;

    return {
      debt: `<bdi dir="ltr" class="ltr-token">${y1.debt_pct_gdp.toFixed(2)}%</bdi>`,
      dar95: `<bdi dir="ltr" class="ltr-token">${dar95.toFixed(2)}%</bdi>`,
      fiscalSpace: `<bdi dir="ltr" class="ltr-token">${fmtComma(y1.fiscal_space_egp_b, 1)}</bdi> <span style="font-size:14px;">م.ج</span>`,
      gfn: `<bdi dir="ltr" class="ltr-token">${y1.gfn_pct_gdp.toFixed(2)}%</bdi>`,
      surplusDeficit: `<bdi dir="ltr" class="ltr-token">${y1.primary_balance_pct_gdp.toFixed(2)}% / ${y1.overall_deficit_pct_gdp.toFixed(2)}%</bdi>`,
      inflation: `<bdi dir="ltr" class="ltr-token">${y1.inflation_pct.toFixed(2)}%</bdi>`,
      realGrowth: y1.real_gdp_growth_pct.toFixed(2) + '%',
      gasSavingsUsdM: Math.round(sc.renewGw * 200),
      baselineCurve: OFFICIAL_BASELINE_CURVE,
      shockCurve: shockCurve,
      greenCurve: activeGreenCurve,
      bundles: bundles,
      raw: {
        yr1_debt: y1.debt_pct_gdp, yr1_dar95: dar95, yr1_fs: y1.fiscal_space_egp_b,
        yr1_gfn: y1.gfn_pct_gdp, yr1_pb: y1.primary_balance_pct_gdp, yr1_def: y1.overall_deficit_pct_gdp,
        yr1_cpi: y1.inflation_pct, yr1_growth: y1.real_gdp_growth_pct, yr1_int_rev: y1.interest_to_revenue_pct,
        bal_tax: pMap.balanced.tax_pct, bal_fuel: pMap.balanced.fuel_pct,
        bal_4y_fs: cfs.balanced.space4y_t, bal_yr4_debt: cfs.balanced.curve[3], yr5_shock_debt: shockCurve[4],
        fisc_yr4_debt: cfs.fiscal.curve[3], soc_yr4_debt: cfs.social.curve[3],
        scenario: sc
      }
    };
  }

  function renderDebtChartSvgContent(shockCurve, greenCurve, baselineCurve) {
    const base = baselineCurve || OFFICIAL_BASELINE_CURVE;
    const xs = [56, 158, 260, 362, 464];
    const allVals = base.concat(shockCurve).concat(greenCurve).concat([69.5]);
    const rawMin = Math.min(...allVals);
    const rawMax = Math.max(...allVals);
    const tickStep = (rawMax - rawMin) <= 28 ? 5 : 10;
    const minY = Math.floor((rawMin - 2) / tickStep) * tickStep;
    const maxY = Math.ceil((rawMax + 2) / tickStep) * tickStep;
    const mapY = (val) => +(98 - ((val - minY) / Math.max(1, maxY - minY)) * 84).toFixed(1);
    const yCeil = mapY(69.5);
    const basePts = base.map((v, i) => `${xs[i]},${mapY(v)}`).join(' ');
    const shockPts = shockCurve.map((v, i) => `${xs[i]},${mapY(v)}`).join(' ');
    const greenPts = greenCurve.map((v, i) => `${xs[i]},${mapY(v)}`).join(' ');
    const labels = ['26/27', '27/28', '28/29', '29/30', '30/31'];
    const gridTicks = [];
    for (let v = minY; v <= maxY; v += tickStep) gridTicks.push(v);

    return `
      ${gridTicks.map((v) => {
        const yy = mapY(v).toFixed(1);
        return `<line x1="42" y1="${yy}" x2="492" y2="${yy}" stroke="rgba(148,163,184,0.16)" stroke-width="1" stroke-dasharray="3 3" /><text x="37" y="${(+yy + 3).toFixed(1)}" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8.5" text-anchor="end">${v}%</text>`;
      }).join('')}
      <line x1="42" y1="${yCeil}" x2="492" y2="${yCeil}" stroke="#C8A24E" stroke-width="1.3" stroke-dasharray="5 4" />
      <text x="46" y="${(yCeil - 4).toFixed(1)}" fill="#D8B563" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">69.5% 2030 CEILING</text>
      <polyline points="${basePts}" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3" stroke-linecap="round" stroke-linejoin="round" opacity="0.82" />
      <polyline points="${shockPts}" fill="none" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <polyline points="${greenPts}" fill="none" stroke="#10B981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      ${shockCurve.map((v, i) => `<circle cx="${xs[i]}" cy="${mapY(v)}" r="3" fill="#EF4444" />`).join('')}
      ${greenCurve.map((v, i) => `<circle cx="${xs[i]}" cy="${mapY(v)}" r="3.4" fill="#10B981" stroke="#07111F" stroke-width="1" />`).join('')}
      ${labels.map((lbl, i) => `<text x="${xs[i]}" y="114" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">${lbl}</text>`).join('')}
      <text x="${xs[3]}" y="${Math.min(102, mapY(greenCurve[3]) + 11).toFixed(1)}" fill="#A7F3D0" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" text-anchor="middle">${greenCurve[3].toFixed(2)}%</text>
      <text x="490" y="${Math.max(12, mapY(shockCurve[4]) - 5).toFixed(1)}" fill="#FCA5A5" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="end">${shockCurve[4].toFixed(2)}%</text>
      <text x="490" y="${Math.min(104, mapY(greenCurve[4]) + 11).toFixed(1)}" fill="#6EE7B7" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" text-anchor="end">${greenCurve[4].toFixed(2)}%</text>
    `;
  }

  function formatBidiLeverHtml(valStr) {
    return String(valStr)
      .replace(/([+\-]?\d+(?:\.\d+)?%?)/g, '<bdi dir="ltr" class="ltr-token">$1</bdi>');
  }

  function buildSlide07Html() {
    const p = SLIDE07_PRESETS.post_imf;
    const initial = computeSimulationState(p.brent, p.rate, p.fx, p.gw, 'balanced', p.wheat, p.tau, p.fci);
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
          tag: 'SLIDE 07 // POST-IMF 7-PARAM SIMULATOR',
          headline: 'محاكاة واقع ما بعد الصندوق ومفاضلة <bdi dir="ltr" class="mono-tabular">3</bdi> حزم مثلى لثني منحنى الدين نحو سقف <bdi dir="ltr" class="mono-tabular">69.5%</bdi>'
        })}

        <div class="sim-layout">
          <div class="sim-controls-panel">
            <div>
              <div class="sim-panel-head" style="margin-bottom:8px;">
                <h3 class="sim-panel-title">محاكي صدمات ما بعد الصندوق</h3>
                <span class="slide-criterion-tag">SOLVE: &lt;15 MS (5.6 MS)</span>
              </div>

              <div class="sim-presets-row" role="group" aria-label="سيناريوهات جاهزة">
                <button type="button" class="sim-preset-btn" data-preset="baseline">الأساس <bdi dir="ltr" class="ltr-token">26/27</bdi></button>
                <button type="button" class="sim-preset-btn is-active" data-preset="post_imf">ما بعد الصندوق</button>
                <button type="button" class="sim-preset-btn" data-preset="oil_rate">النفط والفائدة</button>
                <button type="button" class="sim-preset-btn" data-preset="severe">تصعيد حاد</button>
              </div>
            </div>

            <div class="sim-sliders-group">
              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-brent">صدمة برنت (<bdi dir="ltr" class="mono-tabular">0</bdi> إلى <bdi dir="ltr" class="mono-tabular">+40</bdi> دولار)</label>
                  <span class="sim-slider-val" id="sim-brent-val">+18 $/bbl</span>
                </div>
                <input class="sim-range" id="sim-brent" type="range" min="0" max="40" step="1" value="18" />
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
                  <label for="sim-fx">تغير الصرف (<bdi dir="ltr" class="mono-tabular">0%</bdi> إلى <bdi dir="ltr" class="mono-tabular">+20%</bdi>)</label>
                  <span class="sim-slider-val" id="sim-fx-val">+10.0%</span>
                </div>
                <input class="sim-range" id="sim-fx" type="range" min="0" max="20" step="0.5" value="10" />
              </div>

              <div class="sim-slider-row">
                <div class="sim-slider-label-row">
                  <label for="sim-gw">طاقة متجددة مضافة (<bdi dir="ltr" class="mono-tabular">$200M/GW</bdi> وفر غاز)</label>
                  <span class="sim-slider-val" id="sim-gw-val">+5 GW ($1,000M/yr)</span>
                </div>
                <input class="sim-range" id="sim-gw" type="range" min="0" max="10" step="1" value="5" />
              </div>

              <div class="sim-extra-params-strip" id="sim-extra-params">
                <span>المعاملات السبعة الفعالة:</span>
                <bdi dir="ltr" class="mono-tabular" id="sim-extra-params-val">Wheat -6% | tau 10% | FCI 0.7z</bdi>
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
    const extraValEl = section.querySelector('#sim-extra-params-val');
    const svgEl = section.querySelector('#sim-debt-svg');
    const presetButtons = Array.from(section.querySelectorAll('[data-preset]'));
    const bundleCards = Array.from(section.querySelectorAll('[data-bundle]'));

    if (!brentInput || !rateInput || !fxInput || !gwInput) return;

    let selectedBundle = 'balanced';
    let activeWheat = SLIDE07_PRESETS.post_imf.wheat;
    let activeTau = SLIDE07_PRESETS.post_imf.tau;
    let activeFci = SLIDE07_PRESETS.post_imf.fci;

    function syncUI(activePresetKey) {
      const brent = parseFloat(brentInput.value) || 0;
      const rate = parseFloat(rateInput.value) || 0;
      const fx = parseFloat(fxInput.value) || 0;
      const gw = parseFloat(gwInput.value) || 0;

      const state = computeSimulationState(brent, rate, fx, gw, selectedBundle, activeWheat, activeTau, activeFci);

      if (brentValEl) brentValEl.textContent = `+${brent.toFixed(0)} $/bbl`;
      if (rateValEl) rateValEl.textContent = `+${rate.toFixed(0)} bps`;
      if (fxValEl) fxValEl.textContent = `+${fx.toFixed(1)}%`;
      if (gwValEl) gwValEl.textContent = `+${gw.toFixed(0)} GW ($${state.gasSavingsUsdM.toLocaleString('en-US')}M/yr)`;
      if (extraValEl) extraValEl.textContent = `Wheat ${activeWheat >= 0 ? '+' : ''}${activeWheat}% | tau ${Math.round(activeTau * 100)}% | FCI ${activeFci.toFixed(1)}z`;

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
        const p = SLIDE07_PRESETS[pKey];
        const matches = activePresetKey
          ? pKey === activePresetKey
          : (p && Math.abs(p.brent - brent) < 0.01 && Math.abs(p.rate - rate) < 0.01 && Math.abs(p.fx - fx) < 0.01 && Math.abs(p.gw - gw) < 0.01 && Math.abs(p.wheat - activeWheat) < 0.01 && Math.abs(p.tau - activeTau) < 0.001 && Math.abs(p.fci - activeFci) < 0.01);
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
        const p = SLIDE07_PRESETS[key];
        if (!p) return;
        brentInput.value = String(p.brent);
        rateInput.value = String(p.rate);
        fxInput.value = String(p.fx);
        gwInput.value = String(p.gw);
        activeWheat = p.wheat;
        activeTau = p.tau;
        activeFci = p.fci;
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
        desc: 'تصدير <bdi dir="ltr" class="ltr-token">Typst PDF</bdi> عربي وإنجليزي بنفس البنية الرقمية (<bdi dir="ltr" class="ltr-token">Ref 622_8626fc</bdi>) دون تحذيرات أو أصفار آلية.'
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
              <span class="memo-pdf-caption" id="memo-brief-caption">TYPST VECTOR A4 // 4 PAGES AR (REF 622_8626fc)</span>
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
        cap: 'TYPST VECTOR A4 // 4 PAGES AR (REF 622_8626fc)',
        alt: 'الصفحة الأولى من المذكرة الوزارية العربية الرسمية لما بعد الصندوق'
      },
      en: {
        src: './assets/mansoub/brief_post_imf_en_p01.png',
        cap: 'TYPST VECTOR A4 // 4 PAGES EN (REF 622_8626fc)',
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
        num: '<bdi dir="ltr" class="ltr-token">&lt; 15 ms (5.6 ms)</bdi>',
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
        sub: '4 AR / 4 EN // REF 622_8626FC'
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
          headline: 'معمارية وبناء كامل بقيادة د. محمد أمير مع فرق مراجعة وضمان جودة الأرقام والأمن'
        })}

        <div class="slide-body-stage">
          <div class="team-grid-3">
            <article class="team-card is-lead">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.teamProfile}</div>
                  <span class="team-role-tag">ROLE 01 // SOLE CORE ARCHITECT</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">قائد الفريق ومطور المنظومة والنماذج الاقتصادية</h3>
                <div class="team-member-name" style="margin-top:10px;">د. محمد أمير</div>
                <span class="team-member-origin">EGYPT // DR. MOHAMED AMIR</span>
              </div>
              <p class="team-scope">
                المعماري والمنفذ الوحيد للمنصة البرمجية والنمذجة المالية الكلية وبحوث العمليات وبنية الاسترجاع المؤسسي.
              </p>
              <ul class="team-deliverables">
                <li><span>بناء المنصة الكاملة (<bdi dir="ltr" class="ltr-inline">FastAPI + Zero-LLM-Math</bdi>) والمعادلات الست ومحرك <bdi dir="ltr" class="ltr-inline">HiGHS</bdi></span></li>
                <li><span>هندسة شجرة الفهرسة (<bdi dir="ltr" class="mono-tabular">782</bdi> عقدة) والاسترجاع الهجين والإثباتات القرمزية عبر <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة</span></li>
                <li><span>تطوير استوديو المذكرة الوزارية (<bdi dir="ltr" class="mono-tabular">4</bdi> صفحات <bdi dir="ltr" class="ltr-inline">AR / EN</bdi>) والتعديل الجراحي</span></li>
              </ul>
              <div class="team-footer-tag">SOLE PLATFORM ARCHITECT &amp; MODEL AUTHOR</div>
            </article>

            <article class="team-card">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.balanceScale}</div>
                  <span class="team-role-tag">ROLE 02 // NUMERICAL QA</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">مسؤول التحقق من الأرقام ومطابقة الجداول</h3>
                <div class="team-member-name" style="margin-top:10px;">م. أحمد سلطان</div>
                <span class="team-member-origin">JAPAN // ENG. AHMED SOULTAN</span>
              </div>
              <p class="team-scope">
                مراجعة الجودة الرقمية بعد البناء ومطابقة الأرقام والوحدات المستخرجة مع تقارير المصادر الرسمية.
              </p>
              <ul class="team-deliverables">
                <li><span>التحقق من الجداول المستخرجة والوحدات مقابل ملفات <bdi dir="ltr" class="ltr-inline">PDF</bdi> الأصلية عبر <bdi dir="ltr" class="mono-tabular">14</bdi> مؤسسة</span></li>
                <li><span>مراجعة أرقام الصفحات المرجعية ومؤشر إحلال الغاز (<bdi dir="ltr" class="ltr-inline">$200M/GW</bdi>) وتباين <bdi dir="ltr" class="ltr-inline">GFSM 2014</bdi></span></li>
                <li><span>اختبار الحالات الحدية للمدخلات في المحاكي قبل النشر</span></li>
              </ul>
              <div class="team-footer-tag">POST-BUILD NUMERICAL QA // TABLE AUDIT</div>
            </article>

            <article class="team-card">
              <div>
                <div class="team-card-head">
                  <div class="pillar-icon">${ICONS.serverAirgap}</div>
                  <span class="team-role-tag">ROLE 03 // SECURITY QA</span>
                </div>
                <h3 class="team-role-title" style="margin-top:14px;">مسؤول مراجعة أمن النظم وجاهزية النشر المحلي</h3>
                <div class="team-member-name" style="margin-top:10px;">م. محمد شاور</div>
                <span class="team-member-origin">GERMANY // ENG. MOHAMED SHAWER</span>
              </div>
              <p class="team-scope">
                مراجعة أمن النظم وجاهزية التشغيل المحلي المعزول بعد البناء والامتثال لقانون <bdi dir="ltr" class="ltr-inline">151/2020</bdi>.
              </p>
              <ul class="team-deliverables">
                <li><span>مراجعة قوائم فحص عزل الحاويات والتشغيل المحلي دون اتصال سحابي (<bdi dir="ltr" class="ltr-inline">Air-Gap</bdi>)</span></li>
                <li><span>تدقيق سجل المراجعة الخالي من البيانات الشخصية (<bdi dir="ltr" class="ltr-inline">Zero-PII</bdi>) وفق قانون <bdi dir="ltr" class="ltr-inline">151/2020</bdi></span></li>
                <li><span>اعتماد قوائم إفصاح التراخيص مفتوحة المصدر (<bdi dir="ltr" class="ltr-inline">INQ-TE-2026-13</bdi>)</span></li>
              </ul>
              <div class="team-footer-tag">POST-BUILD SECURITY &amp; DEPLOYMENT REVIEW</div>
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
                <div class="finale-anchor-title">حسابات في <bdi dir="ltr" class="ltr-token">&lt; 15 ms (5.6 ms)</bdi></div>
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
      notes: 'هندسياً عندنا بوابة عزل صارمة اسمها Zero-LLM-Math: يعني النموذج اللغوي ممنوع تماماً يحسب أي رقم. الخطوة الأولى بتستوعب 54 وثيقة وتفهرسها في 782 عقدة شجرية بدون قواعد متجهية مبهمة؛ الخطوة الثانية بتوحد السنة المالية المصرية والميلادية في خزينة SQLite WAL مع سجل 18 تبايناً؛ والخطوة الثالثة في Python وSciPy وHiGHS بتحل المعادلات الست في 5.6 مللي ثانية وتطلع المذكرة ذات الأربع صفحات.'
    },
    {
      id: 'slide-05',
      number: 5,
      theme: 'dark',
      title: 'الهيكل الرياضي المعتمد: 6 معادلات كمية + HiGHS',
      render: buildSlide05Html,
      onMount: mountSlide05Equations,
      notes: 'تقدروا تضغطوا على أي معادلة من الستة قدامكم لتشوفوا معايرتها الفعلية على بيانات 14 ديسمبر: قانون تطور الدين بيدينا 81.23% في السنة الأولى بفائض مثبت 4.81% وفارق i-g +3.79 نقطة، وجدار الاستحقاق MTDS بيعكس إعادة تسعير 43% وفوائد إلى إيرادات ديناميكية 70.01%، ومعادلة QMFF بتربط التضخم 17.03% والنمو 4.38% مع نطاق تحوط 76.5-96.5 دولاراً، وسقف المخاطر Skewed-t مع ACI-CQR عند 93.47% بتغطية تاريخية 85.0%، ومحرك HiGHS بيختار بين 3 حزم سياسات، ومؤشر MIDAS اليومي 22 يوم عند 0.781 (مقابل 0.833 في القاعدة الحية) بيحسب أثر الوقود والطاقة المتجددة يوم بيوم.'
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
      notes: 'هنا لحظة التشغيل الحي قدام اللجنة بالمحرك الكامل ذي المعاملات السبعة: في وضع ما بعد الصندوق 14 ديسمبر بنشوف دين السنة الأولى 81.23% وسقف المخاطر 93.47% وحيز السنة الأولى 1,189.9 مليار جنيه، وبنقدر نحرك منزلق الطاقة المتجددة عشان نشوف وفر الغاز 200 مليون دولار لكل جيجاوات. والأهم إن الرسم اللي تحت بيوضح بالخط الفضي مسار الموازنة (69.39% في 2029/2030)، وبالخط الأحمر مسار الصدمة دون استجابة (77.20%)، وبالخط الأخضر أثر حزمة HiGHS الموصى بها اللي بترجع الدين إلى 68.30% دون سقف 69.5%، مع حيز مالي تراكمي لأربع سنوات بيوصل 7.37 تريليون متخطياً مستهدف 4.8 تريليون.'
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
      notes: 'بعد المحاكاة في أقل من ثانية، صانع القرار بيحصل على مذكرة عرض من 11 قسماً مضغوطة باحترافية في 4 صفحات فقط باللغتين العربية والإنجليزية. تقدروا تضغطوا على زر النسخة العربية أو English Parity عشان تشوفوا التطابق الكامل في نفس المرجع 622_8626fc، مع ميزة التعديل الجراحي لكل فقرة منفردة في الاستوديو من غير أي تغيير أو خطأ في الأرقام.'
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
      notes: 'الأرقام اللي قدام حضراتكم كلها موثقة في التشغيل الفعلي للمنظومة: زمن حل دون 15 مللي ثانية (5.6 مللي ثانية مرجعياً)، 54 وثيقة عبر 14 مؤسسة، 63 إثباتاً بصرياً بالمربع الأحمر، 782 عقدة فهرسة شجرية، 18 تبايناً مفسراً، مذكرات 4 صفحات عربي وإنجليزي (مرجع 622_8626fc) بصفر تحذيرات، واستقلال تشغيلي محلي 100%.'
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
      notes: 'فريق منسوب بيجمع قيادة هندسية واقتصادية موحدة مع مراجعة جودة مستقلة: د. محمد أمير قائد الفريق ومطور المنظومة والنماذج الاقتصادية من مصر، صمم وبنى كامل المنصة البرمجية والمعادلات الست الحتمية ومحرك بحوث العمليات HiGHS والأرشيف الشجري 782 عقدة واستوديو المذكرات؛ بمساندة م. أحمد سلطان من اليابان لمراجعة التحقق من الأرقام ومطابقة الجداول مع ملفات PDF الرسمية، وم. محمد شاور من ألمانيا لمراجعة أمن النظم وجاهزية النشر المحلي المعزول وقانون 151/2020 وتراخيص INQ-TE-2026-13.'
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
  global.MANSOUB_SIM_ENGINE = {
    computeSimulationState: computeSimulationState,
    PRESETS: SLIDE07_PRESETS
  };
  global.BOUSLA_DECK_DATA = global.MANSOUB_DECK_DATA;
})(window);
