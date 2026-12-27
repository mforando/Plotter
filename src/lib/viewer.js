import { drawCanvas } from './canvas.js'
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

const formatTime = (minutes) => minutes < 1 ? 'under a minute' : `about ${minutes < 90 ? `${Math.round(minutes)} min` : `${(minutes / 60).toFixed(1)} hours`}`

// Lengths under 10 m get a decimal
const metresOf = (mm) => mm > 0 && mm < 50 ? 'under 0.1 m' : `${(mm / 1000).toFixed(mm < 10000 ? 1 : 0)} m`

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
      const note = [match === 'nearest' ? 'nearest available' : `${match} match`, ink.bottle && `bottled ink, ${ink.stars} of 4 stars`, ink.set && `in the ${ink.set.toLowerCase()}`, shared && 'also used for another colour'].filter(Boolean).join(', ')
      return [swatch(ink.color), link, element('small', { textContent: ` ${note}` })]
    }
    return element('tr', {},
      cell('Layer', String(i + 1)),
      cell('Pen', swatch(pen.color), pen.name.replace(/ 0\.\d+$/, '')),
      cell('Tip', `${pen.width} mm`),
      cell('Line length', drawn ? metresOf(drawn) : 'not used'),
      cell('Share', !drawn ? '' : drawn / total < 0.005 ? 'under 1%' : `${Math.round((drawn / total) * 100)}%`),
      cell('Pen to buy', ...buy(inks[i])),
      cell('Fade-resistant choice', ...buy(lasting[i])))
  })
  const heading = (text) => element('th', { scope: 'col', textContent: text })
  const used = use.filter((row) => row.drawn).length
  return element('details', { className: 'pen-table sb-unstyled', open },
    element('summary', { textContent: `Pens: ${used} ${used === 1 ? 'colour' : 'colours'}, ${metresOf(total)} of line` }),
    element('div', { className: 'pen-scroll' },
      element('table', {},
        element('thead', {}, element('tr', {}, ...['Layer', 'Pen', 'Tip', 'Line length', 'Share', 'Pen to buy', 'Fade-resistant choice'].map(heading))),
        element('tbody', {}, ...rows))),
    element('p', { textContent: `Lengths are for the settings and paper shown above, and count only the time the pen is down.${labels.length ? ' Text labels are not counted.' : ''} The fade-resistant choices use pigment ink. Bottled ink needs a refillable technical pen, and its stars are the maker's rating for resisting light. See Start here / Pens and inks.` }))
}

const createViewer = (design, args, { penTable = false, openTable = true } = {}) => {
  const root = element('div', { className: 'plot' })
  try {
    const { page, lines, labels, pens } = runDesign(design, args)
    const ready = prepareForPlot(page, lines)
    const canvas = element('canvas')
    canvas.setAttribute('role', 'img')
    canvas.setAttribute('aria-label', `Preview of ${design.name}`)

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
    const metres = (mm) => `${(mm / 1000).toFixed(1)}m`
    root.append(
      element('div', { className: 'plot-bar' },
        element('span', { className: 'plot-stats' },
          `${page.name}, ${stats.lines} lines, ${metres(stats.drawn)} of ink, ${formatTime(stats.minutes)}${labels.length ? `, ${labels.length} text labels` : ''}`),
        toggle('plotted', 'As plotted', 'On: exactly what the pen draws. Off: the raw design, before clipping and sorting'),
        toggle('travel', 'Show travel', 'Pen-up moves, shown when As plotted is on'),
        ...(paint ? [toggle('painted', 'Hand-painted colour', 'Watercolour to add by hand after the plot. It is not in the saved files')] : []),
        element('button', {
          type: 'button',
          textContent: 'Save SVG',
          onclick: () => download(`${design.name}.svg`, createSVG(page, ready, { pens, labels, name: design.name }))
        }),
        element('button', {
          type: 'button',
          textContent: 'Save G-code',
          title: 'Experimental iDraw profile, one file per pen, without text labels. Read "Your UUNA TEK A3" first',
          onclick: () => layersIn(ready).forEach((layer) => {
            const pen = penFor(pens, layer).name.toLowerCase().replace(/[^a-z0-9.]+/g, '-')
            download(`${design.name}-${layer + 1}-${pen}.gcode`,
              createGCODE(page, ready.filter((line) => line.layer === layer)))
          })
        })),
      canvas)
    if (penTable) root.append(createPenTable(ready, pens, labels, openTable))
    draw()
  } catch (error) {
    root.append(element('p', { className: 'plot-error', textContent: `This design failed: ${error.message}` }))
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
// `penTable` adds a table of pens and line lengths under the drawing.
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
