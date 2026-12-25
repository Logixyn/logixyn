/**
 * Generates a branded "storefront" image for Google Business Profile.
 * Output: public/brand/logixyn-storefront.jpg  (4:3, 1600x1200)
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.join(process.cwd(), "public", "brand");
await mkdir(OUT, { recursive: true });

const W = 1600;
const H = 1200;

const SURFACE  = "#0c0a07";
const CARD     = "#17130c";
const LINE     = "#2a2215";
const AMBER    = "#f59e0b";
const AMBER_DIM = "#fbbf24";
const MUTED    = "#a08060";
const INK      = "#f5efe6";

// ─── helpers ───────────────────────────────────────────────────────────────

/** Rounded rect path */
const rr = (x, y, w, h, r) =>
  `M${x+r},${y} h${w-2*r} a${r},${r} 0 0 1 ${r},${r} v${h-2*r} a${r},${r} 0 0 1 -${r},${r} h-${w-2*r} a${r},${r} 0 0 1 -${r},-${r} v-${h-2*r} a${r},${r} 0 0 1 ${r},-${r} Z`;

// ─── SVG ───────────────────────────────────────────────────────────────────

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <!-- Ambient glow -->
  <radialGradient id="bg-glow" cx="38%" cy="42%" r="65%">
    <stop offset="0%"   stop-color="${AMBER}" stop-opacity="0.13"/>
    <stop offset="100%" stop-color="${AMBER}" stop-opacity="0"/>
  </radialGradient>
  <!-- Screen glow -->
  <radialGradient id="screen-glow" cx="50%" cy="50%" r="50%">
    <stop offset="0%"   stop-color="${AMBER_DIM}" stop-opacity="0.18"/>
    <stop offset="100%" stop-color="${AMBER_DIM}" stop-opacity="0"/>
  </radialGradient>
  <!-- Logo gradient -->
  <linearGradient id="mark-grad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%"   stop-color="${AMBER_DIM}"/>
    <stop offset="100%" stop-color="${AMBER}"/>
  </linearGradient>
  <!-- Screen surface gradient -->
  <linearGradient id="screen-surf" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%"   stop-color="#1a150d"/>
    <stop offset="100%" stop-color="#0f0c07"/>
  </linearGradient>
  <!-- Desk gradient -->
  <linearGradient id="desk-grad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%"   stop-color="#1c1710"/>
    <stop offset="100%" stop-color="#0e0b07"/>
  </linearGradient>
  <!-- Card clip -->
  <clipPath id="screen-clip">
    <rect x="240" y="140" width="740" height="510" rx="8"/>
  </clipPath>
  <!-- Monitor clip -->
  <clipPath id="monitor-clip">
    <rect x="220" y="120" width="780" height="560" rx="12"/>
  </clipPath>
</defs>

<!-- ── Background ── -->
<rect width="${W}" height="${H}" fill="${SURFACE}"/>
<rect width="${W}" height="${H}" fill="url(#bg-glow)"/>

<!-- ── Subtle grid lines ── -->
${Array.from({length: 20}, (_, i) => `<line x1="0" y1="${i*64}" x2="${W}" y2="${i*64}" stroke="${LINE}" stroke-width="1" opacity="0.4"/>`).join("")}
${Array.from({length: 26}, (_, i) => `<line x1="${i*64}" y1="0" x2="${i*64}" y2="${H}" stroke="${LINE}" stroke-width="1" opacity="0.4"/>`).join("")}

<!-- ── Desk surface ── -->
<rect x="0" y="780" width="${W}" height="420" fill="url(#desk-grad)"/>
<line x1="0" y1="780" x2="${W}" y2="780" stroke="${LINE}" stroke-width="2"/>

<!-- ── Monitor stand ── -->
<rect x="590" y="760" width="40" height="30" rx="4" fill="#1a150d"/>
<rect x="510" y="786" width="200" height="12" rx="6" fill="#1a150d"/>
<line x1="510" y1="786" x2="710" y2="786" stroke="${LINE}" stroke-width="1"/>

<!-- ── Monitor body ── -->
<rect x="196" y="100" width="828" height="674" rx="20" fill="#111008"/>
<rect x="202" y="106" width="816" height="662" rx="17" fill="#16120b"/>
<!-- bezel highlight -->
<rect x="202" y="106" width="816" height="4" rx="2" fill="#2a2215" opacity="0.8"/>

<!-- ── Screen ── -->
<rect x="230" y="130" width="760" height="530" rx="10" fill="url(#screen-surf)"/>
<!-- screen glow -->
<rect x="230" y="130" width="760" height="530" rx="10" fill="url(#screen-glow)"/>

