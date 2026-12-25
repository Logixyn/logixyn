export const solutions = [
  {
    "slug": "voice-ai",
    "name": "Logixyn Voice AI",
    "intro": "Give callers a way to request an appointment when staff are busy.",
    "example": "An AI receptionist asks for a preferred time and routes the request to the office. Staff confirm availability.",
    "checks": "Define approved answers, fallback numbers and urgent-call instructions. Test a failed transfer before enabling routing.",
    "service": "/ai-receptionist/professional-offices",
    "study": "ai-receptionist"
  },
  {
    "slug": "communications",
    "name": "Logixyn Communications",
    "intro": "Keep incoming messages organized while your team controls replies.",
    "example": "A shared inbox receives a maintenance question. An assistant suggests a category and prepares a reply for review.",
    "checks": "Confirm mailbox permissions. Hold unfamiliar requests for staff and check that duplicate messages do not create duplicate tasks.",
    "service": "/services/ai-agents",
    "study": "email-automation"
  },
  {
    "slug": "workflow",
    "name": "Logixyn Workflow",
    "intro": "Move routine requests between teams without losing track of approval.",
    "example": "A supply request arrives with a missing cost center. The workflow sends it back for correction before a manager can approve it.",
    "checks": "Name an owner for overdue requests and test rejected, edited and resubmitted items.",
    "service": "/services/workflow-automation"
  },
  {
    "slug": "connect",
    "name": "Logixyn Connect",
    "intro": "Connect customer records across a CRM, an ERP or a custom application.",
    "example": "A customer updates a phone number in a portal. A connector matches the account ID and queues any conflicting change for review.",
    "checks": "Check API access and field ownership. Replay a failed update in a sandbox and verify only one record changes.",
    "service": "/services/software-integration"
  },
  {
    "slug": "intelligence",
    "name": "Logixyn Intelligence",
    "intro": "Turn scattered records into reports that teams can interpret consistently.",
    "example": "An operations lead filters open requests by team. A separate list flags missing owners and shows the last refresh.",
    "checks": "Agree on definitions, access and refresh frequency. Reconcile a sample period against source records before relying on totals.",
    "service": "/services/software-integration"
  },
  {
    "slug": "digital",
    "name": "Logixyn Digital",
    "intro": "Design a website, portal or custom application around a task visitors need to finish.",
    "example": "A visitor chooses a service, reviews eligibility and submits a quote request. A receipt explains how the team will respond.",
    "checks": "Test keyboard access, mobile layout and failed submissions. Agree who maintains content and manages access.",
    "service": "/services/websites",
    "study": "service-brand-site"
  },
  {
    "slug": "managed-ai",
    "name": "Logixyn Managed AI",
    "intro": "Plan ongoing support for automation as tools and team responsibilities change.",
    "example": "A routing rule stops matching incoming items. A designated reviewer checks exceptions and proposes a rule change for approval.",
    "checks": "Define support hours, monitoring access, escalation contacts and training in the agreement. Test changes before rollout.",
    "service": "/ai-partnership"
  }
];
