import type { ParsedEnvVar } from "~interfaces/env-vars-interface"

export const parseDotenv = (text: string): ParsedEnvVar[] => {
  const lines = text.split(/\r?\n/)
  const result: ParsedEnvVar[] = []

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith("#")) continue

    const exportPrefix = line.startsWith("export ")
      ? line.slice(7).trim()
      : line
    const eqIndex = exportPrefix.indexOf("=")
    if (eqIndex <= 0) continue

    const key = exportPrefix.slice(0, eqIndex).trim()
    let value = exportPrefix.slice(eqIndex + 1).trim()

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    result.push({ key, value })
  }

  return result
}
