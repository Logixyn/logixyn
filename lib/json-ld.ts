import { posts } from "@/lib/blog";
import { caseStudies } from "@/lib/case-studies";
import { receptionistIndustries } from "@/lib/receptionist-industries";
import { resources } from "@/lib/resources";
import { siteConfig } from "@/lib/site-config";
import { solutions } from "@/lib/solutions";

const ORIGIN = `https://${siteConfig.domain}`;
const ORGANIZATION_ID = `${ORIGIN}/#organization`;
const WEBSITE_ID = `${ORIGIN}/#website`;

export type JsonLd = Record<string, unknown>;

export type FaqEntry = { q: string; a: string };

export type BreadcrumbItem = {
  name: string;
  path: string;
};

const SPEAKABLE = {
  "@type": "SpeakableSpecification",
  cssSelector: [".answer-first"],
};

const SERVICE_AREA_SERVED = [
  { "@type": "City", name: "Charlotte" },
  { "@type": "AdministrativeArea", name: "Mecklenburg County" },
  { "@type": "State", name: "North Carolina" },
];

/** Canonical Organization / ProfessionalService node. Referenced sitewide by `@id`. */
export function organizationNode(): JsonLd {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    legalName: "Logixyn LLC",
    url: `${ORIGIN}/`,
    logo: `${ORIGIN}/apple-icon.png`,
    description: siteConfig.description,
    foundingDate: "2026-08-28",
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
    },
    email: siteConfig.contactEmail,
    telephone: "+1-704-781-7039",
    location: {
      "@type": "Place",
      name: "Charlotte, North Carolina, USA",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Charlotte",
      addressRegion: "NC",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Charlotte" },
      { "@type": "AdministrativeArea", name: "Mecklenburg County" },
      { "@type": "State", name: "North Carolina" },
      { "@type": "Place", name: "Worldwide" },
    ],
    knowsAbout: [
      "Operations software",
      "Workflow automation",
      "Systems integration",
      "Nonprofit grant and impact reporting",
      "Custom internal portals",
      "Field service dispatch-to-invoice reconciliation",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-704-781-7039",
      email: siteConfig.contactEmail,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "English",
    },
    sameAs: [...Object.values(siteConfig.socials), "https://github.com/Logixyn"],
  };
}

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    ...organizationNode(),
  };
}

function websiteNode(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: `${ORIGIN}/`,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

function pageId(path: string, fragment: string): string {
  return path === "/" ? `${ORIGIN}/#${fragment}` : `${canonicalUrl(path)}#${fragment}`;
}

function faqNode(items: FaqEntry[], path: string): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": pageId(path, "faq"),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

function breadcrumbNode(path: string): JsonLd {
  const items = breadcrumbsForPath(path);
  if (!items) {
    throw new Error(`Missing breadcrumbs for ${path}`);
  }
  return {
    "@type": "BreadcrumbList",
    "@id": pageId(path, "breadcrumb"),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

function graphJsonLd(nodes: JsonLd[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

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
  "/nonprofits/it-support-charlotte": {
    parent: { name: "Nonprofits", path: "/nonprofits" },
    name: "IT support in Charlotte",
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
    provider: { "@id": ORGANIZATION_ID },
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

export function homePageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return graphJsonLd([
    organizationNode(),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${ORIGIN}/#webpage`,
      url: `${ORIGIN}/`,
      name: "Logixyn | Technology Solutions & Custom Software",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      speakable: SPEAKABLE,
    },
    breadcrumbNode("/"),
    faqNode(faqs, "/"),
  ]);
}

export function charlottePageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "WebPage",
      "@id": pageId("/charlotte", "webpage"),
      url: canonicalUrl("/charlotte"),
      name: "Custom Software & Automation in Charlotte | Logixyn",
      isPartOf: { "@id": WEBSITE_ID },
      speakable: SPEAKABLE,
    },
    {
      "@type": "Service",
      "@id": pageId("/charlotte", "service"),
      provider: { "@id": ORGANIZATION_ID },
      name: "Custom software, integration and workflow automation in Charlotte",
      description:
        "Charlotte and Mecklenburg County technology services covering custom software, system integration and workflow automation.",
      serviceType: "Technology services",
      url: canonicalUrl("/charlotte"),
      areaServed: [
        { "@type": "City", name: "Charlotte" },
        { "@type": "AdministrativeArea", name: "Mecklenburg County" },
      ],
    },
    breadcrumbNode("/charlotte"),
    faqNode(faqs, "/charlotte"),
  ]);
}

export function northCarolinaPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "WebPage",
      "@id": pageId("/north-carolina", "webpage"),
      url: canonicalUrl("/north-carolina"),
      name: "Technology for North Carolina nonprofits & schools | Logixyn",
      isPartOf: { "@id": WEBSITE_ID },
      speakable: SPEAKABLE,
    },
    {
      "@type": "Service",
      "@id": pageId("/north-carolina", "service"),
      provider: { "@id": ORGANIZATION_ID },
      name: "Technology services for North Carolina nonprofits, schools and growing organizations",
      description:
        "Volunteer intake, reporting, websites and workflow support for North Carolina nonprofits, schools and growing organizations.",
      serviceType: "Technology services",
      url: canonicalUrl("/north-carolina"),
      areaServed: [{ "@type": "State", name: "North Carolina" }],
    },
    breadcrumbNode("/north-carolina"),
    faqNode(faqs, "/north-carolina"),
  ]);
}

