import type { GuideBlock, GuideFaq } from "@/components/guides/GuideBody";
import { guidePosts } from "@/lib/guides";

/*
 * Blog posts. Add a post by appending to `posts`. `body` is an array of
 * paragraphs (plain text) or { h2 } subheadings. Newest first.
 * Longer guides live in lib/guides.ts and can use lists, tables and FAQs.
 */
export type BlogBlock = GuideBlock;

export type BlogPost = {
  slug: string;
  title: string;
  /** Optional document title when the H1 plus brand would exceed 60 characters. */
  metaTitle?: string;
  description: string;
  /** ISO date, e.g. "2027-01-15" */
  date: string;
  related: string;
  about?: string[];
  /** Short answer shown above the post under "In short". */
  summary?: string;
  /** Extra links shown after the related service. */
  links?: { href: string; label: string }[];
  /** Questions shown on the page; also emitted as FAQPage data. */
  faq?: GuideFaq[];
  body: BlogBlock[];
};

export const posts: BlogPost[] = [
  ...guidePosts,

  {
    "slug": "scope-api-connector",
    "title": "How to scope an API connector",
    "description": "Start with one change that should travel between two systems. Decide what happens when it arrives twice.",
    "related": "/solutions/connect",
    "date": "2026-12-22",
    "summary": "To scope an API connector, start with one change that should travel between two systems and decide what happens if it arrives twice. Agree on the stable record ID, which system owns each field and what a blank value means, then replay an interrupted update in a sandbox and confirm the record changed only once.",
    "links": [
      { "href": "/services/software-integration", "label": "Custom software and systems integration" },
      { "href": "/blog/integration-handoff", "label": "Who owns an integration after launch?" },
      { "href": "/blog/technical-work-package", "label": "How a prime can define an automation work package" }
    ],
    "faq": [
      {
        "q": "What should an API connector scope define first?",
        "a": "Define one change that should travel between two systems, the stable record ID, which system owns each field and what a blank value means."
      },
      {
        "q": "How do you test duplicate updates?",
        "a": "In a sandbox, let the destination save the update, interrupt the acknowledgement and replay the same event, then check that the record changed once."
      }
    ],
    "body": [
      "Start with one change that should travel between two systems. Decide what happens when it arrives twice.",
      {
        "h2": "Write a field agreement"
      },
      "Suppose a customer changes an email address in a portal. Identify the stable customer ID, which system owns the field and whether a blank value means delete or ignore. Ask both teams to sign off on a fictional input and the expected saved record.",
      {
        "h2": "Simulate an uncertain outcome"
      },
      "In a sandbox, let the destination save the update and interrupt the acknowledgement. Replay the same event. Check that the record changed once and that support can find the attempt by a reference number. If the destination cannot recognize duplicates, reconcile the record before retrying."
    ]
  },
  {
    "slug": "agent-review",
    "title": "How to test an AI agent before it acts",
    "description": "Separate the answer an assistant suggests from the action it is allowed to take.",
    "related": "/solutions/voice-ai",
    "date": "2026-12-22",
    "summary": "Test an AI agent before it acts by separating the answer it suggests from the action it is allowed to take. Write the expected decision for routine, conflicting and urgent requests first, then disconnect a test dependency such as a calendar and confirm the request stays pending for a person instead of being confirmed.",
    "links": [
      { "href": "/services/ai-agents", "label": "AI agents and voice automation" },
      { "href": "/blog/receptionist-options", "label": "AI receptionist or answering service?" }
    ],
    "faq": [
      {
        "q": "What should be written before testing an AI agent?",
        "a": "Write the expected decision for a routine request, conflicting dates and an urgent message, including what the agent may collect, when to stop and who takes over."
      },
      {
        "q": "Why is a transcript not enough?",
        "a": "A convincing transcript alone cannot show whether an appointment was created. Check the calendar and the staff queue."
      }
    ],
    "body": [
      "Separate the answer an assistant suggests from the action it is allowed to take.",
      {
        "h2": "Write the expected decision first"
      },
      "Give the assistant a routine appointment request, two conflicting dates and an urgent message. For each case, specify what it may collect, when to stop and who takes over. Have the person who handles exceptions review the expected decisions.",
      {
        "h2": "Check the destination"
      },
      "Disconnect the test calendar. A request should remain pending and the caller should hear that a person must confirm. Check the calendar and the staff queue. A convincing transcript alone cannot show whether an appointment was created. Repeat the same tests after changes to tools or instructions."
    ]
  },
  {
    "slug": "integration-handoff",
    "title": "Who owns an integration after launch?",
    "description": "A handoff should let the receiving team diagnose a failed sync without sharing a developer account.",
    "related": "/security",
    "date": "2026-12-22",
    "summary": "After launch, the team that owns an integration should be able to diagnose a failed sync without sharing a developer account. A good handoff lists each connection and its required operations, names a credential owner, keeps secrets out of runbooks, and rehearses pausing, finding the last successful record and resuming.",
    "links": [
      { "href": "/services/software-integration", "label": "Custom software and systems integration" },
      { "href": "/blog/scope-api-connector", "label": "How to scope an API connector" },
      { "href": "/solutions", "label": "Logixyn solutions" }
    ],
    "faq": [
      {
        "q": "Who should own an integration after launch?",
        "a": "The receiving team should own it, with a named credential owner and enough documented access to diagnose a failed sync without sharing a developer account."
      },
      {
        "q": "How do you rehearse recovery?",
        "a": "Have a second person pause a test job, find the last successful record and resume from that point, then compare source and destination counts and inspect skipped records."
      }
    ],
    "body": [
      "A handoff should let the receiving team diagnose a failed sync without sharing a developer account.",
      {
        "h2": "Map access to tasks"
      },
      "List each connection and the operations it requires. A reporting job may need to read orders without changing them. Assign a credential owner, document rotation in the approved vault and test that unrelated writes are refused. Keep secrets out of runbooks.",
      {
        "h2": "Rehearse recovery"
      },
      "Have a second person pause a test job, find the last successful record and resume from that point. Compare source and destination counts and inspect skipped records. Agree on the signs that require rollback and who can authorize it."
    ]
  },
  {
    "slug": "technical-work-package",
    "title": "How a prime can define an automation work package",
    "description": "Describe an independently testable deliverable before sharing project data with a potential partner.",
    "related": "/government",
    "date": "2026-12-22",
    "summary": "A prime can define an automation work package by describing an independently testable deliverable before sharing project data with a potential partner. Set the boundary, such as synthetic submissions and a routing table in and a prototype with exception tests out, and name the reviewer and review gate before work starts.",
    "links": [
      { "href": "/blog/scope-api-connector", "label": "How to scope an API connector" },
      { "href": "/blog/integration-handoff", "label": "Who owns an integration after launch?" },
      { "href": "/services", "label": "Technology capabilities" }
    ],
    "faq": [
      {
        "q": "What belongs in an automation work package?",
        "a": "An independently testable deliverable, the inputs the prime supplies, the outputs the delivery team returns, and the review gate for recovery and handoff notes."
      },
      {
        "q": "What should preliminary outreach include?",
        "a": "Keep preliminary outreach limited to public details until the boundary, environment and data restrictions are agreed."
      }
    ],
    "body": [
      "Describe an independently testable deliverable before sharing project data with a potential partner.",
      {
        "h2": "Draw the boundary"
      },
      "For example, a prime might supply synthetic submissions and a routing table. The delivery team returns a prototype, sample outputs, setup notes and exception tests. The prime retains policy decisions and signs off on the destination for each example.",
      {
        "h2": "Define the review gate"
      },
      "Ask who supplies the environment, who reviews code and what access, location and data restrictions apply. Test an incomplete submission and a destination outage. Require a named reviewer to check recovery and handoff notes. Keep preliminary outreach limited to public details."
    ]
  }
,
  {
    "slug": "first-workflow",
    "title": "Which workflow should you automate first?",
    "description": "Compare frequency, staff time and the cost of errors before choosing a small first project.",
    "related": "/services/workflow-automation",
    "date": "2026-12-22",
    "summary": "Choose the first workflow to automate by comparing how often a task happens, how much staff time it takes and what an error would cost. Start with a repeatable step that has a clear finish and can be reversed, keep a person approving the result, and compare corrections and missed exceptions with the original process.",
    "links": [
      { "href": "/blog/nonprofit-intake", "label": "Nonprofit intake and reporting checklist" },
      { "href": "/solutions/workflow", "label": "Business process automation" },
      { "href": "/charlotte", "label": "Workflow automation in Charlotte" }
    ],
    "faq": [
      {
        "q": "Which workflow should you automate first?",
        "a": "Start with a repeatable step that has a clear finish and can be reversed, such as suggesting a label for a staff member to approve."
      },
      {
        "q": "What counts as a successful pilot?",
        "a": "Before the pilot, set a target for time saved and a limit on mistakes, then count corrections and missed exceptions with the team at the end of a week."
      }
    ],
    "body": [
      "Start with five recent requests. For each one, write down who received it, what they looked up, who approved the answer and how they knew the job was complete. Include one that went wrong. A repeatable step with a clear finish is easier to test than an entire department.",
      {
        "h2": "Count minutes you can actually recover"
      },
      "Imagine a team sorting 40 requests a week. At six minutes each, that is four hours. If a draft takes two minutes to review and ten exceptions still need six minutes each, the revised process takes two hours. That leaves two hours before maintenance, corrections and software costs. These are example numbers. Replace them with your own observations.",
      {
        "h2": "Pick a reversible step"
      },
      "Compare labeling an incoming request with issuing a refund. A wrong label can usually be corrected before anyone acts. An incorrect refund can affect a customer immediately. Start with a suggested label and let a staff member decide what happens next.",
      {
        "h2": "What counts as a successful pilot?"
      },
      "Before the pilot, set a target for time saved and a limit on mistakes. Keep the original process available. At the end of a week, count corrections and missed exceptions with the team. Stop or revise the pilot if people spend more time fixing suggestions than they save.",
      [
        "If the remaining question is ",
        { "text": "deciding between automating a workflow and hiring", "href": "/blog/workflow-automation-vs-hiring-ops-admin" },
        ", compare repeatable volume with exception volume before adding capacity."
      ]
    ]
  },
  {
    "slug": "receptionist-options",
    "title": "AI receptionist or answering service?",
    "description": "Use your call mix to decide where a scripted assistant, a person or a combination makes sense.",
    "related": "/solutions/voice-ai",
    "date": "2026-12-22",
    "summary": "Choose between an AI receptionist and an answering service by sorting your recent missed calls into published answers, appointment requests and judgment calls. Test both providers on the same calls, including a disconnected calendar and an unavailable transfer line, and compare total monthly costs, including errors and transfers.",
    "links": [
      { "href": "/services/ai-agents", "label": "AI agents and voice automation" },
      { "href": "/blog/agent-review", "label": "How to test an AI agent before it acts" }
    ],
    "faq": [
      {
        "q": "How should you compare an AI receptionist with an answering service?",
        "a": "Sort recent missed calls by what they needed, then ask both providers to demonstrate the same handoffs using fictional records."
      },
      {
        "q": "When is a mixed model useful?",
        "a": "A mixed model can route routine requests with approved answers while preserving a direct human option for complex or sensitive calls."
      }
    ],
    "body": [
      "Think of the last ten calls your team missed. Mark the ones that needed a published answer, an appointment request or a judgment call. Then mark any that touched sensitive information. This gives you a short test script for comparing providers.",
      {
        "h2": "Compare the same calls"
      },
      "A caller asking about Saturday hours needs a current source. A caller moving a booking needs an identity check and a working calendar. A caller disputing a charge needs someone who can review the account. Ask both providers to demonstrate each handoff using fictional records.",
      {
        "h2": "Test what happens after a failure"
      },
      "Disconnect a test calendar and ask for a specific slot. A good outcome is a pending request with a callback path. A confident confirmation without a calendar entry is a failed test. Next, ask for a person when the usual transfer line is unavailable.",
      {
        "h2": "Which option should you choose?"
      },
      "For repeated questions with approved answers, pilot automated intake during a limited window. For complex or emotionally sensitive calls, prioritize trained people. A mixed model can route routine requests while preserving a direct human option. Compare total monthly costs, including transfers, setup, call minutes and time spent resolving errors.",
      [
        "For appointment requests and call routing with staff confirmation, see ",
        { "text": "Logixyn Voice AI", "href": "/solutions/voice-ai" },
        "."
      ]
    ]
  },
  {
    "slug": "nonprofit-intake",
    "title": "A practical nonprofit intake and reporting checklist",
    "metaTitle": "Nonprofit intake and reporting checklist | Logixyn",
    "description": "Plan a volunteer intake pilot with consent checks, staff review and a reliable count for the board.",
    "related": "/nonprofits",
    "date": "2026-12-22",
    "summary": "A nonprofit intake and reporting checklist should separate shift requests from verified attendance, keep communication preferences separate from scheduling, and reconcile changes before totals reach the board. In the fictional pantry example, twelve requests, ten confirmations and eight full attendances produce sixteen verified volunteer hours.",
    "links": [
      { "href": "/blog/first-workflow", "label": "Which workflow should you automate first?" },
      { "href": "/solutions/workflow", "label": "Routing routine requests for approval" },
      { "href": "/charlotte", "label": "Technology solutions in Charlotte" }
    ],
    "faq": [
      {
        "q": "Why separate volunteer requests from attendance?",
        "a": "Counting submissions as hours worked would overstate the result, so record distinct statuses for requested, confirmed, attended and canceled."
      },
      {
        "q": "What should a board report use?",
        "a": "Use verified attendance after the coordinator reconciles changes, not the number of sign-up submissions."
      }
    ],
    "body": [
      "Take a fictional food pantry offering two Saturday shifts. Volunteers sign up through a form, a coordinator confirms attendance and a program manager reports hours. Counting submissions as hours worked would overstate the result. Design the workflow around what the report actually needs.",
      {
        "h2": "Separate requests from attendance"
      },
      "Record a shift identifier, a way to reach the volunteer and a status. Use distinct values for requested, confirmed, attended and canceled. Test two submissions from the same person. Staff should be able to resolve the duplicate without deleting the valid shift.",
      {
        "h2": "Keep communication choices separate"
      },
      "A volunteer asking for a shift reminder may have no interest in fundraising emails. Keep outreach choices separate, check preferences before sending and give staff a simple way to correct records. Keep sensitive beneficiary information out of the scheduling example.",
      {
        "h2": "What should the board see?"
      },
      "If twelve people request a two-hour shift, ten confirm and eight attend in full, report sixteen verified volunteer hours. Have the coordinator reconcile changes before sharing totals. Start with a single shift and compare the report against the original attendance sheet before extending the pilot.",
      {
        "h2": "Related reading"
      },
      [
        "For ",
        { "text": "volunteer hours and donor reporting for Charlotte nonprofits", "href": "/nonprofits/volunteer-intake-and-donor-reporting-charlotte" },
        ", keep verified attendance, held duplicates, and staff approval on the same records before a board packet or donor report goes out. For ",
        { "text": "deliverable sign-off gates and funder packets", "href": "/nonprofits/multi-program-grant-compliance-tracking-charlotte" },
        ", hold each grant deliverable for a named staff review before the packet is marked ready."
      ]
    ]
  }
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
