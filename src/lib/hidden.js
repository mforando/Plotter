import { clipLines } from './clip.js'

// Real hidden line removal.
//
// On screen a filled shape covers whatever is under it. A pen plotter has no
// fill: it would draw the hidden lines as well. So for each filled shape we cut
// away the parts of all EARLIER lines that fall inside it. What comes back is
// only strokes, and it is exactly what the pen should draw.
export const removeHidden = (lines) => {
  let visible = []
  for (const line of lines) {
    if (line.fill) visible = clipLines(visible, line.points, 'outside')
    if (line.stroke) visible.push({ ...line, fill: false })
  }
  return visible
}

// The tutorial's four "croppers": filled blocks that cover everything outside
// the margin, plus an optional frame. In lesson 3.5 addMargins() is an empty
// placeholder that returns its input. This is a working version.
export const addMargins = (page, lines, margin, { frame = true, layer = 0 } = {}) => {
  const over = 10
  const { width, height } = page
  const block = (left, top, right, bottom) => ({
    layer,
    stroke: false,
    fill: true,
    points: [
      { x: left, y: top }, { x: right, y: top }, { x: right, y: bottom }, { x: left, y: bottom }, { x: left, y: top }
    ]
  })
  const result = [
    ...lines,
    block(-over, -over, width + over, margin),
    block(width - margin, -over, width + over, height + over),
    block(-over, -over, margin, height + over),
    block(-over, height - margin, width + over, height + over)
  ]
  if (frame) {
    result.push({ ...block(margin, margin, width - margin, height - margin), stroke: true, fill: false })
  }
  return result
}
