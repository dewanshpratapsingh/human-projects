// Generates the PNG images used for SEO and social sharing:
//   public/og-image.png         1200x630 link preview (LinkedIn, WhatsApp, X ...)
//   public/logo-512.png         square logo for structured data
//   public/apple-touch-icon.png 180x180 home-screen icon
//
// Run with: npm run images   (re-run whenever the brand changes)

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));

// Brand palette (keep in step with src/styles/global.css)
const VIOLET = '#8b5cf6';
const BLUE = '#6a4cff';
const INDIGO = '#4f3ce0';
const NAVY = '#1e1a6e';
const INK = '#111118';
const MUTED = '#5f5d70';

const MARK_PATH =
  'M0 18Q0 8 10 8H55Q75 8 75 28V113C93 104 113 100 133 100C193 100 238 142 238 200V279Q238 283 234 283H167Q163 283 163 279V212C163 185 147 168 119 168C94 168 75 186 75 212V245Q75 283 37 283H4Q0 283 0 279Z';

const gradients = `
  <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${VIOLET}"/><stop offset=".55" stop-color="${INDIGO}"/><stop offset="1" stop-color="${NAVY}"/>
  </linearGradient>
  <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="${INDIGO}"/>
  </linearGradient>`;

// The logo mark, drawn in a 240 x 284 box
const mark = `<path fill="url(#body)" d="${MARK_PATH}"/><circle cx="186" cy="42" r="41" fill="url(#dot)"/>`;

function render(svg, width) {
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    font: { loadSystemFonts: true, defaultFontFamily: 'Segoe UI' },
  })
    .render()
    .asPng();
}

/* ---------- Social preview: 1200 x 630 ---------- */

const people = [-38, 0, 38]
  .map((deg, i) => {
    const r = (deg * Math.PI) / 180;
    const x = 900 + 150 * Math.sin(r);
    const y = 345 - 150 * Math.cos(r);
    const s = i === 1 ? 1.25 : 1.1;
    const fill = [VIOLET, 'url(#body)', BLUE][i];
    const head = i === 1 ? BLUE : fill;
    return `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})">
      <rect x="-10" y="-36" width="20" height="34" rx="10" fill="${fill}"/>
      <circle cy="-48" r="9.5" fill="${head}"/></g>`;
  })
  .join('');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>${gradients}
    <linearGradient id="text" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${VIOLET}"/><stop offset=".6" stop-color="${INDIGO}"/><stop offset="1" stop-color="${NAVY}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.75" cy="0.5" r="0.55">
      <stop offset="0" stop-color="${VIOLET}" stop-opacity=".22"/><stop offset="1" stop-color="${VIOLET}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="shine" cx=".32" cy=".28" r=".6">
      <stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="globe"><circle cx="900" cy="345" r="150"/></clipPath>
  </defs>

  <rect width="1200" height="630" fill="#fafafc"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Logo + wordmark -->
  <g transform="translate(80 72) scale(0.19)">${mark}</g>
  <text x="138" y="117" font-family="Segoe UI" font-weight="600" font-size="38" fill="${INK}" letter-spacing="-0.5">humanprojects</text>

  <!-- Headline -->
  <text font-family="Segoe UI" font-weight="700" font-size="76" letter-spacing="-2">
    <tspan x="80" y="290" fill="${INK}">Building solutions</tspan>
    <tspan x="80" y="380" fill="url(#text)">for a better world.</tspan>
  </text>
  <text x="80" y="455" font-family="Segoe UI" font-size="28" fill="${MUTED}">Technology for people and the planet.</text>
  <text x="80" y="550" font-family="Segoe UI" font-weight="600" font-size="24" fill="${INDIGO}">humanprojects.in</text>

  <!-- Globe illustration -->
  <circle cx="900" cy="345" r="235" fill="none" stroke="${INDIGO}" stroke-opacity=".3" stroke-dasharray="6 10" stroke-width="1.5"/>
  <circle cx="900" cy="345" r="195" fill="none" stroke="${INDIGO}" stroke-opacity=".4" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="0.1 13"/>
  <circle cx="1135" cy="345" r="7" fill="${VIOLET}"/>
  <circle cx="705" cy="345" r="5" fill="${BLUE}"/>
  <circle cx="900" cy="345" r="150" fill="url(#body)"/>
  <g clip-path="url(#globe)" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.5">
    <ellipse cx="900" cy="345" rx="150" ry="24"/>
    <ellipse cx="900" cy="284" rx="136" ry="20"/><ellipse cx="900" cy="406" rx="136" ry="20"/>
    <ellipse cx="900" cy="230" rx="92" ry="13"/><ellipse cx="900" cy="460" rx="92" ry="13"/>
    <ellipse cx="900" cy="345" rx="60" ry="150"/><ellipse cx="900" cy="345" rx="118" ry="150"/>
  </g>
  <circle cx="900" cy="345" r="150" fill="url(#shine)"/>
  ${people}
</svg>`;

/* ---------- Square logo on white ---------- */

const square = (size, pad) => {
  const inner = size - pad * 2;
  const scale = inner / 284;
  const x = (size - 240 * scale) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <defs>${gradients}</defs>
    <rect width="${size}" height="${size}" fill="#ffffff"/>
    <g transform="translate(${x} ${pad}) scale(${scale})">${mark}</g>
  </svg>`;
};

writeFileSync(out('og-image.png'), render(og, 1200));
writeFileSync(out('logo-512.png'), render(square(512, 72), 512));
writeFileSync(out('apple-touch-icon.png'), render(square(180, 30), 180));

console.log('Wrote og-image.png, logo-512.png, apple-touch-icon.png to public/');
