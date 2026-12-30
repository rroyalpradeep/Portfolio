"use client"

import { useState, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Download, Github, Linkedin, Mail, Moon, Pause, Phone, Play, Sun } from "lucide-react"
import { achievements, codingProfiles, education, experience, profile, skills, stats } from "@/lib/portfolio-data"

import { ReactorBackground } from "./reactor-background"
import { CodeLab } from "./code-lab"
import { ProjectShowcase } from "./project-showcase"
import { CinematicPortrait, CinematicAtmosphere } from "./cinematic-portrait"

const navigation = [["Experience", "#experience"], ["Projects", "#projects"], ["Skills", "#skills"], ["Lab", "#workbench"], ["Contact", "#contact"]]

const subscribeToHydration = () => () => {}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false)
  return <button className="theme-toggle" type="button" disabled={!ready} aria-label={ready && resolvedTheme === "light" ? "Switch to dark theme" : "Switch to light theme"} onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}>{ready && resolvedTheme === "light" ? <Sun size={19} /> : <Moon size={19} />}</button>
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
        <CinematicAtmosphere/>
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="status-dot"/> SOFTWARE ENGINEER / FULL STACK</span>
          <h1>Pradeep <span>Soni.</span></h1>
          <p className="hero-tagline">Engineering <strong>reliable systems</strong>.<br/>Crafting <strong>modern web experiences</strong>.</p><p className="hero-intro">Production APIs, optimized databases, clean architecture and responsive applications.</p>
          <span className="role-badge"><span className="status-dot" /> TradeIndia · Software Developer</span>
          <div className="hero-actions"><a className="button primary" href="#projects">View my work <ArrowDown size={17} /></a><a className="button secondary" href={profile.resumePdf}><Download size={18} /> Download résumé</a></div>
          <div className="social-links"><a href={profile.github} aria-label="GitHub"><Github size={20} /></a><a href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={20} /></a><a href={profile.resume}>Read online résumé <ArrowUpRight size={15} /></a></div>
        </div>
        <CinematicPortrait paused={paused} />
      </section>
      <div className="container"><dl className="stats">{stats.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl></div>

      <ProjectShowcase />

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

      <section id="workbench" className="container section"><SectionHeading eyebrow="Engineering lab" title="From code to outcome" subtitle="Experiment with API pagination, conditional SQL counts, typed React UI and binary search. All demos run locally on fictional data."/><CodeLab/></section>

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
