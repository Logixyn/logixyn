import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name} — AI-assisted software development & consulting`;

/**
 * The mark, inlined as a data URI — Satori (next/og) renders <img> data URLs
 * reliably but not arbitrary inline SVG children. Geometry mirrors
 * components/LogoMark.tsx.
 */
const MARK_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<g fill="none" stroke="#f59e0b" stroke-width="38" stroke-linecap="round">
<path d="M199.4,199.4 L137.2,137.2"/><path d="M312.6,199.4 L374.8,137.2"/>
<path d="M199.4,312.6 L137.2,374.8"/><path d="M312.6,312.6 L374.8,374.8"/>
</g><circle cx="256" cy="256" r="40" fill="#f59e0b"/></svg>`
).toString("base64")}`;

/** Social share card, generated at build time. Rebuild after renaming the firm. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#0c0a07",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(245,158,11,0.25), transparent 55%)",
          color: "#faf6ef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MARK_DATA_URI} width={48} height={48} alt="" />
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            {siteConfig.name}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 900,
            }}
          >
            {siteConfig.tagline}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#a89f90" }}>
            AI automation, custom software and integrations
          </div>
        </div>
      </div>
    ),
    size
  );
}
