import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { test } from "node:test"
import type { QuartzPluginData } from "../plugins/vfile"
import { noteIconPath, noteIconStyles, readNoteIconFiles } from "./noteIcons"

test("direct PNG names resolve only to files in note-icons", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "note-icons-"))
  try {
    assert.equal(readNoteIconFiles(dir).size, 0)
    fs.mkdirSync(path.join(dir, "note-icons"))
    fs.writeFileSync(path.join(dir, "note-icons/aleman.png"), "test")
    fs.mkdirSync(path.join(dir, "note-icons/subdir.png"))
    fs.symlinkSync("aleman.png", path.join(dir, "note-icons/symlink.png"))
    assert.deepEqual([...readNoteIconFiles(dir)], ["note-icons/aleman.png"])
    assert.equal(noteIconPath({ icono: "aleman.png" }), "note-icons/aleman.png")
    assert.equal(noteIconPath({ icono: "aleman" }), "note-icons/aleman.png")
    for (const value of ["../secret.png", "note-icons/aleman.png", "https://example.com/a.png", ["aleman.png"]]) {
      assert.equal(noteIconPath({ icono: value }), undefined)
    }
    assert.equal(noteIconPath({}), undefined)
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
})

const mockNote = (slug: string, icono?: string, aliases: string[] = [], extra = {}) => ({
  slug, relativePath: slug + ".md", frontmatter: { title: slug, icono, ...extra }, aliases,
}) as unknown as QuartzPluginData

test("render-time styles use destination slugs, aliases, folders and the same PNG as titles", () => {
  const iconFiles = new Set(["note-icons/kanban.png"])
  const destination = mockNote("carpeta/kanban", "kanban.png", ["tablero"])
  const source = mockNote("otras/notas")
  const styles = noteIconStyles(iconFiles, [source, destination], destination, "carpeta/kanban", "/site")
  assert.match(styles, /\.article-title::before/)
  assert.match(styles, /\[data-slug="carpeta\/kanban"\]/)
  assert.match(styles, /\[data-slug="tablero"\]/)
  assert.match(styles, /\/site\/note-icons\/kanban\.png/)
  assert.match(styles, /\[href="\/site\/carpeta\/kanban"\]/)
  assert.doesNotMatch(styles, /data-slug="otras\/notas"/)
  assert.doesNotMatch(noteIconStyles(iconFiles, [destination], source, "otras/notas", ""), /^\.article-title/)
  assert.match(styles, /:not\(\.workspace-file-entry\)/)
  assert.match(styles, /\[data-file-slug="carpeta\/kanban"\]\[data-file-kind\] \.workspace-file-icon\{background:url\("\/site\/note-icons\/kanban\.png"\) center \/ contain no-repeat;image-rendering:auto\}/)
})

test("renames and special characters follow the updated slug, and draft/unknown icons are not exposed", () => {
  const iconFiles = new Set(["note-icons/kanban.png"])
  const renamed = mockNote('carpeta/Árbol "nuevo"</style>', "kanban.png")
  const draft = mockNote("secreto", "kanban.png", [], { draft: true })
  const unknown = mockNote("sin-icono", "desconocido.png")
  const css = noteIconStyles(iconFiles, [renamed, draft, unknown], unknown, "sin-icono", "")
  assert.ok(css.includes("carpeta/"))
  assert.ok(css.includes("%C3%81rbol"))
  assert.ok(!css.includes("</style>"))
  assert.ok(!css.includes("secreto"))
  assert.ok(!css.includes("sin-icono"))
  assert.ok(!css.includes("nombre-antiguo"))
  assert.equal(noteIconStyles(new Set(), [renamed], renamed, "nuevo", ""), "")
})

test("file-list icons share original assets and distinguish note/folder paths", () => {
  const iconFiles = new Set(["note-icons/home.png", "note-icons/kanban.png", "note-icons/revision-editorial.png"])
  const note = mockNote("carpeta", "home.png")
  const folder = mockNote("carpeta/index", "kanban.png")
  const reviewed = mockNote("revision-editorial", "revision-editorial.png")
  const css = noteIconStyles(iconFiles, [note, folder, reviewed], note, "carpeta", "/site")
  const rules = css.split("\n").filter(line => line.includes(".workspace-file-icon"))
  assert.ok(rules.some(line => line.includes('[data-file-slug="carpeta"]') && line.includes("home.png")))
  assert.ok(rules.some(line => line.includes('[data-file-slug="carpeta/index"]') &&
    line.includes('[data-file-slug="carpeta/"][data-file-kind="folder"]') && line.includes("kanban.png")))
  assert.match(css, /\.workspace-reviewed > strong::before\{background:url\("\/site\/note-icons\/revision-editorial\.png"\)/)
  const hidden = mockNote("privada", "home.png", [], { draft: true })
  assert.doesNotMatch(noteIconStyles(iconFiles, [hidden, note], note, "carpeta", "/site"), /privada/)
})
