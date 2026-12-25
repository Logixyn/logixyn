/**
 * Logo generator for Logixyn.
 *
 * Draws everything as pure geometry (no font dependency — the wordmark
 * letterforms are hand-built paths) so the output is crisp at any size and
 * reproducible without installing fonts. Colors come from the site's
 * @theme tokens in app/globals.css.
 *
 *   node scripts/build-logo.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.join(process.cwd(), "public", "brand");

// ---- Brand tokens (mirrors app/globals.css @theme) ----
const SURFACE = "#0c0a07";
const ACCENT = "#f59e0b";
const ACCENT_STRONG = "#fbbf24";
const INK = "#faf6ef";

/* ------------------------------------------------------------------ *
 * The mark: an "L" monogram that doubles as chart axes, with an
 * ascending node line rising inside it — logic + growth, and a nod to
 * the NeuralField hero. Drawn on a 512x512 canvas.
 * ------------------------------------------------------------------ */
// L axes: stem top -> corner -> foot end.
const AXIS = { top: [152, 138], corner: [152, 362], end: [366, 362] };
// Ascending signal line inside the axes.
const SIGNAL = [
  [206, 312],
  [262, 256],
  [310, 282],
  [348, 176],
];

/* ---- Concept B: synapse core — a filled node orbited by three arcs
 * with satellite nodes. Reads as "AI core", ties to the NeuralField hero. */
function markSynapse({ stroke, node }) {
  const cx = 256;
  const cy = 256;
  const r = 128;
  const arcs = [0, 120, 240].map((deg) => {
    const a0 = ((deg - 52) * Math.PI) / 180;
    const a1 = ((deg + 52) * Math.PI) / 180;
    const p = (a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    return { d: `M${p(a0)} A${r},${r} 0 0,1 ${p(a1)}`, end: [cx + r * Math.cos(a1), cy + r * Math.sin(a1)] };
  });
  return `
  <circle cx="${cx}" cy="${cy}" r="52" fill="${node}"/>
  <g fill="none" stroke="${stroke}" stroke-width="24" stroke-linecap="round">
    ${arcs.map((a) => `<path d="${a.d}"/>`).join("\n    ")}
  </g>
  ${arcs
    .map((a) => `<circle cx="${a.end[0].toFixed(1)}" cy="${a.end[1].toFixed(1)}" r="26" fill="${node}"/>`)
    .join("\n  ")}`;
}

/* ---- Concept C (primary): X monogram from LogiXyn. Four arms radiating
 * from a central connection node. Built as separate arms rather than two
 * crossing strokes so the center gap works on any background — no
 * knockout fill needed for the transparent variants. */
function markX({ stroke, node }) {
  const c = 256;
  const inner = 80; // gap radius — round caps eat ~19, leaving a ~21px void
  const outer = 168;
  const k = Math.SQRT1_2;
  const arms = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].map(([sx, sy]) => {
    const p = (r) => `${(c + sx * r * k).toFixed(1)},${(c + sy * r * k).toFixed(1)}`;
    return `<path d="M${p(inner)} L${p(outer)}"/>`;
  });
  return `
  <g fill="none" stroke="${stroke}" stroke-width="38" stroke-linecap="round">
    ${arms.join("\n    ")}
  </g>
  <circle cx="${c}" cy="${c}" r="40" fill="${node}"/>`;
}

/** The primary mark for all shipped assets. */
const markGeometry = markX;

function markAxis({ stroke, node }) {
  const { top, corner, end } = AXIS;
  const signalPath = SIGNAL.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  return `
  <path d="M${top[0]},${top[1]} L${corner[0]},${corner[1]} L${end[0]},${end[1]}"
        fill="none" stroke="${stroke}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${signalPath}" fill="none" stroke="${stroke}" stroke-width="18"
        stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
  ${SIGNAL.map(
    ([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="${i === SIGNAL.length - 1 ? 26 : 17}" fill="${node}"/>`
  ).join("\n  ")}`;
}

const AMBER_GRADIENT = `
  <linearGradient id="amber" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="${ACCENT_STRONG}"/>
    <stop offset="100%" stop-color="${ACCENT}"/>
  </linearGradient>`;

/** Icon in a warm-black rounded-square badge — the primary avatar asset. */
function markBadgeDark() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>${AMBER_GRADIENT}</defs>
  <rect width="512" height="512" rx="116" fill="${SURFACE}"/>
  <rect x="4" y="4" width="504" height="504" rx="112" fill="none" stroke="${ACCENT}" stroke-opacity="0.22" stroke-width="8"/>
  ${markGeometry({ stroke: "url(#amber)", node: "url(#amber)" })}
</svg>`;
}

