// The "line" is the one data structure everything shares. It is the shape the
// tutorial arrives at in lesson 3.2:
//
//   { layer: 0, stroke: true, fill: false, points: [{ x, y }, ...] }
//
// A design is just an array of these. `layer` picks the pen. `fill` marks a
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
