import type { QuartzComponentProps } from "./types"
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
      <div class="workspace-logo"><img src={root + "/static/avatar-vga.png"} alt="Avatar pixel art de Guille" width={160} height={160} decoding="async" /></div>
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
  return <section class="workspace-bottom" aria-label="Atajos y estado del sistema">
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
    <div class="workspace-status"><span>● SYSTEM ONLINE</span><span>UTF-8 | STATIC | VGA</span></div>
    <div class="workspace-credit">IBM VGA 8×16 — <a href="https://int10h.org/oldschool-pc-fonts/">VileR / The Ultimate Oldschool PC Font Pack</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Sin modificaciones</div>
  </section>
}
