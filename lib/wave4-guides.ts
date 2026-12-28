import type { BlogPost } from "@/lib/blog";
import type { GuideFaq } from "@/components/guides/GuideBody";

/* Wave-4 buyer guides. FAQ arrays are the single source for visible Q&A and FAQPage data. */

const WAVE4_PUBLISH_DATE = "2026-12-25";

const estimatorLink = {
  text: "Unbilled Work and Admin Time Estimator",
  href: "/tools/ops-leak-estimator",
};

const automationVsHiringFaq: GuideFaq[] = [
  {
    q: "When does workflow automation pay off compared with hiring another operations admin?",
    a: "Automation pays off when a large share of the admin work is repeatable, the steps can be written down, and the volume is high enough to cover build, review, and maintenance costs. Hiring another operations admin is the better fit when the backlog is mostly exceptions, judgment, and customer escalation.",
  },
  {
    q: "Does automating admin work mean the business needs fewer people?",
    a: "Not by itself. Automation can free staff hours on repeatable steps, but exceptions, judgment, and customer escalation still need a person. Freed hours become a cash saving only if payroll, overtime, or contractor spending actually changes.",
  },
  {
    q: "How do you calculate break-even for a workflow automation project?",
    a: "Divide the one-time cost by the monthly net benefit, and only when the monthly net benefit is positive. Keep capacity and cash separate: freed hours count as cash only when actual spending changes, and recurring software, monitoring, and review costs are subtracted.",
  },
  {
    q: "Which admin tasks should stay with a person?",
    a: "Decisions that need judgment should stay with a person: incomplete billing evidence, exceptions outside a written rule, customer escalation, approval to create or post an invoice, and changes to match rules or tolerances. Software can prepare and route that work for review.",
  },
  {
    q: "What should we measure before choosing automation or a new hire?",
    a: "Measure a representative batch of admin work, including exceptions. Record the repeatable hours, the exception hours, the minutes per item, the loaded hourly cost, and whether any of those hours are currently paid as overtime or contractor time.",
  },
];

const quickbooksDispatchFaq: GuideFaq[] = [
  {
    q: "How can a contractor connect field service dispatch to QuickBooks without entering each job twice?",
    a: "Keep dispatch as the record of completed work and QuickBooks as the ledger, and add a controlled handoff between them. The handoff matches each job on its job ID, uses stored customer and item mappings, and prepares the invoice for a person to approve, so the office does not retype the job.",
  },
  {
    q: "What causes duplicate invoices when dispatch syncs to QuickBooks?",
    a: "Duplicates usually come from retries. A sync times out or a job is resent, and a second invoice is created because nothing checked whether the first one exists. An idempotency key, such as the job ID plus the billing period, lets the retry update the existing record instead of creating another invoice.",
  },
  {
    q: "What should happen when a part or tax code is not mapped?",
    a: "The job should go to a mapping hold, not onto an invoice with a guessed item or tax code. The office maps the code, records who changed the mapping, and returns the job to invoice review.",
  },
  {
    q: "Should change orders be invoiced automatically?",
    a: "No. A change order should wait in a hold until the approval evidence required by the written rule is attached. A person confirms the approval before the extra work is billed.",
  },
  {
    q: "Does this replace the dispatch platform or QuickBooks?",
    a: "No. The dispatch platform remains the record of completed work, and QuickBooks Online or QuickBooks Desktop remains the ledger. The handoff connects them and routes exceptions to billing review.",
  },
];

