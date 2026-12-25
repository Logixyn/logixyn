import { solutions } from "@/lib/solutions";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/page/PageHero";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata = pageMetadata({path:"/solutions",title:"Logixyn Solutions | AI, Integration & Custom Software",description:"Explore seven ways to handle calls, manage messages, automate work, connect systems and support software."});
export default function Solutions(){
 return <>
 <BreadcrumbJsonLd path="/solutions" />
 <PageHero eyebrow="Logixyn" title="Solutions for everyday work">
 <p>Start with a task your team needs to complete. We confirm the tools, integrations and custom work each project requires during discovery. Related capabilities include <Link className="text-accent underline" href="/services/software-integration">custom software and systems integration</Link>, <Link className="text-accent underline" href="/services/marketing-seo">search visibility</Link> and <Link className="text-accent underline" href="/solutions/digital">Logixyn Digital</Link>.</p>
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
 <p className="my-4 text-muted">Read <Link className="text-accent underline" href="/blog/scope-api-connector">how to scope an API connector</Link>, <Link className="text-accent underline" href="/blog/integration-handoff">who owns an integration after launch</Link> and <Link className="text-accent underline" href="/blog/receptionist-options">AI receptionist or answering service</Link>. For public websites, review <Link className="text-accent underline" href="/solutions/digital">Logixyn Digital</Link> and <Link className="text-accent underline" href="/services/marketing-seo">search visibility and local SEO</Link>. See also <Link className="text-accent underline" href="/portfolio">case studies</Link> and <Link className="text-accent underline" href="/ai-receptionist/salons-barbershops">salon and barbershop receptionist options</Link>.</p>
 <Link className="font-semibold text-accent underline" href="/contact">Discuss Your Project</Link>
 </div>
 </div></>
}
