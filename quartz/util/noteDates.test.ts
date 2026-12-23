import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { test } from "node:test"
import { gitNoteDates, noteDates } from "./noteDates"
import type { QuartzPluginData } from "../plugins/vfile"

test("note history records creation, edits and renames without using checkout dates", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quartz-note-dates-"))
  try {
    const content = path.join(dir, "content")
    fs.mkdirSync(content)
    const run = (args: string[], date?: string) =>
      execFileSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.com", ...args], {
        cwd: dir,
        stdio: "ignore",
        env: { ...process.env, ...(date ? { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } : {}) },
      })
    run(["init", "-q"])
    const commit = (date: string) => {
      run(["add", "."])
      run(["commit", "-qm", "test"], date)
    }
    const original = "2024-01-02T10:00:00+01:00"
    const edited = "2024-03-04T10:00:00+01:00"
    const renamed = "2024-05-06T10:00:00+02:00"
    fs.writeFileSync(path.join(content, "primera nota.md"), "A valid note with enough unchanged text.\n")
    commit(original)
    fs.appendFileSync(path.join(content, "primera nota.md"), "A second paragraph.\n")
    commit(edited)
    assert.deepEqual(gitNoteDates(content, "primera nota.md"), {
      created: new Date(original), modified: new Date(edited),
    })
    fs.renameSync(path.join(content, "primera nota.md"), path.join(content, "nota [final].md"))
    commit(renamed)
    fs.writeFileSync(path.join(content, "otra.md"), "Different note.\n")
    commit("2024-06-07T10:00:00+02:00")
    assert.deepEqual(gitNoteDates(content, "nota [final].md"), {
      created: new Date(original), modified: new Date(renamed),
    })
    fs.writeFileSync(path.join(content, "sin registrar.md"), "Untracked.\n")
    assert.deepEqual(gitNoteDates(content, "sin registrar.md"), {})
    assert.deepEqual(gitNoteDates(content, "../outside.md"), {})
    const file = {
      relativePath: "nota [final].md",
      frontmatter: { created: "2023-12-01" },
    } as unknown as QuartzPluginData
    assert.deepEqual(noteDates(content, file), {
      created: new Date("2023-12-01"), modified: new Date(renamed),
    })
    const unknown = {
      relativePath: "sin registrar.md",
      frontmatter: { created: "2024-01-01", modified: "2024-01-01" },
    } as unknown as QuartzPluginData
    assert.deepEqual(noteDates(content, unknown), {
      created: new Date("2024-01-01"), modified: undefined,
    })
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})
