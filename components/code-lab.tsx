"use client"

import { useState } from "react"
import { Braces, Database, Layout, Binary, RotateCcw, Terminal } from "lucide-react"

const tickets = [
  { id: 101, title: "Index review", status: "open", region: "North" },
  { id: 102, title: "API validation", status: "closed", region: "South" },
  { id: 103, title: "Cache check", status: "open", region: "North" },
  { id: 104, title: "Query audit", status: "closed", region: "North" },
  { id: 105, title: "UI regression", status: "open", region: "South" },
  { id: 106, title: "Schema review", status: "closed", region: "South" },
  { id: 107, title: "Job monitor", status: "open", region: "North" },
  { id: 108, title: "Release notes", status: "closed", region: "North" },
] as const

type Status = "all" | "open" | "closed"
type Region = "all" | "North" | "South"

function fetchSample(status: Status, page: number, limit: number) {
  const matched = tickets.filter(item => status === "all" || item.status === status)
  const offset = (page - 1) * limit
  return {
    page, limit, total: matched.length,
    data: matched.slice(offset, offset + limit).map(({ id, title, status }) => ({ id, title, status })),
  }
}

function aggregate(region: Region) {
  const rows = tickets.filter(item => region === "all" || item.region === region)
  return { total: rows.length, open: rows.filter(item => item.status === "open").length,
    closed: rows.filter(item => item.status === "closed").length }
}

const sorted = [2, 5, 9, 12, 17, 23, 31, 42, 56, 68, 79, 91]
function binarySearch(target: number) {
  let low = 0, high = sorted.length - 1
  const visited: number[] = []
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    visited.push(mid)
    if (sorted[mid] === target) return { index: mid, visited }
    if (sorted[mid] < target) low = mid + 1
    else high = mid - 1
  }
  return { index: -1, visited }
}

const examples = [
  {
    name: "REST API", icon: Braces, file: "handler.ts", language: "TypeScript",
    lead: "Filter and paginate a response",
    note: "Try a status and page size. The browser computes a JSON response from eight fictional tickets; no endpoint is contacted.",
    code: [
      'function fetchSample(status, page, limit) {',
      '  const matched = tickets.filter(item =>',
      '    status === "all" || item.status === status',
      '  );',
      '  const offset = (page - 1) * limit;',
      '  return {',
      '    page, limit, total: matched.length,',
      '    data: matched.slice(offset, offset + limit)',
      '      .map(({ id, title, status }) =>',
      '        ({ id, title, status })),',
      '  };',
      '}',
    ],
  },
  {
    name: "PostgreSQL", icon: Database, file: "analytics.sql", language: "SQL concept",
    lead: "Aggregate with one query",
    note: "Select a region to compare conditional counts on the same fictional tickets. JavaScript reproduces the query result locally; no database connection.",
    code: [
      'SELECT',
      '  COUNT(*) AS total,',
      "  COUNT(*) FILTER (WHERE status = 'open')",
      '    AS open,',
      "  COUNT(*) FILTER (WHERE status = 'closed')",
      '    AS closed',
      'FROM sample_tickets',
      "WHERE $1 = 'all' OR region = $1;",
    ],
  },
  {
    name: "React UI", icon: Layout, file: "ProgressCard.tsx", language: "React / TS",
    lead: "Build a typed, accessible control",
    note: "Adjust the count and see a bounded component update immediately. The native progress element exposes its value to assistive technology.",
    code: [
      'type Props = { completed: number; total: number };',
      'function ProgressCard({ completed, total }: Props) {',
      '  return (',
      '    <div>',
      '      <strong>{completed} / {total}</strong>',
      '      <progress aria-label="Tasks completed"',
      '        value={completed} max={total} />',
      '    </div>',
      '  );',
      '}',
      '// Caller clamps completed between 0 and total.',
    ],
  },
  {
    name: "DSA", icon: Binary, file: "binary-search.ts", language: "TypeScript",
    lead: "Trace a binary search",
    note: "Choose a target. Each visited cell is numbered in traversal order. The algorithm runs in the browser on a fixed, sorted sample.",
    code: [
      'function binarySearch(target: number) {',
      '  let low = 0, high = sorted.length - 1;',
      '  const visited: number[] = [];',
      '  while (low <= high) {',
      '    const mid = Math.floor((low + high) / 2);',
      '    visited.push(mid);',
      '    if (sorted[mid] === target)',
      '      return { index: mid, visited };',
      '    if (sorted[mid] < target) low = mid + 1;',
      '    else high = mid - 1;',
      '  }',
      '  return { index: -1, visited };',
      '}',
    ],
  },
] as const

function ProgressCard({ completed, total }: { completed: number; total: number }) {
  return <div className="lab-progress-card">
    <strong>{completed} / {total}</strong>
    <progress aria-label="Tasks completed" value={completed} max={total} />
  </div>
}

