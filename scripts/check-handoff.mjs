import { readFileSync } from 'node:fs'

const maxBytes = 16 * 1024
const maxLines = 220
const content = readFileSync(new URL('../AGENTS.md', import.meta.url), 'utf8')
const bytes = Buffer.byteLength(content, 'utf8')
const lines = content.split('\n').length

if (bytes > maxBytes || lines > maxLines) {
  console.error(`AGENTS.md exceeds its limit: ${bytes}/${maxBytes} bytes, ${lines}/${maxLines} lines.`)
  console.error('Condense old history first; do not remove current maintenance instructions.')
  process.exit(1)
}

console.log(`AGENTS.md size OK: ${bytes}/${maxBytes} bytes, ${lines}/${maxLines} lines.`)
