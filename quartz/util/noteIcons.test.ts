import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { test } from "node:test"
import type { QuartzPluginData } from "../plugins/vfile"
import { noteIcon, noteIconStyles, readNoteIconCatalog } from "./noteIcons"

test("catalog validates identifiers and local existing files", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "note-icons-"))
  try {
    fs.mkdirSync(path.join(dir, "note-icons"))
    fs.writeFileSync(path.join(dir, "note-icons/kanban.png"), "test")
    fs.writeFileSync(path.join(dir, "note-icons/catalog.json"), JSON.stringify({
      kanban: "kanban.png", missing: "missing.png", outside: "../secret.png",
      remote: "https://example.com/image.png", "<unsafe>": "kanban.png",
    }))
    const catalog = readNoteIconCatalog(dir)
    assert.deepEqual([...catalog], [["kanban", "note-icons/kanban.png"]])
    assert.equal(noteIcon(catalog, { icono: "kanban" }), "note-icons/kanban.png")
    assert.equal(noteIcon(catalog, { icono: "missing" }), undefined)
    assert.equal(noteIcon(catalog, { icono: ["kanban"] }), undefined)
    assert.equal(noteIcon(catalog, {}), undefined)
    fs.rmSync(path.join(dir, "note-icons/kanban.png"))
    assert.equal(readNoteIconCatalog(dir).size, 0)
    fs.writeFileSync(path.join(dir, "note-icons/catalog.json"), "{")
    assert.equal(readNoteIconCatalog(dir).size, 0)
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})

const mockNote = (slug: string, icono?: string, aliases: string[] = [], extra = {}) => ({
  slug, relativePath: slug + ".md", frontmatter: { title: slug, icono, ...extra }, aliases,
}) as unknown as QuartzPluginData

test("render-time styles use destination slugs, aliases, folders and the same catalog as titles", () => {
  const catalog = new Map([["kanban", "note-icons/kanban.png"]])
  const destination = mockNote("carpeta/kanban", "kanban", ["tablero"])
  const source = mockNote("otras/notas")
  const styles = noteIconStyles(catalog, [source, destination], destination, "carpeta/kanban", "/site")
  assert.match(styles, /\.article-title::before/)
  assert.match(styles, /\[data-slug="carpeta\/kanban"\]/)
  assert.match(styles, /\[data-slug="tablero"\]/)
  assert.match(styles, /\/site\/note-icons\/kanban\.png/)
  assert.match(styles, /\[href="\/site\/carpeta\/kanban"\]/)
  assert.doesNotMatch(styles, /data-slug="otras\/notas"/)
  assert.doesNotMatch(noteIconStyles(catalog, [destination], source, "otras/notas", ""), /^\.article-title/)
  assert.match(styles, /:not\(\.workspace-file-entry\)/)
})

test("renames and special characters follow the updated slug, and draft/unknown icons are not exposed", () => {
  const catalog = new Map([["kanban", "note-icons/kanban.png"]])
  const renamed = mockNote('carpeta/Árbol "nuevo"</style>', "kanban")
  const draft = mockNote("secreto", "kanban", [], { draft: true })
  const unknown = mockNote("sin-icono", "desconocido")
  const css = noteIconStyles(catalog, [renamed, draft, unknown], unknown, "sin-icono", "")
  assert.ok(css.includes("carpeta/"))
  assert.ok(css.includes("%C3%81rbol"))
  assert.ok(!css.includes("</style>"))
  assert.ok(!css.includes("secreto"))
  assert.ok(!css.includes("sin-icono"))
  assert.ok(!css.includes("nombre-antiguo"))
  assert.equal(noteIconStyles(new Map(), [renamed], renamed, "nuevo", ""), "")
})