export function nonprofitsPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "WebPage",
      "@id": pageId("/nonprofits", "webpage"),
      url: canonicalUrl("/nonprofits"),
      name: "Nonprofit Technology and Automation, Charlotte | Logixyn",
      isPartOf: { "@id": WEBSITE_ID },
      speakable: SPEAKABLE,
    },
    {
      "@type": "Service",
      "@id": pageId("/nonprofits", "service"),
      provider: { "@id": ORGANIZATION_ID },
      name: "Nonprofit technology, integration and workflow support",
      description:
        "Technology, system integration and workflow support for nonprofits and schools in Charlotte and North Carolina.",
      serviceType: "Nonprofit technology services",
      url: canonicalUrl("/nonprofits"),
      areaServed: [
        { "@type": "City", name: "Charlotte" },
        { "@type": "State", name: "North Carolina" },
      ],
    },
    breadcrumbNode("/nonprofits"),
    faqNode(faqs, "/nonprofits"),
  ]);
}

export function workflowAutomationPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "WebPage",
      "@id": pageId("/services/workflow-automation", "webpage"),
      url: canonicalUrl("/services/workflow-automation"),
      name: "Workflow Automation Services in Charlotte | Logixyn",
      isPartOf: { "@id": WEBSITE_ID },
      speakable: SPEAKABLE,
    },
    {
      "@type": "Service",
      "@id": pageId("/services/workflow-automation", "service"),
      provider: { "@id": ORGANIZATION_ID },
      name: "Workflow automation for everyday operations",
      description:
        "Map how one request moves from the inbox to the person responsible for completing it.",
      serviceType: "Workflow automation for everyday operations",
      url: canonicalUrl("/services/workflow-automation"),
      areaServed: [
        { "@type": "City", name: "Charlotte" },
        { "@type": "AdministrativeArea", name: "Mecklenburg County" },
        { "@type": "State", name: "North Carolina" },
      ],
    },
    breadcrumbNode("/services/workflow-automation"),
    faqNode(faqs, "/services/workflow-automation"),
  ]);
}

export function softwareIntegrationPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "WebPage",
      "@id": pageId("/services/software-integration", "webpage"),
      url: canonicalUrl("/services/software-integration"),
      name: "Custom Software and API Integration, Charlotte | Logixyn",
      isPartOf: { "@id": WEBSITE_ID },
      speakable: SPEAKABLE,
    },
    {
      "@type": "Service",
      "@id": pageId("/services/software-integration", "service"),
      provider: { "@id": ORGANIZATION_ID },
      name: "Custom software, APIs and systems integration",
      description:
        "Connect business tools or design a focused application when existing screens leave staff copying records by hand.",
      serviceType: "Custom software, APIs and systems integration",
      url: canonicalUrl("/services/software-integration"),
      areaServed: [
        { "@type": "City", name: "Charlotte" },
        { "@type": "AdministrativeArea", name: "Mecklenburg County" },
        { "@type": "State", name: "North Carolina" },
      ],
    },
    breadcrumbNode("/services/software-integration"),
    faqNode(faqs, "/services/software-integration"),
  ]);
}

export function servicesHubGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "CollectionPage",
      "@id": pageId("/services", "webpage"),
      url: canonicalUrl("/services"),
      name: "Custom Software, Automation & Integration | Logixyn",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": pageId("/services", "services") },
    },
    {
      "@type": "ItemList",
      "@id": pageId("/services", "services"),
      name: "Logixyn capabilities",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "AI agents and voice automation",
          url: canonicalUrl("/services/ai-agents"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Workflow automation for everyday operations",
          url: canonicalUrl("/services/workflow-automation"),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Custom software, APIs and systems integration",
          url: canonicalUrl("/services/software-integration"),
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Websites, portals and digital experiences",
          url: canonicalUrl("/services/websites"),
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Search visibility and local SEO",
          url: canonicalUrl("/services/marketing-seo"),
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Managed support and training",
          url: canonicalUrl("/ai-partnership"),
        },
      ],
    },
    breadcrumbNode("/services"),
    faqNode(faqs, "/services"),
  ]);
}

