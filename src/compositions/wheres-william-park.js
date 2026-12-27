import crowd from '../assets/beach-dogs.js'
import {
  BLUE_INK, FRESH, GREEN, INK, PARK_PENS, PARK_PROPS, PARK_STORIES, RED_INK, SKY, SKY_STORIES, SQUATS, TREES, WILLIAM_LOOK,
  banner, boxOf, circle, clipToRect, createRandom, createToon, findHidingPlace, gull, makeLine, parkLayer, pooCloud, rect, shuffle, squatToon, stackItems, throne, toonFrom
} from '../lib/index.js'

const toons = new Map(crowd.dogs.map((dog) => [dog, toonFrom(dog)]))
const williamToon = toonFrom(crowd.william, 'william')
const LOOK = { ...WILLIAM_LOOK, poop: true, ground: GREEN }

export const design = {
  name: 'wheres-william-park',
  page: 'A3 landscape',
  paper: '#ffffff',
  pens: PARK_PENS,
  params: {
    seed: { value: 9, min: 1, max: 999, about: 'Change this for a new crowd, with William somewhere else' },
    answer: { value: false, about: 'Circle William, for when you give up' },
    dogs: { value: 260, min: 10, max: 400, step: 10, about: 'Most dogs to let into the park' },
    dogSize: { value: 33, min: 20, max: 50, about: 'Height of the dogs at the front in mm, on A3' },
    props: { value: 0.1, min: 0, max: 0.6, step: 0.05, about: 'Share of places taken by bins, hydrants, flowers and so on' },
    dressUp: { value: true, about: 'Hats, shirts and sunglasses for some dogs' },
    stories: { value: true, about: 'Nine little surprises: a dog up a tree, a cat with manners, a beetle in luck and more' },
    title: { value: true, about: 'A plane towing a banner' },
    margin: { value: 10, min: 5, max: 40, about: 'Margin in mm' }
  },
  draw: ({ seed, answer, dogs, dogSize, props, dressUp, stories, title, margin }, page) => {
    const random = createRandom(seed)
    const between = (from, to) => from + random() * (to - from)
    // Everything is sized for an A3 sheet, and shrinks or grows with the paper
    const mm = Math.sqrt((page.width * page.height) / (420 * 297))
    const frame = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const right = frame.x + frame.width
    const bottom = frame.y + frame.height
    const across = (u) => frame.x + frame.width * u
    // Rolling ground, highest on the left
    const skyline = frame.y + frame.height * 0.27
    const hill = (x) => skyline + (Math.sin((x - frame.x) / frame.width * 5.4 + 0.6) * -3.6 + Math.sin((x - frame.x) / frame.width * 13) * 1.1) * mm

    const backdrop = []
    const items = []
    const story = (kind, item) => items.push({ ...item, story: kind })

    // 1. The sky: thin lines of blue that fade out lower down
    for (let y = frame.y + 0.9 * mm, gap = 0.9, n = 0; y < skyline + 3 * mm; y += gap * mm, gap *= 1.045, n += 1) {
      let run = []
      const finish = () => { if (run.length > 1) backdrop.push(makeLine(run, { layer: SKY })); run = [] }
      for (let x = frame.x; x <= right + 0.01; x += 1.5 * mm) {
        if (y > hill(x) - 1 * mm || Math.sin(x / (23 * mm) + n * 2.4) + Math.sin(x / (9 * mm) + n * 5.1) * 0.5 > 1.3 - n * 0.025) finish()
        else run.push({ x, y })
      }
      finish()
    }
    for (const [u, v, size] of [[0.345, 0.05, 0.85], [0.6, 0.17, 0.8], [0.77, 0.15, 0.95], [0.865, 0.05, 0.7]]) items.push({ ...SKY_STORIES.cloud(across(u), frame.y + frame.height * v, size * mm), y: skyline - 60 * mm })
    if (stories) story('pooCloud', { ...pooCloud(across(0.305), frame.y + frame.height * 0.175, 0.85 * mm), y: skyline - 59 * mm })
    for (let i = 0; i < 6; i += 1) backdrop.push(gull(across(between(0.5, 0.86)), frame.y + between(0.1, 0.2) * frame.height, between(3, 5) * mm))
    if (title) items.push({ ...banner(across(0.655), frame.y + 13 * mm, mm, "WHERE'S WILLIAM?"), y: skyline - 50 * mm })

    // 2. The lawn. Zigzags of grass in rows, in mown stripes of fresh and darker green
    const depth = (y) => Math.min(1, Math.max(0, (y - skyline) / (bottom - skyline)))
    const ridge = []
    for (let x = frame.x; x <= right + 0.1; x += 2 * mm) ridge.push({ x, y: hill(x) })
    backdrop.push(makeLine(ridge, { layer: GREEN }))
    for (let y = 1.4 * mm; skyline + y < bottom + 6 * mm;) {
      const near = depth(skyline + y)
      const tall = (0.8 + near * 1.5) * mm
      for (let x = frame.x + between(0, 5) * mm; x < right;) {
        const long = between(7, 20) * mm * (0.6 + near)
        // The stripes lean away to the left, and get wider towards the front
        const stripe = Math.floor(((x - across(0.42)) / (0.35 + near * 1.25) + 400 * mm) / (26 * mm)) % 2
        const blades = []
        for (let u = 0, up = false; u < long && x + u < right; u += between(0.55, 0.95) * (0.7 + near * 0.6) * mm, up = !up) {
          blades.push({ x: x + u + (up ? 0.25 * mm : 0), y: hill(x + u) * (1 - near) + skyline * near + y - (up ? tall * between(0.6, 1.15) : 0) })
        }
        if (blades.length > 2) backdrop.push(makeLine(blades, { layer: stripe && random() < 0.6 ? GREEN : FRESH }))
        x += long + between(0.6, stripe ? 2 : 4) * mm
      }
      y += (1.05 + near * 1.35) * mm
    }

    // 3. Trees. The far ones stand along the top of the hill
    for (const [i, u] of [0.02, 0.27, 0.31, 0.56, 0.6, 0.66, 0.7, 0.755, 0.8].entries()) items.push(TREES.bush(across(u), hill(across(u)) + 1.2 * mm, (0.5 + (i % 3) * 0.14) * mm, i + 1))
    items.push(TREES.round(across(0.735), hill(across(0.735)) + 2 * mm, 0.42 * mm, 9))
    const oak = { x: across(0.12), y: hill(across(0.12)) + 13 * mm }
    items.push(TREES.oak(oak.x, oak.y, 1.08 * mm))
    items.push(TREES.round(across(0.47), hill(across(0.47)) + 7 * mm, 0.95 * mm, 5))
    items.push(TREES.round(across(0.975), hill(across(0.975)) + 9 * mm, 1.1 * mm, 7))
    items.push(TREES.round(across(0.89), hill(across(0.89)) + 5 * mm, 0.8 * mm, 8))

    // 4. Places on the grass, in rows that get bigger towards the front
    const farthest = skyline + 12 * mm
    const sizeAt = (y) => (0.4 + 0.6 * Math.min(1, Math.max(0, (y - farthest) / (bottom - farthest)))) * mm
    const places = []
    for (let y = farthest, row = 0; y < bottom + 2 * mm; row += 1) {
      const size = sizeAt(y)
      const step = dogSize * 0.92 * size
      for (let x = frame.x + step * (row % 2 ? 0.42 : 0.9); x < right - step * 0.35; x += step * between(0.88, 1.14)) {
        places.push({ x, y: y + between(-2.5, 2.5) * size, size })
      }
      y += dogSize * 0.56 * size
    }

    // The stories take their places first, and nobody stands on them or right in front
    const clear = (spot, wide, front) => {
      for (let i = places.length - 1; i >= 0; i -= 1) {
        const place = places[i]
        if (Math.abs(place.x - spot.x) < wide + dogSize * 0.3 * place.size && place.y > spot.y - 6 * place.size && place.y < spot.y + front) places.splice(i, 1)
      }
    }
    clear(oak, 5 * mm, 8 * mm)
    const dogAt = (toon, x, y, size, options) => createToon(toon, x, y, dogSize * size, { seed: Math.floor(random() * 1e6), ...options })
    if (stories) {
      for (const [kind, u, v, wide, scale = 1] of [['portaloo', 0.63, 0.1, 13, 1.1], ['sign', 0.34, 0.3, 22, 1.05], ['cat', 0.8, 0.42, 15, 0.95], ['picnic', 0.53, 0.55, 20], ['squirrel', 0.24, 0.62, 8], ['beetle', 0.72, 0.83, 10]]) {
        const spot = { x: across(u), y: farthest + (bottom - farthest) * v }
        const size = sizeAt(spot.y) * scale
        story(kind, PARK_STORIES[kind](spot.x, spot.y, size * dogSize / 33))
        clear(spot, wide * size, dogSize * 0.7 * size)
      }
      // One of them is waiting for a little privacy
      const seat = { x: across(0.12), y: farthest + (bottom - farthest) * 0.5 }
      const size = sizeAt(seat.y) * 1.1 * dogSize / 33
      const { back, front } = throne(seat.x, seat.y, size)
      const pug = toons.get(crowd.dogs.find(({ breed }) => breed === 'pug'))
      const sitter = createToon(pug, seat.x, seat.y - 9 * size, 35 * size, { pose: 'sit', look: { eyes: 'wide', gaze: 0, brows: true, ground: SKY } })
      items.push({ ...back, y: seat.y - 0.02 })
      items.push({ ...sitter, y: seat.y - 0.01 })
      story('throne', front)
      clear(seat, 13 * size, dogSize * 0.7 * size)
      // How it got up there, nobody knows
      const climber = toons.get(crowd.dogs.find(({ breed }) => breed === 'dane/great'))
      story('climber', { ...createToon(climber, oak.x + 24 * mm, oak.y - 33.2 * mm, 19 * mm, { pose: 'squat', look: { poop: true, eyes: 'wide', gaze: -1.2, brows: true, collar: BLUE_INK, ground: GREEN } }), y: oak.y + 0.01 })
    }

    // 5. The crowd
    const small = ['bin', 'hydrant', 'bench', 'bag', 'bag', 'pile', 'pile', 'flowers', 'flowers', 'flowers', 'tennis', 'stick', 'frisbee', 'roll']
    let waiting = []
    const nextDog = () => {
      if (!waiting.length) waiting = shuffle(random, crowd.dogs)
      return waiting.pop()
    }
    const taken = []
    for (const place of shuffle(random, places)) {
      if (random() < props || taken.length >= dogs) {
        items.push(PARK_PROPS[small[Math.floor(random() * small.length)]](place.x, place.y, place.size, random))
        continue
      }
      const toon = toons.get(nextDog())
      const item = { ...dogAt(toon, place.x, place.y, place.size, { ...squatToon(random, toon, { dressUp }), flip: random() < 0.5 }), size: place.size }
      items.push(item)
      taken.push(item)
      // A shadow on the grass
      const wide = dogSize * 0.4 * place.size
      for (let k = 0; k < 5; k += 1) {
        const reach = wide * Math.sqrt(1 - ((k - 2) / 3) ** 2)
        backdrop.push(makeLine([{ x: place.x + wide * 0.35 - reach, y: place.y + (k - 1) * 0.62 * mm }, { x: place.x + wide * 0.35 + reach, y: place.y + (k - 1) * 0.62 * mm }], { layer: GREEN }))
      }
    }

    // 6. William takes the place of another dog. His face must show, but not all of him
    const pose = SQUATS[Math.floor(random() * SQUATS.length)]
    const flip = random() < 0.5
    const addWilliam = (spot, plain) => createToon(williamToon, spot.x, spot.y, dogSize * spot.size, { flip, pose, look: LOOK, plain })
    const swap = findHidingPlace(shuffle(random, taken), items, {
      draw: (spot) => addWilliam(spot, true),
      // Not in the smallest rows, where he would be hard to draw
      inside: (spot) => spot.x > frame.x + 25 * mm && spot.x < right - 25 * mm && spot.y < bottom - 8 * mm && spot.size > 0.55 * mm
    }) ?? taken[0]
    const william = swap && addWilliam(swap)
    const scene = william ? [...items.filter((item) => item !== swap), william] : items

    const lines = stackItems([{ x: 0, y: -Infinity, lines: backdrop, covers: [], box: boxOf(backdrop) }, ...scene])
    const framed = clipToRect(lines, frame.x, frame.y, frame.width, frame.height)
    framed.push(rect(frame.x, frame.y, frame.width, frame.height, { layer: INK }))
    if (answer && william) {
      const { minX, maxX, minY, maxY } = william.box
      const radius = Math.max(maxX - minX, maxY - minY) * 0.68
      for (const grow of [0, 0.5, 1]) framed.push(circle((minX + maxX) / 2, (minY + maxY) / 2, radius + grow, { layer: RED_INK }))
    }
    return { lines: framed.map((line) => ({ ...line, layer: parkLayer(line.layer) })), pens: PARK_PENS, william, scene }
  }
}
