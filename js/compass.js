/* ==========================================================================
   Mansoub (DEC-03) | Parametric Vector SVG + CSS-3D Sovereign Compass
   Infinite-DPI Pure Vector (Zero WebGL, Zero Canvas, Zero Raster Blur Filters)
   ========================================================================== */

(function (global) {
  'use strict';

  const INSTITUTIONS = [
    { code: 'MOF',    tier: 'sovereign' },
    { code: 'CBE',    tier: 'sovereign' },
    { code: 'CAPMAS', tier: 'sovereign' },
    { code: 'IMF',    tier: 'global'    },
    { code: 'WB',     tier: 'global'    },
    { code: 'FAO',    tier: 'global'    },
    { code: 'AMIS',   tier: 'global'    },
    { code: 'USDA',   tier: 'global'    },
    { code: 'EIA',    tier: 'global'    },
    { code: 'IEA',    tier: 'global'    },
    { code: 'BIS',    tier: 'global'    },
    { code: 'OECD',   tier: 'global'    },
    { code: 'IFA',    tier: 'global'    },
    { code: 'UNCTAD', tier: 'global'    }
  ];

  function degToRad(deg) {
    return (deg * Math.PI) / 180;
  }

  function polar(cx, cy, r, angleDeg) {
    const rad = degToRad(angleDeg);
    return {
      x: +(cx + r * Math.cos(rad)).toFixed(2),
      y: +(cy + r * Math.sin(rad)).toFixed(2)
    };
  }

  function buildDegreeTicks(cx, cy) {
    const parts = [];
    for (let deg = 0; deg < 360; deg += 2) {
      const isMajor = deg % 30 === 0;
      const isMedium = !isMajor && deg % 10 === 0;
      const rOuter = 336;
      const rInner = isMajor ? 321 : isMedium ? 327 : 331;
      const p1 = polar(cx, cy, rInner, deg - 90);
      const p2 = polar(cx, cy, rOuter, deg - 90);

      const stroke = isMajor ? '#C8A24E' : isMedium ? '#C8A24E' : '#94A3B8';
      const opacity = isMajor ? '0.88' : isMedium ? '0.46' : '0.22';
      const width = isMajor ? '1.4' : isMedium ? '0.9' : '0.6';

      parts.push(
        `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${stroke}" stroke-width="${width}" stroke-opacity="${opacity}" />`
      );

      if (isMajor) {
        const labelPos = polar(cx, cy, 354, deg - 90);
        const labelText = String(deg).padStart(3, '0') + '\u00B0';
        parts.push(
          `<text x="${labelPos.x}" y="${labelPos.y}" fill="#94A3B8" fill-opacity="0.82" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="500" text-anchor="middle" dominant-baseline="central">${labelText}</text>`
        );
      }
    }
    return parts.join('\n      ');
  }

  function buildInstitutionNodes(cx, cy) {
    const parts = [];
    const step = 360 / INSTITUTIONS.length;
    const offset = 6.43; // Avoids exact overlap with 0/90/180/270 crosshairs

    INSTITUTIONS.forEach((inst, idx) => {
      const angleDeg = offset + idx * step;
      const pInner = polar(cx, cy, 248, angleDeg - 90);
      const pNode = polar(cx, cy, 282, angleDeg - 90);
      const pLabel = polar(cx, cy, 299, angleDeg - 90);

      const isSovereign = inst.tier === 'sovereign';
      const accent = isSovereign ? '#C8A24E' : '#0B7285';
      const textFill = isSovereign ? '#E2C374' : '#7DD3E0';

      parts.push(
        `<line x1="${pInner.x}" y1="${pInner.y}" x2="${pNode.x}" y2="${pNode.y}" stroke="${accent}" stroke-width="0.85" stroke-opacity="0.45" />`,
        `<circle cx="${pNode.x}" cy="${pNode.y}" r="5.5" fill="#07111F" stroke="${accent}" stroke-width="1.4" />`,
        `<circle cx="${pNode.x}" cy="${pNode.y}" r="2.1" fill="${accent}" />`,
        `<text x="${pLabel.x}" y="${pLabel.y}" transform="rotate(${angleDeg.toFixed(2)} ${pLabel.x} ${pLabel.y})" fill="${textFill}" fill-opacity="0.86" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" letter-spacing="0.08em" text-anchor="middle" dominant-baseline="central">${inst.code}</text>`
      );
    });

    return parts.join('\n      ');
  }

  function buildEquationNodes(cx, cy) {
    const parts = [];
    for (let i = 0; i < 6; i++) {
      const deg = i * 60 + 30;
      const p = polar(cx, cy, 172, deg - 90);
      const pInner = polar(cx, cy, 128, deg - 90);
      parts.push(
        `<line x1="${pInner.x}" y1="${pInner.y}" x2="${p.x}" y2="${p.y}" stroke="#C8A24E" stroke-width="0.75" stroke-opacity="0.38" />`,
        `<rect x="${(p.x - 3.5).toFixed(2)}" y="${(p.y - 3.5).toFixed(2)}" width="7" height="7" transform="rotate(45 ${p.x} ${p.y})" fill="#07111F" stroke="#C8A24E" stroke-width="1.2" />`
      );
    }
    return parts.join('\n      ');
  }

  function buildCompassRose(cx, cy) {
    // Minor diagonal points (45, 135, 225, 315)
    const minorLen = 78;
    const minorHalfW = 11;
    const minorParts = [45, 135, 225, 315].map((deg) => {
      const tip = polar(cx, cy, minorLen, deg - 90);
      const left = polar(cx, cy, minorHalfW, deg - 180);
      const right = polar(cx, cy, minorHalfW, deg);
      return `
        <polygon points="${cx},${cy} ${tip.x},${tip.y} ${right.x},${right.y}" fill="#0F2D46" stroke="#0B7285" stroke-width="0.8" />
        <polygon points="${cx},${cy} ${tip.x},${tip.y} ${left.x},${left.y}" fill="#0A1E33" stroke="#0B7285" stroke-width="0.8" />`;
    }).join('');

    // Major cardinal points (North = Brass Sovereign Needle, E/S/W = Teal-Obsidian Faceted)
    const majorLen = 122;
    const majorHalfW = 16;
    const majorParts = [0, 90, 180, 270].map((deg) => {
      const tip = polar(cx, cy, majorLen, deg - 90);
      const left = polar(cx, cy, majorHalfW, deg - 180);
      const right = polar(cx, cy, majorHalfW, deg);
      const isNorth = deg === 0;
      const fillA = isNorth ? '#C8A24E' : '#115E70';
      const fillB = isNorth ? '#8A6B26' : '#0B243B';
      const stroke = isNorth ? '#E5C77A' : '#C8A24E';
      return `
        <polygon points="${cx},${cy} ${tip.x},${tip.y} ${right.x},${right.y}" fill="${fillA}" stroke="${stroke}" stroke-width="0.9" stroke-linejoin="round" />
        <polygon points="${cx},${cy} ${tip.x},${tip.y} ${left.x},${left.y}" fill="${fillB}" stroke="${stroke}" stroke-width="0.9" stroke-linejoin="round" />`;
    }).join('');

    return minorParts + majorParts;
  }

  function renderSovereignCompassMarkup() {
    const cx = 380;
    const cy = 380;

    return `
      <div class="compass-frame" data-compass-root="true">
        <span class="compass-corner tl" aria-hidden="true"></span>
        <span class="compass-corner tr" aria-hidden="true"></span>
        <span class="compass-corner bl" aria-hidden="true"></span>
        <span class="compass-corner br" aria-hidden="true"></span>

        <div class="compass-telemetry-top" aria-hidden="true">
          <span>LAT 30°02'N // LON 31°14'E</span>
          <span class="compass-telemetry-accent">AZIMUTH 000° CALIBRATED</span>
        </div>

        <div class="compass-tilt">
          <svg class="compass-svg" viewBox="0 0 760 760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="البوصلة السيادية لمنظومة منسوب مسار بوصلة القرار">
            <defs>
              <radialGradient id="sovereign-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#0B7285" stop-opacity="0.22" />
                <stop offset="52%" stop-color="#0B7285" stop-opacity="0.06" />
                <stop offset="82%" stop-color="#C8A24E" stop-opacity="0.03" />
                <stop offset="100%" stop-color="#07111F" stop-opacity="0" />
              </radialGradient>
              <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#C8A24E" stop-opacity="0.20" />
                <stop offset="100%" stop-color="#07111F" stop-opacity="0" />
              </radialGradient>
            </defs>

            <!-- Pure Vector Atmospheric Halo -->
            <circle cx="${cx}" cy="${cy}" r="360" fill="url(#sovereign-halo)" />
            <circle cx="${cx}" cy="${cy}" r="140" fill="url(#core-glow)" />

            <!-- Outer Calibrated Azimuth Frame -->
            <circle cx="${cx}" cy="${cy}" r="336" fill="none" stroke="#C8A24E" stroke-width="1" stroke-opacity="0.45" />
            <circle cx="${cx}" cy="${cy}" r="310" fill="none" stroke="#0B7285" stroke-width="0.9" stroke-opacity="0.52" />
            ${buildDegreeTicks(cx, cy)}

            <!-- Calibrated Static Crosshair Axes -->
            <g stroke="#94A3B8" stroke-opacity="0.18" stroke-width="0.75">
              <line x1="${cx}" y1="44" x2="${cx}" y2="716" />
              <line x1="44" y1="${cy}" x2="716" y2="${cy}" />
              <line x1="142" y1="142" x2="618" y2="618" stroke-dasharray="3 5" />
              <line x1="618" y1="142" x2="142" y2="618" stroke-dasharray="3 5" />
            </g>

            <!-- Orbital Ring 1: 14 National & International Institution Anchor Nodes (48s CW) -->
            <g class="compass-orbit-cw">
              <circle cx="${cx}" cy="${cy}" r="282" fill="none" stroke="#C8A24E" stroke-width="1.05" stroke-opacity="0.38" stroke-dasharray="4 6" />
              <circle cx="${cx}" cy="${cy}" r="248" fill="none" stroke="#0B7285" stroke-width="0.75" stroke-opacity="0.32" />
              ${buildInstitutionNodes(cx, cy)}
            </g>

            <!-- Orbital Ring 2: Macro-Meridian Geodesic Lattice & 6 Equations (72s CCW) -->
            <g class="compass-orbit-ccw">
              <circle cx="${cx}" cy="${cy}" r="236" fill="none" stroke="#0B7285" stroke-width="1.2" stroke-opacity="0.65" />
              <ellipse cx="${cx}" cy="${cy}" rx="236" ry="118" fill="none" stroke="#0B7285" stroke-width="0.8" stroke-opacity="0.36" transform="rotate(0 ${cx} ${cy})" />
              <ellipse cx="${cx}" cy="${cy}" rx="236" ry="118" fill="none" stroke="#0B7285" stroke-width="0.8" stroke-opacity="0.36" transform="rotate(60 ${cx} ${cy})" />
              <ellipse cx="${cx}" cy="${cy}" rx="236" ry="118" fill="none" stroke="#0B7285" stroke-width="0.8" stroke-opacity="0.36" transform="rotate(120 ${cx} ${cy})" />
              <ellipse cx="${cx}" cy="${cy}" rx="236" ry="54" fill="none" stroke="#C8A24E" stroke-width="0.7" stroke-opacity="0.28" transform="rotate(30 ${cx} ${cy})" />
              <ellipse cx="${cx}" cy="${cy}" rx="236" ry="54" fill="none" stroke="#C8A24E" stroke-width="0.7" stroke-opacity="0.28" transform="rotate(90 ${cx} ${cy})" />
              <ellipse cx="${cx}" cy="${cy}" rx="236" ry="54" fill="none" stroke="#C8A24E" stroke-width="0.7" stroke-opacity="0.28" transform="rotate(150 ${cx} ${cy})" />
              <circle cx="${cx}" cy="${cy}" r="172" fill="none" stroke="#C8A24E" stroke-width="0.95" stroke-opacity="0.48" stroke-dasharray="2 4" />
              ${buildEquationNodes(cx, cy)}
            </g>

            <!-- Inner Calibrated Reticle & Compass Rose -->
            <circle cx="${cx}" cy="${cy}" r="128" fill="#07111F" fill-opacity="0.62" stroke="#0B7285" stroke-width="1.1" stroke-opacity="0.6" />
            <circle cx="${cx}" cy="${cy}" r="88" fill="none" stroke="#C8A24E" stroke-width="0.75" stroke-opacity="0.42" />
            ${buildCompassRose(cx, cy)}

            <!-- Sovereign Pivot Hub -->
            <circle cx="${cx}" cy="${cy}" r="17" fill="#07111F" stroke="#C8A24E" stroke-width="1.6" />
            <circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="#0B7285" stroke-width="1" />
            <circle cx="${cx}" cy="${cy}" r="4.2" fill="#C8A24E" />
          </svg>
        </div>

        <div class="compass-telemetry-bottom" aria-hidden="true">
          <span>14 INSTITUTIONS // 54 OFFICIAL DOCS</span>
          <span class="compass-telemetry-accent">6 EQUATIONS // &lt;15 MS</span>
        </div>
      </div>
    `;
  }

  function attachCompassParallax(rootEl) {
    if (!rootEl || document.documentElement.classList.contains('export-mode')) {
      return;
    }
    const frame = rootEl.querySelector('[data-compass-root="true"]');
    const tilt = rootEl.querySelector('.compass-tilt');
    if (!frame || !tilt) return;

    const slideEl = frame.closest('.slide') || rootEl;

    slideEl.addEventListener('mousemove', function (e) {
      const rect = frame.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      const clampedX = Math.max(-1, Math.min(1, nx));
      const clampedY = Math.max(-1, Math.min(1, ny));
      const rotY = (clampedX * 5.2).toFixed(2);
      const rotX = (-clampedY * 5.2).toFixed(2);
      tilt.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    slideEl.addEventListener('mouseleave', function () {
      tilt.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  global.BouslaCompass = {
    renderSovereignCompassMarkup: renderSovereignCompassMarkup,
    attachCompassParallax: attachCompassParallax
  };
})(window);
