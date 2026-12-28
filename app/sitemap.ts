import { solutions } from "@/lib/solutions";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { caseStudies } from "@/lib/case-studies";
import { receptionistIndustries } from "@/lib/receptionist-industries";
import { posts } from "@/lib/blog";
import { resources } from "@/lib/resources";

const BASE = `https://${siteConfig.domain}`;

/** Real content dates only. Routes without one leave lastModified out. */
const HOW_WE_RUN_LASTMOD = "2026-12-22";
const WAVE3_LASTMOD = "2026-12-25";
const WAVE4_LASTMOD = "2026-12-25";
const WAVE3_PATHS = new Set([
  "/industries/field-service-contractors",
  "/industries/property-and-restoration",
  "/industries/freight-and-logistics",
  "/nonprofits/grant-and-impact-reporting",
]);
const WAVE4_PATHS = new Set([
  "/nonprofits/volunteer-intake-and-donor-reporting-charlotte",
]);
const WAVE5_LASTMOD = "2026-12-25";
const WAVE5_PATHS = new Set([
  "/nonprofits/multi-program-grant-compliance-tracking-charlotte",
]);

/** Date of the last substantive content change to each page. */
const SUBSTANTIVE_LASTMOD: Record<string, string> = {
  "/": "2026-12-25",
  "/services": "2026-12-25",
  "/solutions": "2026-12-25",
  "/portfolio": "2026-12-27",
  "/industries": "2026-12-25",
  "/about": "2026-12-25",
  "/nonprofits": "2026-12-28",
  "/nonprofits/it-support-charlotte": "2026-12-28",
  "/ai-partnership": "2026-12-25",
  "/charlotte": "2026-12-25",
  "/north-carolina": "2026-12-25",
  "/government": "2026-12-25",
  "/partners": "2026-12-25",
  "/security": "2026-12-25",
  "/services/ai-agents": "2026-12-27",
  "/services/workflow-automation": "2026-12-25",
  "/services/software-integration": "2026-12-25",
  "/services/websites": "2026-12-27",
  "/services/marketing-seo": "2026-12-27",
  "/solutions/voice-ai": "2026-12-28",
  "/solutions/communications": "2026-12-25",
  "/solutions/workflow": "2026-12-25",
  "/solutions/connect": "2026-12-25",
  "/solutions/intelligence": "2026-12-25",
  "/solutions/digital": "2026-12-25",
  "/solutions/managed-ai": "2026-12-25",
  "/ai-receptionist/hvac-plumbing": "2026-12-28",
  "/ai-receptionist/property-management": "2026-12-25",
  "/ai-receptionist/salons-barbershops": "2026-12-25",
  "/ai-receptionist/professional-offices": "2026-12-25",
  "/blog": "2026-12-25",
  "/resources": "2026-12-27",
  "/tools/ops-leak-estimator": "2026-12-25",
  "/portfolio/ai-receptionist": "2026-12-28",
  "/portfolio/email-automation": "2026-12-28",
  "/portfolio/service-brand-site": "2026-12-28",
  "/portfolio/charter-school-website": "2026-12-28",
};

function lastmodFor(path: string): string | undefined {
  if (path === "/how-we-run-on-ai") return HOW_WE_RUN_LASTMOD;
  if (WAVE3_PATHS.has(path)) return WAVE3_LASTMOD;
  if (WAVE4_PATHS.has(path)) return WAVE4_LASTMOD;
  if (WAVE5_PATHS.has(path)) return WAVE5_LASTMOD;
  const dated =
    posts.find((p) => path === `/blog/${p.slug}`)?.date ??
    resources.find((r) => path === `/resources/${r.slug}`)?.date;
  if (dated) return dated;
  return SUBSTANTIVE_LASTMOD[path];
}

/**
 * Sitemap for Google Search Console. Static routes are listed explicitly and
 * case-study detail pages are derived from lib/case-studies.ts, so adding a
 * case study picks it up automatically. Add new top-level routes here.
 * /privacy, /terms and /technologies stay noindex and are omitted.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.7, changeFrequency: "monthly" },
    { path: "/industries/field-service-contractors", priority: 0.7, changeFrequency: "monthly" },
    { path: "/industries/property-and-restoration", priority: 0.7, changeFrequency: "monthly" },
    { path: "/industries/freight-and-logistics", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/ai-opportunity-audit", priority: 0.9, changeFrequency: "monthly" },
    { path: "/nonprofits", priority: 0.8, changeFrequency: "monthly" },
    { path: "/nonprofits/it-support-charlotte", priority: 0.7, changeFrequency: "monthly" },
    { path: "/nonprofits/grant-and-impact-reporting", priority: 0.7, changeFrequency: "monthly" },
    { path: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte", priority: 0.7, changeFrequency: "monthly" },
    { path: "/nonprofits/multi-program-grant-compliance-tracking-charlotte", priority: 0.7, changeFrequency: "monthly" },
    { path: "/ai-partnership", priority: 0.7, changeFrequency: "monthly" },
    { path: "/how-we-run-on-ai", priority: 0.6, changeFrequency: "monthly" },
    { path: "/charlotte", priority: 0.7, changeFrequency: "monthly" },
    { path: "/north-carolina", priority: 0.7, changeFrequency: "monthly" },
    { path: "/government", priority: 0.7, changeFrequency: "monthly" },
    { path: "/partners", priority: 0.7, changeFrequency: "monthly" },
    { path: "/security", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services/ai-agents", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services/workflow-automation", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services/software-integration", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services/websites", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services/marketing-seo", priority: 0.7, changeFrequency: "monthly" },
    ...solutions.map(({slug})=>({path:"/solutions/"+slug,priority:0.7,changeFrequency:"monthly" as const})),
    ...receptionistIndustries.map((r) => ({
      path: `/ai-receptionist/${r.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
    ...(posts.length
      ? [{ path: "/blog", priority: 0.6, changeFrequency: "weekly" as const }]
      : []),
    ...posts.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, changeFrequency: "yearly" as const })),
    { path: "/resources", priority: 0.6, changeFrequency: "monthly" },
    { path: "/tools/ops-leak-estimator", priority: 0.6, changeFrequency: "monthly" },
    ...resources.map((r) => ({ path: `/resources/${r.slug}`, priority: 0.6, changeFrequency: "yearly" as const })),
  ];

  return [
    ...routes.map(({ path, priority, changeFrequency }) => ({
      url: `${BASE}${path}`,
      lastModified: lastmodFor(path),
      changeFrequency,
      priority,
    })),
    ...caseStudies.map((cs) => ({
      url: `${BASE}/portfolio/${cs.slug}`,
      lastModified: lastmodFor(`/portfolio/${cs.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
