import { posts } from "@/lib/blog";
import { caseStudies } from "@/lib/case-studies";
import { receptionistIndustries } from "@/lib/receptionist-industries";
import { resources } from "@/lib/resources";
import { siteConfig } from "@/lib/site-config";
import { solutions } from "@/lib/solutions";

const ORIGIN = `https://${siteConfig.domain}`;
const ORGANIZATION_ID = `${ORIGIN}/#organization`;

export type JsonLd = Record<string, unknown>;

export type BreadcrumbItem = {
  name: string;
  path: string;
};

const servicePages: Record<string, { name: string; description: string }> = {
  "/services/ai-agents": {
    name: "AI agents and voice automation",
    description:
      "Choose a narrow job for an agent, such as collecting callback details or drafting answers to routine requests.",
  },
  "/services/workflow-automation": {
    name: "Workflow automation for everyday operations",
    description:
      "Map how one request moves from the inbox to the person responsible for completing it.",
  },
  "/services/software-integration": {
    name: "Custom software, APIs and systems integration",
    description:
      "Connect business tools or design a focused application when existing screens leave staff copying records by hand.",
  },
  "/services/websites": {
    name: "Websites, portals and digital experiences",
    description:
      "Help visitors find the right service, complete a task and reach the right person.",
  },
  "/services/marketing-seo": {
    name: "Search visibility and local SEO",
    description:
      "Help prospective customers recognize your business and find a service page that answers their question.",
  },
};

const topLevelPages: Record<string, string> = {
  "/services": "Capabilities",
  "/solutions": "Solutions",
  "/contact": "Contact",
  "/portfolio": "Case studies",
  "/industries": "Who we serve",
  "/about": "About",
  "/ai-opportunity-audit": "AI Opportunity Audit",
  "/nonprofits": "Nonprofits",
  "/ai-partnership": "AI Partnership",
  "/how-we-run-on-ai": "How we run on AI",
  "/charlotte": "Charlotte",
  "/north-carolina": "North Carolina",
  "/government": "Government teaming",
  "/partners": "Partners",
  "/security": "Security",
  "/blog": "Insights",
  "/resources": "Resources",
  "/tools/ops-leak-estimator": "Unbilled Work and Admin Time Estimator",
  "/privacy": "Privacy",
  "/terms": "Terms",
  "/technologies": "Technologies",
};

const verticalPages: Record<
  string,
  { parent: BreadcrumbItem; name: string }
> = {
  "/industries/field-service-contractors": {
    parent: { name: "Who we serve", path: "/industries" },
    name: "Field service contractors",
  },
  "/industries/property-and-restoration": {
    parent: { name: "Who we serve", path: "/industries" },
    name: "Property and restoration",
  },
  "/industries/freight-and-logistics": {
    parent: { name: "Who we serve", path: "/industries" },
    name: "Freight and logistics",
  },
  "/nonprofits/grant-and-impact-reporting": {
    parent: { name: "Nonprofits", path: "/nonprofits" },
    name: "Grant and impact reporting",
  },
  "/nonprofits/volunteer-intake-and-donor-reporting-charlotte": {
    parent: { name: "Nonprofits", path: "/nonprofits" },
    name: "Volunteer intake and donor reporting",
  },
  "/nonprofits/multi-program-grant-compliance-tracking-charlotte": {
    parent: { name: "Nonprofits", path: "/nonprofits" },
    name: "Multi-program grant compliance tracking",
  },
};

export function canonicalUrl(path: string): string {
  return path === "/" ? ORIGIN : `${ORIGIN}${path}`;
}

export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function serviceJsonLd({
  name,
  description,
  serviceType,
  path,
  areaServed,
}: {
  name: string;
  description: string;
  serviceType: string;
  path: string;
  areaServed?: string | string[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: canonicalUrl(path),
    provider: { "@id": ORGANIZATION_ID },
    ...(areaServed ? { areaServed } : {}),
  };
}

export function itemListJsonLd(
  items: { name: string; path: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: canonicalUrl(item.path),
    })),
  };
}

