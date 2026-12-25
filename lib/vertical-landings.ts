import type { GuideBlock, GuideFaq } from "@/components/guides/GuideBody";

export type VerticalLanding = {
  path: string;
  eyebrow: string;
  h1: string;
  title: string;
  description: string;
  opening: string;
  serviceType: string;
  audienceType: string;
  faqs: GuideFaq[];
  body: GuideBlock[];
  related: { href: string; label: string }[];
  ctaTitle: string;
  ctaText: string;
};

const estimatorLink = {
  text: "Unbilled Work and Admin Time Estimator",
  href: "/tools/ops-leak-estimator",
};

const fieldServiceFaqs: GuideFaq[] = [
  {
    q: "How can a Charlotte field service contractor stop losing billable work between dispatch and invoicing?",
    a: "Match every completed dispatch job to a posted invoice on the same job ID. Jobs with no posted invoice, missing parts or change-order evidence, or an amount difference go to a billing review queue, and a person decides what is billed.",
  },
  {
    q: "Does a field service billing system replace our dispatch or accounting software?",
    a: "No. The workflow is built around the dispatch and accounting systems the contractor already uses. It adds the matching, exception queue, and audit trail between them, so staff stop re-keying job details by hand.",
  },
  {
    q: "What happens when the accounting export is incomplete?",
    a: "The affected jobs go on data hold and are retried. They are not labeled unbilled, because a missing or partial export is a data problem and would fill the review queue with false exceptions.",
  },
  {
    q: "Who approves invoices in an automated billing workflow?",
    a: "A person does. The workflow compares records and routes exceptions, but creating, changing, or posting an invoice, and writing off a completed job, stays under explicit human approval.",
  },
];

const propertyFaqs: GuideFaq[] = [
  {
    q: "How can a property management team track work orders and approvals in one place?",
    a: "Give each work order one ID when the request is logged, and attach vendor assignments, completion evidence, approvals, and invoices to that ID. Status then comes from recorded events, and anything missing goes to a review queue.",
  },
  {
    q: "How do restoration teams keep billing from going out before approval?",
    a: "Make approval a gate. A work order cannot move to ready-to-bill until the required owner, manager, or carrier approval is recorded against the work-order ID, and a person confirms billing.",
  },
  {
    q: "How are duplicate subcontractor invoices caught?",
    a: "Each vendor invoice is checked against the vendor, invoice number, work-order ID, and amount. A repeat is flagged for a person to review and is not entered or paid again automatically.",
  },
  {
    q: "Do we need to replace our property management software?",
    a: "No. The work-order record and review queue are connected to the property management, accounting, and document tools the team already uses, so staff do not have to move to a new platform.",
  },
];

const freightFaqs: GuideFaq[] = [
  {
    q: "How can a freight operator verify delivery before billing a load?",
    a: "Attach the signed proof of delivery to the load or shipment ID and confirm its delivery details match the dispatch record. A load without a matching POD stays on hold for documents and is not marked ready to bill.",
  },
  {
    q: "How are missed accessorial charges found?",
    a: "Recorded accessorials, such as detention or lumper fees, are compared with the invoice lines and their receipts. A recorded charge that is missing from the invoice goes to billing review, where a person decides whether to add it.",
  },
  {
    q: "What does a broker check between carrier and customer invoices?",
    a: "The broker compares the carrier invoice with the customer invoice and the agreed rates on the same load ID. Differences in rate or accessorials go to settlement review before either side is approved.",
  },
  {
    q: "Does billing verification replace our transportation management system?",
    a: "No. Verification is connected to the dispatch, document, and accounting systems already in use. It adds load matching, a review queue, and an audit trail between them.",
  },
];

const volunteerIntakeFaqs: GuideFaq[] = [
  {
    q: "How should a Charlotte nonprofit track volunteer intake and attendance without double-counting?",
    a: "Give each volunteer a stable internal ID at first contact, and link every sign-up and attendance record to that ID. Count verified attendance, not sign-ups, and send uncertain matches to a staff review queue before totals are reported.",
  },
  {
    q: "Should volunteer sign-ups count as volunteer hours?",
    a: "No. A sign-up is a request. Volunteer hours should come from verified attendance, including partial attendance recorded separately, after a coordinator reconciles cancellations and no-shows.",
  },
  {
    q: "How are possible duplicate volunteer or donor records handled?",
    a: "Records that match on a stable internal ID are linked. Records that look similar but are uncertain, such as the same name with different contact details, go to a duplicate hold queue. A staff member confirms or separates them, and held records stay out of totals until then.",
  },
  {
    q: "What should a board-ready volunteer and donor report include?",
    a: "It should show verified volunteer hours, volunteers with verified attendance, participant attendance and unique participants in separate columns, unresolved held records, and the staff member who approved the figures with the approval date.",
  },
  {
    q: "How does a shared intake record help a lean nonprofit staff?",
    a: "Collecting each person once and preparing draft rollups from verified records reduces repeated data entry and manual matching before board and donor deadlines, so staff can spend that time on program work. Staff still review duplicates and approve every figure.",
  },
];

const grantComplianceFaqs: GuideFaq[] = [
  {
    q: "How should a Charlotte nonprofit track grant compliance across several programs?",
    a: "Keep one compliance calendar for every active grant, with the funder, award period, next due date, required deliverable, and staff owner on each row. Track restricted funds separately from unrestricted operating activity, and require a named staff sign-off before a deliverable is marked ready for submission.",
  },
  {
    q: "What belongs on a multi-funder compliance calendar?",
    a: "Each row should name the funder and award, the reporting frequency, the next due date stated by the funder, the required deliverable, the staff owner, and the sign-off status. An approved extension should be recorded with the person who approved it.",
  },
  {
    q: "How should restricted funds be tracked for funder reporting?",
    a: "Record the award, the restriction, each expense charged to it, and the remaining balance. Hold an expense when the purpose, award period, supporting document, or remaining balance does not pass review, and keep that expense out of the funder packet until a named staff member resolves it.",
  },
  {
    q: "What is a deliverable sign-off gate?",
    a: "A deliverable sign-off gate is the review step that moves a report from draft to ready for submission. A named staff member checks the figures, the supporting documents, and the funder's required format, then records approval, the date, and their name.",
  },
  {
    q: "What should an audit-ready funder packet include?",
    a: "It should include the approved report, the restricted-fund ledger for that award and period, the deliverable checklist, sign-off names and dates, open questions listed as unresolved, and the staff member who approved the packet.",
  },
];