export function CodeLab() {
  const [selected, setSelected] = useState(0)
  const [status, setStatus] = useState<Status>("all")
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(3)
  const [region, setRegion] = useState<Region>("all")
  const [completed, setCompleted] = useState(3)
  const [target, setTarget] = useState(42)
  const example = examples[selected]
  const response = fetchSample(status, page, limit)
  const pageCount = Math.max(1, Math.ceil(response.total / limit))
  const counts = aggregate(region)
  const search = binarySearch(target)

  function reset() {
    if (selected === 0) { setStatus("all"); setPage(1); setLimit(3) }
    if (selected === 1) setRegion("all")
    if (selected === 2) setCompleted(3)
    if (selected === 3) setTarget(42)
  }

  return <div className="panel code-lab code-lab-pro">
    <div className="lab-header">
      <span className="lab-dot" aria-hidden="true" />
      <span className="mono">interactive-workbench</span>
      <span className="lab-badge">Live local demos</span>
    </div>
    <div className="lab-controls" role="group" aria-label="Code examples">
      {examples.map((item, i) => <button type="button" key={item.name}
        aria-pressed={selected === i} onClick={() => setSelected(i)}><item.icon size={18} aria-hidden="true" /> {item.name}</button>)}
    </div>
    <div className="lab-intro"><h3>{example.lead}</h3><p>{example.note}</p></div>
    <div className="lab-workspace">
      <div className="lab-editor">
        <div className="lab-filename"><span>{example.file}</span><span>{example.language}</span></div>
        <pre tabIndex={0} aria-label={`${example.name} source example`}><code>{example.code.map((line, i) =>
          <span className="code-line" key={i}><span className="line-no" aria-hidden="true">{i + 1}</span>{line}</span>)}</code></pre>
      </div>
      <div className="lab-preview">
        <div className="lab-preview-header"><span><Terminal size={16} aria-hidden="true" /> Try it</span>
          <button className="lab-reset" type="button" onClick={reset}><RotateCcw size={14} aria-hidden="true"/> Reset</button>
        </div>
        {selected === 0 && <>
          <div className="lab-inputs">
            <label>Status<select value={status} onChange={e => { setStatus(e.target.value as Status); setPage(1) }}>
              <option value="all">All</option><option value="open">Open</option><option value="closed">Closed</option>
            </select></label>
            <label>Page size<select value={limit} onChange={e => { setLimit(Number(e.target.value)); setPage(1) }}>
              <option>2</option><option>3</option><option>4</option>
            </select></label>
          </div>
          <div className="lab-pagination">
            <button type="button" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</button>
            <span aria-live="polite">Page {page} of {pageCount}</span>
            <button type="button" disabled={page >= pageCount} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
          <div className="lab-output"><span className="mono">LOCAL RESPONSE · {response.total} MATCHES</span>
            <pre tabIndex={0} aria-label="JSON response">{JSON.stringify(response, null, 2)}</pre>
          </div>
        </>}
        {selected === 1 && <>
          <div className="lab-inputs"><label>Region<select value={region} onChange={e => setRegion(e.target.value as Region)}>
            <option value="all">All regions</option><option>North</option><option>South</option>
          </select></label></div>
          <div className="lab-output" aria-live="polite"><span className="mono">EQUIVALENT QUERY RESULT</span>
            <dl className="lab-metrics">{Object.entries(counts).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <pre>{JSON.stringify(counts, null, 2)}</pre>
          </div>
        </>}
        {selected === 2 && <>
          <div className="lab-pagination">
            <button type="button" disabled={completed === 0} onClick={() => setCompleted(v => Math.max(0, v - 1))}>− Task</button>
            <button type="button" disabled={completed === 8} onClick={() => setCompleted(v => Math.min(8, v + 1))}>+ Task</button>
          </div>
          <div className="lab-output" aria-live="polite"><span className="mono">LIVE COMPONENT</span><ProgressCard completed={completed} total={8} />
            <pre>{JSON.stringify({ completed, total: 8 }, null, 2)}</pre>
          </div>
        </>}
        {selected === 3 && <>
          <div className="lab-inputs"><label>Target value<select value={target} onChange={e => setTarget(Number(e.target.value))}>
            {[...sorted, 24, 100].sort((a, b) => a - b).map(n => <option key={n}>{n}</option>)}
          </select></label></div>
          <div className="lab-output">
            <span className="mono">SEARCH TRACE · O(log n)</span>
            <div className="lab-array">{sorted.map((n, i) => <span key={n} data-visited={search.visited.includes(i)}
              data-found={search.index === i} aria-label={`${n}${search.visited.includes(i) ? ", step " + (search.visited.indexOf(i) + 1) : ""}${search.index === i ? ", found" : ""}`}>
              {n}<small aria-hidden="true">{search.visited.includes(i) ? search.visited.indexOf(i) + 1 : "·"}</small>
            </span>)}</div>
            <p className="lab-result" role="status">{search.index === -1 ? "Not found" : `Found at index ${search.index}`} · {search.visited.length} comparisons</p>
            <pre>{JSON.stringify({ index: search.index, visited: search.visited })}</pre>
          </div>
        </>}
      </div>
    </div>
    <div className="lab-disclaimer">Illustrative implementations · Fictional sample data · No network or database calls</div>
  </div>
}
