import type { QuartzComponentProps } from "./types"
import { noteDates } from "../util/noteDates"

const formatter = new Intl.DateTimeFormat("es-ES", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Europe/Madrid",
})

function DateValue({ date }: { date?: Date }) {
  return date ? <time datetime={date.toISOString()}>{formatter.format(date)}</time> : <>No registrada</>
}

export function WorkspaceNoteDates({ ctx, fileData }: QuartzComponentProps) {
  const meta = (fileData.frontmatter ?? {}) as Record<string, unknown>
  if (typeof fileData.relativePath !== "string" || !/\.md$/i.test(fileData.relativePath) ||
      fileData.slug === "404" || fileData.unlisted === true || fileData.encrypted === true ||
      meta.unlisted === true || meta.stealth === true || meta.password) return null

  const { created, modified } = noteDates(ctx.argv.directory, fileData)
  return (
    <dl class="workspace-note-dates" aria-label="Fechas de la nota">
      <div>
        <dt>Fecha de creación:</dt>
        <dd><DateValue date={created} /></dd>
      </div>
      <div>
        <dt>Última modificación:</dt>
        <dd><DateValue date={modified} /></dd>
      </div>
    </dl>
  )
}
