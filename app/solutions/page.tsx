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
 <p>Start with a task your team needs to complete. We confirm the tools, integrations and custom work each project requires during discovery.</p>
 </PageHero>
 <div className="mx-auto grid max-w-6xl gap-6 px-5 pb-24 md:grid-cols-2">
 {solutions.map((item,i)=><section key={item.slug} className="rounded-card border border-line bg-surface-muted p-7">
 <span className="text-sm text-accent">0{i+1}</span>
 <h2 className="mt-4 text-2xl font-bold">{item.name}</h2>
 <p className="my-5 text-muted">{item.intro}</p>
 <Link className="font-semibold text-accent underline" href={"/solutions/"+item.slug}>Explore Solution<span className="sr-only"> {item.name}</span></Link>
 </section>)}
 <Link className="self-center p-7 font-semibold text-accent underline" href="/contact?topic=solutions">Request a Demo</Link>
 </div></>
}
