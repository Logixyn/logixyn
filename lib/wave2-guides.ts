import type { BlogPost } from "@/lib/blog";
import type { GuideFaq } from "@/components/guides/GuideBody";
import { GUIDES_PUBLISH_DATE } from "@/lib/resources";

/* Wave-2 buyer guides. FAQ arrays are the single source for visible Q&A and FAQPage data. */

const dispatchInvoiceFaq: GuideFaq[] = [
  {
    q: "How do field service contractors find completed jobs that were never billed?",
    a: "They match each completed dispatch job to a posted invoice on the same job ID. A job with no posted invoice goes to billing review. A draft invoice does not count as billed, because it has not been posted to the ledger.",
  },
  {
    q: "Should a draft invoice count as proof that a job was billed?",
    a: "No. A draft can remain unposted, be changed, or be voided. Treat the job as billed only when a posted invoice matches the job ID and the amount is inside the agreed reconciliation tolerance.",
  },
  {
    q: "What should happen when the accounting feed is unavailable?",
    a: "Hold the affected jobs for retry. Do not label them unbilled. A missing or incomplete feed is a data problem, and treating it as unbilled work fills the billing queue with false exceptions.",
  },
  {
    q: "Should reconciliation create or post invoices automatically?",
    a: "No. Reconciliation should compare records and route exceptions. A person should review the exception and approve any invoice that is created or posted.",
  },
];

const uniqueParticipantsFaq: GuideFaq[] = [
  {
    q: "What is the difference between unique participants and total attendance?",
    a: "Total attendance counts every approved visit in the period, including repeat visits by the same person. Unique participants count each person once. A nonprofit should report both, and should label which number is which.",
  },
  {
    q: "Why can't a nonprofit add each program's unique participant count?",
    a: "Because a person who uses more than one program appears in more than one program count. Adding those counts double-counts the overlap. The organization unique count is the distinct participant keys across programs.",
  },
  {
    q: "How should ambiguous name, email, or phone matches be handled?",
    a: "Place them in a human-review hold queue. Do not auto-merge rows that only share a similar name, a household email, or a household phone. A named staff member decides whether the rows are one person or two, and that decision is recorded.",
  },
  {
    q: "When is a participant report ready for the board or a funder?",
    a: "When the period is defined, the unique count is labeled as a cycle count or a lifetime count, counted rows are approved and inside the period, held matches have been reviewed, both totals are labeled, and a staff member has approved release. Until that approval, the report stays on hold.",
  },
];

const crmSchedulingFaq: GuideFaq[] = [
  {
    q: "Do we have to replace our CRM, scheduling, or accounting software to connect them?",
    a: "Usually not. A connection can keep each system in place when each record has a shared key, each field has one owning system, and failed matches go to an exception queue. Replacement is a separate decision, based on whether the current systems can support those records and review steps.",
  },
  {
    q: "What makes a sync idempotent?",
    a: "An idempotent sync uses a stable event key, such as the source system, the source record ID, and the event type. If the same event is delivered again, the second delivery does not create a duplicate record or apply the change twice.",
  },
  {
    q: "Which changes should wait for human approval?",
    a: "Changes that create an invoice, change an amount, post to the ledger, or change a customer's billable status should wait for a person. The reviewer should see the source record, the proposed change, and the current target record before approving.",
  },
  {
    q: "What should happen when a record cannot be matched?",
    a: "Place it in an exception queue with the reason, such as a missing key or more than one possible match. Do not attach it by customer name alone, and do not create a new record to force the match.",
  },
];

const portalSpreadsheetsFaq: GuideFaq[] = [
  {
    q: "When has a business outgrown spreadsheets for operations?",
    a: "When several people edit the same operational record, copies diverge, and nobody can show who changed a status or approved the work. A spreadsheet can still be appropriate for a simple list owned by one person.",
  },
  {
    q: "Should a business buy off-the-shelf SaaS or build a custom operations portal?",
    a: "Buy off-the-shelf SaaS when its workflow, statuses, and approvals already match the business. Consider a custom operations portal when those rules are specific to the business and packaged tools would leave the real process in side spreadsheets.",
  },
  {
    q: "Does a custom portal have to replace the software we already use?",
    a: "No. A portal can sit beside the CRM, scheduling, or accounting system, read the records those systems own, and hold the approvals and handoffs those systems do not model.",
  },
  {
    q: "What should a custom operations portal record?",
    a: "It should keep a stable ID for each record, a controlled status list, role-based permissions, approval decisions, exception reasons, and an audit trail of who changed which field and when.",
  },
];