/** Inverted: dark mark on a solid amber badge — for light backgrounds. */
function markBadgeAmber() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>${AMBER_GRADIENT}</defs>
  <rect width="512" height="512" rx="116" fill="url(#amber)"/>
  ${markGeometry({ stroke: SURFACE, node: SURFACE })}
</svg>`;
}

/** Bare mark, transparent background. */
function markTransparent(color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>${AMBER_GRADIENT}</defs>
  ${markGeometry({ stroke: color, node: color })}
</svg>`;
}

/* ------------------------------------------------------------------ *
 * Wordmark: LOGIXYN drawn as stroked geometry on a 68px cap height.
 * Each glyph is authored in a local 0..56 x 0..80 box, inset 6px so the
 * 12px stroke sits flush inside the advance width.
 * ------------------------------------------------------------------ */
const GLYPHS = {
  L: { w: 56, d: ["M6,6 V74 H50"] },
  O: { w: 56, ellipse: true },
  G: { w: 56, d: ["M46,20.5 A22,34 0 1,0 50,40 H34"] },
  I: { w: 12, d: ["M6,6 V74"] },
  X: { w: 56, d: ["M6,6 L50,74", "M50,6 L6,74"] },
  Y: { w: 56, d: ["M6,6 L28,42 L50,6", "M28,42 V74"] },
  N: { w: 56, d: ["M6,74 V6 L50,74 V6"] },
};

const TRACKING = 16;

function wordmark(color) {
  const letters = "LOGIXYN".split("");
  let x = 0;
  const parts = [];
  for (const ch of letters) {
    const g = GLYPHS[ch];
    const body = g.ellipse
      ? `<ellipse cx="28" cy="40" rx="22" ry="34"/>`
      : g.d.map((d) => `<path d="${d}"/>`).join("");
    parts.push(`<g transform="translate(${x},0)">${body}</g>`);
    x += g.w + TRACKING;
  }
  const width = x - TRACKING;
  return {
    width,
    height: 80,
    body: `<g fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round">
    ${parts.join("\n    ")}
  </g>`,
  };
}

function wordmarkSvg(color) {
  const { width, height, body } = wordmark(color);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  ${body}
</svg>`;
}

/* ------------------------------------------------------------------ *
 * Horizontal lockup: mark + wordmark, optically aligned.
 * ------------------------------------------------------------------ */
function lockup({ background, markStroke, textColor, padding = 56 }) {
  const wm = wordmark(textColor);
  const markSize = 132; // rendered height of the badge
  const gap = 40;
  const contentW = markSize + gap + wm.width;
  const contentH = markSize;
  const W = contentW + padding * 2;
  const H = contentH + padding * 2;

  // Scale the 512-unit mark down to markSize, and the 80-unit wordmark to 62.
  const markScale = markSize / 512;
  const wmScale = 62 / 80;
  const wmY = padding + (contentH - 80 * wmScale) / 2;

  const badge = background
    ? `<rect width="512" height="512" rx="116" fill="${SURFACE}"/>
       <rect x="4" y="4" width="504" height="504" rx="112" fill="none" stroke="${ACCENT}" stroke-opacity="0.22" stroke-width="8"/>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>${AMBER_GRADIENT}</defs>
  ${background ? `<rect width="${W}" height="${H}" fill="${background}"/>` : ""}
  <g transform="translate(${padding},${padding}) scale(${markScale})">
    ${badge}
    ${markGeometry({ stroke: markStroke, node: markStroke })}
  </g>
  <g transform="translate(${padding + markSize + gap},${wmY}) scale(${wmScale})">
    ${wm.body}
  </g>
</svg>`;
}

/* ------------------------------------------------------------------ *
 * Build
 * ------------------------------------------------------------------ */
/** Side-by-side comparison sheet of the three concepts. */
function conceptSheet() {
  const concepts = [
    ["A — Axis", markAxis({ stroke: "url(#amber)", node: "url(#amber)" })],
    ["B — Synapse", markSynapse({ stroke: "url(#amber)", node: "url(#amber)" })],
    ["C — Monogram X", markX({ stroke: "url(#amber)", node: "url(#amber)" })],
  ];
  const tile = 512;
  const gap = 64;
  const pad = 64;
  const W = pad * 2 + tile * 3 + gap * 2;
  const H = pad * 2 + tile + 110;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>${AMBER_GRADIENT}</defs>
  <rect width="${W}" height="${H}" fill="#000000"/>
  ${concepts
    .map(([label, geo], i) => {
      const x = pad + i * (tile + gap);
      const wm = wordmark(INK);
      const wmScale = 300 / wm.width;
      return `<g transform="translate(${x},${pad})">
      <rect width="${tile}" height="${tile}" rx="116" fill="${SURFACE}"/>
      <rect x="4" y="4" width="${tile - 8}" height="${tile - 8}" rx="112" fill="none" stroke="${ACCENT}" stroke-opacity="0.22" stroke-width="8"/>
      ${geo}
      <g transform="translate(${(tile - 300) / 2},${tile + 40}) scale(${wmScale})">${wm.body}</g>
    </g>`;
    })
    .join("\n  ")}
</svg>`;
}

