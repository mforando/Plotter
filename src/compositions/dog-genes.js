import data from '../assets/dog-genes.js'
import puppies from '../assets/lil-puppies.js'
import { NARROW_FONT, circle, fillRings, makeLine } from '../lib/index.js'

// The website's chart is 1120 units wide. These are its rings, as distances from the centre.
const RIBBON_END = 350
const BLOCK = [352, 372]
const BAND = [377, 386]
const NAMES = 389
const FAMILY_NAMES = 530
const EDGE = 575

// Points along each ribbon stroke. Neighbours are joined by a tight bend, which needs plenty.
const CURVE_STEPS = 120

const TURN = Math.PI * 2
const STEP = TURN / data.breeds.length
const SPACE = STEP * 0.12

// The website's own colours, in its light mode
const FAMILY_COLORS = {
  AsianSpitz: '#b6770b', AsianToy: '#658af2', NordicSpitz: '#968800', Schnauzer: '#9f7be8', SmallSpitz: '#b75fb8',
  ToySpitz: '#60991d', Hungarian: '#199e6e', Poodle: '#df6597', AmericanToy: '#0a9a97', AmericanTerrier: '#e5665c',
  Pinscher: '#1694b5', Terrier: '#c76a00', NewWorld: '#2d88e2', Mediterranean: '#b2890d', ScentHound: '#7976e3',
  Spaniel: '#87960b', Retriever: '#309f47', PointerSetter: '#a665cb', ContinentalHerder: '#c459a1', UKRural: '#11a189',
  Drover: '#d4556c', Alpine: '#d35e2c', EuropeanMastiff: '#169caa'
}

// The same chart with fewer pens. Families that share one never sit side by side.
const SHARED_PENS = [
  ['Orange', '#c76a00', ['Terrier', 'AsianSpitz']],
  ['Olive', '#9a8c0a', ['Mediterranean', 'NordicSpitz', 'Spaniel']],
  ['Vermilion', '#dc6044', ['Alpine', 'AmericanTerrier']],
  ['Rose', '#d95c80', ['Drover', 'Poodle']],
  ['Magenta', '#bd5caf', ['ContinentalHerder', 'SmallSpitz']],
  ['Violet', '#a370d8', ['PointerSetter', 'Schnauzer']],
  ['Periwinkle', '#6f80ea', ['ScentHound', 'AsianToy']],
  ['Blue', '#2d88e2', ['NewWorld']],
  ['Turquoise', '#1598b0', ['EuropeanMastiff', 'Pinscher']],
  ['Sea green', '#149e80', ['UKRural', 'AmericanToy', 'Hungarian']],
  ['Leaf green', '#489c33', ['Retriever', 'ToySpitz']]
]

const createPens = (colors, width) => {
  const groups = colors === 'fewer pens'
    ? SHARED_PENS
    : Object.entries(data.families).map(([code, name]) => [name, FAMILY_COLORS[code], [code]])
  const pens = [
    { name: 'Tree grey', color: '#c3ccc7', width: 0.2 },
    { name: 'No family', color: '#76877f', width },
    { name: 'Grey Wolf', color: '#1d3a30', width },
    ...groups.map(([name, color]) => ({ name, color, width }))
  ]
  const penOf = ({ code, family }) => family
    ? 3 + groups.findIndex(([, , families]) => families.includes(family))
    : code === 'WOLF' ? 2 : 1
  return { pens, penOf }
}

// Breeds run anticlockwise from the wolf. Angles are clockwise from the top, like a clock.
const breeds = data.breeds.map(([code, name, family], i) => {
  const end = data.start - i * STEP
  return { code, name, family, index: i, from: end - STEP + SPACE / 2, to: end - SPACE / 2, middle: end - STEP / 2 }
})
const breedOf = new Map(breeds.map((breed) => [breed.code, breed]))
const familyOf = (code) => breedOf.get(code).family

const linkCount = new Map()
for (const code of data.links.flatMap(([a, b]) => [a, b])) linkCount.set(code, (linkCount.get(code) ?? 0) + 1)
const longest = Math.max(...data.links.map(([, , shared]) => shared))

const wrap = (angle) => ((angle % TURN) + TURN) % TURN

