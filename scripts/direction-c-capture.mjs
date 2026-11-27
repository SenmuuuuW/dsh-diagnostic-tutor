/**
 * Direction C visual QA: drives headless Chrome over the preview server and
 * saves screenshots plus a small layout report. Research/QA only.
 *
 *   node preview/serve.mjs
 *   node scripts/direction-c-capture.mjs [base] [outdir]
 */
import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const BASE = process.argv[2] ?? 'http://127.0.0.1:8391'
const OUT = process.argv[3] ?? 'docs/v1.2/direction-c'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const PORT = 9617
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
await mkdir(OUT, { recursive: true })

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--user-data-dir=/tmp/udt-direction-c', '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
let target
for (let i = 0; i < 150 && !target; i += 1) { try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((e) => e.type === 'page') } catch {} await sleep(100) }
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }))
let id = 0; const pending = new Map(); const errors = []
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data)
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails?.exception?.description ?? m.params.exceptionDetails?.text)
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '))
  const p = pending.get(m.id); if (p) { pending.delete(m.id); p(m.result) }
})
const send = (method, params = {}) => new Promise((resolve) => { const n = ++id; pending.set(n, resolve); ws.send(JSON.stringify({ id: n, method, params })) })
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value
await send('Page.enable'); await send('Runtime.enable')

async function open(url, width, height) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 })
  await send('Page.navigate', { url: `${BASE}${url}` }); await sleep(1500)
}
const click = (label) => evaluate(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === ${JSON.stringify(label)}); if (b) b.click(); return !!b })()`)
async function shot(name) {
  const { data } = await send('Page.captureScreenshot', { format: 'png' })
  await writeFile(join(OUT, `${name}.png`), Buffer.from(data, 'base64'))
}
const metrics = () => evaluate(`(() => {
  const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom), width: Math.round(b.width), visible: getComputedStyle(e).display !== 'none' } }
  const overflowX = document.documentElement.scrollWidth > innerWidth + 1
  const small = [...document.querySelectorAll('.dtx-study-v2 button, .dtx-study-sheet button')].filter((b) => { const x = b.getBoundingClientRect(); return x.width > 0 && (x.height < 32 || x.width < 32) }).length
  return { vh: innerHeight, overflowX, footer: r('.dtx-study-nav-footer'), rail: r('.dtx-study-v2-rail-wrap'), sheetToggle: r('.dtx-study-nav-footer-steps'), smallTargets: small }
})()`)

const report = []
const study = '/preview/index.html?scenario=curriculum&surface=tab'
for (const [name, width, height, theme] of [['study-1440', 1440, 900, ''], ['study-900', 900, 900, ''], ['study-400', 400, 820, ''], ['study-1440-dark', 1440, 900, '&theme=dark']]) {
  await open(study + theme, width, height)
  await click('Start focused study'); await sleep(500)
  await evaluate(`document.querySelectorAll('.dtx-study-rail-step')[3]?.click()`)
  await evaluate(`(() => { const s = document.querySelectorAll('.dtx-study-v2 .dtx-study-rail-step'); for (let i = 0; i < 3; i++) document.querySelector('.dtx-study-nav-footer-btn-next')?.click() })()`)
  await sleep(400)
  report.push({ name, ...(await metrics()) }); await shot(name)
}
// Mobile step sheet.
await open(study, 400, 820); await click('Start focused study'); await sleep(400)
await evaluate(`document.querySelector('.dtx-study-nav-footer-steps')?.click()`); await sleep(400)
report.push({ name: 'study-400-sheet', sheet: await evaluate(`!!document.querySelector('.dtx-study-sheet[role=dialog]')`), ...(await metrics()) }); await shot('study-400-sheet')

// Home, Course, Knowledge, Insights, Review across widths and themes.
const MAP = '/preview/index.html?scenario=curriculum&surface=map'
const pages = [
  ['home', []],
  ['course', ['Course']],
  ['knowledge', ['Course', 'Knowledge & evidence']],
  ['insights', ['Course', 'Insights']],
  ['review', ['Review1 due']],
]
for (const [name, path] of pages) {
  for (const [w, h, theme] of [[1440, 900, ''], [400, 820, ''], [1440, 900, '&theme=dark']]) {
    await open(MAP + theme, w, h)
    const clicked = []
    for (const label of path) { clicked.push(await click(label)); await sleep(600) }
    const suffix = `${w}${theme ? '-dark' : ''}`
    report.push({ name: `${name}-${suffix}`, clicked, overflowX: await evaluate('document.documentElement.scrollWidth > innerWidth + 1'), heading: await evaluate(`[...document.querySelectorAll('h1,h2')].map((e) => e.textContent.trim()).slice(0, 3)`) })
    await shot(`${name}-${suffix}`)
  }
}

await writeFile(join(OUT, 'report.json'), JSON.stringify({ base: BASE, report, errors }, null, 2) + '\n')
console.log(JSON.stringify({ report, errors }, null, 2))
ws.close(); chrome.kill()
