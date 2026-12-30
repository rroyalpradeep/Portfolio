import assert from "node:assert/strict"
import { existsSync, readFileSync, statSync } from "node:fs"
import { resolve, sep } from "node:path"

const root = resolve("out")
assert(existsSync(resolve(root, "index.html")), "Missing static homepage")
assert(existsSync(resolve(root, "404.html")), "Missing static 404 page")
const html = readFileSync(resolve(root, "index.html"), "utf8")
const refs = new Set()
for (const [, ref] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
  refs.add(decodeURIComponent(ref.split(/[?#]/)[0]))
}
const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]))
for (const [, anchor] of html.matchAll(/\bhref="#([^"]+)"/g)) {
  assert(ids.has(anchor), `Missing in-page section #${anchor}`)
}
for (const ref of refs) {
  const path = resolve(root, "." + ref)
  assert(path === root || path.startsWith(root + sep), `Unsafe local reference: ${ref}`)
  assert(existsSync(path), `Missing static file: ${ref}`)
  if (statSync(path).isDirectory()) assert(existsSync(resolve(path, "index.html")), `Missing index: ${ref}`)
}
assert(refs.size > 0, "No local asset references found")
assert(html.includes("Pradeep Soni"), "Missing portfolio identity")
console.log(`Verified ${refs.size} unique local asset/path references, in-page anchors, homepage and 404.`)
