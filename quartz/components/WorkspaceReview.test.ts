import assert from "node:assert/strict"
import test from "node:test"
import { render } from "preact-render-to-string"
import type { QuartzPluginData } from "../plugins/vfile"
import { WorkspaceReviewBanner, isPendingReview, isReviewed } from "./WorkspaceReview"

const note = (frontmatter: Record<string, unknown> = {}) =>
  ({ relativePath: "example.md", frontmatter: { title: "Example", ...frontmatter } }) as QuartzPluginData

test("only explicit boolean false displays the human review notice", () => {
  for (const [frontmatter, pending, reviewed] of [
    [{ reviewed: false }, true, false],
    [{ reviewed: true }, false, true],
    [{}, false, false],
    [{ reviewed: "false" }, false, false],
    [{ reviewed: "true" }, false, false],
    [{ reviewed: null }, false, false],
  ] as const) {
    const file = note(frontmatter)
    assert.equal(isPendingReview(file), pending)
    assert.equal(isReviewed(file), reviewed)
    const banner = WorkspaceReviewBanner({ file, basePath: "" })
    if (pending) {
      assert.ok(banner)
      assert.match(render(banner), /PENDIENTE DE REVISIÓN HUMANA/)
      assert.doesNotMatch(render(banner), /\[!\]/)
    } else {
      assert.equal(banner, null)
    }
  }
})

test("generated pages do not display a review notice", () => {
  const file = { frontmatter: { title: "Generated", reviewed: false } } as QuartzPluginData
  assert.equal(WorkspaceReviewBanner({ file, basePath: "" }), null)
})
