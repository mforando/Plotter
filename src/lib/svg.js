import { layersIn } from './optimise.js'
import { BLACK, penFor } from './pens.js'

const round = (n) => Number(n.toFixed(3))
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

export const LABEL_FONT = "Georgia, 'Times New Roman', serif"
// For small names in tight spaces: give a label `font: NARROW_FONT`
export const NARROW_FONT = "'IBM Plex Sans Condensed', 'Arial Narrow', 'Roboto Condensed', Arial, sans-serif"

// Labels are real <text>, so they stay editable and searchable. They get a layer of
// their own, last. `anchor` is the part of the label at x, y: 'start', 'middle' or 'end'. A plotter needs paths: convert a copy just before plotting.
const createLabels = (labels, layer) => `  <g
     inkscape:label="${layer} - Labels (text)"
     inkscape:groupmode="layer"
     id="layer${layer}"
     style="font-family:${escape(LABEL_FONT)};text-anchor:middle;stroke:none"
   >
${labels.map((label) => {
    const [x, y] = [round(label.x), round(label.y + label.size * 0.32)]
    const turn = label.angle ? ` transform="rotate(${round(label.angle)} ${round(label.x)} ${round(label.y)})"` : ''
    const style = `font-size:${round(label.size)}px;fill:${label.color}${label.italic ? ';font-style:italic' : ''}` +
      (label.font ? `;font-family:${escape(label.font)}` : '') + (label.anchor ? `;text-anchor:${label.anchor}` : '')
    return `    <text x="${x}" y="${y}"${turn} style="${style}">${escape(label.text)}</text>`
  }).join('\n')}
  </g>`

// Same Inkscape-flavoured SVG as the tutorial: physical size in mm, and a viewBox
// that makes one unit equal one mm. The tutorial puts everything in a single
// layer. Here every layer number becomes its own Inkscape layer, and its name
// starts with a number so plotter software can plot one pen at a time.
export const createSVG = (page, lines, { pens = [BLACK], name = 'design', labels = [] } = {}) => {
  const groups = layersIn(lines).map((layer) => {
    const pen = penFor(pens, layer)
    const paths = lines.filter((line) => line.layer === layer).map((line) => {
      const style = `fill:${line.fill ? '#FFFFFF' : 'none'};stroke:${line.stroke ? pen.color : 'none'}`
      const d = line.points.map((p) => `${round(p.x)},${round(p.y)}`).join(' ')
      return `    <path style="${style}" d="M ${d}" />`
    })
    return `  <g
     inkscape:label="${layer + 1} - ${escape(pen.name)}"
     inkscape:groupmode="layer"
     id="layer${layer + 1}"
     style="fill:none;stroke:${pen.color};stroke-width:${pen.width};stroke-linecap:round;stroke-linejoin:round"
   >
${paths.join('\n')}
  </g>`
  })
  if (labels.length) groups.push(createLabels(labels, pens.length + 1))

  return `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg
   width="${page.width}mm"
   height="${page.height}mm"
   viewBox="0 0 ${page.width} ${page.height}"
   version="1.1"
   id="svg1"
   sodipodi:docname="${escape(name)}.svg"
   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"
   xmlns="http://www.w3.org/2000/svg"
   xmlns:svg="http://www.w3.org/2000/svg">
${groups.join('\n')}
</svg>
`
}
