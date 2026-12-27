import{u as s,j as e,M as r,S as a}from"./iframe-CiTUCqGz.js";import"./preload-helper-Dp1pzeXC.js";const i=`import { clipToRect } from './clip.js'
import { removeHidden } from './hidden.js'
import { boundsOf, distance, lineLength } from './lines.js'

export const layersIn = (lines) => [...new Set(lines.map((line) => line.layer))].sort((a, b) => a - b)

// Finds the closest line end to the pen. Ends are sorted into square cells and the
// search spreads out from the pen, so it stays quick with thousands of lines.
const createEndFinder = (lines) => {
  const ends = lines.flatMap(({ points }, index) => [
    { index, backwards: false, x: points[0].x, y: points[0].y },
    { index, backwards: true, x: points[points.length - 1].x, y: points[points.length - 1].y }
  ])
  const box = boundsOf(ends)
  const width = box.maxX - box.minX
  const height = box.maxY - box.minY
  const cell = Math.max(0.5, Math.sqrt((width * height) / lines.length), Math.max(width, height) / 500)
  const columns = Math.floor(width / cell) + 1
  const rows = Math.floor(height / cell) + 1
  const cells = Array.from({ length: columns * rows }, () => [])
  const limit = (n, max) => Math.max(0, Math.min(max, n))
  const columnOf = (p) => limit(Math.floor((p.x - box.minX) / cell), columns - 1)
  const rowOf = (p) => limit(Math.floor((p.y - box.minY) / cell), rows - 1)
  for (const end of ends) cells[rowOf(end) * columns + columnOf(end)].push(end)

  const remove = (end) => {
    const list = cells[rowOf(end) * columns + columnOf(end)]
    list.splice(list.indexOf(end), 1)
  }

  // Take the line whose end is nearest, so it cannot be found again
  return (pen) => {
    const column = columnOf(pen)
    const row = rowOf(pen)
    let best = null
    let bestDistance = Infinity
    // After ring n, everything closer than n cells has been seen
    for (let ring = 0; ring < Math.max(columns, rows) && bestDistance > (ring - 1) * cell; ring += 1) {
      for (let j = Math.max(0, row - ring); j <= Math.min(rows - 1, row + ring); j += 1) {
        const wholeRow = Math.abs(j - row) === ring
        for (let i = column - ring; i <= column + ring; i += wholeRow ? 1 : ring * 2) {
          if (i < 0 || i >= columns) continue
          for (const end of cells[j * columns + i]) {
            const d = distance(pen, end)
            if (d < bestDistance) [best, bestDistance] = [end, d]
          }
        }
      }
    }
    remove(ends[best.index * 2])
    remove(ends[best.index * 2 + 1])
    return { ...best, distance: bestDistance }
  }
}

// Reorder each layer so the pen always goes to the nearest unfinished line,
// drawing it backwards if that end is closer. Lines that touch end to end (within
// \`join\` mm) are merged so the pen does not lift between them.
export const optimise = (lines, { join = 0.05 } = {}) => layersIn(lines).flatMap((layer) => {
  const waiting = lines.filter((line) => line.layer === layer)
  const takeNearest = createEndFinder(waiting)
  const ordered = []
  let pen = { x: 0, y: 0 }
  for (let n = 0; n < waiting.length; n += 1) {
    const next = takeNearest(pen)
    const line = waiting[next.index]
    const points = next.backwards ? [...line.points].reverse() : [...line.points]
    const previous = ordered[ordered.length - 1]
    if (previous && next.distance <= join) {
      for (let i = 1; i < points.length; i += 1) previous.points.push(points[i])
    } else {
      ordered.push({ ...line, points })
    }
    pen = points[points.length - 1]
  }
  return ordered
})

// Everything that has to happen between "design" and "plot":
// hide what is covered, trim to the paper, drop specks, sort the travel.
export const prepareForPlot = (page, lines, { minLength = 0.05, sort = true } = {}) => {
  const visible = clipToRect(removeHidden(lines), 0, 0, page.width, page.height)
    .filter((line) => lineLength(line.points) >= minLength)
  return sort ? optimise(visible) : visible
}

// How much work is this for the machine? Speeds are mm per minute.
export const plotStats = (lines, { drawSpeed = 2000, travelSpeed = 8000, liftSeconds = 0.3 } = {}) => {
  let drawn = 0
  let travel = 0
  let pen = { x: 0, y: 0 }
  for (const { points } of lines) {
    travel += distance(pen, points[0])
    drawn += lineLength(points)
    pen = points[points.length - 1]
  }
  return {
    lines: lines.length,
    drawn,
    travel,
    minutes: drawn / drawSpeed + travel / travelSpeed + (lines.length * liftSeconds) / 60
  }
}
`,l=`import { layersIn } from './optimise.js'
import { BLACK, penFor } from './pens.js'

const round = (n) => Number(n.toFixed(3))
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

export const LABEL_FONT = "Georgia, 'Times New Roman', serif"
// For small names in tight spaces: give a label \`font: NARROW_FONT\`
export const NARROW_FONT = "'IBM Plex Sans Condensed', 'Arial Narrow', 'Roboto Condensed', Arial, sans-serif"

// Labels are real <text>, so they stay editable and searchable. They get a layer of
// their own, last. \`anchor\` is the part of the label at x, y: 'start', 'middle' or 'end'. A plotter needs paths: convert a copy just before plotting.
const createLabels = (labels, layer) => \`  <g
     inkscape:label="\${layer} - Labels (text)"
     inkscape:groupmode="layer"
     id="layer\${layer}"
     style="font-family:\${escape(LABEL_FONT)};text-anchor:middle;stroke:none"
   >
\${labels.map((label) => {
    const [x, y] = [round(label.x), round(label.y + label.size * 0.32)]
    const turn = label.angle ? \` transform="rotate(\${round(label.angle)} \${round(label.x)} \${round(label.y)})"\` : ''
    const style = \`font-size:\${round(label.size)}px;fill:\${label.color}\${label.italic ? ';font-style:italic' : ''}\` +
      (label.font ? \`;font-family:\${escape(label.font)}\` : '') + (label.anchor ? \`;text-anchor:\${label.anchor}\` : '')
    return \`    <text x="\${x}" y="\${y}"\${turn} style="\${style}">\${escape(label.text)}</text>\`
  }).join('\\n')}
  </g>\`

// Same Inkscape-flavoured SVG as the tutorial: physical size in mm, and a viewBox
// that makes one unit equal one mm. The tutorial puts everything in a single
// layer. Here every layer number becomes its own Inkscape layer, and its name
// starts with a number so plotter software can plot one pen at a time.
export const createSVG = (page, lines, { pens = [BLACK], name = 'design', labels = [] } = {}) => {
  const groups = layersIn(lines).map((layer) => {
    const pen = penFor(pens, layer)
    const paths = lines.filter((line) => line.layer === layer).map((line) => {
      const style = \`fill:\${line.fill ? '#FFFFFF' : 'none'};stroke:\${line.stroke ? pen.color : 'none'}\`
      const d = line.points.map((p) => \`\${round(p.x)},\${round(p.y)}\`).join(' ')
      return \`    <path style="\${style}" d="M \${d}" />\`
    })
    return \`  <g
     inkscape:label="\${layer + 1} - \${escape(pen.name)}"
     inkscape:groupmode="layer"
     id="layer\${layer + 1}"
     style="fill:none;stroke:\${pen.color};stroke-width:\${pen.width};stroke-linecap:round;stroke-linejoin:round"
   >
\${paths.join('\\n')}
  </g>\`
  })
  if (labels.length) groups.push(createLabels(labels, pens.length + 1))

  return \`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg
   width="\${page.width}mm"
   height="\${page.height}mm"
   viewBox="0 0 \${page.width} \${page.height}"
   version="1.1"
   id="svg1"
   sodipodi:docname="\${escape(name)}.svg"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg">
\${groups.join('\\n')}
</svg>
\`
}
`,p=`// G-code is a list of moves for one particular machine, so it needs a profile.
//
// WARNING: the two profiles below move the pen in OPPOSITE directions.
//   tutorial: Z8 = pen down, Z15 = pen up   (the tutorial author's machine)
//   idraw:    Z5 = pen down, Z0.5 = pen up  (UUNA TEK iDraw, DrawCore board)
// Sending the tutorial's file to an iDraw would drag the pen across the page.
//
// The idraw values come from community drivers, not from UUNA TEK documentation,
// and have not been tested on your machine. Do the first run with no pen fitted.
export const PROFILES = {
  idraw: {
    label: 'UUNA TEK iDraw (DrawCore) - experimental',
    penUp: 0.5,
    penDown: 5,
    drawSpeed: 2000,
    travelSpeed: 8000,
    penSpeed: 5000,
    // Reach of the machine in its own X and Y, for an A3 model.
    bed: { width: 297, height: 420 },
    // Origin is the top left of the paper, with Y running negative down the page.
    toMachine: (p) => ({ x: p.x, y: -p.y }),
    // Millimetres and absolute positions come first. In relative mode Z0.5 would
    // push the pen down rather than lift it.
    head: ['G21', 'G90', 'G1 Z0.5 F5000', 'G92 X0 Y0'],
    tail: ['G1 X0 Y0 F8000']
  },
  tutorial: {
    label: 'Drawing Machines 101 lesson 3.4 - NOT for the iDraw',
    penUp: 15,
    penDown: 8,
    drawSpeed: 3000,
    travelSpeed: null, // null = use G0 rapid moves
    penSpeed: 3000,
    bed: null,
    toMachine: (p, page) => ({ x: p.x, y: page.height - p.y }),
    head: [
      'G10 L2 P1 X0 Y0 Z0', 'G10 L2 P6 X0 Y0 Z0', 'G90', 'G54', 'G1 Z15 F3000',
      'G53 G0 X0 Y0', 'G53 G1 Z13.5 F3000', 'M0', 'G53 G1 Z15 F3000'
    ],
    tail: ['G53 G0 X0 Y0', 'M5', 'M2']
  }
}

const round = (n) => Number(n.toFixed(3)) + 0 // "+ 0" turns -0 into 0

// Pass lines that have been through prepareForPlot(), one layer at a time.
export const createGCODE = (page, lines, profile = PROFILES.idraw) => {
  if (lines.some((line) => line.fill)) {
    throw new Error('G-code cannot fill or mask. Run the design through prepareForPlot() first.')
  }

  // Turn the page a quarter turn if that is the only way it fits the machine.
  let sheet = page
  let turn = (p) => p
  const fits = (w, h) => !profile.bed || (w <= profile.bed.width && h <= profile.bed.height)
  if (!fits(page.width, page.height)) {
    if (!fits(page.height, page.width)) {
      throw new Error(\`\${page.name} is larger than the machine's drawing area\`)
    }
    sheet = { ...page, width: page.height, height: page.width }
    turn = (p) => ({ x: page.height - p.y, y: p.x })
  }

  const place = (p) => {
    if (p.x < -0.001 || p.y < -0.001 || p.x > page.width + 0.001 || p.y > page.height + 0.001) {
      throw new Error(\`Point \${round(p.x)},\${round(p.y)} is off the page\`)
    }
    const { x, y } = profile.toMachine(turn(p), sheet)
    return \`X\${round(x)} Y\${round(y)}\`
  }
  const penUp = \`G1 Z\${profile.penUp} F\${profile.penSpeed}\`
  const penDown = \`G1 Z\${profile.penDown} F\${profile.penSpeed}\`
  const travel = (p) => profile.travelSpeed ? \`G1 \${place(p)} F\${profile.travelSpeed}\` : \`G0 \${place(p)}\`

  return [
    \`( \${profile.label.replace(/[()]/g, '')} )\`,
    sheet === page ? '( Page as drawn )' : '( Page turned 90 degrees clockwise to fit the machine )',
    ...profile.head,
    ...lines.flatMap(({ points }) => [
      travel(points[0]),
      penDown,
      ...points.slice(1).map((p) => \`G1 \${place(p)} F\${profile.drawSpeed}\`),
      penUp
    ]),
    ...profile.tail
  ].join('\\n') + '\\n'
}
`,c=`import { penFor } from './pens.js'
import { LABEL_FONT } from './svg.js'

// Preview a design at real pen widths. \`scale\` is pixels per mm. \`wash\` is paint laid over the ink by
// hand: a loaded \`image\`, and where it goes on the page as x, y, width and height.
export const drawCanvas = (canvas, page, lines, { pens, scale = 4, paper = '#fffefa', travel = false, labels = [], wash = null } = {}) => {
  canvas.width = Math.round(page.width * scale)
  canvas.height = Math.round(page.height * scale)
  // This makes the browser paint on the processor, which is about ten times faster than
  // the graphics card for thousands of short, blended strokes
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.scale(scale, scale)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  for (const line of lines) {
    const pen = penFor(pens, line.layer)
    ctx.beginPath()
    line.points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
    if (line.fill) {
      ctx.fillStyle = paper
      ctx.fill()
    }
    if (line.stroke) {
      // Ink is slightly see-through, so overlapping pens darken like real ink.
      ctx.globalCompositeOperation = 'multiply'
      ctx.strokeStyle = pen.color
      ctx.lineWidth = pen.width
      ctx.stroke()
      ctx.globalCompositeOperation = 'source-over'
    }
  }

  if (wash) {
    // Paint is see-through too, so it tints the paper and darkens the ink a little
    ctx.globalCompositeOperation = 'multiply'
    ctx.drawImage(wash.image, wash.x, wash.y, wash.width, wash.height)
    ctx.globalCompositeOperation = 'source-over'
  }

  for (const label of labels) {
    ctx.save()
    ctx.translate(label.x, label.y)
    ctx.rotate(((label.angle ?? 0) * Math.PI) / 180)
    ctx.textAlign = label.anchor === 'start' ? 'left' : label.anchor === 'end' ? 'right' : 'center'
    ctx.font = \`\${label.italic ? 'italic ' : ''}\${label.size}px \${label.font ?? LABEL_FONT}\`
    ctx.fillStyle = label.color
    ctx.fillText(label.text, 0, label.size * 0.32)
    ctx.restore()
  }

  if (travel) {
    ctx.beginPath()
    ctx.strokeStyle = 'rgba(220, 40, 120, 0.7)'
    ctx.lineWidth = 0.25
    ctx.moveTo(0, 0)
    for (const { points } of lines) {
      ctx.lineTo(points[0].x, points[0].y)
      ctx.moveTo(points[points.length - 1].x, points[points.length - 1].y)
    }
    ctx.stroke()
  }
}
`,d=`import { drawCanvas } from './canvas.js'
import { runDesign } from './design.js'
import { createGCODE } from './gcode.js'
import { inkName, penUse, suggestInks } from './inks.js'
import { layersIn, plotStats, prepareForPlot } from './optimise.js'
import { getPage, PAGE_NAMES } from './page.js'
import { penFor } from './pens.js'
import { createSVG } from './svg.js'

const download = (filename, text) => {
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

const element = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props)
  node.append(...children)
  return node
}

// Kept outside the viewer so the tick boxes survive a change of settings.
const view = { plotted: true, travel: false, painted: true }

const formatTime = (minutes) => minutes < 1 ? 'under a minute' : \`about \${minutes < 90 ? \`\${Math.round(minutes)} min\` : \`\${(minutes / 60).toFixed(1)} hours\`}\`

// Lengths under 10 m get a decimal
const metresOf = (mm) => mm > 0 && mm < 50 ? 'under 0.1 m' : \`\${(mm / 1000).toFixed(mm < 10000 ? 1 : 0)} m\`

// Which pens the drawing needs, how far each one draws, and a pen to buy for it
const createPenTable = (ready, pens, labels, open) => {
  const swatch = (color) => {
    const chip = element('span', { className: 'pen-swatch' })
    chip.style.background = color
    return chip
  }
  const inks = suggestInks(pens)
  const lasting = suggestInks(pens, { lasting: true })
  const use = penUse(ready, pens)
  const total = use.reduce((sum, row) => sum + row.drawn, 0)
  const cell = (label, ...children) => {
    const node = element('td', {}, ...children)
    node.dataset.label = label
    return node
  }
  const rows = use.map(({ pen, drawn }, i) => {
    const buy = ({ ink, match, shared }) => {
      const link = element('a', { href: ink.url, target: '_blank', rel: 'noopener', textContent: inkName(ink) })
      const note = [match === 'nearest' ? 'nearest available' : \`\${match} match\`, ink.bottle && \`bottled ink, \${ink.stars} of 4 stars\`, ink.set && \`in the \${ink.set.toLowerCase()}\`, shared && 'also used for another colour'].filter(Boolean).join(', ')
      return [swatch(ink.color), link, element('small', { textContent: \` \${note}\` })]
    }
    return element('tr', {},
      cell('Layer', String(i + 1)),
      cell('Pen', swatch(pen.color), pen.name.replace(/ 0\\.\\d+$/, '')),
      cell('Tip', \`\${pen.width} mm\`),
      cell('Line length', drawn ? metresOf(drawn) : 'not used'),
      cell('Share', !drawn ? '' : drawn / total < 0.005 ? 'under 1%' : \`\${Math.round((drawn / total) * 100)}%\`),
      cell('Pen to buy', ...buy(inks[i])),
      cell('Fade-resistant choice', ...buy(lasting[i])))
  })
  const heading = (text) => element('th', { scope: 'col', textContent: text })
  const used = use.filter((row) => row.drawn).length
  return element('details', { className: 'pen-table sb-unstyled', open },
    element('summary', { textContent: \`Pens: \${used} \${used === 1 ? 'colour' : 'colours'}, \${metresOf(total)} of line\` }),
    element('div', { className: 'pen-scroll' },
      element('table', {},
        element('thead', {}, element('tr', {}, ...['Layer', 'Pen', 'Tip', 'Line length', 'Share', 'Pen to buy', 'Fade-resistant choice'].map(heading))),
        element('tbody', {}, ...rows))),
    element('p', { textContent: \`Lengths are for the settings and paper shown above, and count only the time the pen is down.\${labels.length ? ' Text labels are not counted.' : ''} The fade-resistant choices use pigment ink. Bottled ink needs a refillable technical pen, and its stars are the maker's rating for resisting light. See Start here / Pens and inks.\` }))
}

const createViewer = (design, args, { penTable = false, openTable = true } = {}) => {
  const root = element('div', { className: 'plot' })
  try {
    const { page, lines, labels, pens } = runDesign(design, args)
    const ready = prepareForPlot(page, lines)
    const canvas = element('canvas')
    canvas.setAttribute('role', 'img')
    canvas.setAttribute('aria-label', \`Preview of \${design.name}\`)

    // Paint to add by hand after the plot. It loads a moment after the drawing
    const paint = design.wash?.(args, page)
    let wash = null
    const draw = () => drawCanvas(canvas, page, view.plotted ? ready : lines, {
      pens, labels, paper: design.paper, travel: view.travel && view.plotted, wash: view.painted ? wash : null
    })
    if (paint) {
      const image = new Image()
      image.onload = () => { wash = { ...paint, image }; if (view.painted) draw() }
      image.src = paint.src
    }
    const toggle = (key, label, title) => {
      const input = element('input', { type: 'checkbox', checked: view[key] })
      input.onchange = () => { view[key] = input.checked; draw() }
      return element('label', { title }, input, label)
    }

    const stats = plotStats(ready)
    const metres = (mm) => \`\${(mm / 1000).toFixed(1)}m\`
    root.append(
      element('div', { className: 'plot-bar' },
        element('span', { className: 'plot-stats' },
          \`\${page.name}, \${stats.lines} lines, \${metres(stats.drawn)} of ink, \${formatTime(stats.minutes)}\${labels.length ? \`, \${labels.length} text labels\` : ''}\`),
        toggle('plotted', 'As plotted', 'On: exactly what the pen draws. Off: the raw design, before clipping and sorting'),
        toggle('travel', 'Show travel', 'Pen-up moves, shown when As plotted is on'),
        ...(paint ? [toggle('painted', 'Hand-painted colour', 'Watercolour to add by hand after the plot. It is not in the saved files')] : []),
        element('button', {
          type: 'button',
          textContent: 'Save SVG',
          onclick: () => download(\`\${design.name}.svg\`, createSVG(page, ready, { pens, labels, name: design.name }))
        }),
        element('button', {
          type: 'button',
          textContent: 'Save G-code',
          title: 'Experimental iDraw profile, one file per pen, without text labels. Read "Your UUNA TEK A3" first',
          onclick: () => layersIn(ready).forEach((layer) => {
            const pen = penFor(pens, layer).name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')
            download(\`\${design.name}-\${layer + 1}-\${pen}.gcode\`,
              createGCODE(page, ready.filter((line) => line.layer === layer)))
          })
        })),
      canvas)
    if (penTable) root.append(createPenTable(ready, pens, labels, openTable))
    draw()
  } catch (error) {
    root.append(element('p', { className: 'plot-error', textContent: \`This design failed: \${error.message}\` }))
    console.error(error)
  }
  return root
}

// Blank paper of the right size, swapped for the real drawing when it is nearly on screen.
// Working out the lines is the slow part, so a page of many drawings opens much sooner.
const drawWhenSeen = (design, pageName, create) => {
  const { width, height } = getPage(design.fixedPage ? design.page : pageName)
  const holder = element('div', { className: 'plot plot-waiting' },
    element('p', { className: 'plot-bar', textContent: 'Draws when you scroll here' }),
    element('canvas', { width: width * 4, height: height * 4 }))
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    observer.disconnect()
    holder.replaceWith(create())
  }, { root: document, rootMargin: '300px 0px' })
  observer.observe(holder)
  return holder
}

const controlFor = (param) => {
  if (param.options) return { control: 'select', options: param.options }
  if (typeof param.value === 'boolean') return { control: 'boolean' }
  if (typeof param.value === 'number') {
    return { control: { type: 'range', min: param.min, max: param.max, step: param.step ?? 1 } }
  }
  return { control: 'text' }
}

// Turn a design file into the settings and preview a Storybook page needs.
// \`penTable\` adds a table of pens and line lengths under the drawing.
export const storiesFor = (design, { penTable = false } = {}) => {
  const args = {}
  const argTypes = {}
  if (!design.fixedPage) {
    args.page = design.page
    argTypes.page = { control: 'select', options: PAGE_NAMES, description: 'Paper size and direction' }
  }
  for (const [key, param] of Object.entries(design.params ?? {})) {
    args[key] = param.value
    argTypes[key] = { ...controlFor(param), description: param.about }
  }
  return {
    args,
    argTypes,
    render: (values, { name, viewMode, canvasElement } = {}) => {
      const docs = viewMode === 'docs'
      // On a page with many variations, only the first one's table starts open
      const create = () => createViewer(design, values, { penTable, openTable: !docs || name === 'Default' })
      // Once a drawing is showing, a change of settings redraws it straight away
      const showing = canvasElement?.querySelector('.plot:not(.plot-waiting)')
      return docs && !showing ? drawWhenSeen(design, values.page, create) : create()
    }
  }
}
`;function o(t){const n={h1:"h1",h2:"h2",p:"p",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Toolkit/5 Output"}),`
`,e.jsx(n.h1,{id:"5-output",children:"5 Output"}),`
`,e.jsx(n.p,{children:"Everything between a finished design and the machine: sorting, SVG, G-code and the preview."}),`
`,e.jsx(n.h2,{id:"srcliboptimisejs",children:"src/lib/optimise.js"}),`
`,e.jsx(a,{code:i,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"srclibsvgjs",children:"src/lib/svg.js"}),`
`,e.jsx(a,{code:l,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"srclibgcodejs",children:"src/lib/gcode.js"}),`
`,e.jsx(a,{code:p,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"srclibcanvasjs",children:"src/lib/canvas.js"}),`
`,e.jsx(a,{code:c,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"srclibviewerjs",children:"src/lib/viewer.js"}),`
`,e.jsx(a,{code:d,language:"js",dark:!0})]})}function g(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(o,{...t})}):o(t)}export{g as default};
