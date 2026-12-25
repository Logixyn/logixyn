import type { BlogPost } from "@/lib/blog";
import type { GuideFaq } from "@/components/guides/GuideBody";
import { GUIDES_PUBLISH_DATE } from "@/lib/resources";
import { wave2GuidePosts } from "@/lib/wave2-guides";
import { wave4GuidePosts } from "@/lib/wave4-guides";
import { wave5GuidePosts } from "@/lib/wave5-guides";

/* Long-form guides, listed with the posts in lib/blog.ts. */

const inspectionFaq: GuideFaq[] = [
  {
    q: "What is an inspection-to-estimate workflow?",
    a: "An inspection-to-estimate workflow is the process that carries a field technician's findings into a draft estimate, checks that the findings are complete, and routes the draft to a person who reviews and approves it before it is sent to the customer."
  },
  {
    q: "Do we need to replace our field service or accounting software?",
    a: "Usually not. Many handoff problems can be reduced by adding structured capture, validation and a scoped connection between the systems you already use. Replacing software is a separate decision that depends on whether your current tools can support the required records and review steps."
  },
  {
    q: "Should estimates be sent to customers automatically?",
    a: "For most commercial service work, a person should review and approve each estimate before it is sent. Automated steps can prepare the draft and flag missing information, while pricing and scope decisions stay with the estimator or manager responsible for them."
  },
  {
    q: "How do we know the workflow is working?",
    a: "Compare the pilot with your current process using measures you agreed in advance, such as time from inspection to draft, inspections returned for missing information, corrections after review, and duplicate drafts. Keep the original process available until the pilot meets those measures."
  }
];

const intakeFaq: GuideFaq[] = [
  {
    q: "What is case ownership in customer intake?",
    a: "Case ownership means one named person or role is accountable for moving each customer request forward until it is resolved. Other people may contribute, but the owner knows the case exists, knows its current state and is responsible for the next step."
  },
  {
    q: "How should requests from different channels be combined?",
    a: "Create one case record per request, regardless of whether it came from a web form, email or phone call. When the same customer follows up about the same issue, link the new message to the existing case, and send uncertain matches to a person to decide."
  },
  {
    q: "What should go to a human-reviewed queue?",
    a: "Send cases to a human-reviewed queue when the customer cannot be matched confidently, the request could belong to more than one team, it may duplicate an open case, an automated draft reply is proposed, or it involves a complaint, safety concern or policy exception."
  },
  {
    q: "Why keep an audit log of case ownership?",
    a: "An audit log records when a case was created, when ownership or status changed, who approved a response and when it was closed. It helps answer customer questions, resolve disagreements between teams and identify where cases stall."
  }
];

const costFaq: GuideFaq[] = [
  {
    q: "What drives the cost of workflow automation?",
    a: "The main drivers are scope, integration complexity, data hygiene, human review and approval controls, error handling, and ongoing maintenance and monitoring. Upfront build costs and recurring software, support and staff monitoring costs should be estimated separately."
  },
  {
    q: "Is staff time freed by automation the same as cash savings?",
    a: "No. Freed staff time is capacity, measured in hours. It becomes a cash saving only when actual spending changes, such as reduced payroll, overtime or contractor costs. New software fees and paid support can increase cash spending even when hours are freed."
  },
  {
    q: "What does the Automation Cost and Value Calculator estimate?",
    a: "It estimates one workflow over 12 steady months, including handling hours freed, net modeled monthly economic value, net modeled monthly cash impact, year-one totals and break-even where monthly value is positive. It is a planning model, not a price quote or guaranteed savings."
  },
  {
    q: "Why start with a fixed-scope pilot?",
    a: "A fixed-scope pilot limits the workflow, connected systems and time period, so the team can measure reviewer time, errors, exceptions and operating cost against a baseline before committing to a larger project."
  }
];