export function servicePageJsonLd(path: string): JsonLd | null {
  const page = servicePages[path];
  if (!page) return null;
  return serviceJsonLd({
    name: page.name,
    description: page.description,
    serviceType: page.name,
    path,
  });
}

function crumbs(...items: BreadcrumbItem[]): BreadcrumbItem[] {
  return [{ name: "Home", path: "/" }, ...items];
}

export function breadcrumbsForPath(pathname: string): BreadcrumbItem[] | null {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return [{ name: "Home", path: "/" }];
  }

  if (topLevelPages[path]) {
    return crumbs({ name: topLevelPages[path], path });
  }

  if (verticalPages[path]) {
    const page = verticalPages[path];
    return crumbs(page.parent, { name: page.name, path });
  }

  if (servicePages[path]) {
    return crumbs(
      { name: "Capabilities", path: "/services" },
      { name: servicePages[path].name, path },
    );
  }

  const solutionMatch = path.match(/^\/solutions\/([^/]+)$/);
  if (solutionMatch) {
    const item = solutions.find((solution) => solution.slug === solutionMatch[1]);
    if (!item) return null;
    return crumbs(
      { name: "Solutions", path: "/solutions" },
      { name: item.name, path },
    );
  }

  const caseMatch = path.match(/^\/portfolio\/([^/]+)$/);
  if (caseMatch) {
    const item = caseStudies.find((study) => study.slug === caseMatch[1]);
    if (!item) return null;
    return crumbs(
      { name: "Case studies", path: "/portfolio" },
      { name: item.title, path },
    );
  }

  const postMatch = path.match(/^\/blog\/([^/]+)$/);
  if (postMatch) {
    const item = posts.find((post) => post.slug === postMatch[1]);
    if (!item) return null;
    return crumbs(
      { name: "Insights", path: "/blog" },
      { name: item.title, path },
    );
  }

  const receptionistMatch = path.match(/^\/ai-receptionist\/([^/]+)$/);
  if (receptionistMatch) {
    const item = receptionistIndustries.find(
      (industry) => industry.slug === receptionistMatch[1],
    );
    if (!item) return null;
    return crumbs(
      { name: "Solutions", path: "/solutions" },
      { name: "Logixyn Voice AI", path: "/solutions/voice-ai" },
      { name: item.name, path },
    );
  }

  const resourceMatch = path.match(/^\/resources\/([^/]+)$/);
  if (resourceMatch) {
    const item = resources.find((resource) => resource.slug === resourceMatch[1]);
    if (!item) return null;
    return crumbs(
      { name: "Resources", path: "/resources" },
      { name: item.title, path },
    );
  }

  return null;
}

export function breadcrumbJsonLd(pathname: string): JsonLd | null {
  const items = breadcrumbsForPath(pathname);
  if (!items) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function faqJsonLd(
  items: { q: string; a: string }[],
  path?: string,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(path ? { "@id": `${canonicalUrl(path)}#faq` } : {}),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** Service JSON-LD for dedicated vertical landing pages. */
export function verticalServiceJsonLd({
  name,
  description,
  serviceType,
  path,
  audienceType,
}: {
  name: string;
  description: string;
  serviceType: string;
  path: string;
  audienceType: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: canonicalUrl(path),
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Logixyn LLC",
      url: ORIGIN,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Charlotte",
        addressRegion: "NC",
        addressCountry: "US",
      },
    },
    areaServed: [
      { "@type": "City", name: "Charlotte, North Carolina" },
      { "@type": "State", name: "North Carolina" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType,
    },
  };
}

export function webApplicationJsonLd({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: canonicalUrl(path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider: { "@id": ORGANIZATION_ID },
  };
}

export function articleJsonLd({
  path,
  headline,
  description,
  datePublished,
  dateModified,
  about,
}: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  about?: string[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: canonicalUrl(path),
    datePublished,
    ...(dateModified ? { dateModified } : {}),
    image: `${ORIGIN}/opengraph-image`,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    ...(about ? { about } : {}),
  };
}
