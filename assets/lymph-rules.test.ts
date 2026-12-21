/*! lymph-ui 1.2.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/lymph-ui */
// Lymph's rules, checked on every stylesheet and component: square corners everywhere, colours only in
// the token block, no colour literal in a component, and one signal hue.
//
// Copy this file into the project and set the constants below (or the environment variables). It runs
// with `bun test`. For Vitest or Jest, change only the import from 'bun:test'.

import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'
import { describe, expect, it } from 'bun:test'

/** The project root. Everything below is read from it. */
const ROOT = resolve(process.env.LYMPH_ROOT ?? process.cwd())
/** The folders to scan, comma-separated. `.` scans the whole root (build output and dependencies skipped). */
const SCAN = (process.env.LYMPH_SCAN ?? '.').split(',').map(folder => folder.trim()).filter(Boolean)
/** The stylesheet that holds the token block. Empty: the one scanned stylesheet that contains `TOKENS START`. */
const TOKENS = process.env.LYMPH_TOKENS ?? ''
/** How far (in degrees of hue) a colour may sit from --signal and still belong to its family. */
const HUE_FAMILY = 15
/** Below this chroma ((max - min) / 255) a colour counts as a grey. Lymph's greys carry a faint cool cast. */
const GREY_CHROMA = 0.08
/** Token names whose colours are states, not the signal. They are the only other hues allowed. */
const STATE_TOKEN = /^--(ok|warn|bad|on-bad)(-|$)/

const SKIP_FOLDERS = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'out', 'coverage', '.turbo', '.vercel', '.output'])
const TEST_FILE = /\.(test|spec)\.[cm]?[jt]sx?$/

function filesIn(folder: string): string[] {
  if (!existsSync(folder)) return []
  const found: string[] = []
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name)
    if (entry.isDirectory()) {
      if (!SKIP_FOLDERS.has(entry.name)) found.push(...filesIn(path))
    } else {
      found.push(path)
    }
  }
  return found
}

const files = new Map<string, string>()
for (const folder of SCAN) {
  for (const path of filesIn(join(ROOT, folder))) {
    if (['.css', '.tsx', '.jsx', '.svg', '.html'].includes(extname(path))) {
      files.set(relative(ROOT, path).replaceAll('\\', '/'), readFileSync(path, 'utf8'))
    }
  }
}
const byExt = (...exts: string[]) => [...files].filter(([file]) => exts.includes(extname(file)))
const stylesheets = byExt('.css')
const components = byExt('.tsx', '.jsx').filter(([file]) => !TEST_FILE.test(file))
const markup = byExt('.tsx', '.jsx', '.svg', '.html').filter(([file]) => !TEST_FILE.test(file))

/** Comments mention colours and radii. Only the code is checked. */
/** Blanks a span but keeps its line breaks, so findings name the right line. */
const blank = (span: string) => span.replace(/[^\n]/g, ' ')
function stripCss(text: string): string {
  return text.replace(/\/\*[\s\S]*?\*\//g, blank)
}
function stripCode(text: string): string {
  return text
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
}

const START = '/* TOKENS START */'
const END = '/* TOKENS END */'
function outsideTokens(text: string): string {
  const from = text.indexOf(START)
  const to = text.indexOf(END)
  return from >= 0 && to > from ? text.slice(0, from) + blank(text.slice(from, to + END.length)) + text.slice(to + END.length) : text
}

const tokenFiles = TOKENS ? stylesheets.filter(([file]) => file === TOKENS.replaceAll('\\', '/')) : stylesheets.filter(([, text]) => text.includes(START))
const tokenBlock = tokenFiles.length === 1 ? (() => {
  const text = tokenFiles[0]![1]
  return text.slice(text.indexOf(START) + START.length, text.indexOf(END))
})() : ''

const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/g

/** Each `property: value` in a stylesheet, with the line it starts on. */
function declarations(css: string): { property: string; value: string; line: number }[] {
  const found: { property: string; value: string; line: number }[] = []
  for (const match of css.matchAll(/([-\w]+)\s*:\s*([^;{}]+)/g)) {
    const before = css.slice(0, match.index)
    found.push({ property: match[1]!.toLowerCase(), value: match[2]!, line: before.split('\n').length })
  }
  return found
}

type Rgb = [number, number, number]
function parseColour(text: string): Rgb | null {
  const hex = text.match(/^#([0-9a-f]{3,8})$/i)
  if (hex) {
    let h = hex[1]!
    if (h.length === 3 || h.length === 4) h = [...h.slice(0, 3)].map(c => c + c).join('')
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
  }
  const rgb = text.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i)
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])]
  return null
}
function hueOf([r, g, b]: Rgb): { hue: number; chroma: number } {
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let hue = 0
  if (d > 0) {
    if (max === r) hue = ((g - b) / d) % 6
    else if (max === g) hue = (b - r) / d + 2
    else hue = (r - g) / d + 4
    hue = (hue * 60 + 360) % 360
  }
  return { hue, chroma: d / 255 }
}
const hueDistance = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b))

