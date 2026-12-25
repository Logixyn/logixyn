/**
 * Portfolio showcase images for Google Business Profile / social posts.
 *
 * Takes raw page screenshots and frames them in a browser chrome on the
 * brand background, at 4:3 landscape — the ratio Google Business Profile
 * displays most reliably across desktop, mobile, and search.
 *
 * Capture the sources first (headless Chrome, reduced motion forced so the
 * preloader and scroll reveals don't block the shot):
 *
 *   chrome --headless=new --hide-scrollbars --force-prefers-reduced-motion \
 *          --user-data-dir=<unique> --virtual-time-budget=15000 \
 *          --force-device-scale-factor=2 --window-size=1440,900 \
 *          --screenshot=out.png <url>
 *
 * Then:  node scripts/build-showcase.mjs <src-dir>
 */
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = process.argv[2];
if (!SRC) {
  console.error("usage: node scripts/build-showcase.mjs <screenshot-dir>");
  process.exit(1);
}
const OUT = path.join(process.cwd(), "public", "brand", "showcase");

const SURFACE = "#0c0a07";
const ACCENT = "#f59e0b";

// 4:3 — Google Business Profile's most forgiving crop.
const W = 1600;
const H = 1200;
const PAD = 78; // margin around the framed screenshot
const CHROME_H = 34; // fake browser title bar height
const RADIUS = 14;

const frameW = W - PAD * 2;
const shotW = frameW;
const shotH = Math.round((shotW * 900) / 1440); // sources are 1440x900

const TOTAL_H = CHROME_H + shotH;

/** Opaque base + title bar. The screenshot composites on top of this. */
function chromeSvg() {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${frameW}" height="${TOTAL_H}">
  <rect width="${frameW}" height="${TOTAL_H}" fill="${SURFACE}"/>
  <rect width="${frameW}" height="${CHROME_H}" fill="#1f1a0e"/>
  <circle cx="20" cy="${CHROME_H / 2}" r="5" fill="#3a3122"/>
  <circle cx="38" cy="${CHROME_H / 2}" r="5" fill="#3a3122"/>
  <circle cx="56" cy="${CHROME_H / 2}" r="5" fill="#3a3122"/>
  <rect x="86" y="${CHROME_H / 2 - 8}" width="220" height="16" rx="8" fill="#0c0a07"/>
</svg>`);
}

/** Solid rounded rect — the alpha mask that rounds the window's corners. */
function maskSvg() {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${frameW}" height="${TOTAL_H}">
  <rect width="${frameW}" height="${TOTAL_H}" rx="${RADIUS}" fill="#fff"/>
</svg>`);
}

/** Border stroke, painted last so it sits above the screenshot. */
function borderSvg() {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${frameW}" height="${TOTAL_H}">
  <rect x="0.75" y="0.75" width="${frameW - 1.5}" height="${TOTAL_H - 1.5}" rx="${RADIUS}"
        fill="none" stroke="${ACCENT}" stroke-opacity="0.32" stroke-width="1.5"/>
</svg>`);
}

/** Warm-black backdrop with the same amber glow the covers use. */
function backdropSvg() {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="${ACCENT}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${SURFACE}"/>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
</svg>`);
}

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => f.endsWith(".png"));
if (!files.length) {
  console.error(`no .png files in ${SRC}`);
  process.exit(1);
}

const chrome = chromeSvg();
const mask = await sharp(maskSvg()).png().toBuffer();
const border = borderSvg();
const frameTop = Math.round((H - TOTAL_H) / 2);

for (const file of files) {
  const shot = await sharp(path.join(SRC, file))
    .resize(shotW, shotH, { fit: "cover", position: "top" })
    .png()
    .toBuffer();

  // Title bar + screenshot + border, then round the corners with a solid mask.
  const window = await sharp(chrome)
    .composite([
      { input: shot, top: CHROME_H, left: 0 },
      { input: border, top: 0, left: 0 },
      { input: mask, top: 0, left: 0, blend: "dest-in" },
    ])
    .png()
    .toBuffer();

  const name = `logixyn-showcase-${path.parse(file).name}.jpg`;
  await sharp(backdropSvg())
    .composite([{ input: window, top: frameTop, left: PAD }])
    .jpeg({ quality: 92 })
    .toFile(path.join(OUT, name));

  console.log(`${name}  ${W}x${H}`);
}
