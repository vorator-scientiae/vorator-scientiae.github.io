import type { QuartzComponentProps } from "./types"
import type { QuartzPluginData } from "../plugins/vfile"
import { simplifySlug } from "../util/path"

const DEFAULT_COLOR = "#8cafff"
const ICONS = new Set(["home", "book", "code", "folder", "train", "clock", "user", "check", "globe", "flask", "file"])
const meta = (f: QuartzPluginData) => (f.frontmatter ?? {}) as Record<string, unknown>
const keyOf = (s: string) => s.replace(/^\/+|\/+$/g, "").replace(/(^|\/)index$/, "").replace(/\/$/, "")
const hex = (v: unknown) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : undefined

export function lightenGraphColor(color: string, amount = 0.22): string {
  return "#" + [1, 3, 5].map(i => {
    const n = parseInt(color.slice(i, i + 2), 16)
    return Math.round(n + (255 - n) * amount).toString(16).padStart(2, "0")
  }).join("")
}

export function graphData(files: QuartzPluginData[]) {
  const notes = files.filter(f => f.slug && typeof f.relativePath === "string" &&
    /\.md$/i.test(f.relativePath) && f.unlisted !== true && f.encrypted !== true &&
    meta(f).unlisted !== true && meta(f).stealth !== true && !meta(f).password)
  const nodes = notes.map(f => ({
    id: String(f.slug),
    key: keyOf(String(simplifySlug(f.slug!))),
    title: String(meta(f).title ?? f.slug),
    color: hex(meta(f).graphColor),
    parent: typeof meta(f).graphParent === "string" ? keyOf(String(meta(f).graphParent)) : undefined,
    icon: typeof meta(f).graphIcon === "string" && ICONS.has(String(meta(f).graphIcon)) ? String(meta(f).graphIcon) : undefined,
    links: (f.links ?? []).map(l => keyOf(String(l))),
  }))
  const byKey = new Map(nodes.map(n => [n.key, n]))
  const parentOf = (n: typeof nodes[number]) => {
    if (n.parent !== undefined) return byKey.get(n.parent)
    const folder = n.key.includes("/") ? n.key.slice(0, n.key.lastIndexOf("/")) : undefined
    return folder === undefined ? undefined : byKey.get(folder)
  }
  function appearance(n: typeof nodes[number], seen = new Set<string>()): { color: string; category: string } {
    if (n.color) return { color: n.color, category: n.id }
    if (seen.has(n.id)) return { color: DEFAULT_COLOR, category: n.id }
    seen.add(n.id)
    const p = parentOf(n)
    if (!p || p === n || seen.has(p.id)) return { color: DEFAULT_COLOR, category: n.id }
    const inherited = appearance(p, seen)
    return { color: lightenGraphColor(inherited.color), category: inherited.category }
  }
  return nodes.map(n => {
    const p = parentOf(n)
    return {
      id: n.id, path: n.key, title: n.title, icon: n.icon,
      ...appearance(n),
      parent: p && p !== n ? p.id : undefined,
      links: [...new Set(n.links.map(l => byKey.get(l)?.id).filter((l): l is string => !!l && l !== n.id))],
    }
  })
}

export function LucidGraphPanel(_props: QuartzComponentProps) {
  return <section class="lucid-graph-panel" aria-label="Grafo local">
    <h3>03 / GRAFO LOCAL</h3>
    <div id="lucid-local-graph" class="lucid-graph-scroll" aria-label="Notas conectadas a esta página" />
    <button type="button" data-lucid-action="graph" aria-controls="lucid-global-graph" aria-expanded="false">Abrir grafo global ↗</button>
    <noscript>Activa JavaScript para explorar el grafo.</noscript>
  </section>
}

export function LucidGraphDialog({files, slug, basePath}: {files: QuartzPluginData[]; slug: string; basePath: string}) {
  return <dialog id="lucid-global-graph" class="lucid-graph-dialog" aria-labelledby="lucid-graph-title"
    data-graph={JSON.stringify(graphData(files))} data-current={slug} data-base={basePath}>
    <div class="lucid-graph-toolbar">
      <h2 id="lucid-graph-title">GRAFO GLOBAL</h2>
      <button type="button" data-graph-zoom="out" aria-label="Reducir">−</button>
      <button type="button" data-graph-zoom="in" aria-label="Ampliar">+</button>
      <button type="button" data-graph-zoom="reset">100%</button>
      <button type="button" data-lucid-action="graph" aria-label="Cerrar grafo global">Cerrar [Esc]</button>
    </div>
    <p class="lucid-graph-help">Todas las notas públicas · F3 o Ctrl+G para alternar · Desplaza para recorrer el grafo · Pulsa un nodo para abrir su nota.</p>
    <div id="lucid-graph-legend" class="lucid-graph-legend" aria-label="Categorías" />
    <div id="lucid-global-viewport" class="lucid-graph-scroll" tabindex={0} aria-label="Red de notas; zona desplazable" />
  </dialog>
}
