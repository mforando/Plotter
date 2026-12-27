import { visiblePart } from './beach.js'
import { pointInPolygon } from './clip.js'

// Hiding somebody in a crowd of items, like those in beach.js

export const shuffle = (random, list) => {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export const isCovered = (p, item, items) => items.some((other) =>
  other !== item && other.y > item.y && other.covers.some((cover) => pointInPolygon(p, cover)))

// Pick whose place to take. `draw` makes the one to hide at a spot, and `inside` says which
// spots will do. The face must show, but a little of the rest should not.
export const findHidingPlace = (spots, items, { draw, inside }) => {
  let swap
  let best = -1
  for (const spot of spots) {
    if (!inside(spot)) continue
    const others = items.filter((item) => item !== spot)
    const item = draw(spot)
    if (item.face.some((p) => isCovered(p, item, others))) continue
    const seen = visiblePart(item, others)
    const score = seen < 0.55 ? seen - 1 : 1 - Math.abs(seen - 0.75)
    if (score > best) [swap, best] = [spot, score]
    if (score > 0.88) break
  }
  return swap
}