export const wave2GuidePosts: BlogPost[] = [
  {
    slug: "field-service-dispatch-to-invoice-gaps",
    title: "How Field Service Contractors Catch Unbilled Work Between Dispatch and Accounting",
    metaTitle: "Catch Unbilled Field Service Work Before Invoicing | Logixyn",
    description:
      "How field service contractors match completed dispatch jobs to posted invoices, hold exceptions for billing review, and stop unbilled work.",
    related: "/services/workflow-automation",
    date: GUIDES_PUBLISH_DATE,
    links: [
      { href: "/industries/field-service-contractors", label: "Operations & Billing Systems for Charlotte Field Service Contractors" },
    ],
    about: [
      "Field service dispatch-to-invoice reconciliation",
      "Unbilled work",
      "Billing review",
    ],
    faq: dispatchInvoiceFaq,
    body: [
      "Field service contractors catch unbilled work by matching each completed dispatch job to a posted invoice on the same job ID, not to a draft. Jobs with no posted invoice go to billing review. Warranty work is excluded by policy. If the accounting feed is unavailable, the job is held for retry rather than labeled unbilled.",
      { h2: "Where the gap opens between dispatch and accounting" },
      "A job can be finished in the field and still be absent from the ledger. The usual causes are operational, not a missing feature in one product.",
      {
        ul: [
          [
            { strong: "Completion is recorded in dispatch, and billing is recorded later, by someone else." },
            " The technician closes the work order. Accounting creates or posts the invoice on a separate schedule. Nothing compares the two lists by job ID.",
          ],
          [
            { strong: "A draft invoice is treated as a billed invoice." },
            " A draft can sit unposted, be voided, or never be finished. Until the invoice is posted, the job is not billed.",
          ],
          [
            { strong: "Extra work stays in the job notes." },
            " Materials, a second trip, or an approved change can be written on the work order and never copied onto the invoice.",
          ],
          [
            { strong: "The accounting export is incomplete, and the gap is read as unbilled work." },
            " If the invoice feed fails, every completed job can look unmatched. That is a data hold, not a billing exception.",
          ],
          [
            { strong: "Warranty and no-charge jobs are chased as if they should have been invoiced." },
            " Without an exclusion rule, the review queue fills with jobs that should not be billed, and the real exceptions get ignored.",
          ],
        ],
      },
      { h2: "Match completed jobs to posted invoices" },
      "Use one stable job ID that exists on the dispatch record and on the invoice. Match on that ID. Do not match on customer name, address, or date alone. Those fields collide when the same customer has several jobs in one week.",
      "Then apply the posted-amount test. A match requires a posted invoice. An unposted draft is not a match, even when the draft amount equals the completed amount.",
      "Set a reconciliation tolerance before the first run, and write it down. A small difference caused by tax rounding can be accepted inside that tolerance. A difference outside it goes to billing review with both amounts shown. Do not let the tolerance hide a missing line item.",
      "Keep the comparison read-only against both source systems. The reconciliation step should not create an invoice, post an invoice, or change a job status.",
      { h2: "Give each outcome its own queue" },
      "One undifferentiated list of jobs without invoices produces noise. Separate the outcomes so the person reviewing billing sees only the jobs that need a billing decision.",
      {
        table: {
          headers: ["Dispatch record", "Accounting record", "Outcome", "Who acts"],
          rows: [
            ["Completed, billable", "Posted invoice, amount inside tolerance", "Cleared", "No action"],
            ["Completed, billable", "Posted invoice, amount outside tolerance", "Amount review", "Billing compares the job and the invoice"],
            ["Completed, billable", "Draft only, or no invoice", "Billing review", "Billing decides whether to invoice"],
            ["Completed, warranty or no-charge", "No posted invoice expected", "Excluded by policy", "No billing chase"],
            ["Completed, billable", "Accounting feed unavailable or incomplete", "Data hold and retry", "Whoever owns the feed restores it, then the match reruns"],
            ["Completed more than once under the same job ID", "Any", "Duplicate-source review", "Dispatch confirms which record is authoritative"],
          ],
        },
      },
      "Each queue needs a named owner, the job ID, the completed amount, the posted amount, and the reason the row was routed there. A row should leave the queue only when a person records the decision.",
      { h2: "Fictional example: four completed jobs" },
      [
        { strong: "Fictional example:" },
        " the figures below are synthetic. They are not client results.",
      ],
      {
        ul: [
          "WO-101, completed at $420, matches INV-201, posted at $420, on job ID and amount. The row is cleared.",
          "WO-102, completed at $650, has only an unposted draft, with $0 posted. The row goes to billing review. The draft is not treated as billed.",
          "WO-103 is warranty work. It is excluded by policy, so billing does not chase a $0 warranty job.",
          "WO-107 is completed, but the accounting source feed is unavailable. The row goes to a data hold and retry queue. It is not labeled unbilled.",
        ],
      },
      "In this fictional example, the billing reviewer sees WO-102 and the amount differences, not the warranty job and not the feed outage. No invoice is created or posted automatically.",
      { h2: "What to check before you rely on the match" },
      {
        ul: [
          "The job ID is present on both the dispatch record and the invoice, and it is unique within the period.",
          "Posted status is distinguished from draft status in the accounting export.",
          "Warranty, no-charge, and other non-billable job types have a written exclusion rule.",
          "The tolerance is defined, including whether tax is inside or outside the comparison.",
          "A failed or partial accounting feed routes to data hold, and the match does not run as if the feed were complete.",
          "Rerunning the same period does not duplicate queue rows. The job ID plus the period is the idempotency key for the review record.",
          "Every clearance, exclusion, and billing decision is written to an audit trail with the person, the time, and the reason.",
          "A person approves any invoice that is created or posted after review.",
        ],
      },
      { h2: "Estimate the size of the gap from your own numbers" },
      [
        "Before changing the workflow, put your own completed-job volume, ticket size, and reconciliation hours into the ",
        { text: "Unbilled Work and Admin Time Estimator", href: "/tools/ops-leak-estimator" },
        ". The result is an illustration from the numbers you enter. It is not a measured loss and not a forecast.",
      ],
      [
        "For the worksheet that records completed jobs against invoices, see the ",
        { text: "Job-to-Invoice Reconciliation Worksheet", href: "/resources/job-to-invoice-reconciliation" },
        ". If the earlier handoff, from inspection to estimate, is the break you are trying to close, see ",
        { text: "inspection-to-estimate workflow", href: "/blog/inspection-to-estimate-workflow" },
        ". Teams that want the matching and review steps built around the dispatch and accounting systems they already use can start from ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        ".",
      ],
      { h2: "Related pages" },
      [
        "When the next step is connecting those systems rather than matching them by hand, see ",
        { text: "how dispatch records map to QuickBooks invoices", href: "/blog/quickbooks-field-service-integration-charlotte" },
        ". For the work that happens before dispatch is complete, see ",
        { text: "multi-crew intake and scheduling automation in Charlotte", href: "/blog/charlotte-service-business-intake-and-scheduling-automation" },
        ".",
      ],
      { h2: "Discuss Your Project" },
      [
        "If completed jobs and posted invoices are reconciled by hand, or not reconciled at all, we can look at the handoff with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: dispatchInvoiceFaq },
    ],
  },
  {
    slug: "nonprofit-grant-reporting-unique-participants",
    title: "Unique Participants vs. Total Attendance: Clean Nonprofit Grant & Board Reporting Without Double-Counting",
    metaTitle: "Unique Participants vs. Attendance for Nonprofits | Logixyn",
    description:
      "How Charlotte and NC nonprofits separate unique participants from attendance, hold ambiguous matches for review, and prepare board and grant reports.",
    related: "/nonprofits",
    date: GUIDES_PUBLISH_DATE,
    links: [
      { href: "/nonprofits/grant-and-impact-reporting", label: "Charlotte Nonprofit Intake, Grant & Board Impact Reporting Systems" },
    ],
    about: ["Nonprofit grant reporting", "Unique participants", "Program attendance"],
    faq: uniqueParticipantsFaq,
    body: [
      "Unique participants count each person once. Total attendance counts every approved visit, including repeats. Charlotte and North Carolina nonprofits should report both, and should not add program unique counts, because people in more than one program are counted twice. Match on a canonical participant key, and hold ambiguous name, email, or phone matches for staff review before release.",
      { h2: "Staff hours disappear in the week before the packet is due" },
      "For a Charlotte or North Carolina nonprofit, the expensive part of grant and board reporting is often not the narrative. It is the manual deduplication that program managers and admin staff repeat before every board meeting and every grant cycle.",
      'Rosters arrive from sign-in sheets, program spreadsheets, and follow-up lists. Someone compares names by eye, decides whether "J. Lee" and "Jordan Lee" are the same person, removes rows that look repeated, and rebuilds a total the executive director can defend. That work is careful, and it is also repeated. The hours come out of program delivery and out of the time a board treasurer needs to review the numbers, not out of a spare reporting team.',
      "The goal of a cleaner count is to give those hours back to staff, and to give the board and the funder a denominator that can be traced to the rows behind it. It is not to replace the program manager's judgment on a doubtful match.",
      { h2: "Two different questions, two different counts" },
      "Boards and funders often ask both questions, and the answers are not interchangeable.",
      {
        ul: [
          [
            { strong: "Total attendance" },
            " answers how many approved visits happened in the period. One person who attends four times contributes four attendances.",
          ],
          [
            { strong: "Unique participants" },
            " answers how many distinct people were served. That same person contributes one.",
          ],
        ],
      },
      'A further distinction matters when a grant asks for people served "to date" and the board asks for people served "this quarter."',
      {
        ul: [
          [
            { strong: "Program-cycle unique count" },
            " is the distinct people served inside the stated reporting period, such as a quarter, a grant year, or a program cycle.",
          ],
          [
            { strong: "Lifetime unique count" },
            " is the distinct people served across all periods the organization chooses to include. A person counted in an earlier cycle is not a new unique person in a later lifetime total.",
          ],
        ],
      },
      "Do not present a lifetime unique count as a cycle count, or a cycle count as a lifetime count. Label the period on the number itself.",
      "A program can report both attendance and unique participants correctly and still produce a wrong organization total if the program unique counts are added together. People who use more than one program are in more than one program count.",
      { h2: "Where double-counting enters the packet" },
      {
        ul: [
          [
            { strong: "Program rosters are added." },
            " Food access shows its unique count. Career support shows its unique count. The organization total is the sum, and the overlap is counted twice.",
          ],
          [
            { strong: "The same visit is entered twice." },
            " A sign-in sheet and a later spreadsheet entry can record one attendance as two rows. If the rows are exact replays, both can survive into the total.",
          ],
          [
            { strong: "Visits outside the reporting period are included." },
            " A late entry from the prior month, or an early entry from the next month, changes both attendance and the cycle unique count.",
          ],
          [
            { strong: "The participant key is unstable." },
            " If one program records a name and another records a nickname, or if the identifier is missing, the same person looks like two people, or two people are merged into one.",
          ],
          [
            { strong: "Ambiguous matches are merged automatically." },
            " A shared phone number, a shared household email, or a similar name is treated as proof that two rows are one person. Silent auto-merges are hard to unwind and hard to explain to a reviewer.",
          ],
          [
            { strong: "The report is released before anyone reviews the exceptions." },
            " Duplicate candidates, missing identifiers, and out-of-period rows need a staff decision. A total calculated over unresolved rows is not ready for a board packet or a grant report.",
          ],
        ],
      },
      { h2: "Canonical keys, and a hold queue for ambiguous matches" },
      "Assign each participant a canonical participant key that every program uses. Prefer an identifier the organization controls over a name alone. Store the source name, email, and phone beside that key, but do not treat any one of those fields as the key.",
      "Use the key to decide exact matches. If two approved rows carry the same canonical key, they are the same person. If a row has no key, send it to review. Do not guess the match from a similar name.",
      "Send a row to a human-review hold queue when the match is plausible but not exact:",
      {
        ul: [
          "Similar names with different or missing keys.",
          "The same email on two different names, which can be a shared household address.",
          "The same phone number on two different names, which can be a shared household phone.",
          "A missing name, email, phone, or key.",
          "Two keys that staff previously marked as possibly the same person.",
        ],
      },
      "Do not auto-merge those rows. Leave both records intact, show the fields that caused the hold, and let a named staff member decide whether they are one person or two. Record the decision, the person, and the time. Until that decision is recorded, the held rows stay out of the released unique count, or the report states that held rows are unresolved. Either rule is acceptable if it is written down and applied the same way each cycle. Silent inclusion and silent exclusion are not.",
      "Count an attendance only when it is approved, inside the reporting period, and not an exact replay of a row already counted. Keep excluded rows visible, with the reason, so a reviewer can see what was left out.",
      "For the organization unique count in a cycle, take the distinct canonical keys across all programs in that period. Do not add the program unique counts. The overlap is the set of keys that appear in more than one program, and it is subtracted once, not once per extra visit.",
      {
        table: {
          headers: ["Question", "Count this", "Do not do this"],
          rows: [
            [
              "How many approved visits happened?",
              "Approved attendances in the period, after exact replays are removed",
              "Count raw sign-in rows, including duplicates and out-of-period entries",
            ],
            [
              "How many people did one program serve this cycle?",
              "Distinct canonical keys in that program, inside the cycle",
              "Treat repeat visits as additional people",
            ],
            [
              "How many people did the organization serve this cycle?",
              "Distinct canonical keys across programs, inside the cycle",
              "Add each program's unique count",
            ],
            [
              "How many people has the organization served over its lifetime?",
              "Distinct canonical keys across the included history, labeled as lifetime",
              "Report a lifetime count as if it were the current cycle",
            ],
            [
              "What still needs a decision?",
              "Ambiguous name, email, or phone matches, missing keys, and dates outside the period",
              "Auto-merge the doubtful rows, or drop them silently",
            ],
          ],
        },
      },
      { h2: "Board and grant readiness" },
      "An audit-ready denominator is a count whose definition, period, and exclusions can be shown to a reviewer. Charlotte and North Carolina foundations, county and state grantors, and board finance or program committees may ask for different cuts of the same records. The records can support those cuts only if the definitions stay stable.",
      "Before a packet goes out, the executive director, program manager, or board treasurer should be able to answer:",
      {
        ul: [
          "Which number is attendance, and which number is unique participants?",
          "Is the unique count for this program cycle, or for the lifetime of the program?",
          "What is the start and end of the period?",
          "How many exact replays were excluded, and where is that log?",
          "How many rows are still in the human-review hold queue?",
          "Was the organization unique count built from distinct keys across programs, rather than by adding program totals?",
          "Who approved release, and when?",
        ],
      },
      "If any of those answers is missing, the packet is not ready, even if the spreadsheet total looks finished.",
      { h2: "Fictional example: one reporting period across two programs" },
      [
        { strong: "Fictional example:" },
        " the November figures below are synthetic nonprofit lab data. They are not a client result.",
      ],
      {
        ul: [
          "Food Access recorded 6 approved attendances across 5 unique participants.",
          "Career Support recorded 5 approved attendances across 5 unique participants.",
          "3 participants attended both programs. The organization unique count for that cycle is 5 + 5 - 3 = 7, across 11 approved attendances.",
          "Adding the program unique counts would report 10 unique people. That total double-counts the 3 people who used both programs.",
          "In the same fictional period, 2 exact duplicate replays were excluded, 2 out-of-period entries were separated, and 10 exception rows were flagged for staff inspection.",
          "The report stayed on hold until program staff reviewed it and approved release.",
        ],
      },
      "The useful board statement is both numbers: 11 approved attendances and 7 unique participants for that cycle, with the exclusions and the review status stated beside them. A lifetime unique count, if the board asks for one, is a separate labeled figure.",
      { h2: "Checklist before a grant report or board packet" },
      {
        checklist: [
          "The reporting period start and end are written on the report, and every counted row falls inside them.",
          "The unique count is labeled as a program-cycle count or a lifetime count.",
          "Every counted attendance is approved.",
          "Exact replays are excluded and retained in a review log.",
          "Each counted participant has a canonical key used by every program.",
          "Ambiguous name, email, or phone matches are in a human-review hold queue, not auto-merged.",
          "The hold queue has a named reviewer, and each decision is recorded.",
          "Program unique counts are shown separately from the organization unique count.",
          "The organization unique count is the distinct keys across programs, not the sum of program unique counts.",
          "Total attendance and unique participants are both labeled, so a reader cannot mistake one for the other.",
          "The report remains on hold until a staff member approves release, and that approval is recorded.",
        ],
      },
      { h2: "Related pages" },
      [
        "Nonprofit operations context is on ",
        { text: "nonprofits", href: "/nonprofits" },
        ". For intake, volunteer shifts, and keeping one owner on each request, see ",
        { text: "nonprofit intake", href: "/blog/nonprofit-intake" },
        ". For ",
        { text: "volunteer intake and board-ready reporting for Charlotte nonprofits", href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte" },
        ", see how verified hours and donor totals stay tied to the same records. For ",
        { text: "multi-program grant compliance tracking for Charlotte nonprofits", href: "/nonprofits/multi-program-grant-compliance-tracking-charlotte" },
        ", keep funder calendars, restricted funds, and sign-off gates on the same records. If the staff hours spent reconciling these spreadsheets are what you want to size from your own inputs, the ",
        { text: "Unbilled Work and Admin Time Estimator", href: "/tools/ops-leak-estimator" },
        " turns entered volumes and hours into illustrative figures. Those figures are not a measured result.",
      ],
      { h2: "Discuss Your Project" },
      [
        "If program managers and admin staff still deduplicate attendance spreadsheets by hand before every board packet or grant report, we can look at the reporting path with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: uniqueParticipantsFaq },
    ],
  },
  {
    slug: "connecting-crm-scheduling-accounting-without-reentry",
    title: "How to Connect CRM, Scheduling, and Accounting Without Ripping Out Your Existing Software",
    metaTitle: "Connect CRM, Scheduling and Accounting | Logixyn",
    description:
      "How to connect CRM, scheduling, and accounting with shared keys, idempotent syncs, and a human approval gate, without replacing the software you use.",
    related: "/services/software-integration",
    date: GUIDES_PUBLISH_DATE,
    about: [
      "CRM scheduling and accounting integration",
      "Idempotent sync",
      "Software integration",
    ],
    faq: crmSchedulingFaq,
    body: [
      "CRM, scheduling, and accounting can be connected without replacing them. Give each customer, job, and invoice a shared key, let each system keep the fields it already owns, and make every sync idempotent so a retry cannot create a duplicate. Records that fail a match wait in an exception queue, and a person approves billing changes before they are written.",
      { h2: "Re-entry is usually a missing handoff, not a missing platform" },
      "CRM, scheduling, and accounting can each be working and still force the same customer, job, or invoice to be typed again. The break is the handoff between them.",
      {
        ul: [
          [
            { strong: "Each system has its own identifier." },
            " The CRM stores a contact ID, scheduling stores a job ID, and accounting stores a customer and invoice ID. If nothing maps those IDs, a person copies the record.",
          ],
          [
            { strong: "Two systems both edit the same field." },
            " If scheduling and the CRM can both change a phone number or a job status, the later write wins, and nobody can say which value is authoritative.",
          ],
          [
            { strong: "A retry creates a second record." },
            " A sync that times out and runs again can create a duplicate customer or a duplicate invoice if the write is not idempotent.",
          ],
          [
            { strong: "Failed matches are invisible." },
            " A record that cannot be matched is skipped, or it is written anyway under a new ID. Either way, the duplicate or the gap shows up later, in billing or in a customer complaint.",
          ],
          [
            { strong: "Status changes that affect money move without review." },
            " A completed job can update billing, or a cancelled appointment can leave an invoice open, if the sync writes financial fields with no approval gate.",
          ],
        ],
      },
      "Replacing all three systems does not remove these rules. A replacement still needs a shared key, a field owner, idempotent writes, an exception queue, and a review step for changes that affect billing.",
      { h2: "Decide which system owns each field" },
      "Write the ownership table before any connector is built. One system is the source of truth for a field. The others may display that field. They should not overwrite it.",
      {
        table: {
          headers: ["Record or field", "Typical owner", "Other systems may", "Do not allow"],
          rows: [
            [
              "Customer identity and contact details",
              "CRM",
              "Read the current values",
              "Scheduling or accounting to overwrite the CRM contact",
            ],
            [
              "Appointment time and assigned crew",
              "Scheduling",
              "Read the schedule",
              "The CRM to move an appointment by editing a copied field",
            ],
            [
              "Job completion status",
              "Scheduling or the field system",
              "Notify billing that the job is ready for review",
              "Accounting to mark the field job complete",
            ],
            [
              "Invoice amount, posted status, and payment",
              "Accounting",
              "Read posted status for reporting",
              "CRM or scheduling to post or change an invoice",
            ],
            [
              "Shared customer or job key",
              "The mapping table",
              "Store the foreign IDs beside the shared key",
              "A new key created because a name matched",
            ],
          ],
        },
      },
      "The owner can differ by business. The rule that matters is that each field has one owner, and the integration writes in that direction only.",
      { h2: "Make the sync safe to retry" },
      "Give the sync an idempotency key, such as the source system, the source record ID, and the event type. If the same event arrives twice, the second arrival updates nothing and creates nothing.",
      "Match on the shared key or on the stored foreign ID. Do not match on customer name alone. If the key is missing, or if more than one target record matches, stop and place the row in the exception queue.",
      "Validate before writing. Required fields, allowed status values, and the reporting period should be checked first. A failed validation is an exception, not a partial write.",
      "Record every attempted write: source ID, target ID, fields changed, result, and time. That audit trail is what lets an operator explain a duplicate, a skipped update, or a billing change.",
      { h2: "Keep a person on billing and customer-status changes" },
      "Automated steps can copy an approved, non-financial update, such as a confirmed appointment time, when the ownership rule allows it. Changes that create an invoice, change an amount, post to the ledger, or change a customer's billable status should wait for a person.",
      "The approval gate should show the source record, the proposed change, and the current target record. Approval writes once, using the same idempotency key, so a double click cannot post twice. Rejection leaves the target unchanged and records the reason.",
      { h2: "Fictional example: one customer moving from CRM to schedule to invoice" },
      [
        { strong: "Fictional example:" },
        " the records below are synthetic. They are not a client result.",
      ],
      {
        ul: [
          "The CRM creates customer C-204. The mapping table stores C-204 as the shared customer key.",
          "Scheduling books job J-880 for C-204. The sync finds C-204 and attaches J-880. It does not create a second customer.",
          "The same scheduling event is delivered again after a timeout. The idempotency key matches the first delivery, so no second job is created.",
          "J-880 is marked complete. The proposed billing update waits in the approval queue. Accounting is not updated until a person approves it.",
          "A second job arrives with no customer key and a customer name that matches two CRM records. It goes to the exception queue. It is not attached by name.",
        ],
      },
      "In this fictional example, the office re-enters nothing for the matched records, the retry does not duplicate the job, and the billing change stays under human approval.",
      { h2: "Implementation checklist" },
      {
        checklist: [
          "List the CRM, scheduling, and accounting systems, and the records that currently get re-typed.",
          "Choose the shared key for customers, jobs, and invoices, and store the foreign IDs in one mapping table.",
          "Write the field-ownership table, including who may read and who may write.",
          "Define the idempotency key for each event, and test a deliberate retry.",
          "Define the exception reasons: missing key, multiple matches, failed validation, and target unavailable.",
          "Name the owner of the exception queue.",
          "List the changes that require approval before they are written, including invoice creation, amount changes, posting, and billable-status changes.",
          "Keep an audit trail of attempts, approvals, rejections, and retries.",
          "Run the connection beside the current process until the agreed checks pass. Do not turn off the existing path on the first successful sync.",
        ],
      },
      { h2: "Related pages" },
      [
        "For the integration capability, see ",
        { text: "software integration", href: "/services/software-integration" },
        ". For how a handoff between systems should be specified, see ",
        { text: "integration handoff", href: "/blog/integration-handoff" },
        " and ",
        { text: "how to scope an API connector", href: "/blog/scope-api-connector" },
        ". For a field-service example of the same keys and retry rules, see ",
        { text: "dispatch-to-QuickBooks mapping and retry rules", href: "/blog/quickbooks-field-service-integration-charlotte" },
        ". If re-entry and reconciliation time are what you want to size, enter your own volumes in the ",
        { text: "Unbilled Work and Admin Time Estimator", href: "/tools/ops-leak-estimator" },
        ". The output is illustrative and depends only on those inputs.",
      ],
      { h2: "Discuss Your Project" },
      [
        "If the same customer, job, or invoice is typed into more than one system, we can look at the handoff with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: crmSchedulingFaq },
    ],
  },
  {
    slug: "custom-internal-portal-vs-spreadsheets",
    title: "When Charlotte Businesses Outgrow Spreadsheets: Custom Operations Portals vs. Off-the-Shelf SaaS",
    metaTitle: "Custom Operations Portals vs. Spreadsheets | Logixyn",
    description:
      "When a Charlotte business should keep spreadsheets, buy off-the-shelf SaaS, or build a custom operations portal with approvals and an audit trail.",
    related: "/services",
    date: GUIDES_PUBLISH_DATE,
    about: ["Custom operations portals", "Spreadsheets", "Off-the-shelf SaaS"],
    faq: portalSpreadsheetsFaq,
    body: [
      "A Charlotte business has outgrown spreadsheets when several people edit the same operational record, copies diverge, and nobody can show who changed a status or why. Off-the-shelf SaaS fits when its workflow already matches the business. A custom operations portal fits when approvals, handoffs, and the audit trail are specific to that business.",
      { h2: "The spreadsheet is still the right tool for some work" },
      "A spreadsheet is appropriate when one owner maintains a list, the rules are simple, and a wrong edit is easy to see and reverse. It becomes the operating system by accident: intake, scheduling, approvals, and status all live in copies of the same file, and the copies stop agreeing.",
      "Signs the spreadsheet is carrying work it cannot control:",
      {
        ul: [
          "Several people edit the same records, and the current version is whichever file was saved last.",
          'Status is a typed word, so "done", "complete", and "closed" mean different things to different people.',
          "An approval is a highlighted cell or an email, and the file does not record who approved what.",
          "A customer, job, or case has no stable ID, so related rows are matched by name.",
          "Month-end reporting means copying tabs together and reconciling differences by hand.",
          "Access is all or nothing. Someone who should update one status can also change historical rows.",
        ],
      },
      { h2: "What off-the-shelf SaaS does well" },
      "Packaged software is the better buy when the workflow it assumes is the workflow you run. It usually brings user accounts, standard statuses, permissions, and a vendor-maintained product. The cost of forcing a different process into it shows up as side spreadsheets, duplicate entry, and approvals handled outside the tool.",
      "Use SaaS when:",
      {
        ul: [
          "The standard record, status list, and approval path match how the work actually moves.",
          "The exceptions are rare and can be handled inside the product.",
          "The team can adopt the product's process without keeping a parallel spreadsheet as the real record.",
          "The reports the business needs are reports the product already produces.",
        ],
      },
      { h2: "When a custom operations portal is justified" },
      "A custom operations portal is a private application for the people who run the work. It is justified when the business needs its own record structure, its own approval gates, and an audit trail, and when packaged tools would still leave the real process in spreadsheets.",
      "It is not justified merely because a spreadsheet is inconvenient. If a packaged product fits, buying it is usually the smaller commitment. Custom work fits when the mismatch is structural: the statuses, the handoffs, or the approval rules are specific to the business, and they have to be enforced rather than remembered.",
      {
        table: {
          headers: ["Situation", "Prefer", "Reason"],
          rows: [
            ["One owner, simple list, easy to correct", "Spreadsheet", "The control problem has not appeared"],
            ["Standard workflow, and the team can adopt it", "Off-the-shelf SaaS", "The product already enforces the process"],
            [
              "Several editors, diverging copies, no reliable history",
              "Move off the shared spreadsheet",
              "The current file cannot show who changed a record",
            ],
            [
              "Approvals, handoffs, or statuses are specific to the business",
              "Custom operations portal",
              "The rules need to be enforced in the record, not kept in email",
            ],
            [
              "Packaged tool is in use, but the real status lives in a side spreadsheet",
              "Connect or extend, before replacing",
              "The gap may be a handoff, not a missing platform",
            ],
          ],
        },
      },
      "A portal does not have to replace every existing system. It can sit beside the CRM, scheduling tool, or accounting system, read the records those systems own, and hold the workflow those systems do not model. That is a design choice to make before building.",
      { h2: "What the portal has to enforce" },
      {
        ul: [
          "A stable ID for each customer, job, case, or request.",
          "A controlled status list, so a record cannot be saved with an undefined status.",
          "Role-based permissions, so a person can change only the fields their role owns.",
          "A human approval gate where a status change commits money, a customer promise, or a compliance record.",
          "An exception queue for records that fail validation, arrive without a key, or conflict with another record.",
          "An audit trail of who changed which field, from what value to what value, and when.",
          "Idempotent saves for retries and double submissions, so one action does not create two records.",
        ],
      },
      { h2: "Fictional example: one operations list, three paths" },
      [
        { strong: "Fictional example:" },
        " the counts below are synthetic. They are not a client result.",
      ],
      "A service coordinator keeps a shared spreadsheet of 40 open jobs. Three people edit it. At the Friday review, two copies disagree on 6 job statuses, and 2 jobs have no recorded approver. The spreadsheet still works as a list. It no longer works as the record of who approved the work.",
      "If an off-the-shelf product already uses those statuses and records the approver, that product is the candidate. If the approval depends on a rule the product cannot represent, and the side spreadsheet would remain, a custom portal that stores the job ID, the allowed statuses, the approver, and the audit trail is the candidate. The 6 disagreements and 2 missing approvers are the fictional symptoms to design against. They are not a measured result.",
      [
        "After that build-versus-buy decision, the next step is ",
        { text: "migrating an Excel or Access tracker into a custom portal", href: "/blog/replacing-legacy-access-and-excel-ops-trackers" },
        ": inventory the current tracker, normalize the records, validate each row, and run both systems in parallel until a named owner signs off.",
      ],
      { h2: "Checklist before you commission a build" },
      {
        checklist: [
          "Name the record the business cannot currently trust, and who edits it.",
          "Write the statuses and the approvals that must be enforced.",
          "Check whether an off-the-shelf product already enforces them.",
          "List the systems that should remain the owner of customer, schedule, or accounting data.",
          "Define the exception queue and the person who owns it.",
          "Define what the audit trail must show.",
          "Agree the checks that must pass before the spreadsheet stops being the working record.",
          "Keep the spreadsheet available until those checks pass.",
        ],
      },
      { h2: "Related pages" },
      [
        "Logixyn capabilities, including custom software, are described on ",
        { text: "services", href: "/services" },
        ". For public pages and authenticated access, see ",
        { text: "Websites, portals and digital experiences", href: "/services/websites" },
        ". Local context for Charlotte businesses is on ",
        { text: "Charlotte", href: "/charlotte" },
        ". If the issue is connecting systems you already use, rather than replacing the spreadsheet with a new portal, see ",
        { text: "software integration", href: "/services/software-integration" },
        ". To size admin time from your own inputs, use the ",
        { text: "Unbilled Work and Admin Time Estimator", href: "/tools/ops-leak-estimator" },
        ". The figures it returns are illustrative.",
      ],
      { h2: "Discuss Your Project" },
      [
        "If a shared spreadsheet has become the operating record and the copies no longer agree, we can look at the workflow with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: portalSpreadsheetsFaq },
    ],
  },
];