/** Every literal colour in the token block, with the token that holds it. */
function tokenColours(): { token: string; literal: string; rgb: Rgb }[] {
  const found: { token: string; literal: string; rgb: Rgb }[] = []
  for (const { property, value } of declarations(stripCss(tokenBlock))) {
    if (!property.startsWith('--')) continue
    for (const literal of value.match(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g) ?? []) {
      const rgb = parseColour(literal)
      if (rgb) found.push({ token: property, literal, rgb })
    }
  }
  return found
}

describe('Lymph rules', () => {
  it('finds the stylesheets and exactly one token block', () => {
    expect(stylesheets.length).toBeGreaterThan(0)
    expect(tokenFiles.map(([file]) => file)).toHaveLength(1)
    expect(tokenBlock).toContain('--signal:')
  })

  it('is square: the only border-radius is the reset to 0', () => {
    const found: string[] = []
    for (const [file, text] of stylesheets) {
      for (const { property, value, line } of declarations(stripCss(text))) {
        if (/^border(-[a-z]+)*-radius$/.test(property) && value.trim() !== '0') found.push(`${file}:${line} ${property}: ${value.trim()}`)
      }
    }
    for (const [file, text] of components) {
      const code = stripCode(text)
      // Inline styles, and Tailwind's rounded-* (rounded-none is square) when Lymph sits beside it.
      for (const match of code.matchAll(/borderRadius\s*:\s*([^,}\n]+)/g)) {
        if (!/^['"`]?0(px)?['"`]?\s*$/.test(match[1]!.trim())) found.push(`${file}: borderRadius: ${match[1]!.trim()}`)
      }
      // `rounded-lg`, `md:rounded-xl`, and a bare `rounded` written as a class (beside a quote or a variant).
      // A bare "rounded" in running copy is not a class, so it is left alone.
      for (const match of code.matchAll(/(?<![\w-])rounded-(?!none\b)[\w[\]/.%-]+|(?<=["'`:])rounded(?=["'`\s])|(?<=\s)rounded(?=["'`])/g)) {
        found.push(`${file}: ${match[0]}`)
      }
    }
    expect(found).toEqual([])
  })

  it('draws no rounded SVG rect: no rx or ry other than 0', () => {
    const found: string[] = []
    for (const [file, text] of markup) {
      for (const match of stripCode(text).matchAll(/\b(rx|ry)\s*=\s*(\{\s*)?["'`]?\s*([\d.]+)/g)) {
        if (Number(match[3]) !== 0) found.push(`${file}: ${match[0]}`)
      }
    }
    expect(found).toEqual([])
  })

  it('names no colour in a stylesheet outside the token block (#000 in a mask is "opaque")', () => {
    const found: string[] = []
    for (const [file, text] of stylesheets) {
      for (const { property, value, line } of declarations(stripCss(outsideTokens(text)))) {
        const checked = /(^|-)mask(-image)?$/.test(property) ? value.replace(/#000\b/g, ' ') : value
        const hits = checked.match(COLOUR)
        if (hits) found.push(`${file}:${line} ${property}: ${value.trim()}`)
      }
    }
    expect(found).toEqual([])
  })

  it('puts no colour literal in a component', () => {
    const found: string[] = []
    for (const [file, text] of components) {
      const code = stripCode(text)
      for (const match of code.matchAll(/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/g)) {
        // '#/route' and '#id' selectors are not colours: a colour is 3, 4, 6 or 8 hex digits, then not a word character.
        if (match[0].startsWith('#') && ![4, 5, 7, 9].includes(match[0].length)) continue
        found.push(`${file}: ${match[0]}`)
      }
    }
    expect(found).toEqual([])
  })

  it('has one signal hue: every non-state colour in the tokens is a grey or a shade of --signal', () => {
    const colours = tokenColours()
    const signal = colours.filter(colour => colour.token === '--signal')
    expect(signal.length).toBeGreaterThan(0)
    const signalHues = signal.map(colour => hueOf(colour.rgb))
    for (const { chroma } of signalHues) expect(chroma).toBeGreaterThan(GREY_CHROMA)
    const strays = colours
      .filter(colour => !STATE_TOKEN.test(colour.token))
      .filter(colour => hueOf(colour.rgb).chroma > GREY_CHROMA)
      .filter(colour => signalHues.every(signalHue => hueDistance(hueOf(colour.rgb).hue, signalHue.hue) > HUE_FAMILY))
      .map(colour => `${colour.token}: ${colour.literal} (hue ${hueOf(colour.rgb).hue.toFixed(0)})`)
    expect(strays).toEqual([])
  })
})
