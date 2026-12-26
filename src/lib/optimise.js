import { clipToRect } from './clip.js'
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
// `join` mm) are merged so the pen does not lift between them.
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
