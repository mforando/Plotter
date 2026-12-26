import { distance } from './lines.js'

// Fill a rectangle with circles that never touch. Throw a dart, grow it until
// it would hit a neighbour or the edge, keep it if it is big enough.
export const packCircles = (random, area, { tries = 5000, smallest = 2, largest = 40, space = 1 } = {}) => {
  const placed = []
  for (let i = 0; i < tries; i += 1) {
    const p = { x: area.x + random() * area.width, y: area.y + random() * area.height }
    let radius = Math.min(
      largest, p.x - area.x, area.x + area.width - p.x, p.y - area.y, area.y + area.height - p.y
    )
    for (const other of placed) {
      radius = Math.min(radius, distance(p, other) - other.radius - space)
      if (radius < smallest) break
    }
    if (radius >= smallest) placed.push({ ...p, radius })
  }
  return placed
}
