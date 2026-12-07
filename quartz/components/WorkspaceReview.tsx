import type { QuartzComponentProps } from "./types"
import type { QuartzPluginData } from "../plugins/vfile"
import { simplifySlug } from "../util/path"
import { siteBasePath } from "../util/basePath"

export const editorialSlug = "revision-editorial"

function metadata(file: QuartzPluginData): Record<string, unknown> {
  return (file.frontmatter ?? {}) as Record<string, unknown>
}

export function isReviewed(file: QuartzPluginData): boolean {
  return metadata(file).reviewed === true
}

export function isPendingReview(file: QuartzPluginData): boolean {
  return metadata(file).reviewed === false
}

function isNote(file: QuartzPluginData): boolean {
  return typeof file.relativePath === "string" && /\.md$/i.test(file.relativePath)
}

function siteRoot(props: QuartzComponentProps): string {
  return siteBasePath(props.ctx.argv, props.cfg.baseUrl).replace(/\/$/, "")
}

export function WorkspaceReviewBanner({file, basePath}: {file: QuartzPluginData; basePath: string}) {
  if (!isNote(file) || !isPendingReview(file)) return null
  const href = basePath.replace(/\/$/, "") + "/" + editorialSlug
  return <aside class="workspace-review workspace-pending" aria-label="Estado de revisión editorial">
    <strong>[!] PENDIENTE DE REVISIÓN HUMANA</strong>
    <p>Conocimientos y experiencias del autor recopilados y redactados con ayuda de inteligencia artificial.
      {" "}Los datos requieren una segunda revisión humana antes de considerarse verificados.
      {" "}<a href={href}>Política editorial y registro de revisión</a>.</p>
  </aside>
}

export function WorkspaceReviewIndex(props: QuartzComponentProps) {
  const root = siteRoot(props)
  const files = props.allFiles.filter(f => isNote(f) && f.slug && f.unlisted !== true && metadata(f).unlisted !== true && !metadata(f).password && metadata(f).stealth !== true && f.encrypted !== true)
    .sort((a,b) => String(metadata(a).title ?? a.slug).localeCompare(String(metadata(b).title ?? b.slug), "es"))
  const reviewed = files.filter(isReviewed)
  const pending = files.filter(isPendingReview)
  const unspecified = files.filter(f => !isReviewed(f) && !isPendingReview(f))
  const list = (items: QuartzPluginData[]) => items.length
    ? <ul>{items.map(f => <li key={f.slug}><a href={root + "/" + simplifySlug(f.slug!)}>{String(metadata(f).title ?? f.slug)}</a></li>)}</ul>
    : <p>No hay páginas en este estado.</p>
  return <section class="workspace-review-index" aria-label="Registro de revisión editorial">
    <h2>Registro de revisión humana</h2>
    <p>{reviewed.length} de {files.length} notas revisadas ({files.length ? Math.round(reviewed.length / files.length * 100) : 0}%).</p>
    <h3>[!] Pendientes de revisión ({pending.length})</h3>
    {list(pending)}
    <h3>[✓] Páginas revisadas ({reviewed.length})</h3>
    {list(reviewed)}
    <h3>Sin estado de revisión declarado ({unspecified.length})</h3>
    {list(unspecified)}
  </section>
}
