import { solutions } from "@/lib/solutions";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import BriefPage from "@/components/page/BriefPage";

const topics: Record<string,string> = {
 "voice-ai":"AI Receptionist and Call Routing",
 communications:"Email Triage and Draft Replies",
 workflow:"Business Process Automation",
 connect:"API, CRM and ERP Integration",
 intelligence:"Data Analytics and Reporting",
 digital:"Websites, Portals and Custom Apps",
 "managed-ai":"Monitoring, Training and Support"
}

/** Search descriptions. The shorter `intro` stays as the visible page text. */
const descriptions: Record<string,string> = {
 communications:"Keep a shared inbox organized while your team controls replies. An assistant suggests a category and prepares a draft reply for staff to review.",
 workflow:"Move routine requests between teams without losing track of approval. Incomplete items go back for correction before a manager can approve them.",
 connect:"Connect customer records across a CRM, an ERP or a custom application. Matching uses account IDs, and conflicting changes are queued for review.",
 intelligence:"Turn scattered records into reports teams read the same way, with agreed definitions, missing owners flagged and the last refresh time shown.",
 "managed-ai":"Plan ongoing support for automation as tools and responsibilities change. Reviewers check exceptions, and rule changes are tested before rollout.",
}

type Props = {params:Promise<{slug:string}>};
export function generateStaticParams(){return solutions.filter(({slug})=>slug!=="digital" && slug!=="voice-ai").map(({slug})=>({slug}))}
async function solution({params}:Props){
 const {slug}=await params;
 return solutions.find(item=>item.slug===slug) ?? notFound()
}
export async function generateMetadata(props:Props){
 const item=await solution(props)
 return pageMetadata({path:"/solutions/"+item.slug,title:item.name+" | "+topics[item.slug],description:descriptions[item.slug] ?? item.intro})
}
export default async function Solution(props:Props){
 const item=await solution(props)
 const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: item.name, description: item.intro, serviceType: topics[item.slug],
  url: "https://logixyn.com/solutions/"+item.slug,
  provider: {"@id":"https://logixyn.com/#organization"}
 }
 return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(service).replace(/</g,"\\u003c")}}/>
 <BriefPage path={"/solutions/"+item.slug} content={["Solutions",item.name,topics[item.slug]+". "+item.intro,
 "Illustrative workflow with sample data|"+item.example,
 "Before rollout|"+item.checks,
 "Project scope|"+(item.slug==="managed-ai"?"Support is optional and contracted separately.":"Configuration and custom development depend on the systems you use and the permissions available."),
 "Request a walkthrough|Tell us which step you want to see. We will confirm the demonstration scope and scheduling by email. Please use fictional examples.",
 "Discuss Your Project|/contact?topic="+item.slug,
 "Related capability|"+item.service,
 ...(item.study?["Related case study|/portfolio/"+item.study]:[]),
 ...(item.slug==="voice-ai"?["Field services|/ai-receptionist/hvac-plumbing","Property management|/ai-receptionist/property-management","Salons|/ai-receptionist/salons-barbershops"]:[]),
 "All solutions|/solutions"]}/></>
}
