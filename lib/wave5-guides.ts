import type { BlogPost } from "@/lib/blog";
import type { GuideFaq } from "@/components/guides/GuideBody";

/* Wave-5 buyer guides. FAQ arrays are the single source for visible Q&A and FAQPage data. */

const WAVE5_PUBLISH_DATE = "2026-12-25";

const estimatorLink = {
  text: "Unbilled Work and Admin Time Estimator",
  href: "/tools/ops-leak-estimator",
};

const accessExcelFaq: GuideFaq[] = [
  {
    q: "How do you migrate a multi-tab Excel workbook or legacy Access tracker to a custom internal portal?",
    a: "Inventory the sheets, queries, and rules, normalize repeated facts into linked tables with stable IDs, validate each source row, and run the old tracker and the portal in parallel until counts and sampled fields match. A named owner signs off before the portal becomes the system of record.",
  },
  {
    q: "What does schema normalization mean in this migration?",
    a: "Schema normalization means storing each fact once, in a table built for that fact, and linking related records by a stable ID. Repeated customer names, status phrases, and owner initials become linked records instead of copied columns.",
  },
  {
    q: "What happens to rows that fail validation?",
    a: "Rows that fail validation go to a review queue. A named person accepts, corrects, or excludes each held row, and the decision is logged. The load does not guess a missing ID, status, or date.",
  },
  {
    q: "How long should the old tracker and the portal run in parallel?",
    a: "Run them in parallel for a defined period long enough to compare record counts by status, open and closed records, and a sample of field values. Cut over only after differences are resolved or explicitly accepted by the named owner.",
  },
  {
    q: "How is this different from deciding whether to build a portal or buy software?",
    a: "The build-versus-buy decision asks whether a custom portal or an off-the-shelf product fits the operation. This migration starts after that decision and covers how records move, how they are validated, who can edit them, and when the old tracker becomes read-only.",
  },
];

const intakeSchedulingFaq: GuideFaq[] = [
  {
    q: "How can a Charlotte service business automate intake and scheduling without losing dispatch control?",
    a: "Capture each lead once, qualify the job with structured questions, and use crew and zone rules to propose a slot. A dispatcher approves, changes, or holds the proposal, and customer status updates are sent only from the approved schedule.",
  },
  {
    q: "What should a structured intake record capture?",
    a: "It should capture the customer and contact method, the service address and zone, the requested service, the preferred timing, and the source of the request. A duplicate message about the same request should link to the existing intake record.",
  },
  {
    q: "What happens when a job cannot be qualified automatically?",
    a: "If a required detail is missing, the lead stays open and the customer is asked for it. If the job is unusual, urgent in a way the rules do not cover, or outside the service area, it goes to the dispatcher or estimator.",
  },
  {
    q: "Do scheduling rules confirm the appointment?",
    a: "No. Zone, skill, capacity, travel, and priority rules propose a crew and a time slot. The dispatcher approves the proposal, assigns a different crew, changes the slot, or holds the job.",
  },
  {
    q: "When should a customer receive a scheduled status update?",
    a: "A customer should receive a scheduled status update after the dispatcher approves the assignment or approves a changed crew or slot. A proposal that is still waiting for review should not be described as scheduled.",
  },
];

