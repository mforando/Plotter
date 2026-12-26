// Runs the tutorial's ORIGINAL scripts and checks our versions draw the same lines.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import vm from 'node:vm'
import { createGCODE, createRandom, PROFILES, runDesign } from '../src/lib/index.js'
import { loadDesigns } from '../scripts/designs.js'

const reference = new URL('../reference/drawing-machines-101/', import.meta.url)
const G = '1.0.0 - Setting the groundwork/1.5.0 - Anatomy of an SVG file'
const T = '2.0.0 - Teaching Style & Code vs Script'
const C = '3.0.0 - Cleaning things up'
const read = (path) => readFileSync(new URL(path.split('/').map(encodeURIComponent).join('/'), reference), 'utf8')

// A pretend browser, just big enough for the tutorial pages
const runPage = (path) => {
  const html = read(path)
  const elements = {}
  for (const [, id, value] of html.matchAll(/<input id="(\w+)" value="([^"]*)"/g)) elements[id] = { value }
  const context2d = new Proxy({}, { get: () => () => {}, set: () => true })
  const document = {
    getElementById: (id) => (elements[id] ??= { getContext: () => context2d }),
    createElement: () => ({ setAttribute () {}, style: {} })
  }
  const math = Object.create(Math, { random: { value: createRandom(1) } })
  const sandbox = vm.createContext({ document, console: { log () {} }, Math: math, window: {} })
  if (html.includes('src="tools.js')) vm.runInContext(read(path.replace('index.html', 'tools.js')), sandbox)
  for (const [, script] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) vm.runInContext(script, sandbox)
  const target = elements.target ?? elements.targetTA
  if (target) return target.innerHTML ?? target.textContent
  return vm.runInContext('createSVG(210, 297, finalDesign)', sandbox)
}

// Some lesson 3.2 pages forget the closing quote on d="...", so do not rely on it
const pathsIn = (svg) => [...svg.matchAll(/\bd="\s*M([^"/<]*)/g)].map(([, d]) =>
  d.trim().split(/\s+/).map((pair) => pair.split(',').map(Number)))

const pointsOf = (lines) => lines.map((line) => line.points.map((p) => [p.x, p.y]))

const assertSame = (actual, expected) => {
  assert.ok(expected.length > 0, 'the original drew nothing')
  assert.equal(actual.length, expected.length, 'number of lines')
  actual.forEach((points, i) => {
    assert.equal(points.length, expected[i].length, `points in line ${i}`)
    points.forEach(([x, y], j) => {
      assert.ok(Math.abs(x - expected[i][j][0]) < 1e-6 && Math.abs(y - expected[i][j][1]) < 1e-6,
        `line ${i} point ${j}: ${x},${y} is not ${expected[i][j]}`)
    })
  })
}

const designs = Object.fromEntries((await loadDesigns()).map(({ design }) => [design.name, design]))

