import Link from "next/link";

const links = [
  [
    "AI agents and voice",
    "/services/ai-agents"
  ],
  [
    "Workflow automation",
    "/services/workflow-automation"
  ],
  [
    "Custom software and APIs",
    "/services/software-integration"
  ],
  [
    "Websites and portals",
    "/services/websites"
  ],
  [
    "Managed support and training",
    "/ai-partnership"
  ],
  [
    "Search visibility",
    "/services/marketing-seo"
  ]
];

/** Homepage order and labels. The /services page keeps the list above. */
const homeLinks = [
  ["Custom software and integration", "/services/software-integration"],
  ["Workflow automation", "/services/workflow-automation"],
  ["Voice, chat and AI agents", "/services/ai-agents"],
  ["Websites and portals", "/services/websites"],
  ["Managed support and training", "/ai-partnership"],
  ["Search visibility", "/services/marketing-seo"],
];

export default function Capabilities({ home = false }: { home?: boolean }) {
  return (
    <section id="agents" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-section">
      <h2 className="text-3xl font-bold">Explore our capabilities</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(home ? homeLinks : links).map(([name, href]) => <Link key={href} href={href} className="rounded-card border border-line bg-surface-muted p-6 font-semibold hover:border-accent">{name} <span aria-hidden className="text-accent">&rarr;</span></Link>)}
      </div>
      <span id="nova" aria-hidden className="block scroll-mt-24" /><div id="voice" className="mt-7 flex scroll-mt-24 flex-wrap gap-5 text-accent"><Link href="/solutions/voice-ai">Logixyn Voice AI</Link><Link href="/solutions/communications">Email automation</Link><Link href="/solutions">Explore Logixyn solutions</Link><Link href="/ai-partnership">{home ? "Explore ongoing support" : "Explore ongoing AI support"}</Link></div>
    </section>
  );
}
