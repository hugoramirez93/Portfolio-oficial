/**
 * Exports `public/cv.html` to `public/resume.pdf` with a local Chromium.
 *
 * Vercel rebuilds the site from source, so this is a content step rather
 * than a deploy step: run `npm run cv:pdf` whenever the CV changes.
 *
 * The script uses whatever Chrome/Edge is installed instead of pulling a
 * 300 MB browser into devDependencies, and it fails loudly if the result is
 * not a single A4 page.
 */
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(ROOT, 'public', 'cv.html')
const OUTPUT = path.join(ROOT, 'public', 'resume.pdf')

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

function findBrowser() {
  const browser = CANDIDATES.find((candidate) => existsSync(candidate))
  if (!browser) {
    throw new Error(
      'No Chrome/Chromium/Edge found. Set CHROME_PATH to the browser executable.',
    )
  }
  return browser
}

/** Count page objects; `/Type /Pages` is the tree node, not a page. */
function countPages(buffer) {
  const text = buffer.toString('latin1')
  return (text.match(/\/Type\s*\/Page(?![s])/g) || []).length
}

async function main() {
  if (!existsSync(SOURCE)) {
    throw new Error(`Missing source file: ${SOURCE}`)
  }

  const browser = findBrowser()
  const url = pathToFileURL(SOURCE).href

  await execFileAsync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--run-all-compositor-stages-before-draw',
      '--virtual-time-budget=15000',
      `--print-to-pdf=${OUTPUT}`,
      url,
    ],
    { timeout: 120_000 },
  )

  const info = await stat(OUTPUT)
  const buffer = await readFile(OUTPUT)
  const pages = countPages(buffer)

  if (pages !== 1) {
    throw new Error(`Expected 1 page, got ${pages}. Check the print layout in public/cv.html.`)
  }

  console.log(`[cv] wrote ${path.relative(ROOT, OUTPUT)} · ${pages} page · ${info.size} bytes`)
}

main().catch((error) => {
  console.error('[cv] failed:', error.message)
  process.exit(1)
})
