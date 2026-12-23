"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Download, Github, Linkedin, Mail, Moon, Pause, Phone, Play, ShoppingBag, Sun, Zap } from "lucide-react"
import { achievements, codingProfiles, education, experience, profile, projects, skills, stats } from "@/lib/portfolio-data"

import { ReactorBackground } from "./reactor-background"
import { CodeLab } from "./code-lab"

const navigation = [["Experience", "#experience"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]]

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return <button className="theme-toggle" type="button" disabled={!ready} aria-label={ready && resolvedTheme === "light" ? "Switch to dark theme" : "Switch to light theme"} onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}>{ready && resolvedTheme === "light" ? <Sun size={19} /> : <Moon size={19} />}</button>
}

function PortraitStage() {
  return <div className="portrait-stage">
    <div className="orbit orbit-one" aria-hidden="true"/><div className="orbit orbit-two" aria-hidden="true"/><div className="portrait-aura" aria-hidden="true"/>
    <div className="portrait-frame"><img src="/reactor/portrait.webp" alt="Pradeep Soni portrait from his original portfolio" width="853" height="1280" fetchPriority="high"/></div>
    <div className="float-chip chip-api"><Code2 size={20}/><div><small>ENGINEER</small><strong>REST APIs</strong></div></div>
    <div className="float-chip chip-db"><Zap size={19}/><div><small>PERFORMANCE</small><strong>PostgreSQL</strong></div></div>
    <div className="portrait-caption"><span className="status-dot"/> TradeIndia · Aug 2025 – Present</div>
  </div>
}

function ProjectArtwork({ kind, title }: { kind: string; title: string }) {
  if (kind === "shop") return <div className="project-art shop" role="img" aria-label="MultiRoleShop role workflow illustration"><div className="shop-demo"><div><ShoppingBag size={24}/><span>MultiRoleShop</span></div><div className="shop-roles"><span>Buyer</span><span>Vendor</span><span>Admin</span></div><div className="shop-flow"><span>Browse</span><span>Approve</span><span>Checkout</span></div><small>ROLE-BASED WORKFLOW · ILLUSTRATION</small></div></div>

  const blog = kind === "blog"
  const roles = blog ? ["Author", "Article", "Reader"] : ["Android", "Django API", "Device"]
  const flow = blog ? ["Write", "Publish", "Read"] : ["Control", "Sync", "Switch"]
  return <div className={"project-art " + kind} role="img" aria-label={blog ? "MyBlog publishing workflow illustration" : "Smart Home connected device workflow illustration"}>
    <div className="shop-demo">
      <div>
        {blog ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 6c-2.7-2-5.7-2.7-9-2v15c3.3-.7 6.3 0 9 2 2.7-2 5.7-2.7 9-2V4c-3.3-.7-6.3 0-9 2Z"/><path d="M12 6v15M6 8.5l3 1.2M6 12l3 1.2M15 10.5l3-1.2M15 14l3-1.2"/></svg> : <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 11 12 3l10 8M5 10v11h14V10"/><path d="M8 12a6 6 0 0 1 8 0M9.8 14.5a3.4 3.4 0 0 1 4.4 0"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg>}
        <span>{title}</span>
      </div>
      <div className="shop-roles">{roles.map(role => <span key={role}>{role}</span>)}</div>
      <div className="shop-flow">{flow.map(step => <span key={step}>{step}</span>)}</div>
      <small>{blog ? "PUBLISHING WORKFLOW · ILLUSTRATION" : "CONNECTED DEVICES · ILLUSTRATION"}</small>
    </div>
  </div>
}

function Tags({ values }: { values: readonly string[] }) {
  return <ul className="tag-list">{values.map(value => <li key={value}>{value}</li>)}</ul>
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
}

