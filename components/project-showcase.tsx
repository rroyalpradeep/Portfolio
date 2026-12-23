"use client"

import { useState, type PointerEvent } from "react"
import { ArrowUpRight, BookOpen, House, ShoppingBag, ShieldCheck, Mic, FileText, Wifi, Sparkles, Github } from "lucide-react"
import { projects } from "@/lib/portfolio-data"

const filters = ["All projects", "Full stack", "Backend", "Automation", "Web demo"] as const
type Filter = typeof filters[number]
type Project = { title: string; kind: string; date: string; description: string; tags: readonly string[]; url: string; category: Exclude<Filter,"All projects">; label: string; roles: string[]; flow: string[] }
const featureDetails = {
  blog: {category:"Full stack",label:"PUBLISHING WORKFLOW",roles:["Author","Article","Reader"],flow:["Write","Publish","Read"]},
  home: {category:"Automation",label:"CONNECTED DEVICES",roles:["Android","Django API","Device"],flow:["Control","Sync","Switch"]},
  shop: {category:"Full stack",label:"ROLE-BASED WORKFLOW",roles:["Buyer","Vendor","Admin"],flow:["Browse","Approve","Checkout"]},
} as const
const featured:Project[] = projects.map(p=>{const detail=featureDetails[p.kind];return {...p,...detail,roles:[...detail.roles],flow:[...detail.flow]}})
const publicRepositoryProjects: Project[] = [
  {title:"Secure File Sharing",kind:"secure",date:"Repository project",category:"Backend",description:"FastAPI prototype with separate operations and client roles, authentication, file-validation workflows and time-limited download tokens.",tags:["Python","FastAPI","JWT","SQLAlchemy"],url:"https://github.com/rroyalpradeep/Secure-file-sharing",label:"FILE ACCESS WORKFLOW",roles:["Ops","API","Client"],flow:["Upload","Validate","Download"]},
  {title:"J.A.R.V.I.S.",kind:"voice",date:"Team project",category:"Automation",description:"A Python desktop assistant project with voice recognition, speech synthesis, Wikipedia lookups and web-based utilities.",tags:["Python","SpeechRecognition","pyttsx3","Tkinter"],url:"https://github.com/rroyalpradeep/jarvis",label:"VOICE INTERACTION",roles:["Microphone","Python","Utility"],flow:["Listen","Process","Respond"]},
  {title:"MediShip",kind:"medical",date:"Fictional-data demo",category:"Web demo",description:"Static prescription document editor prototype with responsive form, document preview and PDF export. Clinical and privacy review required before real-world use.",tags:["JavaScript","HTML/CSS","PDF","Static web"],url:"https://github.com/rroyalpradeep/MediShip",label:"DOCUMENT EDITOR · DEMO ONLY",roles:["Form","Preview","Document"],flow:["Draft","Review","Export"]},
]
const allProjects=[...featured,...publicRepositoryProjects]
const icons={blog:BookOpen,home:House,shop:ShoppingBag,secure:ShieldCheck,voice:Mic,medical:FileText}
function tilt(event:PointerEvent<HTMLElement>){
  if(event.pointerType!=="mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || event.currentTarget.closest('[data-motion="paused"]')) return
  const el=event.currentTarget, box=el.getBoundingClientRect(), x=(event.clientX-box.left)/box.width, y=(event.clientY-box.top)/box.height
  el.style.setProperty("--rx",`${(0.5-y)*7}deg`);el.style.setProperty("--ry",`${(x-0.5)*7}deg`);el.style.setProperty("--mx",`${x*100}%`);el.style.setProperty("--my",`${y*100}%`)
}
function resetTilt(event:PointerEvent<HTMLElement>){ for(const prop of ["--rx","--ry","--mx","--my"])event.currentTarget.style.removeProperty(prop) }
function Artwork({p}:{p:Project}){
  const Icon=icons[p.kind as keyof typeof icons]
  return <div className={`project-art cinematic-project-art ${p.kind}`} role="img" aria-label={`${p.title}: ${p.label.toLowerCase()} illustration`}>
    <div aria-hidden="true" className="project-orbit"/><div className="shop-demo spatial-demo">
      <div className="project-emblem"><span className="emblem-icon"><Icon size={23} strokeWidth={1.7}/>{p.kind==="home"&&<Wifi className="wifi-mark" size={12}/>}</span><span>{p.title}</span></div>
      <div className="shop-roles">{p.roles.map((x,i)=><span key={x}><small>{String(i+1).padStart(2,"0")}</small>{x}</span>)}</div>
      <div className="shop-flow">{p.flow.map(x=><span key={x}>{x}</span>)}</div>
      <small>{p.label} · ILLUSTRATION</small>
    </div><div aria-hidden="true" className="project-scanline"/>
  </div>
}
export function ProjectShowcase(){
  const [filter,setFilter]=useState<Filter>("All projects")
  const visible = allProjects.filter(p=>filter==="All projects"||p.category===filter)
  return <section id="projects" className="container section cinematic-projects">
    <div className="section-heading"><span className="eyebrow">01 / PROJECTS</span><h2>Selected work<span className="project-title-dot">.</span></h2><p>Résumé projects plus additional public GitHub builds, from APIs and connected systems to browser-based tools.</p></div>
    <div className="project-toolbar"><div className="project-filters" role="group" aria-label="Filter projects">{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><span className="project-count" aria-live="polite"><Sparkles size={14}/> {visible.length} projects</span></div>
    <div className="project-grid enhanced-project-grid">{visible.map(p=><article key={p.kind} className="panel project-card enhanced-project-card" onPointerMove={tilt} onPointerLeave={resetTilt}>
      <Artwork p={p}/><div className="project-copy"><div className="project-meta"><p className="mono project-date">{p.date}</p><span>{p.category}</span></div><h3>{p.title}</h3><p>{p.description}</p><ul className="tag-list">{p.tags.map(value=><li key={value}>{value}</li>)}</ul><a className="text-link" href={p.url}>View repository <ArrowUpRight size={15}/></a></div>
    </article>)}</div>
    <div className="more-projects"><span>Explore the rest of my public repositories.</span><a className="button secondary" href="https://github.com/rroyalpradeep?tab=repositories"><Github size={18}/> All repositories <ArrowUpRight size={14}/></a></div>
  </section>
}
