// Builds the printable competition documents (PDF) from the Markdown files in this folder.
//   node docs/moldsef/build.mjs
// Needs Google Chrome (set CHROME if it is not in the default Windows location).
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const inline = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')

const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

/** The small Markdown subset these files use: headings, paragraphs, tables, lists and quotes. */
function markdown(source) {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const out = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const heading = /^(#{1,4}) (.*)$/.exec(line)
    const list = /^(- |\d+\. )/.exec(line)
    if (!line.trim()) i++
    else if (heading) {
      out.push(`<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`)
      i++
    } else if (line.startsWith('|')) {
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++])
      const [head, , ...body] = rows
      const tr = (row, tag) => `<tr>${cells(row).map((c) => `<${tag}>${inline(c)}</${tag}>`).join('')}</tr>`
      out.push(`<table><thead>${tr(head, 'th')}</thead><tbody>${body.map((r) => tr(r, 'td')).join('')}</tbody></table>`)
    } else if (list) {
      const tag = /^\d/.test(line) ? 'ol' : 'ul'
      const items = []
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) items.push(`<li>${inline(lines[i++].replace(/^(- |\d+\. )/, ''))}</li>`)
      out.push(`<${tag}>${items.join('')}</${tag}>`)
    } else if (line.startsWith('> ')) {
      out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`)
      i++
    } else {
      out.push(`<p>${inline(line)}</p>`)
      i++
    }
  }
  return out.join('\n')
}

const page = (title, body, landscape) => `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>
@page { size: A4 ${landscape ? 'landscape' : 'portrait'}; margin: ${landscape ? '1.2cm' : '2cm'}; }
body { font-family: "Times New Roman", serif; font-size: ${landscape ? '10pt' : '12pt'}; line-height: 1.2; margin: 0; }
h1 { font-size: 15pt; } h2 { font-size: 13pt; } h3 { font-size: 12pt; } h2, h3 { break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0; font-size: 10pt; } th, td { border: 0.5pt solid #000; padding: 2pt 4pt; text-align: left; vertical-align: top; }
tr { break-inside: avoid; } blockquote { margin: 6pt 0; padding-left: 8pt; border-left: 2pt solid #888; }
</style></head><body>${body}</body></html>`

for (const [name, output, landscape] of [
  ['research-plan', 'WasteLand_Research_Plan', false],
  ['full-paper', 'WasteLand_Research_Paper', false],
  ['logbook-anexa3', 'WasteLand_Logbook', true],
]) {
  const html = path.join(here, `.${name}.html`)
  fs.writeFileSync(html, page(output.replaceAll('_', ' '), markdown(fs.readFileSync(path.join(here, `${name}.md`), 'utf8')), landscape))
  execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${path.join(here, `${output}.pdf`)}`, pathToFileURL(html).href], { stdio: 'ignore' })
  fs.rmSync(html)
  console.log(`${output}.pdf: ${Math.round(fs.statSync(path.join(here, `${output}.pdf`)).size / 1024)} KB`)
}