export const wave5GuidePosts: BlogPost[] = [
  {
    slug: "replacing-legacy-access-and-excel-ops-trackers",
    title: "Replacing Legacy Access and Excel Ops Trackers with a Custom Internal Portal",
    metaTitle: "Replacing Excel and Access Ops Trackers | Logixyn",
    description:
      "Move a fragile Excel or legacy Access tracker to a custom internal portal with normalized tables, validation, permissions, and a parallel-run cutover.",
    related: "/services/software-integration",
    date: WAVE5_PUBLISH_DATE,
    about: [
      "Legacy Excel and Access tracker migration",
      "Custom internal web portal",
      "Parallel-run cutover",
    ],
    faq: accessExcelFaq,
    body: [
      "A fragile multi-tab Excel workbook or legacy Access tracker can move to a custom internal web portal by normalizing shared tables, validating each record, and running both systems in parallel until the counts match. Role-based permissions decide who can edit, approve, or view, and a person signs off before cutover.",
      { h2: "When should a team migrate an Excel or Access operations tracker?" },
      [
        "A migration is the controlled move of operational records from a multi-tab Excel workbook or a legacy Microsoft Access database into a custom internal web portal. The work is the data model, the validation rules, the permissions, and the cutover. The decision to build a portal rather than buy off-the-shelf software is a separate question, covered in ",
        { text: "custom operations portals vs. off-the-shelf SaaS", href: "/blog/custom-internal-portal-vs-spreadsheets" },
        ". This page starts after that decision.",
      ],
      "Teams usually reach this point when formulas break across tabs, one person is the only one who understands a query, or two copies of the same tracker disagree. The portal should become the system of record only after the migrated records match the source.",
      { h2: "Inventory tabs, queries, and hidden rules" },
      "Before any record moves, list what the current tracker actually does.",
      {
        ul: [
          "Each sheet or Access table, and what one row represents.",
          "Lookup lists stored on side tabs, including status values and owner names.",
          "Formulas, validation rules, and macros that change a value.",
          "Queries or saved filters that staff use to prepare a weekly list.",
          "Columns that mean different things on different tabs.",
          "Files or folders linked from a row, if the tracker points at attachments.",
        ],
      },
      "Mark rules that live only in one person's habits. If a status is set by color rather than by a stored value, write the color rule down before migration. An unwritten rule becomes a mismatch during the parallel run.",
      { h2: "Normalize the schema" },
      "Schema normalization means storing each fact once, in a table built for that fact, and linking related records by a stable ID.",
      {
        table: {
          headers: ["Source pattern", "Portal table", "Link"],
          rows: [
            ["Customer or site repeated on many job rows", "Customers or sites", "Stable customer ID"],
            ["Job, work order, or case", "Jobs", "Job ID, linked to customer ID"],
            ["Status typed as free text", "Status list", "Status code, not a typed phrase"],
            ["Owner initials that vary by tab", "People", "Person ID"],
            ["Notes spread across columns", "Notes", "Note ID, linked to job ID, with author and date"],
          ],
        },
      },
      "Do not copy every spreadsheet column into one wide portal table. Repeated customer names, repeated addresses, and status phrases that differ by a space should become linked records. Keep the original source value beside the normalized value until validation is finished, so a reviewer can see what changed.",
      { h2: "Validate records before they load" },
      "Validation checks each source row against written rules before it is accepted into the portal.",
      {
        table: {
          headers: ["Check", "Accept when", "Hold when"],
          rows: [
            [
              "Required ID",
              "The row has a stable ID, or one can be assigned from a documented rule",
              "The row has no ID and no rule for assigning one",
            ],
            ["Required fields", "Customer, status, and date fields are present", "A required field is blank"],
            ["Status value", "The status matches the approved list", "The status is free text outside the list"],
            ["Date", "The date parses and falls in a plausible range", "The date is text, blank, or impossible"],
            [
              "Duplicate",
              "The stable ID is unique",
              "Two rows share an ID, or look like the same record without a shared ID",
            ],
          ],
        },
      },
      "Held rows go to a review queue. A named person accepts, corrects, or excludes each held row, and the decision is logged. The load does not guess.",
      { h2: "Set role-based permissions" },
      "Role-based permissions decide what each person can do in the portal. A typical operations portal uses a small set of roles.",
      {
        table: {
          headers: ["Role", "Can view", "Can edit", "Can approve"],
          rows: [
            ["Viewer", "Assigned records", "No", "No"],
            ["Editor", "Assigned records", "Draft fields", "No"],
            ["Approver", "Assigned records", "Review notes", "Yes, for records in their scope"],
            ["Administrator", "Configuration and user roles", "Configuration", "Permission changes, with a log"],
          ],
        },
      },
      "Permissions should follow the work, not the old file share. If everyone could edit the workbook because it sat in a shared folder, the portal does not need to repeat that. Logixyn LLC (logixyn.com) sets these roles with the people who own the process, and records permission changes.",
      [
        "For connecting the portal to systems that stay in place, see ",
        { text: "software integration", href: "/services/software-integration" },
        ". For the public site and authenticated portal split, see ",
        { text: "Websites, portals and digital experiences", href: "/services/websites" },
        ". For the steps around the tracker that can be automated after the records are stable, see ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        ".",
      ],
      { h2: "Run the old tracker and the portal in parallel" },
      "A parallel run means staff keep entering or updating records in the old tracker while the same records are loaded or entered in the portal, for a defined period. The point is to compare counts and field values before the old file stops being the system of record.",
      "Compare, for each day or week of the parallel run:",
      {
        ul: [
          "Record counts by status.",
          "Open records and closed records.",
          "A sample of field values, including customer, owner, date, and amount where amounts exist.",
          "Held rows still waiting for review.",
          "Permission failures, such as an editor who could not save a draft.",
        ],
      },
      "Differences are listed and resolved. A difference is not closed by editing the portal until someone confirms which value is correct.",
      { h2: "Cut over only after a named owner signs off" },
      "Cutover is the moment the portal becomes the system of record and the old tracker becomes read-only. A named owner signs off only when the parallel-run differences are resolved or explicitly accepted, held rows are cleared or listed, and roles have been tested by the people who will use them.",
      "After cutover, keep the old workbook or Access file as a read-only archive for an agreed period. Do not delete it on the cutover day.",
      { h2: "Fictional example: one tracker with three tabs" },
      [
        { strong: "Fictional example:" },
        " A legacy tracker has 3 tabs and 1,200 job rows. During inventory, 80 rows have a blank status, and 25 rows share a job ID with another row. Validation accepts 1,095 rows and holds 105 rows. Review accepts 90 of the held rows after correction and excludes 15 duplicate rows. The portal then holds 1,185 accepted rows. In a two-week parallel run, status counts match on 9 of 10 business days. The one mismatch is 4 jobs marked closed in the workbook and still open in the portal. After the owner confirms the workbook was correct, those 4 jobs are closed in the portal. The owner signs off, and the workbook becomes read-only. These figures are illustrative only. They are not a customer result.",
      ],
      { h2: "Migration checklist" },
      {
        ol: [
          "Inventory sheets, tables, queries, formulas, and unwritten rules.",
          "Define stable IDs for customers, jobs, people, and statuses.",
          "Normalize repeated facts into linked tables.",
          "Write validation rules and send failed rows to a review queue.",
          "Define viewer, editor, approver, and administrator permissions.",
          "Run the old tracker and the portal in parallel for a defined period.",
          "Reconcile count and field differences before cutover.",
          "Have a named owner sign off, then keep the old file read-only.",
        ],
      },
      [
        "To estimate the staff time spent reconciling tracker copies by hand, from your own figures, use the ",
        estimatorLink,
        ". Its result is an illustration from the numbers entered, not a measured result. Charlotte teams planning this migration can also see ",
        { text: "technology solutions in Charlotte", href: "/charlotte" },
        ".",
      ],
      { h2: "Discuss Your Project" },
      [
        "If an Excel workbook or Access tracker is hard to trust, and the next step is a controlled move into a portal, we can look at the migration with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: accessExcelFaq },
    ],
  },
  {
    slug: "charlotte-service-business-intake-and-scheduling-automation",
    title: "Charlotte Service Business Intake and Scheduling Automation for Multi-Crew Teams",
    metaTitle: "Charlotte Service Intake and Scheduling Automation | Logixyn",
    description:
      "Automate Charlotte service intake and scheduling: capture leads, qualify jobs, apply crew and zone rules, and send status updates a dispatcher approves.",
    related: "/services/workflow-automation",
    date: WAVE5_PUBLISH_DATE,
    about: [
      "Service business intake",
      "Crew and zone scheduling",
      "Dispatcher approval",
    ],
    faq: intakeSchedulingFaq,
    body: [
      "Multi-crew service businesses in Charlotte can automate intake and scheduling by capturing each lead once, qualifying the job with structured questions, and applying crew and zone rules to propose a slot. A dispatcher still approves the assignment before the customer receives a scheduled status update.",
      { h2: "How can a Charlotte service business automate intake without losing dispatch control?" },
      "Intake-to-dispatch automation captures a lead once, records the job details needed to qualify it, and proposes a crew and time slot from written scheduling rules. A dispatcher reviews the proposal and approves, changes, or holds the assignment. Customer status updates are sent from the approved schedule, not from an unreviewed proposal.",
      "This is useful for multi-crew service and trades teams that take requests by phone, web form, and email, then schedule across zones. The categories below are generic. They describe the workflow, not a named dispatch product.",
      [
        "For the operating context of this industry, see ",
        { text: "operations and billing systems for Charlotte field service contractors", href: "/industries/field-service-contractors" },
        ".",
      ],
      { h2: "Capture each lead once" },
      "A lead should enter one intake record, even if the customer calls and also submits a form.",
      [
        "When the first step is collecting callback details or drafting a routine answer, see ",
        { text: "AI agents and voice automation", href: "/services/ai-agents" },
        ".",
      ],
      {
        table: {
          headers: ["Intake field", "Why it is captured", "If it is missing"],
          rows: [
            ["Customer and contact method", "So the office can confirm the request", "Hold for a callback"],
            ["Service address and zone", "So scheduling rules can propose a crew", "Hold for address review"],
            ["Requested service", "So qualification questions match the job", "Ask before proposing a slot"],
            [
              "Preferred timing",
              "So the proposal respects the customer's window",
              "Propose the next open slot that fits the rules",
            ],
            ["Source", "Phone, web form, or email, for follow-up", "Record as unknown"],
          ],
        },
      },
      "If a second message arrives from the same customer about the same request, link it to the existing intake record. Do not create a second job from a duplicate message.",
      { h2: "Qualify the job with structured questions" },
      "Qualification decides whether the request is ready to schedule, needs more information, or should go to a person.",
      {
        table: {
          headers: ["Qualification result", "Meaning", "Next step"],
          rows: [
            ["Ready to schedule", "Required details are present and the job fits a standard service", "Propose a crew and slot"],
            ["Needs information", "A required detail is missing", "Ask the customer, and keep the lead open"],
            [
              "Needs a person",
              "The job is unusual, urgent in a way the rules do not cover, or outside the service area",
              "Send to the dispatcher or estimator",
            ],
            ["Not a fit", "The request is outside the services offered", "Record the outcome and close the lead"],
          ],
        },
      },
      "Structured questions are written by the business. Examples include the type of service, whether access to the site is available, and whether the request is a new job or a return visit. The automation records the answers. It does not invent an answer the customer did not give.",
      { h2: "Apply crew and zone scheduling rules" },
      "Scheduling rules propose a crew and a time slot. They do not confirm the appointment by themselves.",
      {
        table: {
          headers: ["Rule", "What it checks", "Proposal result"],
          rows: [
            ["Zone", "The service address falls in a crew's assigned zone", "Prefer a crew assigned to that zone"],
            ["Skill", "The crew can perform the requested service", "Exclude crews that cannot"],
            [
              "Capacity",
              "The crew has open time in the requested window",
              "Propose an open slot, or the next open slot",
            ],
            [
              "Travel",
              "The slot leaves time between nearby jobs, using the business's own travel allowance",
              "Avoid a slot that breaks that allowance",
            ],
            [
              "Priority",
              "The business has marked the request as urgent",
              "Place it in the dispatcher queue ahead of routine proposals",
            ],
          ],
        },
      },
      "A proposal shows the crew, the slot, and the rules that produced it. If no crew fits, the request stays in the dispatcher queue with the reason.",
      { h2: "Keep the dispatcher as the approver" },
      "The dispatcher remains the person who controls the day. Automation prepares the intake record, the qualification result, and the proposed assignment. The dispatcher can approve the proposal, assign a different crew, change the slot, or hold the job.",
      {
        table: {
          headers: ["Dispatcher action", "What the schedule does", "What the customer receives"],
          rows: [
            ["Approve", "The proposed crew and slot become the assignment", "A status update that the visit is scheduled"],
            [
              "Change crew or slot",
              "The dispatcher's choice becomes the assignment",
              "A status update based on the approved choice",
            ],
            ["Hold", "The job stays unscheduled", "No scheduled update"],
            [
              "Decline",
              "The lead is closed with a recorded reason",
              "A message only if the business has approved that template",
            ],
          ],
        },
      },
      "Logixyn LLC (logixyn.com) keeps this approval step in the workflow so a multi-crew day can be adjusted for weather, a crew absence, or a customer change without an automatic assignment overriding the dispatcher.",
      { h2: "Send status updates from the approved schedule" },
      "Customer status updates should follow approved events: request received, more information needed, visit scheduled, visit rescheduled, or visit completed. A proposed slot that the dispatcher has not approved should not be described to the customer as scheduled.",
      [
        "After the visit, completed-job details still need a billing check. See ",
        { text: "how field service contractors catch unbilled work between dispatch and accounting", href: "/blog/field-service-dispatch-to-invoice-gaps" },
        " and ",
        { text: "connecting field service dispatch to QuickBooks without double entry", href: "/blog/quickbooks-field-service-integration-charlotte" },
        ". Those pages cover the handoff after the job is done. This page covers intake through the approved schedule.",
      ],
      [
        "For the automation service behind these steps, see ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        ". For local context, see ",
        { text: "technology solutions in Charlotte", href: "/charlotte" },
        ".",
      ],
      { h2: "Fictional example: one day of multi-crew intake" },
      [
        { strong: "Fictional example:" },
        " A Charlotte service business receives 30 intake requests in one day. Of those, 18 are ready to schedule, 6 need more information, 4 need a person, and 2 are not a fit. Scheduling rules propose a crew and slot for all 18 ready jobs. The dispatcher approves 15 proposals, changes the crew or slot on 2, and holds 1 because a crew called out. Customers receive a scheduled status update for the 17 approved or changed assignments, and none for the held job. If reviewing a prepared proposal takes 2 minutes and building the same assignment from scattered messages takes 6 minutes, the fictional review time for 18 proposals is 36 minutes instead of 108 minutes. These figures are illustrative only. They are not a customer result.",
      ],
      { h2: "Intake and scheduling checklist" },
      {
        ol: [
          "Capture phone, web, and email requests on one intake record.",
          "Link duplicate messages to the existing record.",
          "Write the qualification questions and the four qualification results.",
          "Write zone, skill, capacity, travel, and priority rules.",
          "Show each proposal with the rules that produced it.",
          "Require dispatcher approval before an assignment is scheduled.",
          "Send customer status updates only from approved events.",
          "Keep billing checks after completion on the dispatch-to-invoice process.",
        ],
      },
      [
        "To estimate the staff time spent sorting intake and schedule changes by hand, from your own figures, use the ",
        estimatorLink,
        ". Its result is an illustration from the numbers entered, not a measured result.",
      ],
      { h2: "Discuss Your Project" },
      [
        "If leads arrive in several places and the schedule is rebuilt by hand each morning, we can look at the intake and dispatch workflow with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: intakeSchedulingFaq },
    ],
  },
];
