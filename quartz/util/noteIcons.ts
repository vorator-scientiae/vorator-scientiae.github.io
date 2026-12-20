import fs from "node:fs"
import path from "node:path"
import type { QuartzPluginData } from "../plugins/vfile"

export const iconDirectory = "note-icons"
const validId = /^[a-z0-9][a-z0-9-]*$/
const validFile = /^[a-z0-9][a-z0-9-]*\.png$/

/** Only individual local PNGs listed in the vault catalog may be rendered or published. */
export function readNoteIconCatalog(directory: string): Map<string, string> {
  const result = new Map<string, string>()
  try {
    const data: unknown = JSON.parse(fs.readFileSync(path.join(directory, iconDirectory, "catalog.json"), "utf8"))
    if (!data || typeof data !== "object" || Array.isArray(data)) return result
    for (const [id, file] of Object.entries(data)) {
      if (!validId.test(id) || typeof file !== "string" || !validFile.test(file)) continue
      const relative = `${iconDirectory}/${file}`
      // A missing file, or an unexpected directory/symlink, is simply not an icon.
      try {
        if (fs.lstatSync(path.join(directory, relative)).isFile()) result.set(id, relative)
      } catch {
        continue
      }
    }
  } catch {
    // The feature is optional: an absent or malformed catalog doesn't break the site.
  }
  return result
}

export function noteIcon(catalog: ReadonlyMap<string, string>, frontmatter: Record<string, unknown> | undefined): string | undefined {
  const id = frontmatter?.icono
  return typeof id === "string" ? catalog.get(id) : undefined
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
  catalog: ReadonlyMap<string, string>,
  files: readonly QuartzPluginData[],
  currentFile: QuartzPluginData,
  currentSlug: string,
  basePath: string,
): string {
  if (!catalog.size) return ""
  const addresses = new Map<string, string | undefined>()
  const published = files.filter(publicNote)
  // Actual page paths take precedence over aliases, including pages without icons.
  for (const file of published) addresses.set(file.slug!, noteIcon(catalog, file.frontmatter))
  for (const file of published) {
    for (const alias of file.aliases ?? []) {
      if (!addresses.has(alias)) addresses.set(alias, noteIcon(catalog, file.frontmatter))
    }
  }
  const styles: string[] = []
  const declarations = (icon: string) =>
    `{--workspace-note-icon-content:"";--workspace-note-icon:url(${cssString(basePath + "/" + icon)})}`
  const own = noteIcon(catalog, currentFile.frontmatter)
  if (own && currentSlug !== "404") styles.push(`.article-title::before${declarations(own)}`)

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
