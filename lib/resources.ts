import type { GuideBlock, GuideFaq } from "@/components/guides/GuideBody";

export type ResourceGuide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** ISO publish date. */
  date: string;
  dateModified?: string;
  related: string;
  about?: string[];
  faq: GuideFaq[];
  body: GuideBlock[];
};

/** Publish date shared by the four guides. */
export const GUIDES_PUBLISH_DATE = "2026-12-25";

const reconciliationFaq: GuideFaq[] = [
  {
    q: "What does the job-to-invoice reconciliation worksheet check?",
    a: "It checks each entered job for a valid, unique job ID, a completed and billable status, a valid approved amount, a complete accounting source, consistent invoice counts and totals, and exceptions. It then compares the approved amount with the posted total and assigns a review status."
  },
  {
    q: "Does a blank posted total mean the job was not invoiced?",
    a: "No. A blank or unavailable source is not zero. Enter numeric 0 only when you have confirmed that no posted invoice exists after checking the relevant accounting source as of the cutoff. A blank posted total is held for review."
  },
  {
    q: "Is the underbilling review amount lost revenue?",
    a: "No. A positive difference between the approved amount and the posted amount is potential underbilling to investigate, not confirmed lost or recoverable revenue. The worksheet does not identify cash collection or prove savings."
  },
  {
    q: "When should we move from the spreadsheet to an automated workflow?",
    a: "Consider it when job volume exceeds what 100-row scopes can handle, exports need repeated cleanup, the same exceptions recur without a resolution history, or several reviewers lack a shared record of ownership. Any automated version should keep human review of each correction and should not post entries automatically."
  }
];

