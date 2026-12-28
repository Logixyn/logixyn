import { GraduationCap, PhoneCall, Store, Mail, type LucideIcon } from "lucide-react";

// Public summaries only. No client screenshots or private reference data.

export type CaseStudy = {
  slug: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  tags: string[];
  visual: string;
  role: string;
  stat?: { value: string; label: string };
  problem: string;
  approach: string;
  result: string;
  stack: string[];
  steps: { heading: string; intro?: string; items: string[] };
  people: { heading: string; items: string[] };
  demonstration: string;
  service: { lead: string; label: string; href: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-receptionist",
    icon: PhoneCall,
    title: "Intelligent Voice & Customer Intake Platform",
    summary:
      "A voice platform for separate business accounts with configurable intake, scheduling requests and human handoff.",
    tags: ["AI agents", "Voice AI", "SaaS", "Multi-tenant"],
    visual: "from-accent/30 via-transparent to-accent/20",
    problem:
      "Busy teams need a consistent way to collect routine requests when staff cannot answer the phone.",
    approach:
      "We built configurable voice flows for each account. Staff define service hours, intake questions and routing. Calendar failures require review before confirmation.",
    role: "Logixyn platform design and voice workflow development.",
    result: "The example captures a preferred time for staff review. A failed calendar check leaves the request pending.",
    stack: [],
    steps: {
      heading: "How a call moves through the platform",
      items: [
        "Each business has its own account, where staff define service hours, intake questions and routing.",
        "When staff cannot answer, the voice flow takes the call and asks that account's intake questions.",
        "The caller's preferred time is recorded as a request, not as a booking.",
        "The platform checks the calendar. If the check fails, the request stays pending instead of being confirmed.",
        "Staff review the request, or take over directly when a call is handed to a person.",
      ],
    },
    people: {
      heading: "What staff control",
      items: [
        "The hours, questions and routing for their own account",
        "Whether a requested time is confirmed",
        "What to do with a request after a failed calendar check",
      ],
    },
    demonstration:
      "The panel above is a concept illustration. The service visit, the morning preference and the pending status are sample data, not a real caller or client performance.",
    service: {
      lead: "For how a voice agent is scoped and tested, see ",
      label: "AI agents and voice automation",
      href: "/services/ai-agents",
    },
  },
  {
    slug: "email-automation",
    icon: Mail,
    title: "AI-Powered Communications & Workflow Automation",
    summary:
      "A property services inbox workflow that checks routine questions against a schedule and flags exceptions for staff.",
    tags: ["AI agents", "Automation", "Operations"],
    visual: "from-accent/30 via-transparent to-accent/20",
    problem:
      "A property services company was spending time manually reading and responding to routine inbound emails — requests that followed predictable patterns but still required someone to stop and reply.",
    role: "We designed the inbox triage and exception workflow for a property services business.",
    result: "A routine request can follow a standard reply path while conflicting details require staff review.",
    approach:
      "The agent checks requests against business rules and schedule data. Approved requests can follow a standard reply path. Staff review ambiguous messages before taking action.",
    stack: [],
    steps: {
      heading: "What happens to an incoming message",
      items: [
        "A message such as a maintenance inquiry arrives in the shared inbox.",
        "The agent compares the request with the business rules and the schedule data.",
        "A routine request that passes those checks can follow the standard reply path.",
        "A message that is ambiguous, or that conflicts with the schedule, is flagged as an exception and waits for staff.",
      ],
    },
    people: {
      heading: "Where a person steps in",
      items: [
        "Deciding what an ambiguous message is asking for before any action is taken",
        "Resolving details that conflict with the schedule",
        "Reviewing the prepared draft before it is sent, as the illustration shows",
      ],
    },
    demonstration:
      "The workflow was designed for a property services business. The inbox shown above is a concept illustration with sample data, and this page does not report time saved or reply rates.",
    service: {
      lead: "To plan a similar path from request to reply, see ",
      label: "workflow automation",
      href: "/services/workflow-automation",
    },
  },
  {
    slug: "service-brand-site",
    icon: Store,
    title: "Digital Experience for a Field Services Business",
    summary:
      "We created a brand identity and marketing website for a field services business, with clear service descriptions and a way to request a quote.",
    tags: ["Web development", "Brand identity", "Lead generation"],
    visual: "from-transparent via-accent/15 to-accent/35",
    problem:
      "A new local service company had a real operation but no brand — no logo, no site, no way to look credible next to established competitors when bidding for contracts.",
    role: "We developed the brand identity and marketing website.",
    result: "Visitors can compare services and request a quote from the same site.",
    approach:
      "We built the identity and the web presence together: name treatment, logo, color and voice, then a fast, modern marketing site designed around the customer's decision — clear services, clear proof, clear ways to get a quote.",
    stack: [],
    steps: {
      heading: "The path from first visit to quote request",
      intro: "The concept illustration follows one visitor through four steps:",
      items: [
        "Open the service directory and read what the company offers.",
        "Compare services to find the one that fits.",
        "Choose the type of property the work is for.",
        "Request a quote without leaving the site.",
      ],
    },
    people: {
      heading: "What the business still handles",
      items: [
        "Reviewing each quote request and replying to the customer",
        "Deciding the scope and price of the work. A request on the site is not an accepted job",
      ],
    },
    demonstration:
      "The brand identity and the marketing website were the delivered work. The directory shown above is an illustration with sample data, and this page makes no claim about traffic, inquiries or contracts won.",
    service: {
      lead: "For how a public site is planned around the visitor, see ",
      label: "websites, portals and digital experiences",
      href: "/services/websites",
    },
  },
  {
    slug: "charter-school-website",
    icon: GraduationCap,
    title: "Digital Experience for an Educational Organization",
    summary:
      "A charter school website designed to help families find program information and contact the school.",
    tags: ["Education", "Web development", "AI-assisted"],
    visual: "from-accent/40 via-accent/10 to-transparent",
    problem:
      "Families needed a clear way to explore the school proposal and ask questions.",
    role: "We designed the information structure and built the public website.",
    result: "Families can explore the proposed program and find a contact route without submitting student records.",
    approach:
      "We organized the public pages around an overview, school information and a contact path. The website project does not establish school opening or enrollment status.",
    stack: [],
    steps: {
      heading: "How a family finds an answer",
      items: [
        "The overview introduces the proposed school.",
        "The school information pages hold the program details families want to explore.",
        "The contact path gives families a way to ask a question the pages do not answer.",
      ],
    },
    people: {
      heading: "What stays with the school",
      items: [
        "Confirming whether and when the school opens",
        "Confirming enrollment status",
        "Answering the questions families send",
      ],
    },
    demonstration:
      "The delivered work was a public website. The family portal, school calendar and enrollment items shown above are a concept with sample data, not a live portal or an open enrollment process.",
    service: {
      lead: "For deciding what belongs on a public site and what needs a sign-in, see ",
      label: "websites, portals and digital experiences",
      href: "/services/websites",
    },
  },
];

export function frameLabel(cs: CaseStudy) {
  return cs.title;
}

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}
