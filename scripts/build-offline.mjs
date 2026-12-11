// Build the same React app as a portable HTML that opens from a local file.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const project = fileURLToPath(new URL('../', import.meta.url))
const target = fileURLToPath(new URL('../../Sai - Chemistry Chapter Practice.html', import.meta.url))
const result = await build({
  root: project,
  build: {
    write: false,
    modulePreload: false,
    cssCodeSplit: false,
    assetsInlineLimit: Infinity,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})

const output = result.output
const script = output.find(file => file.type === 'chunk' && file.isEntry)
const css = output.find(file => file.fileName.endsWith('.css'))
const page = output.find(file => file.fileName === 'index.html')
if (!script || !css || !page || script.imports.length || script.dynamicImports.length) {
  throw new Error('The portable app requires one self-contained script and stylesheet.')
}
const icon = await readFile(new URL('../public/favicon.svg', import.meta.url), 'base64')
const html = String(page.source)
  .replace(/\s*<script\b[^>]*\bsrc="[^"]+"[^>]*><\/script>/gi, '')
  .replace(/\s*<link\b[^>]*\brel="stylesheet"[^>]*>/gi, '')
  .replace(/\s*<link\b[^>]*href="https:\/\/fonts\.googleapis\.com[^"]+"[^>]*>/gi, '')
  .replace(/(<link\b[^>]*\brel="icon"[^>]*\bhref=")[^"]+(")/i, (_, start, end) => start + 'data:image/svg+xml;base64,' + icon + end)
  .replace('</head>', () => '<style>' + css.source + '</style></head>')
  .replace('</body>', () => '<script type="module">' + script.code.replace(/<\/script/gi, '<\\/script') + '</script></body>')
await writeFile(target, html, 'utf8')
console.log('Wrote ' + target)