export const resources: ResourceGuide[] = [
  {
    slug: "job-to-invoice-reconciliation",
    title: "Job-to-invoice reconciliation worksheet: how to review completed jobs against posted invoices",
    metaTitle: "Job-to-Invoice Reconciliation Worksheet Guide | Logixyn",
    description: "How to use the Logixyn job-to-invoice reconciliation worksheet: tabs, status rules, a labeled fictional example and when to automate review.",
    related: "/services/workflow-automation",
    date: GUIDES_PUBLISH_DATE,
    about: ["Job-to-invoice reconciliation", "Invoice review", "Workflow automation"],
    faq: reconciliationFaq,
    body: [
      "Job-to-invoice reconciliation means checking that each completed, approved billable job has a matching posted invoice for the approved amount. When jobs and invoices live in different systems, a completed job can be left unbilled, billed as a draft only, or posted for a different amount.",
      "The Logixyn job-to-invoice reconciliation worksheet helps a reviewer sort these cases. This guide explains its tabs, rules and status categories, using its fictional example.",
      "The worksheet layout, columns, status rules and fictional example are set out in full on this page, so you can follow the method and build the same checks in your own spreadsheet. The worksheet file is not offered as a download.",
      {
        "h2": "What the worksheet does, and what it does not do"
      },
      "The worksheet is a triage tool. It does not:",
      {
        "ul": [
          "post invoices or accounting entries;",
          "send emails or reminders;",
          "confirm that an invoice was paid;",
          "prove savings or identify lost revenue;",
          "provide accounting or audit assurance."
        ]
      },
      "A positive difference is potential underbilling to investigate, not confirmed lost or recoverable revenue. Overbilling is tracked separately.",
      {
        "h2": "The four tabs"
      },
      {
        "h3": "Start here"
      },
      "Start here explains the preparation steps: choose a job completion date range and an accounting as-of time, use one currency, and put expected and posted figures on the same net-of-tax basis.",
      "Two rules apply throughout: enter numeric 0 only for a verified absence, because a blank or unavailable source is not zero; and never paste customer names, addresses, account numbers or personal data.",
      {
        "h3": "Enter jobs"
      },
      "Enter jobs is the blank working tab, with up to 100 records in rows 6 to 105, one row per unique work-order ID. You edit only the blue input columns A to J:",
      {
        "table": {
          "headers": [
            "Column",
            "Input",
            "Allowed values or format"
          ],
          "rows": [
            [
              "A",
              "Work order ID",
              "Letters, digits, hyphen or underscore"
            ],
            [
              "B",
              "Job status",
              "Completed, Open, Canceled, Unknown"
            ],
            [
              "C",
              "Billable?",
              "Yes, No, Unknown"
            ],
            [
              "D",
              "Approved net amount",
              "From the price or contract record"
            ],
            [
              "E",
              "Accounting source",
              "Complete, Incomplete, Unavailable"
            ],
            [
              "F",
              "Distinct posted invoices",
              "Whole number"
            ],
            [
              "G",
              "Posted net total",
              "Number, excluding drafts"
            ],
            [
              "H",
              "Draft net amount (optional)",
              "Number"
            ],
            [
              "I",
              "Exception?",
              "Yes, No, Unknown"
            ],
            [
              "J",
              "Evidence note (non-sensitive)",
              "Neutral note"
            ]
          ]
        }
      },
      "Columns K to M are formulas: review status and the two review amounts. The top summary counts rows by category and totals both review amounts. The blank Enter jobs tab shows 0 for every summary value.",
      {
        "h3": "Fictional example"
      },
      "Fictional example uses the same columns and formulas with 22 invented rows, including duplicate IDs, a missing source, a draft-only invoice and an overbilled job. It illustrates the controls, not a client result.",
      {
        "h3": "Review log"
      },
      "The Review log records follow-up separately from the snapshot. Copy each flagged job or hold into it and record:",
      {
        "ul": [
          "snapshot cutoff (UTC), original row number, and job ID or neutral key;",
          "review status at cutoff, the issue or next check, accountable role and target review date;",
          "disposition: Open, Investigating, Awaiting evidence, Resolved — no change, Resolved — verified correction, or Escalated;",
          "resolved date and a neutral correction or evidence reference, if confirmed."
        ]
      },
      "Use roles or neutral IDs, not personal names.",
      {
        "h2": "Job ID rules and duplicate detection"
      },
      "Matching uses the exact job ID, not names or approximate matches:",
      {
        "ol": [
          [
            "If a row has data but no job ID, it is held as ",
            {
              "strong": "Hold — missing job ID"
            },
            "."
          ],
          [
            "An ID may contain only letters, digits, hyphens and underscores. Spaces, punctuation such as periods or slashes, and accented characters cause ",
            {
              "strong": "Hold — invalid job ID"
            },
            "."
          ],
          [
            "If the same ID appears more than once in rows 6 to 105, every copy is held as ",
            {
              "strong": "Hold — duplicate job ID"
            },
            ". Duplicate matching is case-insensitive, so ",
            {
              "code": "Dup-1"
            },
            " and ",
            {
              "code": "dup-1"
            },
            " count as the same ID."
          ]
        ]
      },
      "For more than 100 jobs, use separate copies for scopes that do not overlap, and do not count the same ID across worksheets.",
      {
        "h2": "How each row gets a review status"
      },
      "After the ID checks, the status formula applies these rules in order:",
      {
        "ol": [
          [
            "Open or canceled jobs are ",
            {
              "strong": "Excluded — not completed"
            },
            ". Any other status that is not Completed is ",
            {
              "strong": "Hold — job status"
            },
            "."
          ],
          [
            "Jobs marked not billable are ",
            {
              "strong": "Excluded — nonbillable"
            },
            ". Unknown billability is ",
            {
              "strong": "Hold — billability"
            },
            "."
          ],
          [
            "An exception marked Yes or Unknown is ",
            {
              "strong": "Hold — exception"
            },
            ". Exceptions include credits, voids, refunds, deposits, split or combined invoices, tax or currency differences, disputed prices, and unclear mapping."
          ],
          [
            "A missing, negative or over-precise approved amount is ",
            {
              "strong": "Hold — approved amount"
            },
            "."
          ],
          [
            "An accounting source that is not Complete is ",
            {
              "strong": "Hold — accounting source"
            },
            "."
          ],
          [
            "Invalid invoice counts or posted totals, including a posted total when the invoice count is zero, are ",
            {
              "strong": "Hold — invoice count/amount"
            },
            "."
          ],
          [
            "More than one posted invoice is ",
            {
              "strong": "Hold — multiple posted invoices"
            },
            ", for manual review rather than automatic aggregation."
          ],
          [
            "An invalid draft amount is ",
            {
              "strong": "Hold — draft amount"
            },
            ". A draft amount is never counted as posted."
          ],
          [
            "If the approved amount equals the posted total, the row is ",
            {
              "strong": "Matched"
            },
            "."
          ],
          [
            "If nothing is posted and a draft amount exists, the row is ",
            {
              "strong": "Draft only — review"
            },
            ". If nothing is posted and there is no draft, it is ",
            {
              "strong": "No posted invoice — review"
            },
            "."
          ],
          [
            "Otherwise, a posted total below the approved amount is ",
            {
              "strong": "Underbilled — review"
            },
            ", and a posted total above it is ",
            {
              "strong": "Overbilled — review"
            },
            "."
          ]
        ]
      },
      {
        "h2": "The four status categories"
      },
      {
        "table": {
          "headers": [
            "Category",
            "Statuses included",
            "Meaning"
          ],
          "rows": [
            [
              "Review",
              "Draft only — review; No posted invoice — review; Underbilled — review; Overbilled — review",
              "The row passed the checks and shows a difference or missing posted invoice to investigate"
            ],
            [
              "Held",
              "Any status starting with Hold",
              "The row cannot be assessed until missing, invalid or uncertain information is resolved"
            ],
            [
              "Matched",
              "Matched",
              "The approved amount equals the posted total"
            ],
            [
              "Excluded",
              "Excluded — not completed; Excluded — nonbillable",
              "The job is outside the reconciliation scope and is not a revenue gap"
            ]
          ]
        }
      },
      "Resolve held rows before relying on the review totals.",
      [
        "For a rough first look before you compare records, try the ",
        {
          "text": "unbilled work and admin time estimator",
          "href": "/tools/ops-leak-estimator"
        },
        " with your own numbers."
      ],
      {
        "h2": "Fictional Example: 22 invented rows"
      },
      [
        {
          "strong": "Fictional Example."
        },
        " All rows, IDs and amounts below are invented and illustrate the worksheet's controls. They are not a client result."
      ],
      "Summary of the Fictional example tab:",
      {
        "table": {
          "headers": [
            "Summary",
            "Value"
          ],
          "rows": [
            [
              "Rows entered",
              "22"
            ],
            [
              "Review rows",
              "4"
            ],
            [
              "Held rows",
              "13"
            ],
            [
              "Matched",
              "2"
            ],
            [
              "Excluded",
              "3"
            ],
            [
              "Underbilling review",
              "1,450"
            ],
            [
              "Overbilling review",
              "50"
            ]
          ]
        }
      },
      "Selected rows:",
      {
        "table": {
          "headers": [
            "Job ID",
            "Situation",
            "Review status",
            "Underbilling review",
            "Overbilling review"
          ],
          "rows": [
            [
              "WO-101",
              "Approved 420, one posted invoice for 420",
              "Matched",
              "0",
              "0"
            ],
            [
              "WO-102",
              "Approved 650, no posted invoice, draft of 650",
              "Draft only — review",
              "650",
              "0"
            ],
            [
              "WO-106",
              "Approved 500, no posted invoice, draft 0",
              "No posted invoice — review",
              "500",
              "0"
            ],
            [
              "WO-108",
              "Approved 800, posted 500",
              "Underbilled — review",
              "300",
              "0"
            ],
            [
              "WO-110",
              "Approved 500, posted 550",
              "Overbilled — review",
              "0",
              "50"
            ],
            [
              "WO-112 (twice)",
              "Same ID on two rows",
              "Hold — duplicate job ID",
              "—",
              "—"
            ]
          ]
        }
      },
      "The 1,450 underbilling review total is 650 + 500 + 300. The 50 overbilling review comes from WO-110. Neither is a confirmed loss or recovery.",
      {
        "h2": "Working through flagged rows safely"
      },
      {
        "ol": [
          "Resolve held rows first by correcting IDs, confirming billability, or completing the source check.",
          "Copy each review row and remaining hold to the Review log, with an accountable role and target review date.",
          "Compare job documentation with invoice records, and make any adjustment through your normal approved billing process.",
          "Record the disposition and, only when independently verified, a correction reference.",
          "Save a dated copy at each cutoff, and track review rows, holds, approved corrections, resolution time and actual cash received separately."
        ]
      },
      {
        "h2": "When a spreadsheet is no longer enough"
      },
      "A spreadsheet suits a periodic review of up to 100 jobs per scope. Signs that a team may need an automated, human-reviewed exception workflow include:",
      {
        "ul": [
          "more jobs per period than 100-row scopes can handle comfortably;",
          "exports that need repeated manual cleanup;",
          "recurring exceptions with no record of past resolutions;",
          "several reviewers without a shared log of ownership."
        ]
      },
      [
        "An automated version should keep the same controls: exact ID matching, holds for uncertain data, no automatic posting, human decisions on corrections, and an audit trail. Before building one, estimate cost and value with the ",
        {
          "text": "workflow automation cost guide",
          "href": "/blog/workflow-automation-cost"
        },
        ". For operating a connection after launch, see ",
        {
          "text": "who owns an integration after launch",
          "href": "/blog/integration-handoff"
        },
        "."
      ],
      [
        "Turning inspection findings into estimates is covered in the ",
        {
          "text": "inspection-to-estimate workflow guide",
          "href": "/blog/inspection-to-estimate-workflow"
        },
        ". Related guides also cover ",
        {
          "text": "QuickBooks and field service dispatch integration",
          "href": "/blog/quickbooks-field-service-integration-charlotte"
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
      { faq: reconciliationFaq },
      {
        "h2": "Discuss Your Project"
      },
      [
        "If completed jobs in your business are hard to match against posted invoices, we can review the process with you. ",
        {
          "text": "Discuss Your Project",
          "href": "/contact"
        },
        "."
      ]
    ],
  },
];

export function getResource(slug: string) {
  return resources.find((r) => r.slug === slug);
}

export function formatResourceDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