<!-- ── Screen content: code editor look ── -->
<!-- line numbers gutter -->
<rect x="230" y="130" width="52" height="530" fill="#0d0a06" rx="0"/>
<rect x="282" y="130" width="1" height="530" fill="${LINE}"/>

<!-- Editor line numbers -->
${Array.from({length: 18}, (_, i) => {
  const y = 162 + i * 27;
  const num = i + 1;
  return `<text x="256" y="${y}" text-anchor="middle" font-family="monospace" font-size="12" fill="${MUTED}" opacity="0.5">${num}</text>`;
}).join("")}

<!-- Code lines — varying widths for realism -->
${[
  [300, 152, 280, AMBER,    0.9],  // keyword
  [300, 179, 420, INK,      0.7],  // code
  [300, 206, 180, "#6db3f2",0.8],  // string
  [300, 233, 360, INK,      0.6],
  [300, 260, 240, AMBER_DIM,0.7],  // accent
  [300, 287, 520, INK,      0.55],
  [300, 314, 140, "#6db3f2",0.75],
  [300, 341, 440, INK,      0.6],
  [300, 368, 300, AMBER,    0.8],
  [300, 395, 560, INK,      0.5],
  [300, 422, 200, "#6db3f2",0.7],
  [300, 449, 480, INK,      0.55],
  [300, 476, 320, AMBER_DIM,0.65],
  [300, 503, 560, INK,      0.45],
  [300, 530, 240, "#6db3f2",0.6],
  [300, 557, 400, INK,      0.5],
  [300, 584, 160, AMBER,    0.7],
  [300, 611, 520, INK,      0.4],
].map(([x, y, w, color, op]) =>
  `<rect x="${x}" y="${y - 11}" width="${w}" height="14" rx="3" fill="${color}" opacity="${op}"/>`
).join("")}

<!-- Cursor blink -->
<rect x="300" y="639" width="2" height="18" fill="${AMBER}" opacity="0.9"/>

<!-- Tab bar -->
<rect x="230" y="130" width="760" height="30" fill="#0d0a06" rx="0"/>
<rect x="230" y="130" width="760" height="1" fill="${LINE}"/>
<rect x="230" y="159" width="760" height="1" fill="${LINE}"/>
<!-- Active tab -->
<rect x="248" y="131" width="120" height="28" rx="4" fill="${CARD}"/>
<rect x="248" y="131" width="120" height="1" fill="${AMBER}" opacity="0.6"/>
<text x="308" y="149" text-anchor="middle" font-family="monospace" font-size="11" fill="${INK}" opacity="0.85">index.tsx</text>
<!-- Inactive tabs -->
<text x="410" y="149" text-anchor="middle" font-family="monospace" font-size="11" fill="${MUTED}" opacity="0.6">api.ts</text>
<text x="510" y="149" text-anchor="middle" font-family="monospace" font-size="11" fill="${MUTED}" opacity="0.5">config.ts</text>

<!-- Screen border -->
<rect x="230" y="130" width="760" height="530" rx="10" fill="none" stroke="${LINE}" stroke-width="1"/>

<!-- ── Keyboard (right of desk, perspective) ── -->
<rect x="910" y="800" width="340" height="110" rx="10" fill="#14110a" transform="skewY(-2)"/>
<rect x="916" y="806" width="328" height="98" rx="8" fill="#181309" transform="skewY(-2)"/>
<!-- key rows -->
${[0,1,2,3].map(row =>
  Array.from({length: 14 - row}, (_, col) => {
    const kw = 20, kh = 18, gap = 4;
    const rowOffset = row * (kh + gap);
    const colOffset = col * (kw + gap) + row * 8;
    const x = 926 + colOffset;
    const y = 816 + rowOffset;
    return `<rect x="${x}" y="${y}" width="${kw}" height="${kh}" rx="3" fill="#1f190f" transform="skewY(-2)"/>`;
  }).join("")
).join("")}

<!-- ── Mouse ── -->
<ellipse cx="1340" cy="850" rx="38" ry="52" fill="#16120b"/>
<ellipse cx="1340" cy="850" rx="34" ry="48" fill="#1c1710"/>
<line x1="1340" y1="808" x2="1340" y2="870" stroke="${LINE}" stroke-width="1"/>
<ellipse cx="1340" cy="836" rx="6" ry="10" fill="#2a2215" opacity="0.6"/>

<!-- ── Coffee mug (left side) ── -->
<rect x="88" y="754" width="68" height="72" rx="8" fill="#1a150d"/>
<rect x="92" y="758" width="60" height="64" rx="6" fill="#201a11"/>
<!-- coffee surface -->
<ellipse cx="122" cy="758" rx="30" ry="8" fill="#2a2010"/>
<!-- handle -->
<path d="M156,776 Q176,776 176,796 Q176,816 156,816" stroke="#2a2215" stroke-width="6" fill="none" stroke-linecap="round"/>
<!-- logo on mug -->
<text x="122" y="800" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="${AMBER}" opacity="0.7">L</text>

