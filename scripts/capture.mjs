import { createRequire } from 'node:module'
import { readFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const output = process.env.CAPTURE_DIR
const url = process.env.CAPTURE_URL
if (!url || !output) throw new Error('CAPTURE_URL and CAPTURE_DIR are required.')
let target
try { target = new URL(url) } catch { throw new Error('CAPTURE_URL must be an absolute URL.') }
if (!['http:', 'https:'].includes(target.protocol)) throw new Error('CAPTURE_URL must use HTTP or HTTPS.')

const configPath = join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json')
let chromium, config
try {
  ;({ chromium } = require('playwright'))
  config = JSON.parse(readFileSync(configPath, 'utf8'))
} catch (error) {
  console.error(`Browser setup unavailable: ${error.message}`)
  process.exit(75)
}
if (process.platform === 'linux' && !process.env.DISPLAY) {
  try { process.env.DISPLAY = `:${readFileSync(join(runtime, 'display'), 'utf8').trim()}` }
  catch (error) { console.error(`Browser display unavailable: ${error.message}`); process.exit(75) }
}
mkdirSync(output, { recursive: true })
let browser
let exitCode = 0
const timed = async (label, run) => {
  const started = Date.now()
  try { return await run() }
  finally { console.log(`${label}: ${(Date.now() - started) / 1000}s`) }
}
const transient = error => {
  const text = String(error?.message || error)
  return /timeout|net::|browser.*(closed|disconnected)|target.*closed|failed to launch|executable.*not found|ECONN|socket hang up/i.test(text)
}
try {
  browser = await timed('browser launch', () => chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }))
  for (const [name, width, height] of [['desktop', 1280, 800], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
    page.setDefaultTimeout(20000)
    const pageErrors = []
    page.on('pageerror', error => pageErrors.push(error.message))
    let response
    try {
      response = await timed(`${name} navigation`, () => page.goto(url, { waitUntil: 'load', timeout: 45000 }))
    } catch (error) {
      if (transient(error)) { error.exitCode = 75; throw error }
      throw error
    }
    if (!response?.ok()) {
      const status = response?.status()
      const error = new Error(`Preview returned HTTP ${status ?? 'no response'} for ${url}`)
      error.exitCode = !status || [408, 425, 429, 500, 502, 503, 504].includes(status) ? 75 : 1
      throw error
    }
    try {
      await timed(`${name} rendered-content wait`, async () => {
        await page.locator('body').waitFor({ state: 'visible' })
        await page.waitForFunction(() => {
          const stage = document.querySelector('.stage')
          const terminal = document.querySelector('.terminal')
          const keys = document.querySelectorAll('.keypad .key').length
          return document.body.innerText.trim().length > 20 && stage && terminal && keys >= 12
        }, { timeout: 20000 })
        await page.waitForFunction(() => document.fonts.status === 'loaded', { timeout: 10000 }).catch(() => {})
      })
    } catch (error) {
      error.exitCode = 1
      throw new Error(`Rendered game check failed (${name}): ${error.message}`)
    }
    if (process.env.CAPTURE_AUTO_START !== 'false') {
      const start = page.locator('#start')
      if (await start.isVisible().catch(() => false)) await start.click()
      try {
        await page.waitForFunction(() => document.querySelector('#overlay')?.classList.contains('hidden') && document.querySelector('#items')?.children.length > 0, { timeout: 10000 })
      } catch (error) {
        error.exitCode = 1
        throw new Error(`Game did not enter a playable round (${name}): ${error.message}`)
      }
    }
    await page.waitForTimeout(350)
    if (pageErrors.length) throw new Error(`Browser rendering error (${name}): ${pageErrors.join('; ')}`)
    await timed(`${name} screenshot`, () => page.screenshot({ path: join(output, `final-${name}.png`), timeout: 30000 }))
    await page.close()
  }
} catch (error) {
  console.error(error)
  exitCode = error.exitCode || (transient(error) ? 75 : 1)
} finally {
  if (browser) {
    try { await timed('browser close', () => browser.close()) }
    catch (error) { console.error(error); exitCode ||= 75 }
  }
}
process.exitCode = exitCode
