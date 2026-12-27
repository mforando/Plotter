import{u as o,j as n,M as a,S as s}from"./iframe-CiTUCqGz.js";import"./preload-helper-Dp1pzeXC.js";const r=`import { boundsOf, distance } from './lines.js'

const EPSILON = 1e-6

const overlaps = (a, b) =>
  a.minX <= b.maxX && a.maxX >= b.minX && a.minY <= b.maxY && a.maxY >= b.minY

const onEdge = (p, polygon) => {
  for (let i = 1; i < polygon.length; i += 1) {
    const a = polygon[i - 1]
    const b = polygon[i]
    if (p.x < Math.min(a.x, b.x) - EPSILON || p.x > Math.max(a.x, b.x) + EPSILON) continue
    if (p.y < Math.min(a.y, b.y) - EPSILON || p.y > Math.max(a.y, b.y) + EPSILON) continue
    const length = distance(a, b)
    if (length < EPSILON) continue
    const t = ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / (length * length)
    if (t < -EPSILON || t > 1 + EPSILON) continue
    if (distance(p, { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }) < EPSILON) return true
  }
  return false
}

export const pointInPolygon = (p, polygon) => {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const a = polygon[i]
    const b = polygon[j]
    if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) {
      inside = !inside
    }
  }
  return inside
}

export const closePolygon = (points) =>
  distance(points[0], points[points.length - 1]) < EPSILON ? points : [...points, points[0]]

// Cut one run of points against a polygon and keep the parts inside or outside.
// Each segment is split wherever it crosses the polygon, then the middle of each
// piece is tested. Pieces lying exactly on the edge are always kept.
export const clipPoints = (points, polygon, keep = 'inside') => {
  const closed = closePolygon(polygon)
  const box = boundsOf(closed)
  const pieces = []
  let current = null

  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1]
    const b = points[i]
    const segment = boundsOf([a, b])
    // Nowhere near the polygon: the answer is the same for the whole segment
    if (!overlaps(segment, box)) {
      if (keep === 'inside') current = null
      else if (current) current.push(b)
      else pieces.push(current = [a, b])
      continue
    }

    const cuts = [0, 1]
    for (let j = 1; j < closed.length; j += 1) {
      const c = closed[j - 1]
      const d = closed[j]
      if ((c.x < segment.minX && d.x < segment.minX) || (c.x > segment.maxX && d.x > segment.maxX)) continue
      if ((c.y < segment.minY && d.y < segment.minY) || (c.y > segment.maxY && d.y > segment.maxY)) continue
      const cross = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x)
      if (Math.abs(cross) < 1e-12) continue
      const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / cross
      const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / cross
      if (t > 0 && t < 1 && u >= -EPSILON && u <= 1 + EPSILON) cuts.push(t)
    }
    cuts.sort((m, n) => m - n)

    const at = (t) => t === 0 ? a : t === 1 ? b : { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    for (let k = 1; k < cuts.length; k += 1) {
      if (cuts[k] - cuts[k - 1] < 1e-9) continue
      const middle = at((cuts[k] + cuts[k - 1]) / 2)
      const visible = onEdge(middle, closed) || pointInPolygon(middle, closed) === (keep === 'inside')
      if (visible) {
        if (!current) {
          current = [at(cuts[k - 1])]
          pieces.push(current)
        }
        current.push(at(cuts[k]))
      } else {
        current = null
      }
    }
  }
  return pieces
}

// Clip a whole design to a polygon. Filled shapes should be resolved with
// removeHidden() first: once cut they are no longer closed, so they become strokes.
export const clipLines = (lines, polygon, keep = 'inside') => {
  const box = boundsOf(polygon)
  return lines.flatMap((line) => {
    if (!overlaps(boundsOf(line.points), box)) return keep === 'inside' ? [] : [line]
    return clipPoints(line.points, polygon, keep).map((points) => ({ ...line, fill: false, points }))
  })
}

export const clipToRect = (lines, x, y, width, height) => clipLines(lines, [
  { x, y }, { x: x + width, y }, { x: x + width, y: y + height }, { x, y: y + height }, { x, y }
])

// Remove the parts of lines that fall inside a set of areas. The rings may include
// holes, and there can be thousands of them: edges are sorted into bands, so only
// nearby ones are checked. Pieces shorter than \`shortest\` mm left by a cut are dropped.
export const cutOut = (lines, rings, { shortest = 0.3 } = {}) => {
  const BAND = 1
  const bands = new Map()
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i += 1) {
      const a = ring[i]
      const b = ring[(i + 1) % ring.length]
      if (a.x === b.x && a.y === b.y) continue
      const edge = { a, b, minX: Math.min(a.x, b.x), maxX: Math.max(a.x, b.x) }
      for (let band = Math.floor(Math.min(a.y, b.y) / BAND); band <= Math.floor(Math.max(a.y, b.y) / BAND); band += 1) {
        if (!bands.has(band)) bands.set(band, [])
        bands.get(band).push(edge)
      }
    }
  }
  const isInside = (p) => {
    let inside = false
    for (const { a, b, maxX } of bands.get(Math.floor(p.y / BAND)) ?? []) {
      if (maxX < p.x || (a.y > p.y) === (b.y > p.y)) continue
      if (p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside
    }
    return inside
  }

  return lines.flatMap((line) => {
    const pieces = []
    let current = null
    let wasCut = false
    for (let i = 1; i < line.points.length; i += 1) {
      const a = line.points[i - 1]
      const b = line.points[i]
      const [minX, maxX] = a.x < b.x ? [a.x, b.x] : [b.x, a.x]
      const cuts = new Set([0, 1])
      for (let band = Math.floor(Math.min(a.y, b.y) / BAND); band <= Math.floor(Math.max(a.y, b.y) / BAND); band += 1) {
        for (const { a: c, b: d, minX: left, maxX: right } of bands.get(band) ?? []) {
          if (right < minX || left > maxX) continue
          const cross = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x)
          if (Math.abs(cross) < 1e-12) continue
          const t = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / cross
          const u = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / cross
          if (t > 0 && t < 1 && u >= 0 && u <= 1) cuts.add(t)
        }
      }
      const order = [...cuts].sort((m, n) => m - n)
      const at = (t) => t === 0 ? a : t === 1 ? b : { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
      for (let k = 1; k < order.length; k += 1) {
        if (isInside(at((order[k] + order[k - 1]) / 2))) {
          current = null
          wasCut = true
          continue
        }
        if (!current) pieces.push(current = [at(order[k - 1])])
        current.push(at(order[k]))
      }
    }
    if (!wasCut) return [line]
    const lengthOf = (points) => points.reduce((sum, p, i) => sum + (i ? distance(points[i - 1], p) : 0), 0)
    return pieces.filter((points) => lengthOf(points) >= shortest).map((points) => ({ ...line, fill: false, points }))
  })
}
`,l=`import { clipLines } from './clip.js'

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
`;function i(t){const e={code:"code",h1:"h1",h2:"h2",p:"p",...o(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Toolkit/4 Cutting and hiding"}),`
`,n.jsx(e.h1,{id:"4-cutting-and-hiding",children:"4 Cutting and hiding"}),`
`,n.jsxs(e.p,{children:["Cutting lines to shapes, and removing what is hidden. ",n.jsx(e.code,{children:"prepareForPlot()"})," uses these for you."]}),`
`,n.jsx(e.h2,{id:"srclibclipjs",children:"src/lib/clip.js"}),`
`,n.jsx(s,{code:r,language:"js",dark:!0}),`
`,n.jsx(e.h2,{id:"srclibhiddenjs",children:"src/lib/hidden.js"}),`
`,n.jsx(s,{code:l,language:"js",dark:!0})]})}function p(t={}){const{wrapper:e}={...o(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(i,{...t})}):i(t)}export{p as default};
