/**
 * Google Business Profile / social cover art.
 *
 * Uses next/og (Satori) rather than raw SVG rasterization so the tagline
 * renders with real typography — sharp's SVG renderer has no font stack.
 * Run after scripts/build-logo.mjs:
 *
 *   node scripts/build-cover.mjs
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og.js";

const OUT = path.join(process.cwd(), "public", "brand");

const SURFACE = "#0c0a07";
const ACCENT = "#f59e0b";
const ACCENT_STRONG = "#fbbf24";
const INK = "#faf6ef";
const MUTED = "#a89f90";

const MARK = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stop-color="${ACCENT_STRONG}"/><stop offset="100%" stop-color="${ACCENT}"/>
</linearGradient></defs>
<g fill="none" stroke="url(#a)" stroke-width="38" stroke-linecap="round">
<path d="M199.4,199.4 L137.2,137.2"/><path d="M312.6,199.4 L374.8,137.2"/>
<path d="M199.4,312.6 L137.2,374.8"/><path d="M312.6,312.6 L374.8,374.8"/>
</g><circle cx="256" cy="256" r="40" fill="url(#a)"/></svg>`
).toString("base64")}`;

/** Real wordmark (custom letterforms from build-logo.mjs), not a system font. */
const WORDMARK_SVG = await readFile(
  path.join(OUT, "logixyn-wordmark-light.svg"),
  "utf8"
);
const WORDMARK = `data:image/svg+xml;base64,${Buffer.from(WORDMARK_SVG).toString("base64")}`;
const WORDMARK_RATIO = 444 / 80; // viewBox of the generated wordmark

/** Faint blueprint grid, matching the site's .bg-grid utility. */
const GRID = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
<path d="M80 0H0V80" fill="none" stroke="rgba(250,246,239,0.05)" stroke-width="1"/></svg>`
).toString("base64")}`;

/** Minimal createElement — Satori consumes plain {type, props} nodes, which
 *  lets this run under bare `node` without a JSX transform. */
const h = (type, props, ...children) => ({
  type,
  key: null,
  props: { ...props, ...(children.length ? { children: children.flat() } : {}) },
});

function cover({ width, height }) {
  // Scale off the 1920x1080 design, but clamp by height so short banner
  // crops (LinkedIn, X headers) don't overflow vertically.
  const s = Math.min(width / 1920, height / 540);
  const wide = width / height > 3.2; // banner crops drop the sub-line

  return h(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: SURFACE,
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(245,158,11,0.20), transparent 58%)",
        fontFamily: "sans-serif",
        position: "relative",
      },
    },
    h("img", {
      src: GRID,
      width,
      height,
      style: { position: "absolute", top: 0, left: 0, opacity: 0.6 },
    }),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", gap: 40 * s } },
      h("img", { src: MARK, width: 168 * s, height: 168 * s }),
      h("img", {
        src: WORDMARK,
        width: 126 * WORDMARK_RATIO * s,
        height: 126 * s,
      })
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          marginTop: 44 * s,
          fontSize: 46 * s,
          color: INK,
        },
      },
      "AI Development & Consulting"
    ),
    h("div", {
      style: {
        display: "flex",
        width: 220 * s,
        height: Math.max(2, 3 * s),
        marginTop: 40 * s,
        backgroundColor: ACCENT,
      },
    }),
    ...(wide
      ? []
      : [
          h(
            "div",
            {
              style: {
                display: "flex",
                marginTop: 40 * s,
                fontSize: 32 * s,
                color: MUTED,
                letterSpacing: 2 * s,
              },
            },
            "Custom Software · AI Agents · Automation — Charlotte, NC"
          ),
        ])
  );
}

await mkdir(OUT, { recursive: true });

const sizes = [
  // Google Business Profile cover (16:9) + generic social cover
  { w: 1920, h: 1080, name: "google-cover-1920x1080.png" },
  // LinkedIn company page banner (4:1)
  { w: 1128, h: 282, name: "linkedin-banner-1128x282.png" },
  // Facebook / X header (approx 3:1)
  { w: 1500, h: 500, name: "social-header-1500x500.png" },
];

for (const { w, h, name } of sizes) {
  const res = new ImageResponse(cover({ width: w, height: h }), {
    width: w,
    height: h,
  });
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(path.join(OUT, name), buf);
  console.log(`${name}  ${w}x${h}  ${(buf.length / 1024).toFixed(1)} KB`);
}
