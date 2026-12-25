const samples: Record<string,string[]> = {
  "ai-receptionist": ["AI receptionist","Service visit requested","Morning preferred","Awaiting staff confirmation"],
  "email-automation": ["Shared inbox","Maintenance inquiry","Draft prepared","Review before sending"],
  "charter-school-website": ["Family portal concept","School calendar","Enrollment information","Contact the school"],
  "service-brand-site": ["Service directory","Compare services","Choose a property type","Request a quote"]
}
export default function CaseIllustration({slug}:{slug:string}){
 const [name,...steps]=samples[slug]
 return <figure className="my-6 rounded-card border border-dark-line bg-dark-bg p-6 text-dark-ink">
 <figcaption className="text-xs uppercase tracking-widest text-accent">Concept illustration</figcaption>
 <div className="my-4 text-xl font-semibold">{name}</div>
 {steps.map((step,i)=><div className="flex gap-4 border-t border-dark-line py-3 text-sm" key={step}><span className="text-accent">0{i+1}</span>{step}</div>)}
 <p className="mt-3 text-xs text-dark-muted">Illustrative product demonstration - sample data, not client performance.</p>
 </figure>
}
