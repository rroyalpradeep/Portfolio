"use client"

import { useState } from "react"
import { Braces, Database, Layout, Zap } from "lucide-react"

const examples = [
  { name: "REST API", icon: Braces, file: "server.js", language: "Node / Express", code: ['app.get("/api/items", async (req, res) => {', '  const limit = Math.min(Number(req.query.limit) || 20, 100);', '  const items = await repository.find({ limit });', '  res.json({ data: items });', '});'], note: "Bounded pagination and a clear response contract.", output: '{ "data": [ ... ] }' },
  { name: "PostgreSQL", icon: Database, file: "analytics.sql", language: "SQL", code: ['SELECT', "  count(*) FILTER (WHERE status = 'open') AS open,", "  count(*) FILTER (WHERE status = 'closed') AS closed", 'FROM sample_items;', '-- One query, two conditional counts.'], note: "Conditional aggregation reduces database round trips.", output: 'open: 42  |  closed: 18' },
  { name: "React UI", icon: Layout, file: "StatusCard.tsx", language: "TypeScript / React", code: ['type Props = { label: string; value: number };', 'function StatusCard({ label, value }: Props) {', '  return (', '    <article aria-label={label}>{value}</article>', '  );', '}'], note: "Typed, reusable UI with an accessible label.", output: '<article>42</article>' },
] as const

export function CodeLab() {
  const [selected, setSelected] = useState(0)
  const [ran, setRan] = useState(false)
  const example = examples[selected]
  return <div className="panel code-lab">
    <div className="lab-header"><span className="lab-dot"/><span className="mono">interactive-workbench</span><span className="lab-badge">Illustrative examples</span></div>
    <div className="lab-body"><div className="lab-controls" aria-label="Code examples">{examples.map((item, i) => <button type="button" key={item.name} aria-pressed={selected===i} onClick={()=>{setSelected(i);setRan(false)}}><item.icon size={18}/> {item.name}</button>)}</div>
    <div className="lab-editor"><div className="lab-filename"><span>{example.file}</span><span>{example.language}</span></div><pre aria-label={`${example.name} example`}><code>{example.code.map((line,i)=><span className="code-line" key={i}><span className="line-no" aria-hidden="true">{i+1}</span>{line}</span>)}</code></pre><div className="lab-footer"><button type="button" className="button primary" onClick={()=>setRan(true)}><Zap size={16}/> Run example</button><p>{example.note}</p></div><div className="lab-output" aria-live="polite"><span className="mono">SIMULATED OUTPUT</span><code>{ran ? example.output : "Select Run example to show output."}</code></div></div></div>
  </div>
}
