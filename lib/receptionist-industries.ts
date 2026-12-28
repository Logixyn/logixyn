/*
 * AI receptionist industry pages (/ai-receptionist/[industry]).
 * Each entry is written separately: different scenarios, handoff rules,
 * sample call, and FAQ. Do not turn these into name-swapped templates.
 */

export type ScriptLine = { who: "Logixyn Voice AI" | "Caller"; text: string };

export type ReceptionistIndustry = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  scenarios: { title: string; text: string }[];
  voiceHandles: string[];
  goesToPerson: string[];
  script: { setup: string; lines: ScriptLine[]; outcome: string[] };
  faqs: { q: string; a: string }[];
};

export const receptionistIndustries: ReceptionistIndustry[] = [
  {
    "slug": "hvac-plumbing",
    "name": "HVAC & plumbing",
    "metaTitle": "AI Receptionist for HVAC and Plumbing | Logixyn",
    "metaDescription": "Give HVAC and plumbing callers a way to request routine service while technicians are on a job. Collect a callback number and preferred day for staff.",
    "h1": "AI receptionist for HVAC and plumbing",
    "intro": "Give callers a way to request help with routine service visits. Define what Logixyn Voice AI can collect and when staff take over.",
    "scenarios": [
      {
        "title": "First contact",
        "text": "A caller needs a tune-up while the technician is on a job. Collect a callback number and preferred day."
      },
      {
        "title": "When staff take over",
        "text": "After hours, use approved contact instructions. If a transfer fails, give the approved backup number. Logixyn Voice AI cannot dispatch emergency help."
      }
    ],
    "voiceHandles": [
      "Taking routine service visits",
      "Using approved information and noting preferences"
    ],
    "goesToPerson": [
      "For immediate danger, fire or gas concerns, use emergency services or the appropriate utility. Never rely on this form or agent for emergency response.",
      "Unclear requests, unavailable systems and callers who ask for a person"
    ],
    "script": {
      "setup": "Illustrative call using fictional details",
      "lines": [
        {
          "who": "Logixyn Voice AI",
          "text": "Hello, I am the AI receptionist. How can I help?"
        },
        {
          "who": "Caller",
          "text": "Can I schedule maintenance next Tuesday?"
        },
        {
          "who": "Logixyn Voice AI",
          "text": "I can record Tuesday as a preference. The office needs to verify the slot and pricing."
        }
      ],
      "outcome": [
        "Request noted",
        "Staff review pending"
      ]
    },
    "faqs": [
      {
        "q": "What happens when the calendar is offline?",
        "a": "Keep the request pending for staff. Confirm a booking only after the scheduling system accepts it."
      },
      {
        "q": "What needs to be agreed before launch?",
        "a": "Confirm software compatibility, scripts, escalation contacts, permissions, recording and retention rules. Test a failed handoff before accepting calls."
      }
    ]
  },
  {
    "slug": "property-management",
    "name": "Property management",
    "metaTitle": "AI receptionist for property management | Logixyn",
    "metaDescription": "Collect the property reference and a brief description of a routine repair. Use a verified property list to select the staff queue.",
    "h1": "AI receptionist for property management",
    "intro": "Give callers a way to request help with maintenance inquiries. Define what Logixyn Voice AI can collect and when staff take over.",
    "scenarios": [
      {
        "title": "First contact",
        "text": "Collect the property reference and a brief description of a routine repair. Use a verified property list to select the staff queue."
      },
      {
        "title": "When staff take over",
        "text": "Staff must verify access permission and identity separately. A note from the caller cannot authorize entry."
      }
    ],
    "voiceHandles": [
      "Taking maintenance inquiries",
      "Using approved information and noting preferences"
    ],
    "goesToPerson": [
      "Leave lockouts, safety issues, disputes, leasing eligibility, rent decisions and accommodations to trained staff.",
      "Unclear requests, unavailable systems and callers who ask for a person"
    ],
    "script": {
      "setup": "Illustrative call using fictional details",
      "lines": [
        {
          "who": "Logixyn Voice AI",
          "text": "Hello, I am the AI receptionist. How can I help?"
        },
        {
          "who": "Caller",
          "text": "The blind in sample unit B needs repair. Can someone come Friday?"
        },
        {
          "who": "Logixyn Voice AI",
          "text": "I can note the repair request and preferred day. Management must confirm access and timing."
        }
      ],
      "outcome": [
        "Request noted",
        "Staff review pending"
      ]
    },
    "faqs": [
      {
        "q": "Can Logixyn Voice AI create work orders?",
        "a": "Check the property system and account permissions first. Define a review log and a fallback queue for failed requests."
      },
      {
        "q": "What needs to be agreed before launch?",
        "a": "Confirm software compatibility, scripts, escalation contacts, permissions, recording and retention rules. Test a failed handoff before accepting calls."
      }
    ]
  },
  {
    "slug": "salons-barbershops",
    "name": "Salons & barbershops",
    "metaTitle": "AI receptionist for salons & barbershops | Logixyn",
    "metaDescription": "Use the approved service menu for duration and pricing. Ask for the preferred stylist and time.",
    "h1": "AI receptionist for salons & barbershops",
    "intro": "Give callers a way to request help with appointment requests. Define what Logixyn Voice AI can collect and when staff take over.",
    "scenarios": [
      {
        "title": "First contact",
        "text": "Use the approved service menu for duration and pricing. Ask for the preferred stylist and time."
      },
      {
        "title": "When staff take over",
        "text": "Check the live calendar for conflicts and existing bookings before changes. Staff handle unclear cancellation fees and duplicate requests."
      }
    ],
    "voiceHandles": [
      "Taking appointment requests",
      "Using approved information and noting preferences"
    ],
    "goesToPerson": [
      "Only send reminders or promotional messages within the agreed consent rules. Respect opt-outs and escalate disputed charges.",
      "Unclear requests, unavailable systems and callers who ask for a person"
    ],
    "script": {
      "setup": "Illustrative call using fictional details",
      "lines": [
        {
          "who": "Logixyn Voice AI",
          "text": "Hello, I am the AI receptionist. How can I help?"
        },
        {
          "who": "Caller",
          "text": "Can I move my cut to Friday?"
        },
        {
          "who": "Logixyn Voice AI",
          "text": "I can take your preference. Your existing appointment stays in place until the change is confirmed."
        }
      ],
      "outcome": [
        "Request noted",
        "Staff review pending"
      ]
    },
    "faqs": [
      {
        "q": "How could we measure the effect?",
        "a": "Compare completed appointments and missed visits across similar weeks. Track corrections and opt-outs alongside bookings."
      },
      {
        "q": "What needs to be agreed before launch?",
        "a": "Confirm software compatibility, scripts, escalation contacts, permissions, recording and retention rules. Test a failed handoff before accepting calls."
      }
    ]
  },
  {
    "slug": "professional-offices",
    "name": "Professional offices",
    "metaTitle": "AI receptionist for professional offices | Logixyn",
    "metaDescription": "Logixyn Voice AI can collect basic information and help people request appointments. Your team handles insurance advice and urgent claims.",
    "h1": "AI receptionist for professional offices",
    "intro": "Logixyn Voice AI can collect basic information and help people request appointments. Your team handles insurance advice and urgent claims.",
    "scenarios": [
      {
        "title": "First contact",
        "text": "Ask for a convenient callback time and direct sensitive questions to the office."
      },
      {
        "title": "When staff take over",
        "text": "Collect only a callback preference and general topic. Avoid confidential case, account or health details."
      }
    ],
    "voiceHandles": [
      "Taking basic appointment inquiries",
      "Using approved information and noting preferences"
    ],
    "goesToPerson": [
      "Qualified people handle underwriting, coverage, eligibility, claims, legal or tax advice and urgent requests.",
      "Unclear requests, unavailable systems and callers who ask for a person"
    ],
    "script": {
      "setup": "Illustrative call using fictional details",
      "lines": [
        {
          "who": "Logixyn Voice AI",
          "text": "Hello, I am the AI receptionist. How can I help?"
        },
        {
          "who": "Caller",
          "text": "Could I speak to an agent this week?"
        },
        {
          "who": "Logixyn Voice AI",
          "text": "What day would you prefer for a callback? Please save policy details for the agent."
        }
      ],
      "outcome": [
        "Request noted",
        "Staff review pending"
      ]
    },
    "faqs": [
      {
        "q": "Can Logixyn Voice AI make a recommendation?",
        "a": "No. Agree on scripts, consent, retention and a privacy review before connecting any regulated workflow."
      },
      {
        "q": "What needs to be agreed before launch?",
        "a": "Confirm software compatibility, scripts, escalation contacts, permissions, recording and retention rules. Test a failed handoff before accepting calls."
      }
    ]
  }
];

export function getReceptionistIndustry(slug: string) {
  return receptionistIndustries.find((r) => r.slug === slug);
}
