import { solutions } from "@/lib/solutions";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/page/PageHero";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import FaqList from "@/components/page/FaqList";
import { itemListJsonLd } from "@/lib/json-ld";

export const metadata = pageMetadata({path:"/solutions",title:"Business Technology Solutions | Logixyn",description:"Explore seven ways to handle calls, manage messages, automate work, connect systems and support software."});
const faqs = [
  {
    q: "Where should we start with Logixyn Solutions?",
    a: "Start with a task your team needs to complete. We confirm the tools, integrations and custom work each project requires during discovery.",
  },
  {
    q: "Can a solution connect to software we already use?",
    a: "Often yes, when that software allows the access a project needs. Logixyn Connect is the starting point for connecting customer records across a CRM, an ERP or a custom application.",
  },
  {
    q: "Which solution fits websites, portals or custom applications?",
    a: "Logixyn Digital designs a website, portal or custom application around a task visitors need to finish.",
  },
];

export default function Solutions(){
 return <>
 <BreadcrumbJsonLd path="/solutions" />
 <JsonLd data={itemListJsonLd(solutions.map(({name,slug})=>({name,path:"/solutions/"+slug})))} />
 <PageHero eyebrow="Logixyn" title="Solutions for everyday work">
 <p>Logixyn Solutions are seven starting points for everyday work: voice intake, message handling, workflow automation, system integration, reporting, websites and portals, and ongoing support. Each project begins with one task, and the tools, integrations and custom work required are confirmed during discovery.</p>
 </PageHero>
 <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 md:grid-cols-2">
 {solutions.map((item,i)=><section key={item.slug} className="rounded-card border border-line bg-surface-muted p-7">
 <span className="text-sm text-accent">0{i+1}</span>
 <h2 className="mt-4 text-2xl font-bold">{item.name}</h2>
 <p className="my-5 text-muted">{item.intro}</p>
 <Link className="font-semibold text-accent underline" href={"/solutions/"+item.slug}>Explore Solution<span className="sr-only"> {item.name}</span></Link>
 </section>)}
 <div className="md:col-span-2 rounded-card border border-line p-7">
 <h2 className="text-2xl font-bold">Guides, websites and related services</h2>
 <p className="my-4 text-muted">Read <Link className="text-accent underline" href="/blog/first-workflow">which workflow to automate first</Link>, <Link className="text-accent underline" href="/blog/scope-api-connector">how to scope an API connector</Link>, <Link className="text-accent underline" href="/blog/integration-handoff">who owns an integration after launch</Link> and <Link className="text-accent underline" href="/blog/receptionist-options">AI receptionist or answering service</Link>. Related services include <Link className="text-accent underline" href="/services/workflow-automation">workflow automation</Link> and <Link className="text-accent underline" href="/services/software-integration">custom software, APIs and systems integration</Link>. For public websites, review <Link className="text-accent underline" href="/solutions/digital">Logixyn Digital</Link> and <Link className="text-accent underline" href="/services/marketing-seo">search visibility and local SEO</Link>. See also <Link className="text-accent underline" href="/portfolio">case studies</Link> and <Link className="text-accent underline" href="/ai-receptionist/salons-barbershops">salon and barbershop receptionist options</Link>.</p>
 <Link className="font-semibold text-accent underline" href="/contact?topic=solutions">Discuss Your Project</Link>
 </div>
 </div>
 <FaqList items={faqs} title="Common questions about our solutions" /></>
}
