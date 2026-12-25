/**
 * Single source of truth for branding, contact info, nav, and shared
 * site copy.
 */

export const siteConfig = {
  // ---- Branding ----
  name: "Logixyn",
  tagline: "Intelligent Technology. Global Possibilities.",
  description:
    "Logixyn is a technology solutions company. We build custom software, connect the systems you already use and automate workflows, with voice, chat and AI agents where they fit. Remote delivery is available worldwide, subject to project requirements.",
  location: "Charlotte, NC",
  /** Logixyn Voice AI's public line. Empty = Logixyn Voice AI call buttons stay hidden. */
  voicePhone: "" as string,
  auditCtaLabel: "Request My Free AI Opportunity Audit",
  auditHref: "/ai-opportunity-audit#audit",
  auditIntro: "Bring one repetitive task to a complimentary 30-minute conversation. We'll discuss whether automation is a good fit and what a sensible next step could be.",
  /** Main call to action in the shared header, footer and command palette. */
  ctaLabel: "Discuss Your Project",
  ctaHref: "/contact",

  // ---- Founder ----
  founder: {
    name: "Andrew Seale",
    title: "Founder & Lead Engineer",
    /** Path to a real headshot in /public, e.g. "/founder.jpg". Empty = placeholder avatar. */
    photo: "",
  },

  // ---- Media ----
  /** Muted looping hero background video in /public, e.g. "/hero-loop.mp4". Empty = animated gradient backdrop. */
  heroVideoUrl: "",

  // ---- Contact ----
  contactEmail: "andrew@logixyn.com",
  contactPhone: "(704) 781-7039",
  contactPhoneHref: "tel:+17047817039",
  domain: "logixyn.com",
  /** Formspree (or similar) form endpoint. */
  formEndpoint: "https://formspree.io/f/xyezwqbe",
  /** Google Calendar appointment scheduling link. */
  bookCallUrl: "https://calendar.app.google/xa5BVVqUQYjJttcW7",

  socials: {
    LinkedIn: "https://www.linkedin.com/company/logixyn/",
    Instagram: "https://www.instagram.com/logixyn/",
    YouTube: "https://www.youtube.com/@Logixyn",
    Facebook: "https://www.facebook.com/profile.php?id=61597691498125",
    X: "https://x.com/logixyn",
    Threads: "https://www.threads.com/@logixyn",
    "Google Maps": "https://maps.google.com/maps?cid=8656647388466643424",
  },
  nav: [
    { label: "Capabilities", href: "/services" },
    { label: "Who we serve", href: "/industries" },
    { label: "Solutions", href: "/solutions" },
    { label: "Case studies", href: "/portfolio" },
    { label: "Teaming", href: "/government" },
    { label: "Partners", href: "/partners" },
    { label: "Security", href: "/security" },
    { label: "Insights", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