export default function MidnightPortfolio() {
  const [paused, setPaused] = useState(false)
  return <div className="studio" data-motion={paused ? "paused" : "playing"}>
    <ReactorBackground paused={paused}/>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="wordmark" aria-label="Pradeep Soni home"><img className="wolf-logo" src="/Fox-Icon.png" alt="" width="48" height="55"/><span className="brand-name">Pradeep<span>.</span><small>SOFTWARE ENGINEER</small></span></a>
        <nav aria-label="Main navigation">{navigation.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
        <div className="header-controls"><button className="motion-toggle" type="button" aria-label={paused ? "Play background animations" : "Pause background animations"} aria-pressed={paused} onClick={()=>setPaused(p=>!p)}>{paused ? <Play size={18}/> : <Pause size={18}/>}</button><ThemeToggle /></div>
      </div>
    </header>
    <main id="main-content">
      <section id="home" className="container hero">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="status-dot"/> SOFTWARE ENGINEER / FULL STACK</span>
          <h1>Pradeep <span>Soni.</span></h1>
          <p className="hero-tagline">Engineering <strong>reliable systems</strong>.<br/>Crafting <strong>modern web experiences</strong>.</p><p className="hero-intro">Production APIs, optimized databases, clean architecture and responsive applications.</p>
          <span className="role-badge"><span className="status-dot" /> TradeIndia · Software Developer</span>
          <div className="hero-actions"><a className="button primary" href="#projects">View my work <ArrowDown size={17} /></a><a className="button secondary" href={profile.resumePdf}><Download size={18} /> Download résumé</a></div>
          <div className="social-links"><a href={profile.github} aria-label="GitHub"><Github size={20} /></a><a href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={20} /></a><a href={profile.resume}>Read online résumé <ArrowUpRight size={15} /></a></div>
        </div>
        <PortraitStage />
      </section>
      <div className="container"><dl className="stats">{stats.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl></div>

      <section id="projects" className="container section">
        <SectionHeading eyebrow="01 / Projects" title="Selected work" subtitle="Three projects across backend, full-stack and connected systems." />
        <div className="project-grid">{projects.map(project => { return <article key={project.title} className="panel project-card">
          <ProjectArtwork kind={project.kind} title={project.title}/>
          <div className="project-copy"><p className="mono project-date">{project.date}</p><h3>{project.title}</h3><p>{project.description}</p><Tags values={project.tags} /><a className="text-link" href={project.url}>View repository <ArrowUpRight size={15} /></a></div>
        </article> })}</div>
      </section>

      <section id="about" className="container section about-section">
        <SectionHeading eyebrow="02 / About" title="Engineering with purpose" />
        <div className="panel about-panel"><div className="about-icon"><Code2 size={32} /></div><p>I am a software engineer at TradeIndia working on production backend services, REST APIs, database optimization and enterprise application workflows. My foundations include Angular, JavaScript, TypeScript, Node.js, Python and PostgreSQL. I value maintainable code, problem solving, and working across the full software development lifecycle.</p><a className="text-link" href="#experience">Explore my experience <ArrowRight size={16} /></a></div>
      </section>

      <section id="experience" className="container section">
        <SectionHeading eyebrow="03 / Experience" title="Building in production" subtitle="Delivering practical engineering outcomes in a large-scale B2B marketplace." />
        <div className="panel experience-panel"><div className="company-heading"><div><span className="eyebrow">Current role</span><h3>Software Developer</h3><p>TradeIndia · Infocom Network Pvt. Ltd.</p></div><span className="mono date-pill">Aug 2025 – Present</span></div><div className="experience-grid">{experience.map(item => <article className="case-study" key={item.title}><h4>{item.title}</h4><p>{item.result}</p><Tags values={item.tags} /></article>)}</div></div>
      </section>

      <section id="skills" className="container section">
        <SectionHeading eyebrow="04 / Toolkit" title="Technical skills" subtitle="Technologies and fundamentals spanning the application stack." />
        <div className="skills-grid">{skills.map(([title, list]) => <article className="panel skill-card" key={title}><span className="skill-glyph" aria-hidden="true">{title === "Databases" ? "DB" : title === "Frontend" ? "UI" : title === "Backend" ? "API" : title === "Languages" ? "{ }" : title === "Cloud & DevOps" ? "CI" : "</>"}</span><h3>{title}</h3><Tags values={list} /></article>)}</div>
        <div className="coding-links">{codingProfiles.map(([label, href]) => <a className="text-link" key={label} href={href}>{label} <ArrowUpRight size={14} /></a>)}</div>
      </section>

      <section id="workbench" className="container section"><SectionHeading eyebrow="Engineering lab" title="From code to outcome" subtitle="Explore small illustrative examples of API design, database optimization and typed UI components."/><CodeLab/></section>

      <section id="education" className="container section">
        <SectionHeading eyebrow="05 / Education" title="Academic foundation" />
        <div className="education-grid">{education.map(([degree, school, date, grade]) => <article className="panel education-card" key={degree}><span className="mono">{date}</span><h3>{degree}</h3><p>{school}</p><span className="grade">{grade}</span></article>)}</div>
      </section>

      <section id="achievements" className="container section">
        <SectionHeading eyebrow="06 / Milestones" title="Recognition & certifications" />
        <div className="panel milestone-list">{achievements.map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
      </section>

      <section id="contact" className="container section">
        <div className="panel contact-panel"><div><span className="eyebrow">07 / Connect</span><h2>Let’s build something.</h2><p>Interested in software engineering or full-stack development opportunities? Get in touch.</p></div><div className="contact-links"><a className="button primary" href={"mailto:" + profile.email}><Mail size={19} /> Email me</a><a href={profile.phoneHref}><Phone size={18} /> {profile.phoneLabel}</a><a href={profile.linkedin}><Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} /></a><a href={profile.github}><Github size={18} /> GitHub <ArrowUpRight size={15} /></a></div></div>
      </section>
    </main>
    <footer className="container footer-inner"><span>© {new Date().getFullYear()} Pradeep Soni</span><a href="#home">Back to top ↑</a><a href={profile.resume}>Online résumé <ArrowUpRight size={14} /></a></footer>
  </div>
}
