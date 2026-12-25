import {
  Search,
  Bot,
  Boxes,
  Globe,
  Megaphone,
  Handshake,
  type LucideIcon,
} from "lucide-react";

/*
 * Service catalog — single source for /services, the Services mega-menu,
 * and the mobile nav. Six services, each answering: who it's for, the
 * problem it solves, what you get, and what happens next. No prices.
 */

export type Offering = { name: string; description: string };

export type ServiceCategory = {
  id: string;
  icon: LucideIcon;
  title: string;
  /** One-liner used in menus. */
  card: string;
  who: string;
  problem: string;
  /** "What you get" items. */
  offerings: Offering[];
  next: string;
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "audit",
    icon: Search,
    title: "Discovery and strategy",
    card: "Find out where technology and automation save you the most time, before you invest in them.",
    who: "Any business or nonprofit that knows it's busy but isn't sure where to start.",
    problem:
      "Many teams know they want to work more efficiently. Fewer are told where to start, what's worth it, or what to skip.",
    offerings: [
      {
        name: "Complimentary Discovery Consultation",
        description:
          "We review one repetitive task and identify what’s worth automating first. No obligation.",
      },
      {
        name: "AI Strategy & Implementation Assessment (paid)",
        description:
          "We agree on the depth of the review, roadmap and walkthrough before starting.",
      },
      {
        name: "A first project proposal",
        description:
          "Review a scoped proposal before approving implementation.",
      },
    ],
    next: "Schedule a consultation to discuss fit.",
  },
  {
    id: "implementation",
    icon: Bot,
    title: "AI Agents & Workflow Automation",
    card: "AI agents and automations, connected to the tools you already use.",
    who: "Teams buried in calls, email, scheduling, follow-ups, or data entry.",
    problem:
      "The same tasks eat hours every week, and your tools don't talk to each other.",
    offerings: [
      {
        name: "AI agents",
        description:
          "Agents that answer calls, reply to email, collect appointment requests, and follow up with leads.",
      },
      {
        name: "Automations",
        description:
          "The repetitive steps between your tools, handled automatically and checked for errors.",
      },
      {
        name: "Connecting your tools",
        description:
          "Your phone, calendar, email, CRM, and spreadsheets working together instead of separately.",
      },
      {
        name: "Configurable solutions",
        description:
          "A shortcut: start with Logixyn Voice AI or our email agent, configured around your workflow.",
      },
    ],
    next: "We pick the one task that costs you the most, build it, test it with you, and switch it on.",
  },
  {
    id: "custom",
    icon: Boxes,
    title: "Custom Software & Systems",
    card: "Custom apps, portals, and systems when off-the-shelf won't fit.",
    who: "Businesses with a process no existing tool handles well.",
    problem:
      "You've tried the apps. None of them fit how you actually work, so the work still happens by hand.",
    offerings: [
      {
        name: "Custom apps",
        description: "Web apps built around your workflow, not a template's.",
      },
      {
        name: "Client and staff portals",
        description:
          "One place for customers or your team to submit requests, check status, and get answers.",
      },
      {
        name: "Custom AI systems",
        description:
          "AI built for a specific job in your business, trained on your documents and rules.",
      },
    ],
    next: "We scope it with you, agree on pricing for the first version, and build it in stages you can see.",
  },
  {
    id: "websites",
    icon: Globe,
    title: "Websites",
    card: "Modern websites with lead capture, optional chat or voice agents, and SEO built in.",
    who: "Businesses whose website looks dated or doesn't bring in leads.",
    problem:
      "Your site is a brochure. Visitors leave without calling, and you can't tell why.",
    offerings: [
      {
        name: "Fast, modern website",
        description: "Built mobile-first, so it looks right and loads fast on every phone.",
      },
      {
        name: "Lead capture",
        description: "Forms and booking that send new leads straight to you, day or night.",
      },
      {
        name: "Chat or voice agent built in",
        description: "An AI assistant on your site that answers questions and collects call requests.",
      },
      {
        name: "SEO from day one",
        description: "Set up so Google, and AI search tools, can find and understand you.",
      },
    ],
    next: "We plan the pages with you, design and build the site, and launch it with your agent switched on.",
  },
  {
    id: "marketing",
    icon: Megaphone,
    title: "Marketing & SEO",
    card: "Local SEO, Google Business Profile, content, and AI-search visibility.",
    who: "Businesses that want more people to find them online.",
    problem:
      "Customers search for what you do, and your competitors show up first.",
    offerings: [
      {
        name: "Local SEO",
        description: "Identify local search terms and improve the pages that answer those questions.",
      },
      {
        name: "Google Business Profile",
        description: "A complete, active profile with posts, photos, and review requests.",
      },
      {
        name: "Content",
        description: "Helpful pages and posts that answer your customers' questions.",
      },
      {
        name: "AI-search visibility",
        description:
          "Make services and company information easier to understand. Rankings and AI recommendations cannot be guaranteed.",
      },
    ],
    next: "We check where you stand today, fix the basics first, then agree on a review schedule.",
  },
  {
    id: "partnership",
    icon: Handshake,
    title: "Ongoing Support & Partnership",
    card: "Monitoring, fixes and training on an agreed schedule.",
    who: "Businesses that want their systems to keep working and keep improving after launch.",
    problem:
      "Changes to software or business rules can interrupt an existing workflow.",
    offerings: [
      {
        name: "Monitoring",
        description: "Set review intervals and agree on which failures should trigger an alert.",
      },
      {
        name: "Fixes",
        description: "Define how issues are reported, prioritized and resolved.",
      },
      {
        name: "New automations",
        description: "Review proposed improvements and agree on effort and cost.",
      },
      {
        name: "Staff AI training",
        description: "Your team learns to use AI confidently in their own work.",
      },
    ],
    next: "Agree on support hours, escalation and reporting before launch.",
  },
];

export const clientPath = [
  {
    "step": "Complimentary Discovery Consultation",
    "description": "Spend 30 minutes on one objective and project fit. No obligation or exhaustive technical review."
  },
  {
    "step": "AI Strategy & Implementation Assessment",
    "description": "Optional, paid and separately scoped. Review tools, feasibility, impact, estimates and risks. Agree on a roadmap and walkthrough. Clear projects can go directly to proposal."
  },
  {
    "step": "Implementation",
    "description": "Agree on scope, milestones and pricing. Test integrations and plan deployment."
  },
  {
    "step": "Managed Solutions",
    "description": "Choose ongoing monitoring, maintenance, training and optimization under a separate agreement."
  }
]