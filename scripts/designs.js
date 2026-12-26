// Every design file in the project, found by folder.
import { readdirSync } from 'node:fs'

export const SECTIONS = ['tutorial', 'effects', 'generative', 'layers', 'tools', 'compositions']

export const loadDesigns = async () => {
  const src = new URL('../src/', import.meta.url)
  const found = []
  for (const section of SECTIONS) {
    for (const file of readdirSync(new URL(`${section}/`, src))) {
      if (!file.endsWith('.js') || file.endsWith('.stories.js')) continue
      const { design } = await import(new URL(`${section}/${file}`, src))
      found.push({ section, file, design })
    }
  }
  return found
}