export const wave4GuidePosts: BlogPost[] = [
  {
    slug: "workflow-automation-vs-hiring-ops-admin",
    title: "Workflow Automation vs. Hiring Another Ops Admin: When Software Pays Off and When You Need a Person",
    metaTitle: "Workflow Automation vs. Hiring an Ops Admin | Logixyn",
    description:
      "Compare workflow automation with hiring another ops admin: break-even math, repeatable versus exception work, and what should stay with a person.",
    related: "/services/workflow-automation",
    date: WAVE4_PUBLISH_DATE,
    about: [
      "Workflow automation cost and value",
      "Operations administration",
      "Break-even analysis",
    ],
    faq: automationVsHiringFaq,
    body: [
      "Workflow automation pays off when the same admin steps repeat often enough that the build, review, and maintenance cost is lower than the staff time those steps consume. Hiring another operations admin pays off when the work is mostly exceptions, judgment, and customer escalation. Compare repeatable volume with exception volume before choosing either option.",
      { h2: "When does automation pay off, and when do you need another person?" },
      "Automation pays off when a large share of the admin work follows the same steps every time and the volume is high enough to cover the cost of building, reviewing, and maintaining the workflow. Another operations admin is the better fit when the backlog is mostly exceptions, judgment, and conversations with customers. Most teams end up with both: software moves the repeatable steps, and a person decides the exceptions.",
      'The useful question is not "software or people." It is how much of the current admin load is repeatable, how much is exception handling, and whether the hours freed would change what the business actually spends.',
      { h2: "Split repeatable volume from exception volume" },
      "Before comparing costs, sort a representative month of admin work into two groups.",
      {
        ul: [
          [
            { strong: "Repeatable volume" },
            " follows the same steps each time. Examples: copying a completed job into accounting, sending a standard status update, matching a form submission to an existing customer record, or preparing a draft invoice for review.",
          ],
          [
            { strong: "Exception volume" },
            " needs a decision. Examples: a missing purchase order, a disputed amount, a customer who needs a call, a record that might be a duplicate, or a request that falls outside the written rule.",
          ],
        ],
      },
      "If most of the hours are repeatable and the steps can be written down, the workflow is worth scoping. If most of the hours are exceptions, adding a person, or giving the current team more time, is usually the better first move. Automating exceptions before the rules exist produces a queue of bad decisions that someone still has to unwind.",
      "Measure a real batch, including the messy cases. A sample made only of clean records overstates how much of the work software can carry.",
      { h2: "What stays with a person" },
      "Some decisions should stay with a person even after the repeatable steps are automated:",
      {
        ul: [
          "Deciding whether a job is billable when the evidence is incomplete.",
          "Handling exceptions that do not match a written rule.",
          "Customer escalation, complaints, and relationship decisions.",
          "Approving the creation, change, or posting of an invoice.",
          "Changing match rules, tolerances, or exclusion lists.",
          "Committing the business to a price, a refund, or a schedule change.",
        ],
      },
      "Software can collect the records, compare them, and route the exception to a named reviewer. It should not make those decisions on its own.",
      { h2: "How to compare cost without treating freed time as cash" },
      [
        "The ",
        { text: "workflow automation cost guide", href: "/blog/workflow-automation-cost" },
        " separates two results that are easy to mix up. ",
        { strong: "Capacity freed" },
        " is the staff time a workflow no longer needs for repeatable steps, measured in hours. ",
        { strong: "Cash saved" },
        " is a change in money spent. Freed hours have value when staff use them for other work, but they reduce spending only if payroll, overtime, or contractor costs actually change.",
      ],
      "A break-even comparison needs four inputs:",
      {
        ol: [
          [
            { strong: "One-time cost." },
            " Build, setup, data cleanup, training, and acceptance testing, including staff time spent on the pilot.",
          ],
          [
            { strong: "Recurring cost." },
            " Software or usage fees, monitoring, support, and the review time that remains after automation.",
          ],
          [
            { strong: "Repeatable hours removed." },
            " The repeatable hours today, minus the hours still spent on review and rework.",
          ],
          [
            { strong: "Cash share." },
            " Whether those hours change cash spending, or only free capacity.",
          ],
        ],
      },
      "Break-even in months is the one-time cost divided by the monthly net benefit, and it is meaningful only when that monthly figure is positive. If recurring cost is higher than the cash value of the hours, the workflow does not break even on cash. It may still be worth doing for capacity, fewer transcription errors, or faster billing, but that is a separate reason and should be stated as one.",
      "No return is promised here. Every input comes from the team's own volumes, rates, and exception share.",
      { h2: "Fictional example: one admin backlog" },
      [
        { strong: "Fictional example:" },
        " A Charlotte operations team spends 80 hours a month on admin work. Of that, 50 hours are repeatable re-entry and matching, and 30 hours are exceptions and customer follow-up. A proposed workflow would cut the repeatable portion from 50 hours to 15 hours, including the review that remains, which frees 35 hours a month. At a fictional loaded cost of $32 an hour, those 35 hours equal $1,120 a month of capacity.",
      ],
      [
        { strong: "Fictional example:" },
        " the one-time cost is $9,600, and the fictional recurring cost is $280 a month.",
      ],
      {
        ul: [
          [
            { strong: "Capacity view." },
            " Fictional example: if payroll stays the same, the 35 hours are capacity, not cash. Monthly cash impact is negative $280 because of the new recurring cost, so there is no cash break-even. The case rests on what staff do with the freed hours.",
          ],
          [
            { strong: "Cash view." },
            " Fictional example: if the team would otherwise pay $1,400 a month in overtime for the same repeatable work, the monthly cash difference is $1,400 minus $280, or $1,120. The fictional cash break-even is $9,600 divided by $1,120, about 8.6 months.",
          ],
        ],
      },
      [
        { strong: "Fictional example:" },
        " these figures are illustrative only. They are not a quote, a customer result, or a promised return. In both views, the 30 exception hours stay with a person. Hiring another admin would add capacity across both groups of work. Automation would not remove the exception group.",
      ],
      { h2: "Decision matrix" },
      {
        table: {
          headers: ["Question", "Points toward automation", "Points toward another person"],
          rows: [
            ["How much of the admin load is repeatable?", "Most hours follow written steps", "Most hours are exceptions"],
            ["Can exceptions be described by a rule?", "Yes, and the rest can be routed to a reviewer", "No, each case needs judgment"],
            ["How often does the work involve customer escalation?", "Rarely", "Often"],
            ["Are stable record IDs available?", "Yes, or they can be added", "Records are incomplete and no one owns the cleanup"],
            ["Would spending actually change?", "Overtime or contractor cost would fall, or capacity is the stated goal", "The need is coverage, judgment, and relationships"],
            ["Who reviews the queue?", "A named person can approve exceptions", "No one has time to review exceptions"],
          ],
        },
      },
      { h2: "Implementation checklist" },
      {
        ol: [
          [
            "Name one workflow with a clear start and finish. If you are still choosing, see ",
            { text: "which workflow to automate first", href: "/blog/first-workflow" },
            ".",
          ],
          "Measure a representative batch, including exceptions.",
          "Split repeatable hours from exception hours.",
          "Write down what the workflow may do and what waits for a person's approval.",
          "Estimate one-time and recurring cost, and keep capacity and cash separate.",
          "Run a small pilot and compare it with the measured baseline.",
          "Keep a person on approvals that change billing, customer status, or commitments.",
        ],
      },
      [
        "To size admin time and possibly unbilled work from your own figures, use the ",
        estimatorLink,
        ". It keeps unbilled work and staff time as two separate results, and it is an illustration from the numbers entered, not a measured loss. Related worksheets and planning material are collected under ",
        { text: "Worksheets and planning guides", href: "/resources" },
        ". For how Logixyn scopes this kind of work, see ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        " and ",
        { text: "technology solutions in Charlotte", href: "/charlotte" },
        ".",
      ],
      { h2: "Discuss Your Project" },
      [
        "If you are deciding between automating a repeatable admin workflow and adding operations capacity, we can look at the workflow with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: automationVsHiringFaq },
    ],
  },
  {
    slug: "quickbooks-field-service-integration-charlotte",
    title: "Connecting Field Service Dispatch to QuickBooks Without Double Entry or Broken Invoices",
    metaTitle: "QuickBooks and Field Service Dispatch Integration | Logixyn",
    description:
      "Connect field service dispatch to QuickBooks without double entry or broken invoices: job ID mapping, tax code checks, and billing review queues.",
    related: "/services/software-integration",
    date: WAVE4_PUBLISH_DATE,
    about: [
      "QuickBooks field service integration",
      "Dispatch-to-invoice handoff",
      "Billing review",
    ],
    faq: quickbooksDispatchFaq,
    body: [
      "Connecting field service dispatch to QuickBooks without double entry means the dispatch platform stays the record of completed work and QuickBooks stays the ledger. A controlled handoff maps each job ID to one invoice, checks customer, item, and tax codes before anything is created, and holds change orders and mismatches in a billing-review queue for a person to approve.",
      { h2: "Why do dispatch and QuickBooks drift apart?" },
      "Dispatch and QuickBooks drift apart when the same job is entered twice by different people, or when details recorded in the field never reach the invoice. The technician closes the job in the dispatch or field service platform. Someone in the office later creates the invoice in QuickBooks and retypes the customer, the job, the parts, and the labor. Each retype is a chance to pick the wrong customer, miss a line, or bill a job twice after a retry.",
      "The fix is a controlled handoff, not a replacement of either system. The dispatch platform stays the record of what was completed. QuickBooks Online or QuickBooks Desktop stays the ledger. The handoff decides what moves, how records are matched, and what waits for a person.",
      "Common failure points between the two systems:",
      {
        ul: [
          [
            { strong: "Customer mismatch." },
            " The customer name in dispatch differs from the QuickBooks customer, or a parent customer and a job under that customer are confused.",
          ],
          [
            { strong: "Missing item codes." },
            " Parts and labor are described in notes but have no matching QuickBooks product or service item, so the invoice line is guessed or left off.",
          ],
          [
            { strong: "Tax code errors." },
            " A line is created without the correct tax code, or a tax-exempt customer is billed as taxable.",
          ],
          [
            { strong: "Duplicate invoices." },
            " A sync times out, retries, and creates a second invoice for the same job.",
          ],
          [
            { strong: "Change orders billed early." },
            " Extra work is performed before the approval is documented, and the invoice goes out with an amount the customer did not agree to.",
          ],
          [
            { strong: "Drafts treated as billed." },
            " An invoice sits as a draft, or is later voided, while the job is marked billed in dispatch.",
          ],
        ],
      },
      { h2: "Map customers, jobs, and item codes before the first sync" },
      "Agree on the keys before any record moves.",
      {
        table: {
          headers: ["Record", "Match key", "Rule"],
          rows: [
            [
              "Customer",
              "A stored QuickBooks customer ID on the dispatch customer, not the display name",
              "If no ID is stored, hold the job for mapping. Do not create a customer automatically on a name match alone.",
            ],
            [
              "Job",
              "The dispatch job ID, written to a consistent invoice reference field",
              "One job ID maps to one invoice unless the written billing rule allows progress billing.",
            ],
            [
              "Product or service line",
              "A dispatch service or part code mapped to a QuickBooks item",
              "An unmapped code goes to review. Do not substitute a default item.",
            ],
            [
              "Tax",
              "The customer's tax status and the item's tax setting",
              "If the tax code is missing or conflicts with the customer record, hold the invoice.",
            ],
          ],
        },
      },
      "Keep the mapping table owned by the office, and record who changed a mapping and when. A mapping change can alter every later invoice, so it should be reviewed like a billing decision.",
      { h2: "Make the sync safe to retry" },
      [
        "A connection between dispatch and QuickBooks will time out, and a user will sometimes resend a job. The handoff needs an ",
        { strong: "idempotency key" },
        ": a stable value, usually the job ID plus the billing period or invoice sequence, that is checked before an invoice is created. If that key has already produced an invoice, the retry updates the existing review record instead of creating another invoice.",
      ],
      "Other retry rules:",
      {
        ul: [
          "If QuickBooks does not confirm the create, mark the job as unconfirmed and check for the invoice before trying again.",
          "If the accounting export or connection is unavailable, hold the affected jobs. Do not label them unbilled.",
          "If a job is edited after its invoice was created, send the change to review rather than silently rewriting a posted invoice.",
        ],
      },
      "The same pattern applies to QuickBooks Online and QuickBooks Desktop. The connection method differs, but the keys, the duplicate check, and the review queue do not.",
      { h2: "Hold change orders and mismatches for billing review" },
      "Not every completed job should become an invoice without a look. Route these to a billing-review queue, with the reason attached:",
      {
        table: {
          headers: ["Condition", "Queue outcome", "Who acts"],
          rows: [
            [
              "Job complete, customer, items, and tax mapped, no open change order",
              "Ready for invoice review",
              "Billing reviewer approves creation",
            ],
            [
              "Customer, item, or tax code not mapped",
              "Mapping hold",
              "Office maps the record, then returns it",
            ],
            [
              "Change order performed without documented approval",
              "Change-order hold",
              "Reviewer confirms approval evidence before billing",
            ],
            [
              "Invoice already exists for the idempotency key",
              "Duplicate suppressed",
              "No new invoice",
            ],
            [
              "Amount on the completed job differs from the invoice beyond tolerance",
              "Amount difference",
              "Reviewer sees both amounts",
            ],
            [
              "Warranty, no-charge, or internal job",
              "Excluded under the written rule",
              "No invoice",
            ],
            [
              "Connection failed or returned a partial result",
              "Data hold",
              "Retry; do not mark unbilled",
            ],
          ],
        },
      },
      "A person approves invoice creation. The handoff prepares the invoice and shows the evidence. It does not post invoices on its own.",
      { h2: "Fictional example: one week of completed jobs" },
      [
        { strong: "Fictional example:" },
        " A Charlotte HVAC contractor completes 40 jobs in a week. Of those, 31 have a mapped customer, mapped item codes, a valid tax code, and no open change order, so they are ready for invoice review. 4 jobs have an unmapped part code. 2 jobs include a change order without documented approval. 1 job was resent after a timeout, and the idempotency key shows the invoice already exists, so the retry is suppressed. 2 jobs are warranty calls and are excluded under the written rule. The billing reviewer sees 6 jobs that need a decision, not 40. These figures are illustrative only and are not a customer result.",
      ],
      { h2: "Implementation checklist" },
      {
        ol: [
          "List every place a job is retyped between dispatch and QuickBooks.",
          "Store the QuickBooks customer ID on the dispatch customer record.",
          "Map service and part codes to QuickBooks items, and list the codes that are still unmapped.",
          "Confirm how tax status is stored for taxable and tax-exempt customers.",
          "Define the idempotency key and the check performed before an invoice is created.",
          "Write the change-order rule: what evidence counts as approval.",
          "Set the amount tolerance and the non-billable job types.",
          "Name the billing reviewer and the mapping owner.",
          "Test retries, partial failures, and edited jobs before relying on the handoff.",
        ],
      },
      [
        "For the wider operating model, see ",
        { text: "operations and billing systems for Charlotte field service contractors", href: "/industries/field-service-contractors" },
        ". For ",
        { text: "intake and scheduling before the accounting handoff", href: "/blog/charlotte-service-business-intake-and-scheduling-automation" },
        ", keep dispatcher approval on the schedule before a completed job reaches billing. To compare completed jobs with posted invoices by hand first, use the ",
        { text: "job-to-invoice reconciliation worksheet guide", href: "/resources/job-to-invoice-reconciliation" },
        ". Related worksheets are listed under ",
        { text: "Worksheets and planning guides", href: "/resources" },
        ". For connecting the systems themselves, see ",
        { text: "software integration", href: "/services/software-integration" },
        ". To size possibly unbilled work and reconciliation time from your own figures, use the ",
        estimatorLink,
        ".",
      ],
      { h2: "Discuss Your Project" },
      [
        "If completed jobs are being retyped into QuickBooks, or invoices are going out with missing lines, we can look at the handoff with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
      { faq: quickbooksDispatchFaq },
    ],
  },
];