const nonprofitFaqs: GuideFaq[] = [
  {
    q: "How can a Charlotte nonprofit count unique participants without double-counting?",
    a: "Give each participant a stable internal ID and link every attendance record to that ID. Unique participants are then counted once per participant ID for the stated period, while total attendance counts each session.",
  },
  {
    q: "Why is adding each program's unique participant count incorrect for an organization-wide total?",
    a: "People who take part in more than one program appear in each program's unique count. Adding those counts includes them more than once, so the organization-wide total should count each participant ID once across programs.",
  },
  {
    q: "How does better reporting help a lean nonprofit team before grant deadlines?",
    a: "Collecting intake once, linking attendance to participant IDs, and preparing draft report tables from the same records reduces repeated data entry and manual reconciliation, so program staff spend less time rebuilding figures before deadlines.",
  },
  {
    q: "Who approves the figures in a grant or board report?",
    a: "Program staff do. Possible duplicate participants are reviewed by a staff member, and every figure is approved by staff before it is submitted to a funder or included in a board packet.",
  },
];

export const verticalLandings: VerticalLanding[] = [
  {
    path: "/industries/field-service-contractors",
    eyebrow: "Field service contractors",
    h1: "Operations & Billing Systems for Charlotte Field Service Contractors",
    title: "Field Service Operations & Billing Systems | Charlotte",
    description:
      "Connect dispatch, field notes, and accounting so Charlotte contractors bill completed work, parts, and approved changes without re-keying.",
    opening:
      "Logixyn builds operations and billing systems for Charlotte field service contractors that connect dispatch, technician notes, and accounting. Each completed job is matched to a posted invoice on its job ID, missing paperwork and amount differences go to a review queue, and a person approves every invoice before it is posted.",
    serviceType: "Field service operations and billing workflow systems",
    audienceType: "Field service contractors",
    faqs: fieldServiceFaqs,
    related: [
      { href: "/services/workflow-automation", label: "Workflow automation" },
      { href: "/services/software-integration", label: "Software integration" },
      { href: "/services", label: "Services" },
      { href: "/charlotte", label: "Charlotte" },
      { href: "/blog/field-service-dispatch-to-invoice-gaps", label: "How Field Service Contractors Catch Unbilled Work Between Dispatch and Accounting" },
    ],
    ctaTitle: "Discuss Your Project",
    ctaText:
      "If completed jobs and posted invoices are reconciled by hand, or not reconciled at all, we can look at the handoff with you.",
    body: [
      { h2: "The operational problem" },
      "Revenue in a field service business usually leaks at the handoffs, not in the pricing. A technician closes a job in the dispatch app, adds parts on a paper ticket or a text message, and mentions an approved change order by phone. The office then rebuilds the invoice from whatever reached it. The gaps show up repeatedly:",
      {
        ul: [
          [
            { strong: "Completed but unbilled jobs." },
            " The job is marked complete in dispatch, but no invoice is ever posted in accounting.",
          ],
          [
            { strong: "Unbilled parts and labor." },
            " Materials used on site and extra time never make it onto the invoice line.",
          ],
          [
            { strong: "Unrecorded change orders." },
            " Work the customer approved verbally is performed but not documented, so it cannot be billed or defended later.",
          ],
          [
            { strong: "Office re-keying." },
            " Staff retype the same job details from dispatch into accounting, which consumes admin time and introduces transcription errors.",
          ],
        ],
      },
      [
        { strong: "Fictional example:" },
        " A contractor completes 120 jobs in a month. If 6 of those jobs are never posted and each averages $450, that is $2,700 of completed work that was not billed. These figures are illustrative only, not a measured result.",
      ],
      { h2: "Workflow architecture" },
      "The system keeps the dispatch and accounting tools the contractor already uses and adds a controlled handoff between them.",
      {
        ol: [
          [
            { strong: "Capture at completion." },
            " When a job is closed, the dispatch record, technician notes, parts used, photos, and any change-order approval are collected against the job ID.",
          ],
          [
            { strong: "Unique-key matching." },
            " The job ID is the match key between the dispatch record and the accounting invoice. Customer name alone is never used as a key, because repeat customers create false matches.",
          ],
          [
            { strong: "Idempotent sync." },
            " Each job ID plus billing period is processed once. If a sync retries after a timeout, it updates the existing review record instead of creating a duplicate. For the accounting side of that handoff, see ",
            { text: "connecting dispatch to QuickBooks without double entry", href: "/blog/quickbooks-field-service-integration-charlotte" },
            ". For the earlier step, see ",
            { text: "intake and scheduling automation that keeps dispatcher approval", href: "/blog/charlotte-service-business-intake-and-scheduling-automation" },
            ".",
          ],
          [
            { strong: "Posted versus draft." },
            " Only a posted invoice counts as billed. A draft invoice leaves the job open for review.",
          ],
          [
            { strong: "Exception queue." },
            " Jobs that do not match cleanly are routed to a named reviewer with the reason attached.",
          ],
          [
            { strong: "Audit trail." },
            " Every clearance, exclusion, and billing decision records the person, the time, and the reason.",
          ],
        ],
      },
      {
        table: {
          headers: ["Match result", "Meaning", "Next step"],
          rows: [
            [
              "Matched",
              "Posted invoice exists for the job ID and the amount is within tolerance",
              "Close the review record",
            ],
            ["Unbilled", "Job complete, no posted invoice", "Billing review"],
            [
              "Amount difference",
              "Posted invoice differs from the completed-work total beyond tolerance",
              "Billing review with both amounts shown",
            ],
            [
              "Missing evidence",
              "Parts, photos, or change-order approval not attached",
              "Return to the technician or dispatcher for completion",
            ],
            [
              "Non-billable",
              "Warranty, no-charge, or internal job type",
              "Exclude under the written rule",
            ],
            [
              "Data hold",
              "Accounting export failed or is partial",
              "Retry; do not label jobs unbilled",
            ],
          ],
        },
      },
      [
        "Teams that want to size this gap from their own job volume and ticket values can use the ",
        estimatorLink,
        ". Its result is an illustration from the numbers entered, not a measured loss.",
      ],
      { h2: "Human-approval guardrails" },
      "The system compares records and prepares work for review. It does not make billing decisions on its own.",
      [{ strong: "Automated:" }],
      {
        ul: [
          "Collecting completion records and attachments against the job ID.",
          "Matching jobs to posted invoices and classifying each result.",
          "Suppressing duplicate review records on retries.",
          "Routing exceptions to the assigned reviewer and writing the audit trail.",
        ],
      },
      [{ strong: "Requires explicit human sign-off:" }],
      {
        ul: [
          "Creating, changing, or posting any invoice.",
          "Writing off a completed job as non-billable outside the written exclusion rules.",
          "Accepting an amount difference beyond the agreed tolerance.",
          "Billing a change order when the approval evidence is incomplete.",
          "Changing match rules, tolerances, or exclusion lists.",
        ],
      },
      { h2: "Scope and deliverables" },
      [{ strong: "Deliverables" }],
      {
        ul: [
          "A current-state map of how a job moves from dispatch to posted invoice, including every manual re-entry point.",
          "A written field agreement: job ID format, required completion evidence, billable versus non-billable job types, and amount tolerance.",
          "The matching and exception-queue workflow between the dispatch and accounting systems in use.",
          "An audit trail of review decisions.",
          "Operating documentation and a named internal owner for the queue.",
        ],
      },
      [{ strong: "Milestones" }],
      {
        ol: [
          [
            { strong: "Discovery." },
            " Review a recent billing period with the owner and office manager, and identify where completed work, parts, and change orders drop out.",
          ],
          [
            { strong: "Design." },
            " Agree the field agreement, exception reasons, reviewers, and approval rules.",
          ],
          [
            { strong: "Build and parallel run." },
            " Run the matching workflow alongside the current process for an agreed period and compare results.",
          ],
          [
            { strong: "Production handoff." },
            " Move the reviewed workflow into daily use, train the reviewers, and hand over documentation.",
          ],
        ],
      },
      "Scope and fees are set after discovery. No fixed price is stated here.",
      { h2: "Next step" },
      [
        "Related: ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        " for the matching and review steps, ",
        { text: "software integration", href: "/services/software-integration" },
        " for connecting dispatch and accounting, the full list of ",
        { text: "services", href: "/services" },
        ", and ",
        { text: "Charlotte", href: "/charlotte" },
        " for local delivery.",
      ],
      [
        "If completed jobs and posted invoices are reconciled by hand, or not reconciled at all, we can look at the handoff with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
    ],
  },
  {
    path: "/industries/property-and-restoration",
    eyebrow: "Property and restoration",
    h1: "Work-Order, Subcontractor & Approval Systems for Charlotte Property & Restoration Teams",
    title: "Property & Restoration Work-Order Systems | Charlotte",
    description:
      "Track work orders, subcontractor completion, owner approvals, and billing in one record for Charlotte property and restoration teams.",
    opening:
      "Logixyn builds work-order, subcontractor, and approval systems for Charlotte property and restoration teams. Each work order carries one ID from request through vendor completion, owner or carrier approval, and billing. Missing approvals, scope differences, and duplicate vendor invoices go to a review queue, and a person approves billing.",
    serviceType: "Work-order, subcontractor, and approval workflow systems",
    audienceType: "Property management and restoration teams",
    faqs: propertyFaqs,
    related: [
      { href: "/services/workflow-automation", label: "Workflow automation" },
      { href: "/services/software-integration", label: "Software integration" },
      { href: "/services", label: "Services" },
      { href: "/charlotte", label: "Charlotte" },
      { href: "/blog/inspection-to-estimate-workflow", label: "Closing the inspection-to-estimate handoff for commercial service contractors" },
    ],
    ctaTitle: "Discuss Your Project",
    ctaText:
      "If work orders, approvals, and vendor invoices are tracked in separate places today, we can review the handoffs with you.",
    body: [
      { h2: "The operational problem" },
      "Property and restoration work passes through several parties: the tenant or property owner, the manager, one or more subcontractors, and sometimes an insurance carrier. Each party keeps its own record. The request arrives by email or portal, the vendor confirms by text, completion photos land in a shared folder, and the approval sits in someone's inbox. The gaps that follow are operational and financial:",
      {
        ul: [
          [
            { strong: "Work orders with no clear status." },
            " Nobody can say quickly whether a job is scheduled, complete, awaiting approval, or ready to bill.",
          ],
          [
            { strong: "Billing before approval." },
            " An invoice goes out before the owner or carrier has approved the scope or the amount.",
          ],
          [
            { strong: "Approved work not billed." },
            " A change in scope is approved, but the vendor invoice or the client invoice still reflects the original scope.",
          ],
          [
            { strong: "Duplicate vendor invoices." },
            " The same subcontractor invoice is entered twice because it arrived by two channels.",
          ],
          [
            { strong: "Weak documentation for restoration claims." },
            " Photos, moisture readings, or sign-offs are stored apart from the work order, which slows review.",
          ],
        ],
      },
      [
        { strong: "Fictional example:" },
        " A property manager handles 80 work orders in a month. If 5 vendor invoices arrive twice and 3 are paid twice at an average of $600, that is $1,800 paid in duplicate. These figures are illustrative only, not a measured result.",
      ],
      { h2: "Workflow architecture" },
      "The system gives every work order a single record that follows it from request to payment, while the team keeps its existing property management, accounting, and document tools.",
      {
        ol: [
          [
            { strong: "One work-order ID." },
            " The ID is created when the request is logged and is carried on vendor assignments, completion evidence, approvals, and both vendor and client invoices.",
          ],
          [
            { strong: "Status from evidence." },
            " Status changes are driven by recorded events: vendor assigned, completion evidence received, approval recorded, invoice received, invoice approved.",
          ],
          [
            { strong: "Approval as a gate." },
            " A work order cannot move to ready-to-bill until the required owner, manager, or carrier approval is recorded against the work-order ID.",
          ],
          [
            { strong: "Duplicate detection." },
            " A vendor invoice is checked against vendor, invoice number, work-order ID, and amount. A repeat is flagged, not entered again.",
          ],
          [
            { strong: "Idempotent updates." },
            " Re-sending the same completion notice or invoice updates the existing record rather than creating a second one.",
          ],
          [
            { strong: "Audit trail." },
            " Each status change, approval, and billing decision records who acted, when, and on what evidence.",
          ],
        ],
      },
      {
        table: {
          headers: ["Check", "Pass condition", "If it fails"],
          rows: [
            [
              "Completion evidence",
              "Photos, sign-off, or report attached to the work-order ID",
              "Return to vendor or coordinator",
            ],
            [
              "Approval",
              "Required approver recorded with date and scope",
              "Hold as awaiting approval",
            ],
            [
              "Scope match",
              "Vendor invoice matches approved scope and amount within tolerance",
              "Review with both versions shown",
            ],
            [
              "Duplicate vendor invoice",
              "No earlier invoice with the same vendor and invoice number",
              "Flag as possible duplicate",
            ],
            [
              "Client billing",
              "Approved client amount matches what is invoiced",
              "Billing review",
            ],
          ],
        },
      },
      [
        "For teams that want to estimate the admin time spent chasing these handoffs, the ",
        estimatorLink,
        " turns entered volumes into an illustration, not a measured loss.",
      ],
      { h2: "Human-approval guardrails" },
      "Automation keeps the record complete and consistent. People keep authority over approvals and money.",
      [{ strong: "Automated:" }],
      {
        ul: [
          "Creating and linking the work-order record across requests, vendor updates, and invoices.",
          "Updating status from recorded events.",
          "Detecting missing evidence, missing approvals, scope differences, and possible duplicate vendor invoices.",
          "Routing exceptions and writing the audit trail.",
        ],
      },
      [{ strong: "Requires explicit human sign-off:" }],
      {
        ul: [
          "Recording or overriding an owner, manager, or carrier approval.",
          "Approving a vendor invoice for payment.",
          "Issuing or changing a client invoice.",
          "Resolving a flagged duplicate, including confirming it is not a duplicate.",
          "Closing a work order with missing evidence.",
        ],
      },
      { h2: "Scope and deliverables" },
      [{ strong: "Deliverables" }],
      {
        ul: [
          "A map of the current work-order path across tenants, owners, vendors, carriers, and accounting.",
          "A written status model and approval rules for each work-order type.",
          "The work-order record, exception queue, and duplicate check connected to the systems in use.",
          "An audit trail of approvals and billing decisions.",
          "Documentation and a named owner for the review queue.",
        ],
      },
      [{ strong: "Milestones" }],
      {
        ol: [
          [
            { strong: "Discovery." },
            " Trace a sample of recent work orders from request to payment and list where status, approvals, and invoices diverge.",
          ],
          [
            { strong: "Design." },
            " Agree statuses, required evidence, approvers, tolerances, and exception owners.",
          ],
          [
            { strong: "Build and parallel run." },
            " Run the new record alongside the current process for an agreed period.",
          ],
          [
            { strong: "Production handoff." },
            " Train coordinators and accounting staff, and hand over documentation.",
          ],
        ],
      },
      "Scope and fees are set after discovery. No fixed price is stated here.",
      { h2: "Next step" },
      [
        "Related: ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        " for status, approval, and exception routing, ",
        { text: "software integration", href: "/services/software-integration" },
        " for connecting property management and accounting tools, all ",
        { text: "services", href: "/services" },
        ", and ",
        { text: "Charlotte", href: "/charlotte" },
        " for local delivery.",
      ],
      [
        "If work orders, approvals, and vendor invoices are tracked in separate places today, we can review the handoffs with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
    ],
  },
  {
    path: "/industries/freight-and-logistics",
    eyebrow: "Freight and logistics",
    h1: "Dispatch-to-POD & Billing Verification Systems for NC Freight & Logistics Operators",
    title: "Freight Dispatch-to-POD & Billing Verification | NC",
    description:
      "Match dispatched loads to signed proof of delivery and invoices so North Carolina freight and logistics operators bill verified work.",
    opening:
      "Logixyn builds dispatch-to-POD and billing verification systems for North Carolina freight and logistics operators. Each load is matched on its load or shipment ID from dispatch through signed proof of delivery to the invoice. Missing documents, accessorial differences, and amount mismatches go to a billing review queue, and a person approves every invoice.",
    serviceType: "Dispatch-to-proof-of-delivery and billing verification systems",
    audienceType: "Freight and logistics operators",
    faqs: freightFaqs,
    related: [
      { href: "/services/workflow-automation", label: "Workflow automation" },
      { href: "/services/software-integration", label: "Software integration" },
      { href: "/services", label: "Services" },
      { href: "/charlotte", label: "Charlotte" },
    ],
    ctaTitle: "Discuss Your Project",
    ctaText:
      "If delivered loads and invoices are matched by hand today, we can review that process with you.",
    body: [
      { h2: "The operational problem" },
      "A load is only ready to bill when delivery is proven and the charges match what was agreed and what actually happened. In many operations, dispatch lives in a transportation management system or a spreadsheet, proof of delivery (POD) arrives as a photo from a driver or a scan from a receiver, and billing is assembled later. The gaps:",
      {
        ul: [
          [
            { strong: "Delivered loads without a POD on file." },
            " Billing waits while staff chase drivers or receivers for the document.",
          ],
          [
            { strong: "Loads billed without verification." },
            " An invoice goes out without a matching POD, which invites disputes and delayed payment.",
          ],
          [
            { strong: "Missed accessorials." },
            " Detention, layover, lumper fees, or extra stops are incurred but never added to the invoice.",
          ],
          [
            { strong: "Carrier and customer mismatches." },
            " For brokers, the carrier invoice and the customer invoice disagree on rate or accessorials.",
          ],
          [
            { strong: "Manual document matching." },
            " Billing staff open documents one by one to confirm that the load, the POD, and the invoice belong together.",
          ],
        ],
      },
      [
        { strong: "Fictional example:" },
        " An operator delivers 200 loads in a month. If detention is missed on 10 loads at $75 each, that is $750 of incurred charges not billed. These figures are illustrative only, not a measured result.",
      ],
      { h2: "Workflow architecture" },
      "The system connects dispatch, document intake, and billing records around one load identifier, without requiring the operator to replace its transportation or accounting software.",
      {
        ol: [
          [
            { strong: "Load or shipment ID as the key." },
            " The ID from dispatch is carried on the rate confirmation, the POD, accessorial receipts, and the invoice.",
          ],
          [
            { strong: "Document intake tied to the load." },
            " PODs and receipts are attached to the load ID when received. A document that cannot be tied to a load goes to review instead of being filed loose.",
          ],
          [
            { strong: "Delivery verification." },
            " A load is marked delivered-and-verified only when a POD is attached and the delivery details match the dispatch record.",
          ],
          [
            { strong: "Charge comparison." },
            " The invoice is compared with the agreed rate and recorded accessorials within an agreed tolerance.",
          ],
          [
            { strong: "Idempotent sync." },
            " Status updates and document receipts are applied once per load ID and event, so a resent POD or a retried sync does not create duplicate records.",
          ],
          [
            { strong: "Audit trail." },
            " Verification, exception clearance, and billing approval record the person, the time, and the document relied on.",
          ],
        ],
      },
      {
        table: {
          headers: ["Check", "Pass condition", "If it fails"],
          rows: [
            [
              "POD present",
              "Signed POD attached to the load ID",
              "Hold for document; route to dispatch",
            ],
            [
              "Delivery match",
              "POD delivery date and location consistent with dispatch",
              "Billing review",
            ],
            [
              "Rate match",
              "Invoice linehaul matches agreed rate within tolerance",
              "Billing review with both amounts",
            ],
            [
              "Accessorials",
              "Recorded accessorials appear on the invoice with receipts",
              "Billing review for missing charges",
            ],
            [
              "Broker check",
              "Carrier invoice consistent with customer invoice and margin record",
              "Settlement review",
            ],
            [
              "Data hold",
              "Dispatch or accounting feed incomplete",
              "Retry; do not mark loads unbilled",
            ],
          ],
        },
      },
      [
        "Operators can estimate the admin time spent matching documents with the ",
        estimatorLink,
        ". The result illustrates the numbers entered; it is not a measured loss.",
      ],
      { h2: "Human-approval guardrails" },
      "The system verifies and routes. People decide what is billed, paid, and disputed.",
      [{ strong: "Automated:" }],
      {
        ul: [
          "Attaching received documents to the load ID.",
          "Checking for POD presence and consistency with dispatch.",
          "Comparing invoice charges with agreed rates and recorded accessorials.",
          "Suppressing duplicate records on retries and writing the audit trail.",
        ],
      },
      [{ strong: "Requires explicit human sign-off:" }],
      {
        ul: [
          "Issuing, changing, or posting a customer invoice.",
          "Approving a carrier invoice for settlement.",
          "Adding or waiving an accessorial charge.",
          "Accepting a POD that is illegible, unsigned, or inconsistent with dispatch.",
          "Resolving a customer or carrier dispute.",
        ],
      },
      { h2: "Scope and deliverables" },
      [{ strong: "Deliverables" }],
      {
        ul: [
          "A map of the current path from dispatch to POD to invoice, including document sources and manual matching steps.",
          "A written verification rule set: required documents, match fields, tolerances, and accessorial evidence.",
          "The load-matching workflow, document intake, exception queue, and audit trail connected to the systems in use.",
          "Documentation and a named owner for billing review.",
        ],
      },
      [{ strong: "Milestones" }],
      {
        ol: [
          [
            { strong: "Discovery." },
            " Review a recent billing cycle with dispatch and billing staff and identify where documents and charges drop out.",
          ],
          [
            { strong: "Design." },
            " Agree keys, verification rules, exception reasons, and approvers.",
          ],
          [
            { strong: "Build and parallel run." },
            " Run verification alongside the current billing process for an agreed period.",
          ],
          [
            { strong: "Production handoff." },
            " Train billing reviewers and hand over documentation.",
          ],
        ],
      },
      "Scope and fees are set after discovery. No fixed price is stated here.",
      { h2: "Next step" },
      [
        "Related: ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        " for verification and exception routing, ",
        { text: "software integration", href: "/services/software-integration" },
        " for connecting dispatch, document, and accounting systems, all ",
        { text: "services", href: "/services" },
        ", and ",
        { text: "Charlotte", href: "/charlotte" },
        " for local delivery.",
      ],
      [
        "If delivered loads and invoices are matched by hand today, we can review that process with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
    ],
  },
  {
    path: "/nonprofits/grant-and-impact-reporting",
    eyebrow: "Nonprofits",
    h1: "Charlotte Nonprofit Intake, Grant & Board Impact Reporting Systems",
    title: "Nonprofit Grant & Board Impact Reporting | Charlotte",
    description:
      "Help Charlotte nonprofits collect intake once, count unique participants accurately, and prepare grant and board reports with less manual work.",
    opening:
      "Logixyn builds intake, grant, and board impact reporting systems for Charlotte nonprofits. Participant information is collected once, matched on a stable participant key, and counted as unique people or total attendance according to each funder's definition. Ambiguous matches go to staff review, and program staff approve every figure before it reaches a grant or board report.",
    serviceType: "Nonprofit intake, grant reporting, and board impact reporting systems",
    audienceType:
      "Nonprofit executive directors, program managers, and board treasurers",
    faqs: nonprofitFaqs,
    related: [
      { href: "/nonprofits", label: "Nonprofits" },
      { href: "/services/workflow-automation", label: "Workflow automation" },
      { href: "/services/software-integration", label: "Software integration" },
      { href: "/charlotte", label: "Charlotte" },
      { href: "/blog/nonprofit-grant-reporting-unique-participants", label: "Unique Participants vs. Total Attendance: Clean Nonprofit Grant & Board Reporting Without Double-Counting" },
      { href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte", label: "Volunteer intake and donor reporting" },
      { href: "/nonprofits/multi-program-grant-compliance-tracking-charlotte", label: "multi-funder compliance calendars and restricted-fund tracking" },
    ],
    ctaTitle: "Discuss Your Project",
    ctaText:
      "If grant and board reporting takes staff away from program work before each deadline, we can look at the reporting process with you.",
    body: [
      { h2: "The operational problem" },
      "Many Charlotte nonprofits run programs with lean teams, and the same staff who deliver services also prepare the reports that funders and boards rely on. When intake lives in sign-in sheets, forms, and separate spreadsheets, reporting becomes a recurring crunch in the weeks before a grant deadline or board meeting.",
      {
        ul: [
          [
            { strong: "Repeated data entry." },
            " Participant details are typed again for each program, form, or reporting period.",
          ],
          [
            { strong: "Double-counted participants." },
            " A person who attends several sessions, or takes part in more than one program, is counted more than once when totals are added across sheets.",
          ],
          [
            { strong: "Mixed definitions." },
            " One funder asks for unique participants, another asks for total attendance or service units, and the board asks for both. Without a written definition, the same report can answer the wrong question.",
          ],
          [
            { strong: "Deadline pressure on program staff." },
            " Hours that could go to participants go to reconciling spreadsheets.",
          ],
          [
            { strong: "Hard-to-trace figures." },
            " A board treasurer or funder asks where a number came from, and staff must rebuild it by hand.",
          ],
        ],
      },
      "Accurate, traceable reporting is part of stewardship: it shows donors and funders that the figures they receive were counted carefully and can be explained. The aim is to give staff time back for program work, not to change who does that work.",
      { h2: "Workflow architecture" },
      "The system keeps the forms, databases, and spreadsheets the organization already uses where they work, and adds a consistent path from intake to report.",
      {
        ol: [
          [
            { strong: "Collect once." },
            " Intake captures the participant details the organization needs, with consent handled according to the organization's own privacy practices.",
          ],
          [
            { strong: "Stable participant key." },
            " Each participant receives an internal ID. Matching uses agreed fields, such as name plus date of birth or email, rather than name alone.",
          ],
          [
            { strong: "Attendance linked to the participant." },
            " Each session or service is recorded against the participant ID, so total attendance and unique participants can both be calculated from the same records.",
          ],
          [
            { strong: "Written counting rules." },
            " Each report states its definition: unique participants within a program, unique participants across programs, or total attendance, and the reporting period.",
          ],
          [
            { strong: "Review queue for ambiguous matches." },
            " Records that might be the same person, but do not match cleanly, are held for a staff member to confirm or separate.",
          ],
          [
            { strong: "Idempotent imports." },
            " Re-importing the same sign-in sheet or form export does not create duplicate attendance records.",
          ],
          [
            { strong: "Audit trail." },
            " Merges, separations, exclusions, and approved report figures record who decided, when, and why.",
          ],
        ],
      },
      {
        table: {
          headers: ["Report question", "Count used", "Rule"],
          rows: [
            [
              "How many people did we serve?",
              "Unique participants",
              "Count each participant ID once in the period",
            ],
            [
              "How much service did we deliver?",
              "Total attendance or service units",
              "Count each recorded session or service",
            ],
            [
              "How many people took part across programs?",
              "Organization-wide unique participants",
              "Count each participant ID once across programs, not the sum of program uniques",
            ],
            [
              "Where did this figure come from?",
              "Source records",
              "Trace the figure to participant IDs and attendance records",
            ],
          ],
        },
      },
      [
        { strong: "Fictional example:" },
        " Two programs each report 50 unique participants, and 15 people took part in both. Adding the program totals gives 100, but the organization-wide unique count is 85. These figures are illustrative only, not a measured result.",
      ],
      [
        "For organizations that want to estimate staff time spent on manual reporting, the ",
        estimatorLink,
        " illustrates the hours from the numbers entered. It is not a measured result.",
      ],
      { h2: "Human-approval guardrails" },
      "The system organizes records and prepares counts. Staff remain responsible for participant decisions and for every figure reported to funders and the board.",
      [{ strong: "Automated:" }],
      {
        ul: [
          "Linking intake and attendance records to participant IDs.",
          "Calculating unique participants and total attendance under the written rules.",
          "Flagging possible duplicate participants for review.",
          "Preventing duplicate attendance records on repeated imports.",
          "Preparing draft report tables with source traceability.",
        ],
      },
      [{ strong: "Requires explicit staff review or approval:" }],
      {
        ul: [
          "Confirming or separating records flagged as possible duplicates.",
          "Choosing which counting definition applies to a specific funder or board report.",
          "Approving any figure before it is submitted to a funder or included in a board packet.",
          "Changing counting rules, matching fields, or reporting periods.",
          "Any decision about participant consent or data sharing.",
        ],
      },
      { h2: "Scope and deliverables" },
      [{ strong: "Deliverables" }],
      {
        ul: [
          "A map of current intake sources, spreadsheets, and reporting steps, and where staff time goes before deadlines.",
          "Written counting definitions for each funder and board report.",
          "The participant key, attendance linkage, duplicate review queue, and audit trail connected to the tools in use.",
          "Draft report templates for grant and board reporting, with source traceability.",
          "Documentation and a named staff owner for the review queue.",
        ],
      },
      [{ strong: "Milestones" }],
      {
        ol: [
          [
            { strong: "Discovery." },
            " Review a recent reporting cycle with the executive director and program staff, and identify repeated entry, double-counting, and deadline pressure.",
          ],
          [
            { strong: "Design." },
            " Agree participant keys, counting definitions, review responsibilities, and privacy practices.",
          ],
          [
            { strong: "Build and parallel run." },
            " Produce draft reports alongside the current process for an agreed reporting period and compare figures.",
          ],
          [
            { strong: "Production handoff." },
            " Train staff, and hand over documentation so the organization can maintain the process.",
          ],
        ],
      },
      "Scope and fees are set after discovery. No fixed price is stated here.",
      { h2: "Next step" },
      [
        "Related: ",
        { text: "nonprofits", href: "/nonprofits" },
        " for how Logixyn works with nonprofit organizations, ",
        { text: "workflow automation", href: "/services/workflow-automation" },
        " for intake and reporting steps, ",
        { text: "software integration", href: "/services/software-integration" },
        " for connecting forms and databases, and ",
        { text: "Charlotte", href: "/charlotte" },
        " for local delivery. Related pages also cover ",
        { text: "volunteer intake, verified hours, and donor reporting", href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte" },
        " and ",
        { text: "multi-funder compliance calendars and restricted-fund tracking", href: "/nonprofits/multi-program-grant-compliance-tracking-charlotte" },
        ".",
      ],
      [
        "If grant and board reporting takes staff away from program work before each deadline, we can look at the reporting process with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
    ],
  },
  {
    path: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte",
    eyebrow: "Nonprofits",
    h1: "Volunteer Intake, Program Attendance, and Board-Ready Reporting for Charlotte Nonprofits",
    title: "Nonprofit Volunteer Intake and Donor Reporting | Logixyn",
    description:
      "How Charlotte nonprofits unify volunteer intake, verify hours, hold duplicate records for staff review, and prepare board-ready and donor reports.",
    opening:
      "Charlotte nonprofits can keep volunteer intake, program attendance, and donor records consistent by collecting each person once, giving them a stable internal ID, and verifying volunteer hours against attendance before any total reaches a board packet or donor report. Possible duplicate records wait in a staff review queue, and staff approve every figure before it is shared.",
    serviceType: "Nonprofit volunteer intake, attendance verification, and board and donor reporting systems",
    audienceType:
      "Nonprofit executive directors, volunteer coordinators, program managers, and board treasurers",
    faqs: volunteerIntakeFaqs,
    related: [
      { href: "/nonprofits", label: "Nonprofits" },
      { href: "/nonprofits/grant-and-impact-reporting", label: "Charlotte nonprofit grant and impact reporting" },
      { href: "/blog/nonprofit-intake", label: "Nonprofit intake and reporting checklist" },
      { href: "/blog/nonprofit-grant-reporting-unique-participants", label: "Unique participants vs. total attendance" },
      { href: "/nonprofits/multi-program-grant-compliance-tracking-charlotte", label: "grant compliance calendars and audit-ready funder packets" },
      { href: "/charlotte", label: "Charlotte" },
    ],
    ctaTitle: "Discuss Your Project",
    ctaText:
      "If volunteer hours and donor or board figures are rebuilt by hand before each deadline, we can look at the intake and reporting process with you.",
    body: [
      { h2: "Why do volunteer, attendance, and donor records drift apart?" },
      "Volunteer, attendance, and donor records drift apart when each program collects the same person in its own spreadsheet. A volunteer signs up through one form, attends a program recorded on a paper sheet, and later gives through a donor list kept by someone else. Before a board meeting or a donor report, staff spend hours matching names, checking hours, and deciding whether two similar records are the same person.",
      "For a lean Charlotte nonprofit, that matching time comes out of program work in the week a packet is due. A shared intake record protects that staff capacity and gives the board and donors figures that can be traced back to verified attendance.",
      { h2: "Collect each person once, with a stable ID" },
      "Give every volunteer and participant a stable internal ID at first contact. Later sign-ups, attendance, and giving records link to that ID. Do not match on name alone. Names are shared, spelled differently, and changed.",
      "Keep these fields separate:",
      {
        ul: [
          [
            { strong: "Identity." },
            " Internal ID, name, and a contact method the person agreed to share.",
          ],
          [
            { strong: "Role." },
            " Volunteer, participant, or both. A person can be a volunteer in one program and a participant in another.",
          ],
          [
            { strong: "Status." },
            " Requested, confirmed, attended, canceled, for volunteer shifts. The ",
            { text: "nonprofit intake and reporting checklist", href: "/blog/nonprofit-intake" },
            " explains why a sign-up is not the same as attendance.",
          ],
          [
            { strong: "Hours." },
            " Scheduled hours and verified hours, stored separately.",
          ],
          [
            { strong: "Communication choices." },
            " A shift reminder preference is not permission for fundraising email.",
          ],
          [
            { strong: "Giving." },
            " Donor records link to the same internal ID when the person is also a volunteer or participant, without exposing program details in donor communications.",
          ],
        ],
      },
      { h2: "Verify hours before they reach a report" },
      "Verified volunteer hours come from attendance, not from sign-ups. A coordinator confirms who attended and for how long, and records partial attendance separately from a full shift.",
      {
        table: {
          headers: ["Recorded status", "Counts toward volunteer hours?", "Report treatment"],
          rows: [
            ["Requested", "No", "Interest only"],
            ["Confirmed, not yet attended", "No", "Upcoming shift"],
            ["Attended in full", "Yes, verified hours", "Include after coordinator review"],
            ["Attended in part", "Yes, verified partial hours", "Include the verified partial hours"],
            ["Canceled or no-show", "No", "Exclude from hours"],
          ],
        },
      },
      [
        "Program attendance for participants is a different count from volunteer hours. Keep participant attendance, unique participants, and volunteer hours in separate columns so a board packet does not mix them. For unique participants versus total attendance, see ",
        { text: "unique participants vs. total attendance", href: "/blog/nonprofit-grant-reporting-unique-participants" },
        ".",
      ],
      { h2: "Hold possible duplicates for staff review" },
      "Automatic matching should not merge records on its own when the match is uncertain.",
      {
        table: {
          headers: ["Match result", "What the system does", "Who decides"],
          rows: [
            ["Same internal ID", "Link the new record to that person", "No review needed"],
            ["Same email or phone, different name spelling", "Place in the duplicate hold queue", "Staff member confirms or separates"],
            ["Same name, different contact details", "Place in the duplicate hold queue", "Staff member confirms or separates"],
            ["No match", "Create a new internal ID", "Staff can review later if a near match appears"],
          ],
        },
      },
      "A held record stays out of board and donor totals until a staff member resolves it. The decision, the person, and the date are recorded, so the figure can be explained later.",
      { h2: "Prepare board and donor rollups from the same records" },
      "Board and donor reports should be draft rollups from the verified records, not a new spreadsheet built the week of the meeting.",
      "A board-ready rollup can show, for a stated period:",
      {
        ul: [
          "Verified volunteer hours.",
          "Number of volunteers with verified attendance.",
          "Participant attendance and unique participants, counted separately.",
          "Records still in the duplicate hold queue, shown as unresolved rather than counted.",
          "The date the figures were approved and the staff member who approved them.",
        ],
      },
      "Donor reporting can use the same verified totals, with donor communication preferences respected. Staff approve every figure before it is shared with the board or with donors. The reporting system prepares the draft. It does not send it.",
      [
        "Worksheets and planning material for reviewing operational records are collected under ",
        { text: "Worksheets and planning guides", href: "/resources" },
        ".",
      ],
      [
        "For the broader reporting model, see ",
        { text: "Charlotte nonprofit grant and impact reporting", href: "/nonprofits/grant-and-impact-reporting" },
        " and ",
        { text: "how Logixyn works with nonprofits", href: "/nonprofits" },
        ". Related pages also cover ",
        { text: "grant compliance calendars and audit-ready funder packets", href: "/nonprofits/multi-program-grant-compliance-tracking-charlotte" },
        ".",
      ],
      { h2: "Fictional example: one month of volunteer shifts" },
      [
        { strong: "Fictional example:" },
        " A Charlotte nonprofit runs volunteer shifts across two programs in one month. The sign-up forms show 60 shift requests. After coordinator review, 48 shifts were attended in full, 6 were attended in part, and 6 were canceled or missed. If each full shift is 3 hours and each partial shift is verified at 1.5 hours, verified hours are 48 times 3, plus 6 times 1.5, which is 144 plus 9, or 153 verified volunteer hours. Counting all 60 requests as full shifts would report 180 hours, which overstates the verified total by 27 hours. Separately, 5 records sit in the duplicate hold queue and are left out of the volunteer count until staff resolve them. These figures are illustrative only and are not a result from any organization.",
      ],
      { h2: "Staff capacity and stewardship checklist" },
      {
        ol: [
          "Choose one intake point for volunteers and participants, or agree how existing forms share one internal ID.",
          "Separate requested, confirmed, attended, and canceled statuses.",
          "Record scheduled hours and verified hours separately.",
          "Keep communication choices separate from scheduling.",
          "Send uncertain matches to a duplicate hold queue for staff review.",
          "Keep volunteer hours, participant attendance, and unique participants in separate columns.",
          "Show unresolved held records on the draft rollup instead of counting them.",
          "Have a named staff member approve the figures before the board packet or donor report goes out.",
          "Compare the first draft rollup with the original attendance sheets before extending the process.",
        ],
      },
      [
        "To estimate the staff time spent reconciling records by hand, from your own figures, use the ",
        estimatorLink,
        ". Its result is an illustration from the numbers entered, not a measured result.",
      ],
      { h2: "Discuss Your Project" },
      [
        "If volunteer hours and donor or board figures are rebuilt by hand before each deadline, we can look at the intake and reporting process with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
    ],
  },
  {
    path: "/nonprofits/multi-program-grant-compliance-tracking-charlotte",
    eyebrow: "Nonprofits",
    h1: "Multi-Program Grant Compliance and Funder Reporting for Charlotte Nonprofits",
    title: "Multi-Program Grant Compliance for NC Nonprofits | Logixyn",
    description:
      "Track multi-program grant compliance for Charlotte nonprofits with funder calendars, restricted-fund records, sign-off gates, and audit-ready packets.",
    opening:
      "Charlotte nonprofits that manage several grants can keep funder reporting on schedule by keeping one compliance calendar, tracking restricted funds separately, and requiring a named staff sign-off before each deliverable leaves the office. An audit-ready funder packet is assembled from those approved records, so program staff spend less time rebuilding the same evidence before each deadline.",
    serviceType: "Nonprofit multi-program grant compliance and funder reporting systems",
    audienceType:
      "Nonprofit executive directors, program managers, and board treasurers",
    faqs: grantComplianceFaqs,
    related: [
      { href: "/nonprofits", label: "Nonprofits" },
      { href: "/nonprofits/grant-and-impact-reporting", label: "Charlotte nonprofit grant and impact reporting" },
      { href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte", label: "Volunteer intake and donor reporting" },
      { href: "/blog/nonprofit-grant-reporting-unique-participants", label: "Unique participants vs. total attendance" },
      { href: "/charlotte", label: "Charlotte" },
    ],
    ctaTitle: "Discuss Your Project",
    ctaText:
      "If grant calendars, restricted-fund balances, and funder packets are rebuilt by hand before each deadline, we can look at the compliance workflow with you.",
    body: [
      { h2: "How should a Charlotte nonprofit track compliance across several grants?" },
      "Multi-program grant compliance tracking is the practice of keeping each funder's due dates, restricted-fund activity, required deliverables, and approval records in one controlled place. A Charlotte nonprofit uses that record to prepare a funder report from approved evidence, rather than rebuilding the same packet from separate spreadsheets the week it is due.",
      [
        "This page covers the multi-funder compliance calendar, restricted-fund tracking, deliverable sign-off gates, and the audit-ready funder packet. Intake and impact denominators are covered in ",
        { text: "Charlotte nonprofit grant and impact reporting", href: "/nonprofits/grant-and-impact-reporting" },
        ". Volunteer hours and donor reporting are covered in ",
        { text: "volunteer intake and donor reporting for Charlotte nonprofits", href: "/nonprofits/volunteer-intake-and-donor-reporting-charlotte" },
        ".",
      ],
      { h2: "Keep one compliance calendar for every funder" },
      "Each active grant gets one calendar row. The row names the funder, the award period, the reporting frequency, the next due date, the required deliverable, and the staff owner. Reminders go to that owner before the due date. A missed owner is visible on the calendar instead of discovered after a deadline.",
      {
        table: {
          headers: ["Calendar field", "What it records", "Who keeps it current"],
          rows: [
            ["Funder and award", "The grant name, award period, and restriction summary", "Program or finance owner"],
            ["Reporting frequency", "Monthly, quarterly, or annual, as the agreement states", "Program or finance owner"],
            ["Next due date", "The next report or deliverable date", "Staff owner named on the row"],
            ["Required deliverable", "Narrative, financial report, or supporting schedule", "Staff owner named on the row"],
            ["Sign-off status", "Draft, in review, approved, or submitted", "The reviewer who signs"],
          ],
        },
      },
      "Store the funder's own due date, not a guessed internal date. If an agreement allows a short extension, record the approved extension and who approved it. Do not treat an informal conversation as a changed due date.",
      { h2: "Track restricted funds apart from unrestricted operating funds" },
      "Restricted funds are award dollars that may be used only for the purposes named in the grant agreement. Record the award, the restriction, each expense charged to it, and the remaining balance. Keep unrestricted operating activity in a separate view so a board treasurer can see what is still restricted.",
      {
        table: {
          headers: ["Restricted-fund check", "Pass condition", "Hold condition"],
          rows: [
            ["Expense purpose", "The purpose matches the award restriction", "The purpose is unclear or belongs to another award"],
            ["Award period", "The expense date falls inside the award period", "The date is outside the award period"],
            ["Supporting document", "An invoice, receipt, or allocation note is attached", "The document is missing"],
            ["Remaining balance", "The charge does not exceed the remaining restricted balance", "The charge would exceed the remaining balance"],
          ],
        },
      },
      "A held expense stays out of the funder packet until a named staff member resolves it. The resolution records the decision, the person, and the date. Logixyn LLC (logixyn.com) designs this review step so finance and program staff can explain a balance later without reconstructing it from email.",
      { h2: "Hold each deliverable at a sign-off gate" },
      "A deliverable moves from draft to ready for submission only after a named staff member checks three things: the figures, the supporting documents, and the funder's required format. The gate is a status on the calendar row, not a separate side conversation.",
      {
        ol: [
          "The preparer marks the deliverable as draft and attaches the supporting schedules.",
          "The reviewer compares the draft with the restricted-fund ledger and the compliance calendar.",
          "If a figure cannot be traced, the deliverable returns to draft with a written note.",
          "If the figures trace, the reviewer records approval, the date, and their name.",
          "Only an approved deliverable is marked ready for submission. Submission itself stays with the staff member who owns the funder relationship.",
        ],
      },
      "Staff capacity is the point of the gate. A clear review step keeps program managers from rebuilding evidence after a packet has already gone out, and it gives the board treasurer a record of who approved each figure.",
      { h2: "Assemble an audit-ready funder packet" },
      "An audit-ready funder packet is a set of approved records for one award and one reporting period. It is assembled from the calendar, the restricted-fund ledger, and the sign-off log. It is not a new workbook created the week the report is due.",
      "A packet for a stated period can include:",
      {
        ul: [
          "The approved narrative or financial report.",
          "The restricted-fund ledger for that award and period.",
          "The deliverable checklist, with each item marked complete or still open.",
          "Sign-off names and dates.",
          "Open questions, listed as unresolved rather than omitted.",
          "The staff member who approved the packet.",
        ],
      },
      [
        "For unique participants versus total attendance, which belongs in impact reporting rather than in the compliance ledger, see ",
        { text: "unique participants vs. total attendance", href: "/blog/nonprofit-grant-reporting-unique-participants" },
        ". Planning worksheets for reviewing records before a packet is assembled are listed under ",
        { text: "Worksheets and planning guides", href: "/resources" },
        ". For the broader nonprofit practice, see ",
        { text: "how Logixyn works with nonprofits", href: "/nonprofits" },
        ".",
      ],
      { h2: "Fictional example: one quarter across four grants" },
      [
        { strong: "Fictional example:" },
        " A Charlotte nonprofit has 4 active grants. Across one quarter, the compliance calendar lists 7 deliverables. Staff prepare all 7. A reviewer returns 2 because a restricted expense was charged to the wrong award. After correction, 5 packets are approved on the first review and 2 on the second review. If rebuilding each packet from separate files took 3 hours, and preparing it from the shared calendar and ledger took 1 hour, the fictional preparation time is 7 hours instead of 21 hours. The 14 hours stay available for program work. These figures are illustrative only. They are not a result from any organization, and they are not a quote.",
      ],
      { h2: "Staff capacity and stewardship checklist" },
      {
        ol: [
          "List every active grant with its funder, award period, and staff owner.",
          "Put every reporting due date on one compliance calendar.",
          "Record restricted-fund expenses separately from unrestricted operating activity.",
          "Hold an expense that fails a purpose, period, document, or balance check.",
          "Require a named sign-off before a deliverable is marked ready for submission.",
          "Assemble the funder packet from approved records, and list open questions as unresolved.",
          "Keep intake counts and unique-participant definitions on the impact reporting pages, not mixed into the restricted-fund ledger.",
          "Have the board treasurer or executive director review the approval log before the packet is shared.",
        ],
      },
      [
        "To estimate the staff time spent rebuilding funder packets by hand, from your own figures, use the ",
        estimatorLink,
        ". Its result is an illustration from the numbers entered, not a measured result.",
      ],
      { h2: "Discuss Your Project" },
      [
        "If grant calendars, restricted-fund balances, and funder packets are rebuilt by hand before each deadline, we can look at the compliance workflow with you. ",
        { text: "Discuss Your Project", href: "/contact" },
        ".",
      ],
    ],
  },
];

export function getVerticalLanding(path: string) {
  return verticalLandings.find((page) => page.path === path);
}