function serviceOfferGraphJsonLd({
  path,
  pageName,
  serviceName,
  description,
  serviceType,
  areaServed = SERVICE_AREA_SERVED,
  faqs,
}: {
  path: string;
  pageName: string;
  serviceName: string;
  description: string;
  serviceType: string;
  areaServed?: typeof SERVICE_AREA_SERVED;
  faqs: FaqEntry[];
}): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "WebPage",
      "@id": pageId(path, "webpage"),
      url: canonicalUrl(path),
      name: pageName,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": pageId(path, "service") },
      speakable: SPEAKABLE,
    },
    {
      "@type": "Service",
      "@id": pageId(path, "service"),
      name: serviceName,
      description,
      serviceType,
      url: canonicalUrl(path),
      provider: { "@id": ORGANIZATION_ID },
      areaServed,
    },
    breadcrumbNode(path),
    faqNode(faqs, path),
  ]);
}

function collectionPageGraphJsonLd({
  path,
  pageName,
  listId,
  listName,
  items,
  faqs,
}: {
  path: string;
  pageName: string;
  listId: string;
  listName: string;
  items: { name: string; path: string }[];
  faqs: FaqEntry[];
}): JsonLd {
  return graphJsonLd([
    organizationNode(),
    {
      "@type": "CollectionPage",
      "@id": pageId(path, "webpage"),
      url: canonicalUrl(path),
      name: pageName,
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      mainEntity: { "@id": pageId(path, listId) },
      speakable: SPEAKABLE,
    },
    {
      "@type": "ItemList",
      "@id": pageId(path, listId),
      name: listName,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: canonicalUrl(item.path),
      })),
    },
    breadcrumbNode(path),
    faqNode(faqs, path),
  ]);
}

export function aiAgentsPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return serviceOfferGraphJsonLd({
    path: "/services/ai-agents",
    pageName: "AI Agents and Phone Automation, Charlotte NC | Logixyn",
    serviceName: "AI agents and voice automation",
    description:
      "Choose a narrow job for an agent, such as collecting callback details or drafting answers to routine requests.",
    serviceType: "AI agents and voice automation",
    faqs,
  });
}

export function websitesPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return serviceOfferGraphJsonLd({
    path: "/services/websites",
    pageName: "Website and Portal Development in Charlotte | Logixyn",
    serviceName: "Websites, portals and digital experiences",
    description:
      "Help visitors find the right service, complete a task and reach the right person.",
    serviceType: "Websites, portals and digital experiences",
    faqs,
  });
}

export function marketingSeoPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return serviceOfferGraphJsonLd({
    path: "/services/marketing-seo",
    pageName: "Local SEO and Search Visibility, Charlotte | Logixyn",
    serviceName: "Search visibility and local SEO",
    description:
      "Help prospective customers recognize your business and find a service page that answers their question.",
    serviceType: "Search visibility and local SEO",
    faqs,
  });
}

export function nonprofitItSupportPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return serviceOfferGraphJsonLd({
    path: "/nonprofits/it-support-charlotte",
    pageName: "Nonprofit IT Support in Charlotte, NC | Logixyn",
    serviceName: "IT support for Charlotte nonprofits",
    description:
      "Everyday IT support for nonprofits in the Charlotte area, on-site and remote during weekday business hours.",
    serviceType: "Nonprofit IT support",
    areaServed: [{ "@type": "City", name: "Charlotte" }],
    faqs,
  });
}

export function voiceAiPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return serviceOfferGraphJsonLd({
    path: "/solutions/voice-ai",
    pageName: "AI Receptionist in Charlotte, NC | Logixyn Voice AI",
    serviceName: "Logixyn Voice AI",
    description: "Give callers a way to request an appointment when staff are busy.",
    serviceType: "AI Receptionist and Call Routing",
    faqs,
  });
}

export function resourcesPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return collectionPageGraphJsonLd({
    path: "/resources",
    pageName: "Worksheets and Planning Guides | Logixyn Resources",
    listId: "list",
    listName: "Logixyn worksheets and planning guides",
    items: [
      {
        name: "Job-to-invoice reconciliation worksheet",
        path: "/resources/job-to-invoice-reconciliation",
      },
      {
        name: "Unbilled Work and Admin Time Estimator",
        path: "/tools/ops-leak-estimator",
      },
      {
        name: "How Field Service Contractors Catch Unbilled Work Between Dispatch and Accounting",
        path: "/blog/field-service-dispatch-to-invoice-gaps",
      },
      {
        name: "Unique Participants vs. Total Attendance",
        path: "/blog/nonprofit-grant-reporting-unique-participants",
      },
    ],
    faqs,
  });
}

export function portfolioPageGraphJsonLd(faqs: FaqEntry[]): JsonLd {
  return collectionPageGraphJsonLd({
    path: "/portfolio",
    pageName: "Selected Technology Work | Logixyn",
    listId: "list",
    listName: "Selected Logixyn technology work",
    items: [
      {
        name: "Intelligent voice and customer intake platform",
        path: "/portfolio/ai-receptionist",
      },
      {
        name: "Communications and workflow automation",
        path: "/portfolio/email-automation",
      },
      {
        name: "Digital experience for a field services business",
        path: "/portfolio/service-brand-site",
      },
      {
        name: "Digital experience for an educational organization",
        path: "/portfolio/charter-school-website",
      },
    ],
    faqs,
  });
}