// Give every ribbon its place at both ends. The more DNA two breeds share, the wider it is.
// If a block is too small for its ribbons they are all squeezed to fit.
const placeRibbons = (links) => {
  const room = STEP - SPACE
  const ends = new Map()
  links.forEach(([a, b, shared], i) => {
    const width = room * (0.1 + 0.9 * Math.sqrt(shared / longest))
    for (const [own, other] of [[a, b], [b, a]]) {
      if (!ends.has(own)) ends.set(own, [])
      ends.get(own).push({ link: i, other, width })
    }
  })
  const placed = links.map(() => ({}))
  for (const [code, list] of ends) {
    const { middle } = breedOf.get(code)
    // In order of where they are going, so ribbons from one block do not cross
    const way = ({ other }) => wrap(breedOf.get(other).middle - middle)
    list.sort((m, n) => way(n) - way(m))
    const total = list.reduce((sum, { width }) => sum + width, 0)
    const squeeze = Math.min(1, room / total)
    let angle = middle - (total * squeeze) / 2
    for (const { link, width } of list) {
      placed[link][code] = [angle, angle += width * squeeze]
    }
  }
  return links.map(([a, b], i) => {
    // The breed with more links sets the colour
    const [m, n] = [linkCount.get(a), linkCount.get(b)]
    const hub = m > n || (m === n && breedOf.get(a).index < breedOf.get(b).index) ? a : b
    return { hub: breedOf.get(hub), start: placed[i][a], end: placed[i][b] }
  })
}

// The dogs fit in a box of this size, where 1 is the width of a letter in their font
const DOG = { width: 0.9, height: 0.68, space: 0.08 }

// One place for each breed, evenly spaced around the edge of the paper. They run
// anticlockwise like the ring, turned so each dog is as near its own block as it can be.
const placeDogs = (page, margin) => {
  const half = breeds.length / 2
  let best = { size: 0 }
  // Try every way to share the dogs between the long and short sides. The biggest dogs win.
  for (let across = 2; across < half; across += 1) {
    const down = half - across
    const size = Math.min(
      (page.width - margin * 2) / (across * (DOG.width + DOG.space) - DOG.space),
      (page.height - margin * 2) / ((down + 2) * (DOG.height + DOG.space) - DOG.space)
    )
    if (size > best.size) best = { size, across, down }
  }
  const { size, across, down } = best
  const [left, top] = [margin + (DOG.width * size) / 2, margin + (DOG.height * size) / 2]
  const [right, bottom] = [page.width - left, page.height - top]
  const along = (from, to, i, count) => from + ((to - from) * i) / count
  const range = (count, fn) => Array.from({ length: count }, (_, i) => fn(i))
  const spots = [
    ...range(across, (i) => ({ x: along(right, left, i, across - 1), y: top })),
    ...range(down, (i) => ({ x: left, y: along(top, bottom, i + 1, down + 1) })),
    ...range(across, (i) => ({ x: along(left, right, i, across - 1), y: bottom })),
    ...range(down, (i) => ({ x: right, y: along(bottom, top, i + 1, down + 1) }))
  ]
  const angles = spots.map(({ x, y }) => Math.atan2(x - page.width / 2, page.height / 2 - y))
  const apart = (turn) => breeds.reduce((sum, { middle }, i) =>
    sum + Math.abs(wrap(angles[(i + turn) % spots.length] - middle + Math.PI) - Math.PI), 0)
  const turns = spots.map((_, turn) => apart(turn))
  const turn = turns.indexOf(Math.min(...turns))
  return { size, places: breeds.map((_, i) => spots[(i + turn) % spots.length]) }
}

// The font has no dog for a few rare breeds. They get a paw print.
const PAW = [[0, -0.2, 0.17], [-0.25, -0.37, 0.08], [-0.09, -0.53, 0.09], [0.09, -0.53, 0.09], [0.25, -0.37, 0.08]]

const drawDog = (code, place, size, { gap, penWidth, layer }) => {
  const feet = place.y + (DOG.height * size) / 2
  const flat = puppies[code]
  const rings = flat
    ? flat.map((ring) => Array.from({ length: ring.length / 2 }, (_, i) => ({
      x: place.x + (ring[i * 2] / 1000) * size, y: feet + (ring[i * 2 + 1] / 1000) * size
    })))
    : PAW.map(([x, y, radius]) => circle(place.x + x * size, feet + y * size, radius * size, { segment: 0.2 }).points)
  return [
    ...fillRings(rings, { gap, inset: penWidth / 2 }).map((points) => makeLine(points, { layer })),
    ...rings.map((points) => makeLine(points, { layer }))
  ]
}

