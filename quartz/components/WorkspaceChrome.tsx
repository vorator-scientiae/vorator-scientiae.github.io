import type { QuartzComponentProps } from "./types"
import { siteBasePath } from "../util/basePath"
import type { Node, Element, Text } from "hast"
import type { QuartzPluginData } from "../plugins/vfile"

function publicNote(file: QuartzPluginData): boolean {
  const meta = (file.frontmatter ?? {}) as Record<string, unknown>
  return typeof file.relativePath === "string" && /\.md$/i.test(file.relativePath) &&
    !!file.slug && file.unlisted !== true && meta.unlisted !== true &&
    !meta.password && meta.stealth !== true && file.encrypted !== true && meta.draft !== true
}
export function workspaceData(props: QuartzComponentProps, slug: string) {
  const files = props.allFiles.filter(publicNote)
  const normalize = (value: string) => value.replace(/^\/+|\/+$/g, "").replace(/(^|\/)index$/, "$1").replace(/\/$/, "")
  const notes = files.map(f => ({ slug: String(f.slug), title: String(f.frontmatter?.title ?? f.slug) }))
  const current = files.find(f => f.slug === slug)
  const links = (f: QuartzPluginData) => new Set((Array.isArray(f.links) ? f.links : []).map(l => normalize(String(l))))
  const outgoing = current ? links(current) : new Set<string>()
  const key = normalize(slug)
  return {
    graph: files.map(f => ({slug: String(f.slug), title: String(f.frontmatter?.title ?? f.slug), tags: f.frontmatter?.tags ?? [], links: [...links(f)].filter(l => notes.some(n => normalize(n.slug) === l))})),
    external: current ? externalLinks(props.tree) : [],
    path: current?.relativePath ?? null,
    outgoing: notes.filter(n => n.slug !== slug && outgoing.has(normalize(n.slug))),
    incoming: files.filter(f => f.slug !== slug && links(f).has(key)).map(f => ({slug: String(f.slug), title: String(f.frontmatter?.title ?? f.slug)})),
    random: notes.filter(n => n.slug !== slug && n.slug !== "index").map(n => n.slug),
  }
}

// jardín digital chrome, rendered on every Quartz page. Native content and plugins stay in the frame.
export function WorkspaceHeader({slug, basePath}: {slug: string; basePath: string}) {
  const root = basePath.replace(/\/$/, "")
  return <header class="workspace-header">
    <div class="workspace-hero">
      <button type="button" class="workspace-logo" data-workspace-action="avatar" aria-label="Ampliar avatar" aria-haspopup="dialog"><img src={root + "/static/avatar-vga.png"} alt="Avatar pixel art de Guille" width={160} height={160} decoding="async" /></button>
      <div><div class="workspace-kicker">PERSONAL KNOWLEDGE SYSTEM / QUARTZ</div>
      <a class="workspace-brand" href={root + "/"}>Vorator Scientiae</a>
      <div class="workspace-name">Guille, el ingeniero</div>
      <div class="workspace-kicker" lang="la">Vorator scientiae · Semper discens · Numquam satis scio</div>
      <div class="workspace-kicker" lang="es">Devorador de conocimiento. Siempre aprendiendo. Nunca sé lo suficiente.</div></div>
    </div>
    <div class="workspace-path">02 / ~/{slug === "index" ? "index" : slug}.md</div>
  </header>
}
export function WorkspaceFooter({basePath}: {basePath: string}) {
  const root = basePath.replace(/\/$/, "")
  return <div class="workspace-bottom">
    <nav class="workspace-keys" aria-label="Atajos de funciones">
      <a href={root + "/"} data-workspace-key="F1">F1 Inicio</a>
      <button type="button" data-workspace-action="search" data-workspace-key="F2" aria-keyshortcuts="F2">F2 Buscar</button>
      <button type="button" data-workspace-action="graph" data-workspace-key="F3" aria-keyshortcuts="F3" aria-expanded="false">F3 Grafo</button>
      <button type="button" data-workspace-action="editor" data-workspace-key="F4" aria-keyshortcuts="F4">F4 Editor</button>
      <button type="button" data-workspace-action="reload" data-workspace-key="F5" aria-keyshortcuts="F5">F5 Recargar</button>
      <button type="button" data-workspace-action="links" data-workspace-key="F6" aria-keyshortcuts="F6">F6 Enlaces</button>
      <button type="button" data-workspace-action="random" data-workspace-key="F7" aria-keyshortcuts="F7">F7 Aleatorio</button>
      <button type="button" data-workspace-action="themes" data-workspace-key="F8" aria-keyshortcuts="F8">F8 Temas</button>
    </nav>
  </div>
}

function externalLinks(tree: Node) {
  const links = new Map<string, string>()
  function label(node: Node): string {
    if (node.type === "text") return (node as Text).value
    return "children" in node ? (node as Element).children.map(label).join("") : ""
  }
  function walk(node: Node) {
    if (node.type === "element") {
      const el = node as Element
      const href = el.properties.href
      if (el.tagName === "a" && typeof href === "string" && /^https?:\/\//i.test(href) && !links.has(href)) {
        links.set(href, label(el).trim() || href)
      }
    }
    if ("children" in node) (node as Element).children.forEach(walk)
  }
  walk(tree)
  return [...links].map(([url, title]) => ({url, title}))
}

export function WorkspaceReferences(props: QuartzComponentProps & { referenceData?: ReturnType<typeof workspaceData> }) {
  const d = props.referenceData ?? workspaceData(props, String(props.fileData.slug ?? ""))
  const root = siteBasePath(props.ctx.argv, props.cfg.baseUrl).replace(/\/$/, "")
  return <section class="backlinks workspace-outgoing workspace-references">
    <h3><button type="button" data-workspace-action="links">Referencias · F6</button></h3>
    {d.incoming.length + d.outgoing.length + d.external.length === 0 && <p>Sin referencias.</p>}
    {d.incoming.length > 0 && <><strong>Retroenlaces</strong><ul>{d.incoming.map(n => <li key={n.slug}><a class="internal" href={root + "/" + n.slug.replace(/(^|\/)index$/, "$1").split("/").map(encodeURIComponent).join("/")}>{n.title}</a></li>)}</ul></>}
    {d.outgoing.length > 0 && <><strong>Enlaces internos salientes</strong><ul>{d.outgoing.map(n => <li key={n.slug}><a class="internal" href={root + "/" + n.slug.replace(/(^|\/)index$/, "$1").split("/").map(encodeURIComponent).join("/")}>{n.title}</a></li>)}</ul></>}
    {d.external.length > 0 && <><strong>Referencias externas</strong><ul>{d.external.map(n => <li key={n.url}><a class="external" href={n.url}>{n.title}</a></li>)}</ul></>}
  </section>
}
