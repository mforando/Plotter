import{u as a,j as n,M as o,S as t}from"./iframe-CiTUCqGz.js";import"./preload-helper-Dp1pzeXC.js";const r=`// The "line" is the one data structure everything shares. It is the shape the
// tutorial arrives at in lesson 3.2:
//
//   { layer: 0, stroke: true, fill: false, points: [{ x, y }, ...] }
//
// A design is just an array of these. \`layer\` picks the pen. \`fill\` marks a
// shape that hides whatever was drawn before it (see hidden.js).

export const makeLine = (points, { layer = 0, stroke = true, fill = false } = {}) => ({
  layer, stroke, fill, points
})

export const rect = (x, y, width, height, options) => makeLine([
  { x, y },
  { x: x + width, y },
  { x: x + width, y: y + height },
  { x, y: y + height },
  { x, y }
], options)

export const square = (x, y, size, options) => rect(x, y, size, size, options)

// Plotters only draw straight moves, so a circle is a polygon with sides short
// enough (about 0.7mm by default) to look smooth.
export const circle = (cx, cy, radius, { segment = 0.7, ...options } = {}) => {
  const sides = Math.max(12, Math.ceil((Math.PI * 2 * radius) / segment))
  const points = []
  for (let i = 0; i <= sides; i += 1) {
    const angle = ((i % sides) / sides) * Math.PI * 2
    points.push({ x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius })
  }
  return makeLine(points, options)
}

export const distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y)

export const lineLength = (points) => {
  let total = 0
  for (let i = 1; i < points.length; i += 1) total += distance(points[i - 1], points[i])
  return total
}

export const boundsOf = (points) => {
  const box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  for (const { x, y } of points) {
    if (x < box.minX) box.minX = x
    if (x > box.maxX) box.maxX = x
    if (y < box.minY) box.minY = y
    if (y > box.maxY) box.maxY = y
  }
  return box
}

// Move every point through a function: (point) => point
export const mapPoints = (lines, fn) =>
  lines.map((line) => ({ ...line, points: line.points.map(fn) }))
`,p=`// Paper sizes in millimetres. Everything in this project is measured in mm,
// so a value of 10 in a design is 10mm on the paper.
const SIZES = {
  A3: [297, 420],
  A4: [210, 297],
  A5: [148, 210]
}

export const PAGE_NAMES = Object.keys(SIZES).flatMap((size) => [\`\${size} portrait\`, \`\${size} landscape\`])

// getPage('A3 landscape') -> { name, width: 420, height: 297 }
export const getPage = (name) => {
  if (!PAGE_NAMES.includes(name)) {
    throw new Error(\`Unknown page "\${name}". Use one of: \${PAGE_NAMES.join(', ')}\`)
  }
  const [size, orientation] = name.split(' ')
  const [short, long] = SIZES[size]
  return orientation === 'portrait'
    ? { name, width: short, height: long }
    : { name, width: long, height: short }
}
`,l=`// A pen is a name, a preview colour and a tip width in mm. A design's \`pens\`
// array lines up with its layer numbers: layer 0 uses pens[0], and so on.
export const BLACK = { name: 'Black 0.4', color: '#1b1b1f', width: 0.4 }
export const RED = { name: 'Red 0.4', color: '#d1392b', width: 0.4 }
export const BLUE = { name: 'Blue 0.4', color: '#1f4fa3', width: 0.4 }
export const OCHRE = { name: 'Ochre 0.4', color: '#d08a16', width: 0.4 }
export const CYAN = { name: 'Cyan 0.4', color: '#00a0d2', width: 0.4 }
export const MAGENTA = { name: 'Magenta 0.4', color: '#d6237a', width: 0.4 }
export const YELLOW = { name: 'Yellow 0.4', color: '#f0c000', width: 0.4 }

export const penFor = (pens, layer) => pens[layer] ?? pens[pens.length - 1] ?? BLACK
`,d=`import { getPage } from './page.js'

// A design file exports one object:
//
//   export const design = {
//     name: 'my-piece',            used for file names
//     page: 'A3 landscape',        default paper
//     fixedPage: false,            true if coordinates only suit that paper
//     pens: [BLACK],               pens[n] draws layer n
//     params: { gap: { value: 2, min: 0.5, max: 10, step: 0.5, about: '...' } },
//     draw: (params, page) => [lines]
//   }
//
// draw() may also return { lines, labels, pens }. Labels are words to be written as
// real text, and \`pens\` replaces the fixed list when the pens depend on the data.
//
// The same object drives Storybook, the command line export and the tests.

export const defaultsOf = (design) =>
  Object.fromEntries(Object.entries(design.params ?? {}).map(([key, param]) => [key, param.value]))

export const runDesign = (design, overrides = {}) => {
  const { page: pageName = design.page, ...params } = overrides
  const page = getPage(design.fixedPage ? design.page : pageName)
  const drawn = design.draw({ ...defaultsOf(design), ...params }, page)
  const { lines, labels = [], pens = design.pens } = Array.isArray(drawn) ? { lines: drawn } : drawn
  return { page, lines, labels, pens }
}
`;function i(s){const e={h1:"h1",h2:"h2",p:"p",...a(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(o,{title:"Toolkit/1 Lines and pages"}),`
`,n.jsx(e.h1,{id:"1-lines-and-pages",children:"1 Lines and pages"}),`
`,n.jsx(e.p,{children:"The building blocks: paper sizes, shapes, pens, and the format of a design file. All measurements are in millimetres."}),`
`,n.jsx(e.h2,{id:"srcliblinesjs",children:"src/lib/lines.js"}),`
`,n.jsx(t,{code:r,language:"js",dark:!0}),`
`,n.jsx(e.h2,{id:"srclibpagejs",children:"src/lib/page.js"}),`
`,n.jsx(t,{code:p,language:"js",dark:!0}),`
`,n.jsx(e.h2,{id:"srclibpensjs",children:"src/lib/pens.js"}),`
`,n.jsx(t,{code:l,language:"js",dark:!0}),`
`,n.jsx(e.h2,{id:"srclibdesignjs",children:"src/lib/design.js"}),`
`,n.jsx(t,{code:d,language:"js",dark:!0})]})}function m(s={}){const{wrapper:e}={...a(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(i,{...s})}):i(s)}export{m as default};
