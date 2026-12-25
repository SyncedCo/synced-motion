import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { galleryPrototypeFonts, galleryPrototypePalettes } from '../synced-flow.config.mjs'

const kebab = (value) => value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replace(/(\D)(\d+)/g, '$1-$2')
const blocks = Object.entries(galleryPrototypePalettes).map(([id, palette]) => {
  const properties = Object.entries(palette.colours)
    .map(([name, value]) => `  --sf-colour-${kebab(name)}: ${value};`)
    .join('\n')
  return `[data-prototype-palette="${id}"] {\n  color-scheme: ${palette.scheme};\n  --sf-font-sans: ${galleryPrototypeFonts.sans};\n  --sf-font-display: ${galleryPrototypeFonts.display};\n${properties}\n}`
})

const output = `/* Generated from synced-flow.config.mjs. Do not edit by hand. */\n${blocks.join('\n\n')}\n`
await writeFile(resolve('.generated/gallery-prototype-palettes.css'), output)