<!-- ── Small accent card (left) ── -->
<rect x="60" y="620" width="160" height="100" rx="12" fill="${CARD}" opacity="0.9"/>
<rect x="60" y="620" width="160" height="100" rx="12" fill="none" stroke="${LINE}" stroke-width="1"/>
<rect x="76" y="636" width="48" height="4" rx="2" fill="${AMBER}" opacity="0.7"/>
<rect x="76" y="648" width="112" height="3" rx="1.5" fill="${MUTED}" opacity="0.4"/>
<rect x="76" y="658" width="88" height="3" rx="1.5" fill="${MUTED}" opacity="0.3"/>
<text x="76" y="694" font-family="sans-serif" font-size="18" font-weight="700" fill="${INK}">24/7</text>
<text x="76" y="708" font-family="sans-serif" font-size="10" fill="${MUTED}">AI-powered</text>

<!-- ── Accent card (right) ── -->
<rect x="1360" y="580" width="180" height="120" rx="12" fill="${CARD}" opacity="0.9"/>
<rect x="1360" y="580" width="180" height="120" rx="12" fill="none" stroke="${LINE}" stroke-width="1"/>
<rect x="1376" y="596" width="56" height="4" rx="2" fill="${AMBER}" opacity="0.7"/>
<rect x="1376" y="608" width="132" height="3" rx="1.5" fill="${MUTED}" opacity="0.4"/>
<rect x="1376" y="618" width="96" height="3" rx="1.5" fill="${MUTED}" opacity="0.3"/>
<text x="1376" y="660" font-family="sans-serif" font-size="22" font-weight="700" fill="${INK}">AI-first</text>
<text x="1376" y="678" font-family="sans-serif" font-size="11" fill="${MUTED}">development</text>

<!-- ── Logixyn X mark — large, behind monitor, ambient ── -->
<g transform="translate(1080,200) scale(0.55)" opacity="0.06">
  <g fill="none" stroke="${AMBER}" stroke-width="38" stroke-linecap="round">
    <line x1="199.4" y1="199.4" x2="137.2" y2="137.2"/>
    <line x1="312.6" y1="199.4" x2="374.8" y2="137.2"/>
    <line x1="199.4" y1="312.6" x2="137.2" y2="374.8"/>
    <line x1="312.6" y1="312.6" x2="374.8" y2="374.8"/>
  </g>
  <circle cx="256" cy="256" r="40" fill="${AMBER}"/>
</g>

<!-- ── Logixyn X mark — wordmark overlay at bottom ── -->
<g transform="translate(596,878)">
  <!-- mark -->
  <g fill="none" stroke="url(#mark-grad)" stroke-width="5.6" stroke-linecap="round">
    <line x1="29.3" y1="29.3" x2="20.1" y2="20.1"/>
    <line x1="45.8" y1="29.3" x2="55.0" y2="20.1"/>
    <line x1="29.3" y1="45.8" x2="20.1" y2="55.0"/>
    <line x1="45.8" y1="45.8" x2="55.0" y2="55.0"/>
  </g>
  <circle cx="37.5" cy="37.5" r="5.9" fill="url(#mark-grad)"/>
  <!-- wordmark -->
  <text x="72" y="47" font-family="'Space Grotesk', sans-serif" font-size="30" font-weight="700" letter-spacing="-0.5" fill="${INK}">Logixyn</text>
</g>

<!-- ── Tagline ── -->
<text x="${W/2}" y="960" text-anchor="middle" font-family="sans-serif" font-size="17" letter-spacing="3" fill="${MUTED}" opacity="0.7">AI-ASSISTED SOFTWARE DEVELOPMENT &amp; CONSULTING</text>

<!-- ── Location pill ── -->
<rect x="681" y="990" width="238" height="34" rx="17" fill="${CARD}"/>
<rect x="681" y="990" width="238" height="34" rx="17" fill="none" stroke="${LINE}" stroke-width="1"/>
<text x="800" y="1012" text-anchor="middle" font-family="sans-serif" font-size="13" fill="${MUTED}">📍 Charlotte, NC · logixyn.com</text>

<!-- ── Amber accent line at very bottom ── -->
<rect x="600" y="1160" width="400" height="2" rx="1" fill="${AMBER}" opacity="0.5"/>
</svg>`;

const outPath = path.join(OUT, "logixyn-storefront.jpg");
await sharp(Buffer.from(svg))
  .jpeg({ quality: 95 })
  .toFile(outPath);

console.log(`logixyn-storefront.jpg  ${W}x${H}`);
