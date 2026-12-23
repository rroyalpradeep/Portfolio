"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Code2, Download, Github, House, Linkedin, Mail, Moon, Phone, ShoppingBag, Sun } from "lucide-react"
import { achievements, codingProfiles, education, experience, profile, projects, skills, stats } from "@/lib/portfolio-data"

const navigation = [["Experience", "#experience"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]]

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return <button className="theme-toggle" type="button" disabled={!ready} aria-label={ready && resolvedTheme === "light" ? "Switch to dark theme" : "Switch to light theme"} onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}>{ready && resolvedTheme === "light" ? <Sun size={19} /> : <Moon size={19} />}</button>
}

function ArchitectureArt() {
  return <div className="architecture-art" aria-hidden="true">
    <svg viewBox="0 0 520 365" role="presentation">
      <defs>
        <linearGradient id="plane" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#8EA9FF" stopOpacity=".2"/><stop offset="1" stopColor="#65D9C2" stopOpacity=".35"/></linearGradient>
        <linearGradient id="glass" x1="0" x2="1" y2="1"><stop stopColor="#8EA9FF" stopOpacity=".47"/><stop offset="1" stopColor="#8EA9FF" stopOpacity=".07"/></linearGradient>
        <linearGradient id="database" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#8EA9FF" stopOpacity=".6"/><stop offset=".5" stopColor="#8EA9FF" stopOpacity=".22"/><stop offset="1" stopColor="#8EA9FF" stopOpacity=".4"/></linearGradient>
      </defs>
      <g className="art-layers" strokeWidth="1.5">
        <path d="M70 282 240 221 430 269 253 333 Q243 337 232 333Z" fill="url(#plane)" stroke="#8EA9FF"/>
        <path d="M70 252 240 191 430 239 253 303 Q243 307 232 303Z" fill="url(#plane)" stroke="#65D9C2"/>
        <path d="M70 222 240 161 430 209 253 273 Q243 277 232 273Z" fill="url(#plane)" stroke="#8EA9FF"/>
        <path d="M105 91 Q105 80 118 76L298 25Q312 21 312 36L312 167Q312 181 300 185L119 235Q105 239 105 225Z" fill="url(#glass)" stroke="#8EA9FF" strokeWidth="2"/>
        <text x="135" y="159" transform="rotate(-15 135 159)" className="art-label">&lt;/&gt; API</text>
        <path d="M313 112H350Q364 112 364 126V140H405M364 140V190" fill="none" stroke="#65D9C2" strokeWidth="1.8" strokeDasharray="4 5"/>
        <circle cx="313" cy="112" r="4" fill="#65D9C2"/><circle cx="405" cy="140" r="4" fill="#65D9C2"/><circle cx="364" cy="190" r="4" fill="#65D9C2"/>
        <path d="M404 78v84c0 31 89 31 89 0V78" fill="url(#database)" stroke="#8EA9FF"/>
        <ellipse cx="448.5" cy="78" rx="44.5" ry="17" fill="url(#glass)" stroke="#8EA9FF" strokeWidth="2"/>
        <path d="M404 106c0 23 89 23 89 0M404 135c0 23 89 23 89 0" stroke="#65D9C2" strokeWidth="3" fill="none"/>
      </g>
    </svg>
  </div>
}

function Tags({ values }: { values: readonly string[] }) {
  return <ul className="tag-list">{values.map(value => <li key={value}>{value}</li>)}</ul>
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
}

export default function MidnightPortfolio() {
  return <div className="studio">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="wordmark" aria-label="Pradeep Soni home">PS<span>.</span></a>
        <nav aria-label="Main navigation">{navigation.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>
        <ThemeToggle />
      </div>
    </header>
    <main id="main-content">
      <section id="home" className="container hero">
        <div className="hero-copy">
          <span className="eyebrow">Software engineer</span>
          <h1>{profile.name}</h1>
          <p className="hero-tagline">I build reliable APIs, efficient databases and modern web apps.</p>
          <span className="role-badge"><span className="status-dot" /> TradeIndia · Software Developer</span>
          <div className="hero-actions"><a className="button primary" href="#projects">View my work <ArrowDown size={17} /></a><a className="button secondary" href={profile.resumePdf}><Download size={18} /> Download résumé</a></div>
          <div className="social-links"><a href={profile.github} aria-label="GitHub"><Github size={20} /></a><a href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={20} /></a><a href={profile.resume}>Read online résumé <ArrowUpRight size={15} /></a></div>
        </div>
        <ArchitectureArt />
      </section>
      <div className="container"><dl className="stats">{stats.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl></div>

      <section id="projects" className="container section">
        <SectionHeading eyebrow="01 / Projects" title="Selected work" subtitle="Three projects across backend, full-stack and connected systems." />
        <div className="project-grid">{projects.map(project => { const Icon = project.kind === "blog" ? BookOpen : project.kind === "home" ? House : ShoppingBag; return <article key={project.title} className="panel project-card">
          <div className={"project-art " + project.kind} aria-hidden="true"><div className="project-icon"><Icon strokeWidth={1.6} size={62} /></div><div className="art-detail"><span/><span/><span/></div></div>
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
        <div className="skills-grid">{skills.map(([title, list]) => <article className="panel skill-card" key={title}><h3>{title}</h3><Tags values={list} /></article>)}</div>
        <div className="coding-links">{codingProfiles.map(([label, href]) => <a className="text-link" key={label} href={href}>{label} <ArrowUpRight size={14} /></a>)}</div>
      </section>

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