export const design = {
  name: 'dog-genes',
  page: 'A3 landscape',
  paper: '#ffffff',
  // One pen for each dog family, made in draw()
  pens: createPens('website', 0.3).pens,
  params: {
    colors: { value: 'website', options: ['website', 'fewer pens'], about: 'The 26 colours of the website, or 14 pens with similar families sharing' },
    family: { value: 'all', options: ['all', ...Object.values(data.families)], about: 'Show the ribbons of one dog family only' },
    ribbonGap: { value: 0.45, min: 0.25, max: 2, step: 0.05, about: 'Distance between the strokes of a ribbon in mm, where it meets the ring' },
    tightest: { value: 0.25, min: 0, max: 0.6, step: 0.05, about: 'Strokes closer than this in mm are dropped as a ribbon narrows. 0 keeps them all' },
    fillGap: { value: 0.3, min: 0.2, max: 1.5, step: 0.05, about: 'Distance between the strokes that fill the ring in mm' },
    tree: { value: true, about: 'Draw the family tree under the ribbons' },
    puppies: { value: true, about: 'A dog for every breed around the edge, in the colour of its family' },
    labels: { value: true, about: 'Breed and family names, as real text' },
    fullNames: { value: false, about: 'Write long names in full. The website stops at three words' },
    labelSize: { value: 2.2, min: 1.5, max: 3, step: 0.1, about: 'Size of the breed names in mm, on A3' },
    penWidth: { value: 0.3, min: 0.1, max: 0.5, step: 0.05, about: 'Tip width of the coloured pens in mm' },
    margin: { value: 8, min: 5, max: 60, about: 'Margin in mm' }
  },
  draw: ({ colors, family, ribbonGap, tightest, fillGap, tree, puppies: showDogs, labels: showLabels, fullNames, labelSize, penWidth, margin }, page) => {
    const { pens, penOf } = createPens(colors, penWidth)
    const centre = { x: page.width / 2, y: page.height / 2 }
    const dogs = showDogs ? placeDogs(page, margin) : null
    // The chart shrinks a little to make room for the dogs
    const room = Math.min(page.width, page.height) / 2 - margin
    const radius = room - (dogs ? dogs.size * (DOG.height + DOG.space * 2) : 0)
    const scale = radius / EDGE
    // An angle and a distance from the centre, in the website's units, to a place on the paper
    const at = (angle, radius) => ({
      x: centre.x + Math.sin(angle) * radius * scale,
      y: centre.y - Math.cos(angle) * radius * scale
    })
    const arc = (from, to, radius) => {
      const count = Math.max(1, Math.ceil((Math.abs(to - from) * radius * scale) / 0.7))
      return Array.from({ length: count + 1 }, (_, i) => at(from + ((to - from) * i) / count, radius))
    }
    // Fill part of a ring with one stroke, back and forth, so the pen lifts only once
    const fillRing = (from, to, [inside, outside], layer) => {
      const inset = penWidth / 2 / scale
      const [low, high] = [inside + inset, outside - inset]
      const [first, last] = [from + inset / outside, to - inset / outside]
      const rows = Math.max(1, Math.ceil(((high - low) * scale) / fillGap))
      const points = []
      for (let i = 0; i <= rows; i += 1) {
        const row = arc(first, last, low + ((high - low) * i) / rows)
        points.push(...(i % 2 ? row.reverse() : row))
      }
      return makeLine(points, { layer })
    }

    const lines = []

    // 1. The family tree: older forks nearer the centre
    if (tree) {
      const tips = new Map()
      const collect = (node) => {
        if (Array.isArray(node)) return node.forEach(collect)
        tips.set(node, { count: (tips.get(node)?.count ?? 0) + 1, used: 0 })
      }
      collect(data.tree)
      const forksIn = (node) => Array.isArray(node) ? 1 + Math.max(...node.map(forksIn)) : 0
      const deepest = forksIn(data.tree) - 1
      const place = (node, depth) => {
        if (!Array.isArray(node)) {
          // A breed that appears twice in the tree shares its block
          const { from, to } = breedOf.get(node)
          const tip = tips.get(node)
          tip.used += 1
          return { angle: from + ((to - from) * (tip.used - 0.5)) / tip.count, radius: RIBBON_END - 2 }
        }
        const branches = node.map((child) => place(child, depth + 1))
        const angles = branches.map((branch) => branch.angle)
        const radius = (RIBBON_END - 26) * (depth / deepest) ** 0.8
        // One arc along the fork, then a straight line out to each branch
        if (radius > 0.5) lines.push(makeLine(arc(Math.min(...angles), Math.max(...angles), radius)))
        for (const branch of branches) lines.push(makeLine([at(branch.angle, radius), at(branch.angle, branch.radius)]))
        return { angle: angles.reduce((sum, angle) => sum + angle, 0) / angles.length, radius }
      }
      place(data.tree, 0)
    }

    // 2. The ribbons, as strokes that follow their curve
    const shown = data.links.filter(([a, b]) => family === 'all' ||
      [a, b].some((code) => data.families[familyOf(code)] === family))
    for (const { hub, start, end } of placeRibbons(shown)) {
      const layer = penOf(hub)
      const width = Math.max(start[1] - start[0], end[1] - end[0]) * RIBBON_END * scale
      const count = Math.max(1, Math.round(width / ribbonGap))
      const curves = Array.from({ length: count }, (_, i) => {
        const across = (i + 0.5) / count
        const a = at(start[0] + (start[1] - start[0]) * across, RIBBON_END)
        const b = at(end[1] - (end[1] - end[0]) * across, RIBBON_END)
        // A curve pulled towards the centre of the chart
        return Array.from({ length: CURVE_STEPS + 1 }, (__, k) => {
          const t = k / CURVE_STEPS
          const [p, q, r] = [(1 - t) ** 2, 2 * t * (1 - t), t ** 2]
          return { x: a.x * p + centre.x * q + b.x * r, y: a.y * p + centre.y * q + b.y * r }
        })
      })
      // Ribbons get narrower in the middle. There, keep every second stroke, or every fourth,
      // and so on, so the paper does not get soaked.
      const gaps = [start, end].map(([from, to]) => ((to - from) * RIBBON_END * scale) / count)
      const middle = Math.floor(count / 2)
      curves.forEach((points, i) => {
        let run = []
        points.forEach((p, k) => {
          const t = k / (points.length - 1)
          const gap = gaps[0] * (1 - t) ** 2 + gaps[1] * t ** 2
          let every = 1
          while (every < count && gap * every < tightest) every *= 2
          if ((i - middle) % every === 0) return run.push(p)
          if (run.length > 1) lines.push(makeLine(run, { layer }))
          run = []
        })
        if (run.length > 1) lines.push(makeLine(run, { layer }))
      })
    }

    // 3. A block for each breed, and a band around each family
    const families = []
    for (const breed of breeds) {
      lines.push(fillRing(breed.from, breed.to, BLOCK, penOf(breed)))
      const last = families[families.length - 1]
      if (!breed.family) continue
      if (last?.family === breed.family) last.from = breed.from
      else families.push({ family: breed.family, from: breed.from, to: breed.to, layer: penOf(breed) })
    }
    for (const { from, to, layer } of families) lines.push(fillRing(from, to, BAND, layer))
    // 4. The dogs around the edge
    if (dogs) breeds.forEach((breed, i) => lines.push(...drawDog(breed.code, dogs.places[i], dogs.size, { gap: fillGap, penWidth, layer: penOf(breed) })))
    if (!showLabels) return { lines, pens }

    // 5. Names. Those on the left are turned round, so none are upside down.
    const paperScale = (Math.min(page.width, page.height) / 297) * (radius / room)
    const size = labelSize * paperScale
    const nameOf = (name) => {
      const words = name.split(' ')
      return fullNames || words.length < 4 ? name : `${words.slice(0, 3).join(' ')}…`
    }
    const reach = (name) => NAMES + (nameOf(name).length * size * 0.45) / scale
    const labels = breeds.map(({ name, middle }) => {
      const angle = wrap(middle)
      const left = angle > Math.PI
      return {
        ...at(angle, NAMES),
        text: nameOf(name),
        angle: (angle * 180) / Math.PI + (left ? 90 : -90),
        anchor: left ? 'end' : 'start',
        size,
        color: '#24453a',
        font: NARROW_FONT
      }
    })

    // Family names sit outside the breed names, and step outwards if they would overlap
    const familySize = 3 * paperScale
    const placed = []
    for (const { family: code, from, to } of families) {
      const text = data.families[code]
      const middle = (from + to) / 2
      const half = (text.length * familySize * 0.55) / 2 / (FAMILY_NAMES * scale) + 0.015
      const isNear = (angle, space) => Math.abs(wrap(angle - middle + Math.PI) - Math.PI) < space
      const below = Math.max(...breeds.filter((breed) => isNear(breed.middle, half)).map(({ name }) => reach(name)))
      let radius = Math.max(FAMILY_NAMES, below + familySize / scale)
      const height = (familySize * 1.4) / scale
      while (placed.some((other) => isNear(other.middle, half + other.half) && Math.abs(other.radius - radius) < height)) radius += 1
      placed.push({ middle, half, radius })
      const angle = wrap(middle)
      const upsideDown = angle > Math.PI / 2 && angle < Math.PI * 1.5
      labels.push({
        ...at(angle, radius),
        text,
        angle: (angle * 180) / Math.PI + (upsideDown ? 180 : 0),
        size: familySize,
        color: '#0d1f18',
        italic: true
      })
    }
    return { lines, labels, pens }
  }
}