const files = {
  "concept-sheet.svg": conceptSheet(),
  "logixyn-mark-dark.svg": markBadgeDark(),
  "logixyn-mark-amber.svg": markBadgeAmber(),
  "logixyn-mark-transparent.svg": markTransparent("url(#amber)"),
  "logixyn-mark-black.svg": markTransparent(SURFACE),
  "logixyn-wordmark-light.svg": wordmarkSvg(INK),
  "logixyn-wordmark-dark.svg": wordmarkSvg(SURFACE),
  "logixyn-wordmark-amber.svg": wordmarkSvg(ACCENT),
  "logixyn-lockup-dark.svg": lockup({
    background: SURFACE,
    markStroke: "url(#amber)",
    textColor: INK,
  }),
  "logixyn-lockup-transparent-light.svg": lockup({
    background: null,
    markStroke: "url(#amber)",
    textColor: INK,
  }),
  "logixyn-lockup-transparent-dark.svg": lockup({
    background: null,
    markStroke: "url(#amber)",
    textColor: SURFACE,
  }),
  "logixyn-lockup-white.svg": lockup({
    background: "#ffffff",
    markStroke: "url(#amber)",
    textColor: SURFACE,
  }),
};

// PNG exports: [source svg, output basename, sizes]
const rasters = [
  ["concept-sheet.svg", "concept-sheet", [1800]],
  ["logixyn-mark-dark.svg", "logixyn-mark-dark", [1024, 720, 512, 256, 180, 128, 64, 32]],
  ["logixyn-mark-amber.svg", "logixyn-mark-amber", [1024, 512, 256]],
  ["logixyn-mark-transparent.svg", "logixyn-mark-transparent", [1024, 512, 256]],
  ["logixyn-lockup-dark.svg", "logixyn-lockup-dark", [2048, 1200]],
  ["logixyn-lockup-white.svg", "logixyn-lockup-white", [2048, 1200]],
  ["logixyn-lockup-transparent-light.svg", "logixyn-lockup-light", [2048, 1200]],
  ["logixyn-lockup-transparent-dark.svg", "logixyn-lockup-onwhite", [2048, 1200]],
];

await mkdir(OUT, { recursive: true });

for (const [name, svg] of Object.entries(files)) {
  await writeFile(path.join(OUT, name), svg, "utf8");
}

for (const [src, base, sizes] of rasters) {
  const buf = Buffer.from(files[src], "utf8");
  for (const size of sizes) {
    await sharp(buf, { density: 600 })
      .resize({ width: size })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUT, `${base}-${size}.png`));
  }
}

// Google Business Profile square (min 720x720, safe area respected by the badge padding)
await sharp(Buffer.from(files["logixyn-mark-dark.svg"], "utf8"), { density: 600 })
  .resize(1024, 1024)
  .flatten({ background: SURFACE })
  .png({ compressionLevel: 9 })
  .toFile(path.join(OUT, "google-business-profile-logo-1024.png"));

// Google Business / social cover (16:9)
const coverW = 1920;
const coverH = 1080;
const coverMark = await sharp(
  Buffer.from(files["logixyn-lockup-transparent-light.svg"], "utf8"),
  { density: 600 }
)
  .resize({ width: 1100 })
  .png()
  .toBuffer();

await sharp({
  create: {
    width: coverW,
    height: coverH,
    channels: 4,
    background: SURFACE,
  },
})
  .composite([{ input: coverMark, gravity: "center" }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(OUT, "social-cover-1920x1080.png"));

// favicon.ico-friendly PNGs already emitted at 32/64/180.
console.log(`Wrote ${Object.keys(files).length} SVGs + PNG exports to ${OUT}`);
