import { execFileSync } from "node:child_process"
import path from "node:path"
import type { QuartzPluginData } from "../plugins/vfile"

export interface NoteDates {
  created?: Date
  modified?: Date
}

function parseDate(value: unknown): Date | undefined {
  if (!(value instanceof Date) && typeof value !== "string") return undefined
  if (typeof value === "string" && !/^\d{4}-\d{2}-\d{2}(?:$|T|\s)/.test(value)) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

function git(directory: string, args: string[]): string {
  return execFileSync("git", args, {
    cwd: directory,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    maxBuffer: 8 * 1024 * 1024,
  }).trim()
}

/** Recorded author dates, including the history before a file rename.
 * Do not substitute checkout timestamps or build dates for missing history.
 */
export function gitNoteDates(directory: string, relativePath: string): NoteDates {
  if (!relativePath || path.isAbsolute(relativePath)) return {}
  const root = path.resolve(directory)
  const relative = path.relative(root, path.resolve(root, relativePath))
  if (!relative || relative === ".." || relative.startsWith(".." + path.sep)) return {}

  try {
    const history = git(root, [
      "--literal-pathspecs", "log", "--follow", "--no-show-signature",
      "--format=%aI", "--", relative,
    ]).split(/\r?\n/).map(parseDate).filter((date): date is Date => date !== undefined)
    if (!history.length) return {}
    const complete = git(root, ["rev-parse", "--is-shallow-repository"]) === "false"
    return {
      created: complete ? history[history.length - 1] : undefined,
      modified: history[0],
    }
  } catch {
    return {}
  }
}

export function noteDates(directory: string, file: QuartzPluginData): NoteDates {
  const relativePath = file.relativePath
  if (typeof relativePath !== "string" || !/\.md$/i.test(relativePath)) return {}
  const meta = (file.frontmatter ?? {}) as Record<string, unknown>
  const explicitCreated = parseDate(meta.created) ?? parseDate(meta.date)
  const explicitModified = parseDate(meta.lastmod) ?? parseDate(meta.updated) ??
    parseDate(meta["last-modified"]) ?? parseDate(meta.modified)
  const history = gitNoteDates(directory, relativePath)
  return {
    created: explicitCreated ?? history.created,
    // Quartz's normalised frontmatter may copy created into modified. Do not treat
    // that fallback as evidence of a separate recorded change.
    modified: history.modified ??
      (explicitModified?.getTime() !== explicitCreated?.getTime() ? explicitModified : undefined),
  }
}
