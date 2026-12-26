// Fill rings with rows of strokes. Neighbouring rows are joined, so the pen seldom lifts.
// With `grid`, rows of touching shapes line up, so no seam shows between them.
export const fillRings = (rings, { gap, inset = 0, grid = false }) => {
  const ys = rings.flat().map((p) => p.y)
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)]
  const done = []
  let open = []
  for (let y = grid ? Math.ceil(top / gap + 0.01) * gap : top + gap; y < bottom; y += gap) {
    const crossings = rings.flatMap((ring) => ring.slice(1).flatMap((b, i) => {
      const a = ring[i]
      return (a.y > y) === (b.y > y) ? [] : [a.x + ((b.x - a.x) * (y - a.y)) / (b.y - a.y)]
    })).sort((m, n) => m - n)
    const rows = []
    for (let i = 0; i + 1 < crossings.length; i += 2) {
      const [from, to] = [crossings[i] + inset, crossings[i + 1] - inset]
      if (to <= from) continue
      // Carry on from the row above if it stopped close by
      const near = (x) => (strokes) => Math.abs(strokes[strokes.length - 1].x - x) < gap * 2.5
      const [a, b] = [{ x: from, y }, { x: to, y }]
      const found = open.findIndex((strokes) => near(from)(strokes) || near(to)(strokes))
      const strokes = found < 0 ? [] : open.splice(found, 1)[0]
      strokes.push(...(strokes.length && near(to)(strokes) && !near(from)(strokes) ? [b, a] : [a, b]))
      rows.push(strokes)
    }
    done.push(...open)
    open = rows
  }
  return [...done, ...open]
}
