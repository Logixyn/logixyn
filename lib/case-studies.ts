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
  },
];

export function frameLabel(cs: CaseStudy) {
  return cs.title;
}

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}
