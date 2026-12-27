import { penFor } from './pens.js'
import { LABEL_FONT } from './svg.js'

// Preview a design at real pen widths. `scale` is pixels per mm. `wash` is paint laid over the ink by
// hand: a loaded `image`, and where it goes on the page as x, y, width and height.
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
    ctx.font = `${label.italic ? 'italic ' : ''}${label.size}px ${label.font ?? LABEL_FONT}`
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
