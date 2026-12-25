"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import LogoMark from "@/components/LogoMark";
import { siteConfig } from "@/lib/site-config";
import { solutions } from "@/lib/solutions";

const groups:Record<string,string[][]>={
 Capabilities:[["All capabilities","/services"],["Custom software and integration","/services/software-integration"],["Workflow automation","/services/workflow-automation"],["Voice, chat and AI agents","/services/ai-agents"],["Data and reporting","/solutions/intelligence"],["Websites","/services/websites"],["Managed support","/ai-partnership"],["Marketing and SEO","/services/marketing-seo"]],
 Solutions:[["All solutions","/solutions"],...solutions.map(s=>[s.name,"/solutions/"+s.slug])],
 "Who We Serve":[["Businesses","/industries"],["Nonprofits and education","/nonprofits"],["Government and teaming","/government"],["Technology partners","/partners"]],
 Company:[["About","/about"],["Security","/security"],["How we use AI","/how-we-run-on-ai"],["Contact","/contact"]]
};
export default function Header(){
 const [mobile,toggle]=useState(false)
 const [open,set]=useState("")
 const root=useRef<HTMLElement>(null)
 const menu=useRef<HTMLButtonElement>(null)
 const {scrollYProgress}=useScroll()
 function close(){set("");toggle(false)}
 useEffect(()=>{
  function outside(e:Event){if(!root.current?.contains(e.target as Node))close()}
  document.addEventListener("pointerdown",outside)
  document.addEventListener("focusin",outside)
  return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("focusin",outside)}
 },[])
 return <header ref={root} className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md"
 onKeyDown={e=>{if(e.key==="Escape"){if(open){root.current?.querySelector<HTMLButtonElement>("[aria-expanded=true][data-group]")?.focus();set("")}else if(mobile){close();menu.current?.focus()}}}}
 onClick={e=>{if((e.target as Element).closest("a"))close()}}>
 <motion.div aria-hidden style={{scaleX:scrollYProgress}} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent"/>
 <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
 <Link href="/" aria-label="Logixyn home" className="flex items-center gap-2 text-lg font-bold"><LogoMark size={30}/>Logixyn</Link>
 <button ref={menu} aria-label={mobile?"Close menu":"Open menu"} aria-expanded={mobile} className="p-3 xl:hidden" onClick={()=>{toggle(!mobile);set("")}}>{mobile?<X/>:<Menu/>}</button>
 <nav aria-label="Main" className={(mobile?"flex":"hidden")+" absolute inset-x-0 top-full max-h-[78dvh] flex-col overflow-y-auto border-b border-line bg-surface p-4 text-sm font-semibold xl:static xl:flex xl:flex-row xl:items-center xl:gap-3 xl:overflow-visible xl:border-none xl:bg-transparent xl:p-0"}>
 {["Capabilities","Solutions","Who We Serve","Case Studies","Insights","Company"].map(label=>groups[label]?
 <div key={label} className="relative" onBlur={e=>{if(open===label&&!e.currentTarget.contains(e.relatedTarget))set("")}}>
 <button data-group aria-expanded={open===label} className="flex w-full items-center gap-2 p-3 hover:text-accent" onClick={()=>set(open===label?"":label)}>{label}<ChevronDown size={15}/></button>
 {open===label&&<div className="max-h-[65dvh] overflow-auto rounded-card border border-line bg-surface p-2 shadow-xl xl:absolute xl:top-full xl:w-64">
 {groups[label].map(([name,url])=><Link className="block rounded-lg p-3 hover:bg-surface-muted hover:text-accent" href={url} key={url}>{name}</Link>)}</div>}
 </div>:<Link className="p-3 hover:text-accent" key={label} href={label==="Insights"?"/blog":"/portfolio"}>{label}</Link>)}
 <Link className="rounded-pill bg-accent px-5 py-3 text-center text-surface" href={siteConfig.ctaHref}>{siteConfig.ctaLabel}</Link>
 </nav></div></header>
}