export const guidePosts: BlogPost[] = [
  ...wave5GuidePosts,
  ...wave4GuidePosts,
  ...wave2GuidePosts,
  {
    slug: "inspection-to-estimate-workflow",
    title: "Closing the inspection-to-estimate handoff for commercial service contractors",
    metaTitle: "Inspection-to-Estimate Workflow for NC Contractors | Logixyn",
    description: "How commercial service contractors can close inspection-to-estimate handoff delays with structured field capture, validation and human review.",
    related: "/services/workflow-automation",
    date: GUIDES_PUBLISH_DATE,
    about: ["Inspection-to-estimate workflow", "Commercial service contractors", "Workflow automation"],
    faq: inspectionFaq,
    body: [
      "An inspection-to-estimate workflow is the path a finding takes from the technician on site to an estimate the customer receives. For commercial HVAC, electrical, mechanical and facility service contractors in Charlotte and across North Carolina, that path often runs through paper forms, text messages, photo folders and re-typed line items, adding waiting time and chances for details to be lost.",
      "This guide explains where the handoff usually breaks, and a practical way to close the gap without replacing the field service or accounting software your team already uses.",
      {
        "h2": "Where the handoff usually breaks"
      },
      {
        "h3": "Findings arrive in a format the office has to rebuild"
      },
      "A technician may record findings as free text, a voice note, or a marked-up checklist. The office then interprets that record and rebuilds it as estimate line items. When the wording is ambiguous, the estimate waits until the technician can answer.",
      {
        "h3": "Missing evidence is discovered too late"
      },
      "Commercial customers often expect photos, equipment identifiers, or a clear description of the condition found. If a required photo is missing or unreadable, the problem may only surface when the estimator starts drafting, after the technician has moved on to other sites.",
      {
        "h3": "Nobody owns the gap between \"inspected\" and \"estimated\""
      },
      "Field teams own the inspection. Office teams own the estimate. The time between the two often belongs to no one in particular. Without a visible queue and a named owner, a completed inspection can sit unnoticed until the customer follows up.",
      {
        "h2": "A practical architecture that keeps your current software"
      },
      "The goal is not to replace your field service platform or accounting system. It is to make the handoff between them complete, checkable and visible. Four components usually cover it.",
      {
        "h3": "1. Structured field capture"
      },
      "Give technicians a short, consistent set of fields for each finding: site or asset identifier, finding type, condition, recommended action, quantity or measurement where relevant, and required photos. Use dropdowns or fixed choices where the office needs consistent wording, and keep a free-text note for anything unusual.",
      "Keep the form short enough to finish on site. If technicians find it slower than their current method, they will work around it.",
      {
        "h3": "2. Photo and line-item validation"
      },
      "Before a finding leaves the field, check it against simple rules:",
      {
        "ul": [
          "Every finding has an asset or location identifier.",
          "Required photos are attached and can be opened.",
          "Quantities and measurements are numbers in the expected range.",
          "The finding type maps to a known estimate template or price reference."
        ]
      },
      "A finding that fails a check should be flagged to the technician while they are still on site, or routed to a review queue with the specific problem named. Validation should not silently guess missing values.",
      {
        "h3": "3. A scoped sync between field and office systems"
      },
      "Move validated findings into the system where estimates are prepared through a connection limited to what the workflow needs. In most cases that means reading inspection records and creating or updating a draft estimate, not broad write access to customer or accounting records.",
      [
        "Design the sync so that a repeated submission does not create a second draft, and so that a failed transfer is visible to a person. Our guide on ",
        {
          "text": "how to scope an API connector",
          "href": "/blog/scope-api-connector"
        },
        " covers field ownership and duplicate handling in more detail."
      ],
      {
        "h3": "4. Human-reviewed estimate approval before anything is sent"
      },
      "The workflow should produce a draft, not a sent estimate. An estimator or project manager reviews the draft, confirms scope and pricing against the company's own price or contract records, and approves it before it goes to the customer. Record who approved it and when.",
      "This keeps pricing judgment with the people accountable for it, and it gives the team a clear point to catch errors before a customer sees them.",
      {
        "h2": "Fictional Example: one commercial HVAC inspection"
      },
      [
        {
          "strong": "Fictional Example."
        },
        " The company, site and figures below are invented to illustrate the workflow. They are not a client result."
      ],
      "A fictional commercial HVAC contractor inspects a rooftop unit at an office building. The technician records three findings:",
      {
        "table": {
          "headers": [
            "Finding",
            "Asset ID",
            "Photos required",
            "Photos attached",
            "Validation result"
          ],
          "rows": [
            [
              "Worn belt",
              "RTU-2",
              "1",
              "1",
              "Pass"
            ],
            [
              "Clogged condensate drain",
              "RTU-2",
              "1",
              "0",
              "Flag: missing photo"
            ],
            [
              "Damaged insulation on refrigerant line",
              "RTU-3",
              "1",
              "1",
              "Pass"
            ]
          ]
        }
      },
      "Because the condensate drain finding has no photo, the capture form flags it before the technician leaves the roof. The technician adds the photo, and all three findings pass validation.",
      "The sync creates one draft estimate with three line items linked to the inspection record. If the technician's device resubmits the same inspection after a weak connection, the sync recognizes the existing draft and does not create a second one.",
      "An estimator reviews the draft, adjusts the insulation line after checking the contract terms, and approves it. Only then is the estimate sent. The inspection record shows the approval and the time it happened.",
      {
        "h2": "Acceptance tests before you rely on the workflow"
      },
      "Test with fictional inspections before real customer work depends on the workflow. Useful tests include:",
      {
        "table": {
          "headers": [
            "Test",
            "Expected result"
          ],
          "rows": [
            [
              "Complete inspection with all required fields and photos",
              "One draft estimate is created and placed in the review queue"
            ],
            [
              "Inspection missing a required photo",
              "Flagged with the missing item named; no draft is sent onward"
            ],
            [
              "Same inspection submitted twice",
              "Only one draft estimate exists"
            ],
            [
              "Sync fails partway through",
              "Failure is visible in a queue; no partial draft is treated as complete"
            ],
            [
              "Finding type with no matching estimate template",
              "Routed to a person for manual handling"
            ],
            [
              "Reviewer rejects a draft",
              "Draft returns for correction; nothing is sent to the customer"
            ],
            [
              "Reviewer approves a draft",
              "Approval, reviewer and time are recorded"
            ]
          ]
        }
      },
      "Have a technician and an estimator run these tests together. They will notice practical problems, such as a field label that means different things to each team.",
      {
        "h2": "What to measure during a pilot"
      },
      "Choose a small set of measures before the pilot starts, and compare them with the current process:",
      {
        "ul": [
          "Time from inspection completion to draft estimate ready for review.",
          "Time from draft ready to estimate sent.",
          "Number of inspections returned for missing information.",
          "Number of estimates corrected after review.",
          "Number of duplicate drafts created.",
          "Reviewer time per estimate, including corrections."
        ]
      },
      [
        "Keep the original process available during the pilot. If reviewers spend more time fixing drafts than the workflow saves, stop and revise the capture rules or templates. For help choosing a first workflow and defining pilot success, see ",
        {
          "text": "which workflow to automate first",
          "href": "/blog/first-workflow"
        },
        "."
      ],
      {
        "h2": "When a connector is enough, and when custom software makes sense"
      },
      "A connector is often enough when both systems can exchange the needed records securely, the finding types are stable, and the review step can happen in a tool the office already uses.",
      "Custom software may be worth considering when several crews or locations use different inspection formats, when approval rules differ by customer contract, or when no existing tool shows the queue between inspection and estimate. In that case, sketch the review screen first and have an estimator test it with fictional inspections before building further.",
      [
        "Logixyn's ",
        {
          "text": "services",
          "href": "/services"
        },
        " include ",
        {
          "text": "workflow automation",
          "href": "/services/workflow-automation"
        },
        " and ",
        {
          "text": "custom software and integration",
          "href": "/services/software-integration"
        },
        ". Which fits depends on the systems involved and the rules your team needs."
      ],
      {
        "h2": "A rollout checklist for Charlotte and North Carolina contractors"
      },
      {
        "checklist": [
          "List the inspection types in scope and the estimate templates they map to.",
          "Agree the required fields and photos for each finding type.",
          "Name the person who owns the queue between inspection and estimate.",
          "Confirm which system holds approved pricing.",
          "Define the minimum access the sync needs.",
          "Write acceptance tests, including duplicates and failed transfers.",
          "Run the tests with fictional inspections.",
          "Pilot with one crew or one inspection type.",
          "Compare pilot measures with the current process.",
          "Decide whether to extend, revise or stop."
        ]
      },
      [
        "Once an estimate becomes completed work, the next question is whether that work was billed as approved. The ",
        {
          "text": "job-to-invoice reconciliation worksheet",
          "href": "/resources/job-to-invoice-reconciliation"
        },
        " covers that later step. Logixyn is based in ",
        {
          "text": "Charlotte",
          "href": "/charlotte"
        },
        " and works with businesses across ",
        {
          "text": "North Carolina",
          "href": "/north-carolina"
        },
        "."
      ],
      { faq: inspectionFaq },
      {
        "h2": "Discuss Your Project"
      },
      [
        "If inspection findings in your business wait too long before becoming estimates, we can look at the handoff with you. ",
        {
          "text": "Discuss Your Project",
          "href": "/contact"
        },
        "."
      ]
    ],
  },
  {
    slug: "customer-intake-case-ownership",
    title: "Customer intake and case ownership for commercial service teams",
    metaTitle: "Customer Intake and Case Ownership Guide | Logixyn",
    description: "How commercial service teams route web, email and phone requests to a clear owner, with scoped permissions, audit logs and human-reviewed queues.",
    related: "/services/workflow-automation",
    date: GUIDES_PUBLISH_DATE,
    about: ["Customer intake", "Case ownership", "Service request routing"],
    faq: intakeFaq,
    body: [
      "Customer intake is how a business receives requests from customers. Case ownership is the rule that says who is responsible for each request until it is resolved. For commercial service businesses, requests arrive through web forms, shared email inboxes, phone calls and sometimes customer portals, and they often need input from more than one department.",
      [
        "This guide covers how to route those requests, assign a clear owner, and keep a record of what happened, while people review anything uncertain. It is written for commercial and multi-department service teams. Nonprofit volunteer intake is covered separately in our ",
        {
          "text": "nonprofit intake and reporting checklist",
          "href": "/blog/nonprofit-intake"
        },
        "."
      ],
      {
        "h2": "What case ownership means"
      },
      "A case has an owner when one named person or role is accountable for moving it forward, even if several people contribute. Ownership does not mean doing every task. It means someone knows the case exists, knows its current state, and is responsible for the next step.",
      "Without clear ownership, a request can be seen by several people and acted on by none. The customer experiences this as silence or repeated questions.",
      {
        "h2": "Where multi-channel intake loses track of requests"
      },
      {
        "h3": "Web forms"
      },
      "A web form usually creates a structured record, which helps. Problems start when form submissions go to an inbox that nobody monitors consistently, or when the form collects too little information to route the request correctly.",
      {
        "h3": "Email"
      },
      "Email is flexible, but threads split, get forwarded, and collect replies from several staff members. A customer who sends a new request in an old thread can be missed, and two staff members may reply differently to the same question.",
      {
        "h3": "Phone and triage"
      },
      "Phone requests depend on whoever answers writing them down and passing them on. If the note lacks a customer identifier, a callback number or a clear description, the next person has to start over. Calls that need a specialist may wait in a general queue.",
      "Each channel can work on its own. The difficulty is seeing all requests in one place and knowing who owns each one.",
      {
        "h2": "Give every request one record and one owner"
      },
      "Start by creating one case record per request, regardless of channel. A useful record includes:",
      {
        "ul": [
          "a stable case ID;",
          "the customer or account identifier used in your existing systems;",
          "the channel the request came from;",
          "the request type;",
          "the date and time received;",
          "the current owner;",
          "the current status;",
          "the next action and its due time."
        ]
      },
      "When the same customer contacts you again about the same issue, link the new message to the existing case instead of opening a duplicate. When it is unclear whether a message is new or a follow-up, send it to a person to decide.",
      {
        "h2": "Route by rules people can read"
      },
      "Routing rules decide which team or person receives a case. Write them in plain language so staff can check them, for example:",
      {
        "table": {
          "headers": [
            "Condition",
            "Route to"
          ],
          "rows": [
            [
              "Request type is a service visit for an existing contract",
              "Service coordination"
            ],
            [
              "Request type is a billing question",
              "Billing"
            ],
            [
              "Request mentions a safety concern",
              "On-call supervisor, immediately"
            ],
            [
              "Customer account cannot be identified",
              "Intake review queue"
            ],
            [
              "Request type is unclear",
              "Intake review queue"
            ]
          ]
        }
      },
      "Keep the rules few and specific at first. Every rule should have a fallback, so a request that matches nothing still reaches a person.",
      {
        "h2": "Set response targets and escalation"
      },
      "A response target is the time within which a case should receive a first response or reach its next step. Set targets by request type, based on what your team can reliably meet and what you have agreed with customers.",
      "Define what happens when a target is at risk:",
      {
        "ol": [
          "The owner is reminded before the target passes.",
          "If the owner does not act, the case is escalated to a named backup role.",
          "Escalations are recorded, so recurring bottlenecks can be reviewed."
        ]
      },
      "Escalation should move responsibility visibly. It should not quietly reassign cases without anyone noticing.",
      {
        "h2": "Scope permissions to the work"
      },
      "Give each role access to the cases and fields it needs. A billing reviewer may need invoice references but not the ability to change service schedules. A technician may need case details for assigned visits but not access to every customer's history.",
      "Review permissions when roles change. Keep credentials in your approved password management process, and avoid shared logins, which make it impossible to tell who made a change.",
      {
        "h2": "Keep an audit log of ownership and decisions"
      },
      "An audit log records important changes to a case: when it was created, when ownership changed, when status changed, who approved a response, and when it was closed. It helps answer customer questions, resolve disputes between teams, and find where cases stall.",
      "Record roles or user accounts rather than copying customer details into free-text notes. Decide how long logs are kept according to your own policies.",
      {
        "h2": "Use human-reviewed service queues"
      },
      "Automation can label, route and prioritize requests, but some requests will be ambiguous. A human-reviewed service queue holds those cases for a person to classify or approve.",
      "Send a case to review when:",
      {
        "ul": [
          "the customer or account cannot be matched confidently;",
          "the request could belong to more than one team;",
          "the request may be a duplicate of an open case;",
          "an automated draft reply is proposed;",
          "the request involves a complaint, safety concern or exception to policy."
        ]
      },
      "Draft replies should be reviewed by a person before they are sent, unless your team has deliberately approved a narrow, low-risk exception.",
      {
        "h2": "Fictional Example: a commercial facilities service request"
      },
      [
        {
          "strong": "Fictional Example."
        },
        " The company, customer and timings below are invented to illustrate the workflow. They are not a client result."
      ],
      "A fictional commercial facilities service company receives a web form from an office tenant reporting that a meeting room has no heat. The form creates case FS-2041 with the tenant account ID, request type \"heating\" and the time received.",
      "The routing rules send FS-2041 to service coordination, and the coordinator on duty becomes the owner. An hour later, the tenant emails the shared inbox about the same room. The workflow finds the open case with the same account and issue and suggests linking the email to FS-2041. Because the match depends on the wording of the email, the suggestion goes to the intake review queue, where a staff member confirms the link.",
      "The coordinator schedules a technician. When the first-response target approaches, the coordinator is reminded. The audit log records the case creation, the confirmed link, the owner and the scheduling update. The tenant receives one consistent reply, approved by the coordinator.",
      {
        "h2": "Acceptance tests for an intake workflow"
      },
      {
        "table": {
          "headers": [
            "Test",
            "Expected result"
          ],
          "rows": [
            [
              "Web form submission with a known account",
              "One case is created, routed and assigned an owner"
            ],
            [
              "Follow-up email about an open case",
              "Suggested link to the existing case; a person confirms if uncertain"
            ],
            [
              "Phone note without a customer identifier",
              "Sent to the intake review queue"
            ],
            [
              "Request matching no routing rule",
              "Reaches the fallback owner"
            ],
            [
              "Owner does not respond before the target",
              "Reminder, then escalation to the backup role, both logged"
            ],
            [
              "User without permission tries to change a restricted field",
              "Change is refused"
            ],
            [
              "Automated draft reply",
              "Held for human approval before sending"
            ]
          ]
        }
      },
      "Run these tests with fictional requests before live customer requests depend on the workflow.",
      {
        "h2": "Nonprofit intake is a different problem"
      },
      [
        "Nonprofit intake often involves volunteers, program participants and reporting obligations that differ from commercial customer service. Our ",
        {
          "text": "nonprofit intake and reporting checklist",
          "href": "/blog/nonprofit-intake"
        },
        " covers separating volunteer shift requests from attendance, keeping communication preferences separate, and reconciling hours before board reporting. If your organization is a nonprofit, start there."
      ],
      [
        "For commercial teams choosing where to begin, ",
        {
          "text": "which workflow to automate first",
          "href": "/blog/first-workflow"
        },
        " explains how to pick a small, testable step. If you are weighing the cost of automating intake, see the ",
        {
          "text": "workflow automation cost guide",
          "href": "/blog/workflow-automation-cost"
        },
        ". Logixyn's ",
        {
          "text": "services",
          "href": "/services"
        },
        " include ",
        {
          "text": "software integration",
          "href": "/services/software-integration"
        },
        " and ",
        {
          "text": "workflow automation",
          "href": "/services/workflow-automation"
        },
        ", and Logixyn is based in ",
        {
          "text": "Charlotte",
          "href": "/charlotte"
        },
        "."
      ],
      { faq: intakeFaq },
      {
        "h2": "Discuss Your Project"
      },
      [
        "If customer requests in your business arrive through several channels and ownership is hard to track, we can review the intake process with you. ",
        {
          "text": "Discuss Your Project",
          "href": "/contact"
        },
        "."
      ]
    ],
  },
  {
    slug: "workflow-automation-cost",
    title: "What drives workflow automation cost, and how to estimate value honestly",
    metaTitle: "Workflow Automation Cost: A Practical Guide | Logixyn",
    description: "What drives workflow automation cost, how freed capacity differs from cash impact, and how to scope a small fixed-scope pilot before committing.",
    related: "/services/workflow-automation",
    date: GUIDES_PUBLISH_DATE,
    about: ["Workflow automation cost", "Automation value estimation", "Fixed-scope pilot"],
    faq: costFaq,
    body: [
      "Workflow automation cost is the total of what it takes to build, connect, test, run and maintain an automated process. It includes upfront and recurring expenses, shaped largely by the systems, data and review steps around the automation.",
      "This guide explains the main cost drivers, why hours freed and cash saved differ, and how to scope a small fixed-scope pilot before committing. It describes the Logixyn Automation Cost and Value Calculator, whose tabs, inputs and results are set out below. The calculator file is not offered as a download.",
      {
        "h2": "Start with one workflow and a measured baseline"
      },
      "Cost and value can only be estimated for a defined workflow. Choose one process with a clear start and finish, such as reviewing completed jobs against invoices or routing customer requests to an owner.",
      [
        "Measure a representative batch of completed cases, including normal exceptions: eligible items per month and minutes per item. Avoid relying on vendor headline estimates. If you are still choosing which process to start with, see ",
        {
          "text": "which workflow to automate first",
          "href": "/blog/first-workflow"
        },
        "."
      ],
      {
        "h2": "The main cost drivers"
      },
      {
        "h3": "Scope"
      },
      "Scope is the number of steps, request types, exceptions and decisions included. One request type with a few known exceptions costs less to build and test than many variations, and is easier to measure.",
      {
        "h3": "Integration complexity"
      },
      "Connecting systems adds cost when access is limited, data formats differ, identifiers do not match, or a system cannot reliably detect duplicate updates. Each connection needs decisions about which system owns each field and what happens when a transfer fails or repeats.",
      {
        "h3": "Data hygiene"
      },
      "If source records contain missing IDs, inconsistent formats or duplicates, the automation needs rules to detect them and a queue for people to resolve them. Cleaning data before a pilot, and agreeing how new errors will be handled, affects both upfront and ongoing cost.",
      {
        "h3": "Human review and approval controls"
      },
      "Many workflows should prepare work for a person to approve rather than act on their own. Review screens, approval records and permission controls add build effort, but they reduce the risk of an incorrect action reaching a customer or an accounting record.",
      {
        "h3": "Error handling"
      },
      "A reliable workflow detects failed transfers, partial updates and repeated submissions, and makes them visible. Logging, alerts, retry rules and a way to pause the workflow are part of the cost, and they matter most when something goes wrong.",
      {
        "h3": "Maintenance and monitoring"
      },
      "After launch, someone monitors the workflow, handles exceptions, updates it when connected systems change, and reviews results. Include internal monitoring time and any paid support as ongoing costs.",
      {
        "h2": "Upfront costs and recurring costs"
      },
      {
        "table": {
          "headers": [
            "Cost type",
            "Examples"
          ],
          "rows": [
            [
              "Upfront cash",
              "Build and implementation, setup fees, migration, paid training, other fixed setup costs"
            ],
            [
              "Upfront staff capacity",
              "Existing staff time spent on training, acceptance testing or migration"
            ],
            [
              "Recurring cash",
              "New or increased software or usage fees, paid support, added infrastructure or vendor costs"
            ],
            [
              "Recurring staff capacity",
              "Monitoring, troubleshooting and administration by existing staff"
            ]
          ]
        }
      },
      "Keep these separate, and do not count the same expense twice.",
      {
        "h2": "Capacity freed is not the same as cash saved"
      },
      "Capacity freed is the staff time a workflow no longer requires for handling items. It is measured in hours. Those hours have value if staff use them for other work, but they do not reduce spending unless payroll, overtime or contractor costs actually change.",
      [
        "When the same admin steps keep repeating, it also helps to ",
        {
          "text": "compare automation with hiring another operations admin",
          "href": "/blog/workflow-automation-vs-hiring-ops-admin"
        },
        " before treating freed hours as a hiring decision."
      ],
      "Direct cash impact is the change in money spent. It includes new software fees, paid support and any real change in payroll. A workflow can free meaningful staff time while increasing monthly cash spending, if staff remain paid the same and new subscriptions are added.",
      "Treating freed hours as cash savings can make a project look better than it is. Reporting both figures separately keeps the decision honest.",
      {
        "h2": "How the Automation Cost and Value Calculator models one workflow"
      },
      "The calculator models one workflow with steady monthly volume over 12 months. It has three tabs: Calculator, Fictional scenarios and How to use. You enter 14 inputs in the blue cells, and all 14 are required, including explicit zeros. An input check shows Enter inputs, Incomplete, Invalid, or Ready.",
      "The inputs cover:",
      {
        "ul": [
          "eligible items per month, manual handling minutes per item, and pilot handling minutes per item, including remaining review and rework;",
          "loaded handling cost per hour;",
          "extra monthly monitoring hours and the loaded monitoring cost per hour;",
          "incremental monthly software or usage fees, paid support, and other monthly cash costs;",
          "one-time build or implementation cash cost, other one-time cash costs, and one-time noncash staff capacity cost;",
          "the share of the handling time change that affects cash, and the share of monitoring cost that affects cash."
        ]
      },
      "The cash shares should be zero unless actual spending changes.",
      "The results include handling hours freed, net modeled monthly economic value, net modeled monthly cash impact, year-one modeled net economic value, year-one modeled net cash impact, and economic and cash break-even in whole months. Break-even is shown only when the monthly figure is positive. The calculator is an assumption-based planning model, not a price quote, guaranteed savings or an accounting calculation. It excludes revenue uplift, taxes, financing and ramp-up.",
      {
        "h2": "Fictional Example: the capacity-only scenario"
      },
      [
        {
          "strong": "Fictional Example."
        },
        " The capacity-only scenario is one of nine invented test cases in the calculator's Fictional scenarios tab. It is not a customer result, a quote or a market assumption."
      ],
      {
        "table": {
          "headers": [
            "Input",
            "Fictional value"
          ],
          "rows": [
            [
              "Eligible items / month",
              "180"
            ],
            [
              "Manual handling minutes / item",
              "9"
            ],
            [
              "Pilot handling minutes / item",
              "4"
            ],
            [
              "Loaded handling cost / hour",
              "28"
            ],
            [
              "Extra monthly monitoring hours",
              "2"
            ],
            [
              "Loaded monitoring cost / hour",
              "28"
            ],
            [
              "Incremental software / usage fees per month",
              "45"
            ],
            [
              "Incremental paid support / month",
              "0"
            ],
            [
              "Other incremental monthly cash cost",
              "0"
            ],
            [
              "One-time build / implementation (cash)",
              "900"
            ],
            [
              "Other one-time cash cost",
              "0"
            ],
            [
              "One-time noncash staff capacity cost",
              "0"
            ],
            [
              "Share of handling time change affecting cash",
              "0%"
            ],
            [
              "Share of monitor cost affecting cash",
              "0%"
            ]
          ]
        }
      },
      {
        "table": {
          "headers": [
            "Result",
            "Fictional value"
          ],
          "rows": [
            [
              "Before monthly handling hours",
              "27"
            ],
            [
              "After monthly handling hours",
              "12"
            ],
            [
              "Handling hours freed",
              "15"
            ],
            [
              "Gross handling capacity value / month",
              "420"
            ],
            [
              "Additional monitoring capacity cost / month",
              "56"
            ],
            [
              "Incremental recurring cash expenses / month",
              "45"
            ],
            [
              "Net modeled monthly economic value",
              "319"
            ],
            [
              "Net modeled monthly cash impact",
              "−45"
            ],
            [
              "Total initial cash cost",
              "900"
            ],
            [
              "Year-one modeled net economic value",
              "2,928"
            ],
            [
              "Year-one modeled net cash impact",
              "−1,440"
            ],
            [
              "Economic break-even (whole months)",
              "3"
            ],
            [
              "Cash break-even",
              "No positive monthly cash impact"
            ]
          ]
        }
      },
      "The scenario frees 15 handling hours a month, and its modeled economic value is 319 per month after monitoring capacity and software fees. Because staff pay does not change, the monthly cash impact is −45, the cost of the new software fees. The economic view and the cash view lead to different conclusions, which is why the calculator reports them separately.",
      "For comparison, the calculator's fictional cash-and-capacity scenario uses different volumes and fees, assumes half of the handling time change affects cash, and shows a positive monthly cash impact of 190. Its fictional slower-workflow scenario shows negative hours freed. Both are invented test cases.",
      {
        "h2": "Stress-test the assumptions"
      },
      "Before relying on a result, change one assumption at a time in a private working copy of your own model:",
      {
        "ul": [
          "lower and higher monthly volume;",
          "longer remaining review time per item;",
          "higher usage fees;",
          "more monitoring hours;",
          "a cash share of zero, if you had assumed savings in payroll."
        ]
      },
      "If the decision changes when one assumption moves modestly, the pilot should measure that assumption directly.",
      {
        "h2": "Scope a small fixed-scope pilot before committing"
      },
      "A fixed-scope pilot limits the workflow, the systems connected and the time period, so cost and results can be assessed before a larger commitment. A practical pilot scope states:",
      {
        "ol": [
          "The one workflow and the request types included.",
          "The systems connected and the access required.",
          "Which steps remain human-reviewed.",
          "How exceptions and failed transfers are handled.",
          "Acceptance criteria: accepted and held cases, error and rework limits, reviewer time and operating cost.",
          "The baseline measures to compare against.",
          "The conditions for stopping or revising the pilot.",
          "What happens to the workflow and its data if it is stopped."
        ]
      },
      [
        "Two workflows that can be scoped this way are described in the ",
        {
          "text": "job-to-invoice reconciliation worksheet guide",
          "href": "/resources/job-to-invoice-reconciliation"
        },
        " and the ",
        {
          "text": "customer intake and case ownership guide",
          "href": "/blog/customer-intake-case-ownership"
        },
        ". Logixyn's ",
        {
          "text": "services",
          "href": "/services"
        },
        " include ",
        {
          "text": "workflow automation",
          "href": "/services/workflow-automation"
        },
        ", and Logixyn is based in ",
        {
          "text": "Charlotte",
          "href": "/charlotte"
        },
        "."
      ],
      { faq: costFaq },
      {
        "h2": "Discuss Your Project"
      },
      [
        "If you are weighing the cost of automating a workflow and want to scope a small pilot, we can review the assumptions with you. ",
        {
          "text": "Discuss Your Project",
          "href": "/contact"
        },
        "."
      ]
    ],
  },
];
