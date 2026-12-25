import {
  Wrench,
  Building2,
  Briefcase,
  Scissors,
  HandHeart,
  type LucideIcon,
} from "lucide-react";

/*
 * Industry catalog — single source for /industries and the industries menu.
 * Five audiences, each framed around where AI saves time today.
 */

export type Industry = {
  id: string;
  icon: LucideIcon;
  name: string;
  oneLiner: string;
  body: string;
  capabilities: string[];
  /** Deeper page for this audience. */
  link: { href: string; label: string };
};

export const industries: Industry[] = [
  {
    id: "home-field-services",
    link: { href: "/ai-receptionist/hvac-plumbing", label: "Logixyn Voice AI for HVAC & plumbing" },
    icon: Wrench,
    name: "Home & field services",
    oneLiner: "HVAC, plumbing, electrical, cleaning, and other crews in the field.",
    body: "Capture routine service requests while the field team works. Staff handle urgent issues.",
    capabilities: [
      "Intake for routine service inquiries",
      "Agreed after-hours contact instructions",
      "Appointment requests and opt-in reminders",
      "Review requests after every finished job",
    ],
  },
  {
    id: "property-management",
    link: { href: "/ai-receptionist/property-management", label: "Logixyn Voice AI for property management" },
    icon: Building2,
    name: "Property management",
    oneLiner: "Managers juggling residents, owners, and vendors.",
    body: "Route maintenance requests to staff for verification and review.",
    capabilities: [
      "Maintenance request intake by phone, email, or web form",
      "Replies to routine resident emails",
      "Follow-ups so open requests don't go quiet",
    ],
  },
  {
    id: "professional-offices",
    link: { href: "/ai-receptionist/professional-offices", label: "Logixyn Voice AI for professional offices" },
    icon: Briefcase,
    name: "Professional offices",
    oneLiner: "Law, accounting, insurance, and real estate.",
    body: "Logixyn Voice AI can collect basic information and help people request appointments. Your team handles insurance advice and urgent claims.",
    capabilities: [
      "Collecting a name and callback number",
      "Asking when the caller would like to meet",
    ],
  },
  {
    id: "salons-personal-services",
    link: { href: "/ai-receptionist/salons-barbershops", label: "Logixyn Voice AI for salons & barbershops" },
    icon: Scissors,
    name: "Salons & personal services",
    oneLiner: "Salons, barbershops, spas, and studios.",
    body: "Take appointment requests and check availability before confirming changes.",
    capabilities: [
      "Availability checks with a connected calendar",
      "Rebooking reminders with consent and opt-out controls",
      "Fewer no-shows with confirmations and reminders",
      "Review requests after each appointment",
    ],
  },
  {
    id: "nonprofits-schools",
    link: { href: "/nonprofits", label: "AI for nonprofits" },
    icon: HandHeart,
    name: "Nonprofits & schools",
    oneLiner: "Small teams doing big work.",
    body: "Admin work pulls your people away from the mission. AI handles the routine pieces so your staff and volunteers can focus on the people you serve.",
    capabilities: [
      "Personal donor thank-you messages, sent on time",
      "Volunteer scheduling and reminders",
      "Program admin like sign-ups, forms, and follow-ups",
      "Reporting pulled together for boards and funders",
    ],
  },
];