const files = [
  ['nine-squares', `${G}/test.svg`],
  ['calibration', `${G}/1.5.1 - Creating and using a calibration file/a3-calibration.svg`],
  ['calibration', `${G}/1.5.1 - Creating and using a calibration file/a4-calibration.svg`, { page: 'A4 portrait' }],
  ['template', `${T}/2.1.0 - Setting up our template/Simple HTML/index.html`],
  ['simple-lines', `${T}/2.2.0 - Drawing Lines With Loops/index_01_simple.html`],
  ['expand-the-gap', `${T}/2.2.0 - Drawing Lines With Loops/index_02_expand_the_gap.html`],
  ['kinky-lines', `${T}/2.2.0 - Drawing Lines With Loops/index_03_kinky.html`],
  ['corner-square', `${T}/2.2.0 - Drawing Lines With Loops/index_04_square.html`],
  ['margins', `${T}/2.2.0 - Drawing Lines With Loops/index_05_advanced.html`],
  ['every-third', `${T}/2.3.0 - If Statements/index_01_starting_simple.html`],
  ['three-and-five', `${T}/2.3.0 - If Statements/index_02_three_and_five.html`],
  ['checking', `${T}/2.3.0 - If Statements/index_03_checking.html`],
  ['back-and-forth', `${T}/2.3.0 - If Statements/index_04_back_and_forth.html`],
  ['random-lines', `${T}/2.4.0 - Zero to One - part 1 - random/index.html`],
  ['more-squares', `${T}/2.5.0 - For Loops - More Squares/index.html`],
  ['hidden-line-removal', `${T}/2.6.0 - Hidden Line Removal/index.html`],
  ['thinking-in-points', `${C}/3.1.0 - Anatomy of Lines and Designs/index_01_thinking_in_points.html`],
  ['thinking-in-lines', `${C}/3.1.0 - Anatomy of Lines and Designs/index_02_thinking_in_lines_02.html`],
  ['thinking-in-lines', `${C}/3.1.0 - Anatomy of Lines and Designs/index_02_thinking_in_lines_03.html`],
  ['separating-design-from-output', `${C}/3.2.0 - Separating Design from Output/index_01.html`],
  ['separating-design-from-output', `${C}/3.2.0 - Separating Design from Output/index_02.html`],
  ['separating-design-from-output', `${C}/3.2.0 - Separating Design from Output/index_03.html`],
  ['canvas-preview', `${C}/3.3.0 - Previewing with a Canvas/index_01.html`],
  ['canvas-with-croppers', `${C}/3.3.0 - Previewing with a Canvas/index_02.html`],
  ['moving-code-into-functions', `${C}/3.5.0 - Moving code into Functions/index.html`]
]

for (const [name, path, settings] of files) {
  test(`${name} matches ${path.split('/').slice(-2).join('/')}`, () => {
    const original = path.endsWith('.svg') ? read(path) : runPage(path)
    assertSame(pointsOf(runDesign(designs[name], settings).lines), pathsIn(original))
  })
}

// The Python versions of 2.4 cannot run here, so their loops are repeated in JS.
// First make sure the copied lines are still what the Python files say.
test('random-gaps matches python/sample_02', () => {
  const python = read(`${T}/2.4.0 - Zero to One - part 1 - random/python/sample_02_random_y.py`)
  assert.match(python, /y = y \+ \(step \* random\.random\(\)\) \+ 0\.5/)
  assert.doesNotMatch(python, /if\(random/)
  const random = createRandom(1)
  const expected = []
  for (let y = 30; y <= 267; y = y + 2 * random() + 0.5) expected.push([[60, y], [150, y]])
  assertSame(pointsOf(runDesign(designs['random-gaps']).lines), expected)
})

test('random-lines-and-gaps matches python/sample_03', () => {
  const python = read(`${T}/2.4.0 - Zero to One - part 1 - random/python/sample_03_simple+random_y.py`)
  assert.match(python, /if\(random\.random\(\) < 0\.333\)/)
  assert.match(python, /y = y \+ \(step \* random\.random\(\)\) \+ 0\.5/)
  const random = createRandom(1)
  const expected = []
  for (let y = 30; y <= 267; y = y + 2 * random() + 0.5) if (random() < 0.333) expected.push([[60, y], [150, y]])
  assertSame(pointsOf(runDesign(designs['random-lines-and-gaps']).lines), expected)
})

test('gcode with the tutorial profile makes the same moves as lesson 3.4', () => {
  const { page, lines } = runDesign(designs.gcode)
  const moves = (text) => text.split('\n').filter((l) => /^G[01] [XZ]/.test(l))
    .map((l) => l.replace(/-?\d+\.\d+/g, (n) => String(Number(Number(n).toFixed(3)))))
  assert.deepEqual(
    moves(createGCODE(page, lines, PROFILES.tutorial)),
    moves(runPage(`${C}/3.4.0 - GCODE/index.html`)))
})
