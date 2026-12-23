import fs from "node:fs"
import path from "node:path"
import type { QuartzPluginData } from "../plugins/vfile"

const iconDirectory = "note-icons"
const validIcon = /^[a-z0-9][a-z0-9-]*(?:\.png)?$/

export function readNoteIconFiles(directory: string): ReadonlySet<string> {
  try {
    return new Set(fs.readdirSync(path.join(directory, iconDirectory), { withFileTypes: true })
      .filter(entry => entry.isFile() && entry.name.endsWith(".png") && validIcon.test(entry.name))
      .map(entry => `${iconDirectory}/${entry.name}`))
  } catch {
    return new Set()
  }
}

export function noteIconPath(frontmatter: Record<string, unknown> | undefined): string | undefined {
  const name = frontmatter?.icono
  if (typeof name !== "string" || !validIcon.test(name)) return undefined
  // Existing Vorator notes used the basename as the identifier.
  return `${iconDirectory}/${name.endsWith(".png") ? name : name + ".png"}`
}

function publicNote(file: QuartzPluginData): boolean {
  const meta = (file.frontmatter ?? {}) as Record<string, unknown>
  return typeof file.relativePath === "string" && /\.md$/i.test(file.relativePath) &&
    !!file.slug && file.unlisted !== true && meta.unlisted !== true &&
    !meta.password && meta.stealth !== true && file.encrypted !== true && meta.draft !== true
}

// Escape everything outside a conservative alphabet for a CSS string, including the
// characters that could terminate the HTML <style> element. Never trust a note slug as CSS.
function cssString(value: string): string {
  return '"' + Array.from(value, c => /[a-zA-Z0-9/._%-]/.test(c) ? c : "\\" + c.codePointAt(0)!.toString(16) + " ").join("") + '"'
}

const simple = (slug: string) => slug.replace(/(^|\/)index$/, "$1")
const encodePath = (slug: string) => slug.split("/").map(encodeURIComponent).join("/")
const mentionScope = ":is(article,.workspace-outgoing,.recent-notes,.workspace-review-index) a.internal:not(.workspace-file-entry):not(.broken)"

/** Native Quartz already resolves wikilinks and aliases to data-slug. Keep href and text intact.
 * The href fallback is limited to generated links without data-slug, never overrides a
 * resolved link and never matches mere basename suffixes in a different folder.
 */
export function noteIconStyles(
  iconFiles: ReadonlySet<string>,
  files: readonly QuartzPluginData[],
  currentFile: QuartzPluginData,
  currentSlug: string,
  basePath: string,
): string {
  if (!iconFiles.size) return ""
  const iconFor = (file: QuartzPluginData) => {
    const icon = noteIconPath(file.frontmatter)
    return icon && iconFiles.has(icon) ? icon : undefined
  }
  const addresses = new Map<string, string | undefined>()
  const published = files.filter(publicNote)
  // Actual page paths take precedence over aliases, including pages without icons.
  for (const file of published) addresses.set(file.slug!, iconFor(file))
  for (const file of published) {
    for (const alias of file.aliases ?? []) {
      if (!addresses.has(alias)) addresses.set(alias, iconFor(file))
    }
  }
  const styles: string[] = []
  const declarations = (icon: string) =>
    `{--workspace-note-icon-content:"";--workspace-note-icon:url(${cssString(basePath + "/" + icon)})}`
  const own = iconFor(currentFile)
  if (own && currentSlug !== "404") styles.push(`.article-title::before${declarations(own)}`)

  // File-list cards use the exact same original PNG, not a resampled sprite.
  // Match the canonical slug; "foo" and "foo/index" are distinct pages.
  for (const file of published) {
    const icon = iconFor(file)
    if (!icon) continue
    const slug = file.slug!
    const selectors = [`.workspace-file-entry[data-file-slug=${cssString(slug)}][data-file-kind] .workspace-file-icon`]
    // A folder list may represent the source note as "folder/".
    if (slug.endsWith("/index") && !published.some(other => other.slug === simple(slug))) {
      selectors.push(`.workspace-file-entry[data-file-slug=${cssString(simple(slug))}][data-file-kind="folder"] .workspace-file-icon`)
    }
    styles.push(`${selectors.join(",")}{background:url(${cssString(basePath + "/" + icon)}) center / contain no-repeat;image-rendering:auto}`)
  }
  const reviewedIcon = addresses.get("revision-editorial")
  if (reviewedIcon) {
    styles.push(`.workspace-reviewed > strong::before{background:url(${cssString(basePath + "/" + reviewedIcon)}) center / contain no-repeat;image-rendering:auto}`)
  }


  const currentDir = path.posix.dirname(currentSlug)
  for (const [slug, icon] of addresses) {
    if (!icon) continue
    const shortened = simple(slug)
    // data-slug contains Quartz's canonical full slug. Do not equate distinct
    // note and folder paths (e.g. "foo" and "foo/index").
    const selectors = [`[data-slug=${cssString(slug)}]`]
    const encoded = encodePath(shortened)
    const abs = basePath + "/" + encoded
    // Native generated lists sometimes use href instead of data-slug. Support their
    // relative URLs as well as root-relative ones (the SPA rebases to root-relative URLs).
    const relative = encodePath(path.posix.relative(currentDir, shortened || "."))
    const toRoot = currentDir === "." ? "./" : "../".repeat(currentDir.split("/").length)
    const paths = new Set([abs, toRoot + encoded])
    if (!relative && shortened.endsWith("/")) paths.add("./")
    if (relative) {
      const rel = relative + (shortened.endsWith("/") ? "/" : "")
      paths.add(rel)
      if (!rel.startsWith(".")) paths.add("./" + rel)
    }
    for (const href of paths) {
      selectors.push(`:not([data-slug])[href=${cssString(href)}]`)
      selectors.push(`:not([data-slug])[href^=${cssString(href + "#")}]`)
    }
    styles.push(`${mentionScope}:is(${selectors.join(",")})::before${declarations(icon)}`)
  }
  return styles.join("\n")
}
