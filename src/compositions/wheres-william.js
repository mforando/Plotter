import crowd from '../assets/beach-dogs.js'
import {
  BEACH_PENS, BLUE_INK, FLOATS, GREEN, INK, PROPS, RED_INK, RUST, SAND, SEA_STORIES, SKY, SKY_STORIES, STORIES, SUN, WILLIAM_LOOK, boundsOf, boxOf, circle, clipToRect, createDog, createRandom,
  createSketch, createToon, dressToon, findHidingPlace, gull, makeLine, pawPrint, pickHat, rect, shuffle, stackItems, toonFrom
} from '../lib/index.js'

const toons = new Map(crowd.dogs.map((dog) => [dog, toonFrom(dog)]))
const williamToon = toonFrom(crowd.william, 'william')
const WILLIAM_POSES = ['sit', 'side', 'stand', 'run', 'bow', 'upright']

export const design = {
  name: 'wheres-william',
  page: 'A3 landscape',
  paper: '#ffffff',
  pens: BEACH_PENS,
  params: {
    seed: { value: 7, min: 1, max: 999, about: 'Change this for a new crowd, with William somewhere else' },
    answer: { value: false, about: 'Circle William, for when you give up' },
    style: { value: 'cartoon', options: ['cartoon', 'traced'], about: 'Cartoon dogs in flat colour, or dogs traced from their photos with hatching' },
    dogs: { value: 330, min: 10, max: 500, step: 10, about: 'Most dogs to put on the beach. Dogs are used again, turned round, if there are not enough' },
    props: { value: 0.14, min: 0, max: 0.8, step: 0.05, about: 'Share of places taken by towels, buckets, balls and so on' },
    dogSize: { value: 25, min: 18, max: 50, about: 'Height of the dogs at the front in mm, on A3' },
    dressUp: { value: true, about: 'Hats and sunglasses for some dogs' },
    stories: { value: true, about: 'Seventeen little surprises: a cat in disguise, a kind shark, buried treasure and more' },
    title: { value: true, about: 'A plane towing a banner, as real text' },
    margin: { value: 10, min: 5, max: 40, about: 'Margin in mm' }
  },
  draw: ({ seed, answer, style, dogs, props, dogSize, dressUp, stories, title, margin }, page) => {
    const random = createRandom(seed)
    const between = (from, to) => from + random() * (to - from)
    // Everything is sized for an A3 sheet, and shrinks or grows with the paper
    const mm = Math.sqrt((page.width * page.height) / (420 * 297))
    const frame = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const right = frame.x + frame.width
    const bottom = frame.y + frame.height
    const horizon = frame.y + frame.height * 0.15
    const shore = (x) => frame.y + frame.height * 0.335 + Math.sin(x / (34 * mm)) * 3 * mm + Math.sin(x / (13 * mm)) * 1.1 * mm

    const backdrop = []
    const items = []

    // 1. The sky
    const sunny = createSketch(frame.x + 30 * mm, frame.y + 17 * mm, mm).round(0, 0, 8, 8, { ink: SUN, gap: 0.55 })
    for (let i = 0; i < 16; i += 1) {
      const [c, s] = [Math.cos((i / 16) * Math.PI * 2), Math.sin((i / 16) * Math.PI * 2)]
      sunny.line([[c * 10, s * 10], [c * (i % 2 ? 13 : 15.5), s * (i % 2 ? 13 : 15.5)]], SUN)
    }
    backdrop.push(...sunny.done().lines)
    // Clouds and flyers. They come before the sea, so they never cover it
    const aloft = [['dogCloud', 0.225, 0.075, 1], ['cloud', 0.415, 0.05, 0.8], ['boneCloud', 0.94, 0.055, 0.95], ['cloud', 0.535, 0.12, 0.62], ['cloud', 0.75, 0.115, 0.7], ['cloud', 0.035, 0.12, 0.8]]
    if (stories) aloft.push(['balloon', 0.462, 0.128, 0.82], ['kite', 0.832, 0.05, 0.7])
    const sky = aloft.map(([kind, u, v, size]) => ({ ...SKY_STORIES[stories ? kind : 'cloud'](frame.x + frame.width * u, frame.y + frame.height * v, size * mm), story: stories && kind !== 'cloud' ? kind : undefined })).map((item, i) => ({ ...item, y: horizon - 30 + i * 0.01 }))
    items.push(...sky)
    // Thin lines of blue, close together at the top of the sky and fading out below
    const sunAt = { x: frame.x + 30 * mm, y: frame.y + 17 * mm }
    for (let y = frame.y + 0.9 * mm, gap = 0.8, n = 0; y < horizon - 3 * mm; y += gap * mm, gap *= 1.045, n += 1) {
      let run = []
      const finish = () => { if (run.length > 1) backdrop.push(makeLine(run, { layer: SKY })); run = [] }
      for (let x = frame.x; x <= right + 0.01; x += 1.5 * mm) {
        // The glow round the sun is left bare, and the lines are broken here and there
        const bright = Math.hypot(x - sunAt.x, y - sunAt.y) < (14.5 + ((n * 0.618) % 1) * 9) * mm
        if (bright || Math.sin(x / (23 * mm) + n * 2.4) + Math.sin(x / (9 * mm) + n * 5.1) * 0.5 > 1.32 - n * 0.02) finish()
        else run.push({ x, y })
      }
      finish()
    }
    for (let i = 0; i < 9; i += 1) backdrop.push(gull(between(frame.x + 60 * mm, right - 10 * mm), between(frame.y + 6 * mm, horizon - 5 * mm), between(3, 6) * mm))

    // 2. The sea, with a headland and a lighthouse
    backdrop.push(makeLine([{ x: frame.x, y: horizon }, { x: right, y: horizon }], { layer: BLUE_INK }))
    const land = createSketch(right, horizon, mm)
    land.shape([[0, 0], [0, -11], [-14, -13], [-30, -8], [-46, -7], [-62, -2], [-70, 0]], { ink: GREEN, gap: 0.9, angle: 20 })
    land.shape([[-50, -5], [-48.8, -22], [-45.2, -22], [-44, -5]])
    for (const h of [8, 14]) land.shape([[-49.8 + h * 0.07, -h], [-49.6 + h * 0.07, -h - 3], [-44.4 - h * 0.07, -h - 3], [-44.2 - h * 0.07, -h]], { ink: RED_INK, gap: 0.45, angle: 0 })
    land.shape([[-48.5, -22], [-48.5, -25], [-45.5, -25], [-45.5, -22]], { ink: SUN, gap: 0.4 }).shape([[-49.3, -25], [-47, -27.5], [-44.7, -25]], { ink: RED_INK, gap: 0.4 })
    items.push({ ...land.done(), y: horizon - 1 })
    const deep = shore(frame.x + frame.width / 2) - horizon
    for (let y = horizon + 1.6 * mm; y < horizon + deep + 6 * mm;) {
      const near = (y - horizon) / deep
      for (let x = frame.x + between(0, 14) * mm; x < right; x += between(9, 26) * mm * (0.5 + near)) {
        const width = between(3, 9) * mm * (0.6 + near)
        if (y > shore(x + width / 2) - 5 * mm) continue
        const crests = Array.from({ length: 11 }, (_, i) => ({ x: x + (width * i) / 10, y: y - Math.abs(Math.sin((i / 10) * Math.PI * 2)) * (0.5 + near) * mm }))
        // The sun lays a path of paler blue on the water
        const glitter = Math.abs(x + width / 2 - sunAt.x) < (5 + near * 15) * mm && random() < 0.72
        backdrop.push(makeLine(crests, { layer: glitter ? SKY : random() < 0.4 ? BLUE_INK : SKY }))
        // Deeper water further out: a flat stroke in the trough of some waves
        if (random() < 0.75 - near * 0.5) backdrop.push(makeLine([{ x: x + width * 0.15, y: y + 0.6 * mm }, { x: x + width * (0.5 + random() * 0.5), y: y + 0.6 * mm }], { layer: glitter ? SKY : BLUE_INK }))
      }
      y += (1.35 + near * 1.55) * mm
    }
    // Foam where the waves run out
    for (const [drop, layer, wild] of [[-3.4, BLUE_INK, 0.9], [-1.7, SKY, 1.3], [0, BLUE_INK, 0.4]]) {
      const points = []
      for (let x = frame.x; x <= right + 0.1; x += 1.2 * mm) points.push({ x, y: shore(x) + drop * mm + Math.abs(Math.sin(x / (4.5 * mm))) * wild * mm })
      backdrop.push(makeLine(points, { layer }))
    }

    // 3. The sand: rows of ripples in yellow and orange, close enough to read as colour. They follow
    // the water's edge at the back and flatten out towards the front. Their own random numbers keep
    // the crowd where it is
    const drift = createRandom(seed + 5000)
    const shoreline = frame.y + frame.height * 0.335
    for (let drop = 1.3 * mm; shoreline + drop < bottom + 5 * mm;) {
      const near = Math.min(1, drop / (bottom - shoreline))
      for (let x = frame.x + drift() * 4 * mm; x < right;) {
        const long = (10 + drift() * 18) * mm * (0.7 + near * 0.6)
        const [wave, tall, start] = [(3.4 + near * 2.6) * mm, (0.28 + near * 0.3) * mm, drift() * 6]
        const ripple = []
        for (let u = 0; u <= long && x + u <= right; u += wave / 7) {
          ripple.push({ x: x + u, y: shore(x + u) * (1 - near) + shoreline * near + drop + Math.sin((u / wave) * Math.PI * 2 + start) * tall })
        }
        // Wet sand by the water is all orange. Further up, soft bands of yellow run through it
        const band = Math.sin(x / (31 * mm) + drop / (9 * mm)) + Math.sin(x / (13 * mm) - drop / (17 * mm)) * 0.6
        const dry = drop > 5 * mm && drift() < 0.5 + band * 0.32
        if (ripple.length > 2) backdrop.push(makeLine(ripple, { layer: dry ? SUN : SAND }))
        x += long + (0.5 + drift() * 1.6) * mm
      }
      drop += (0.72 + near * 0.5) * mm
    }
    // Specks and paw prints
    for (let i = 0; i < 1500; i += 1) {
      const p = { x: between(frame.x, right), y: between(shore(frame.x) + 4 * mm, bottom) }
      if (p.y > shore(p.x) + 3 * mm) backdrop.push(makeLine([p, { x: p.x + between(0.3, 1.1) * mm, y: p.y }], { layer: SAND }))
    }
    for (let trail = 0; trail < 5; trail += 1) {
      let p = { x: between(frame.x, right), y: between(horizon + deep * 1.3, bottom) }
      const way = between(-0.5, 0.5)
      for (let i = 0; i < 12; i += 1) {
        p = { x: p.x + Math.cos(way) * 7 * mm, y: p.y + Math.sin(way) * 7 * mm + (i % 2 ? 2 : -2) * mm }
        if (p.y > shore(p.x) + 6 * mm) backdrop.push(...pawPrint(p.x, p.y, 0.9 * mm))
      }
    }

    // 4. Places on the beach, in rows that get bigger towards the front
    const farthest = horizon + deep + 15 * mm
    const sizeAt = (y) => (0.64 + 0.36 * Math.min(1, Math.max(0, (y - farthest) / (bottom - farthest)))) * mm
    const places = []
    for (let y = farthest, row = 0; y < bottom + 6 * mm; row += 1) {
      const size = sizeAt(y)
      const step = dogSize * 0.8 * size
      for (let x = frame.x + step * (row % 2 ? 0.4 : 0.85); x < right - step * 0.3; x += step * between(0.88, 1.12)) {
        places.push({ x, y: y + between(-2.5, 2.5) * size, size })
      }
      y += dogSize * 0.5 * size
    }

    // Wind-blown ripples and shells
    for (let i = 0; i < 90; i += 1) {
      const p = { x: between(frame.x, right - 14 * mm), y: between(shore(frame.x) + 5 * mm, bottom) }
      if (p.y < shore(p.x) + 5 * mm) continue
      const long = between(6, 15) * mm
      for (const drop of [0, 1.1]) backdrop.push(makeLine(Array.from({ length: 9 }, (_, k) => ({ x: p.x + (long * k) / 8 + drop * mm, y: p.y + drop * mm + Math.sin((k / 8) * Math.PI * 2) * 0.55 * mm })), { layer: SAND }))
      if (i % 3) continue
      const shell = { x: p.x - 2 * mm, y: p.y }
      for (let k = 0; k <= 4; k += 1) {
        const angle = Math.PI * (1.12 + k * 0.19)
        backdrop.push(makeLine([shell, { x: shell.x + Math.cos(angle) * 1.5 * mm, y: shell.y + Math.sin(angle) * 1.5 * mm }], { layer: RUST }))
      }
      backdrop.push(makeLine(Array.from({ length: 9 }, (_, k) => ({ x: shell.x + Math.cos(Math.PI * (1.08 + k * 0.105)) * 1.6 * mm, y: shell.y + Math.sin(Math.PI * (1.08 + k * 0.105)) * 1.6 * mm })), { layer: RUST }))
    }

    // Big things first, spread out along the back so they hide little
    const big = [['lifeguard', 0.17, 0.1], ['palm', 0.05, 0.42], ['umbrella', 0.36, 0.2], ['icecream', 0.72, 0.14], ['umbrella', 0.88, 0.34], ['windbreak', 0.52, 0.36], ['umbrella', 0.23, 0.6], ['umbrella', 0.67, 0.62], ['palm', 0.965, 0.72]]
    for (const [kind, u, v] of big) {
      const y = farthest + (bottom - farthest) * v
      items.push(PROPS[kind](frame.x + frame.width * u + between(-5, 5) * mm, y, sizeAt(y) * 0.95, random))
    }

    // The stories come next, and each takes the nearest place to where it should be
    if (stories) {
      for (const [kind, u, v] of [['hotdogs', 0.42, 0.06], ['net', 0.6, 0.2], ['cat', 0.8, 0.44], ['treasure', 0.13, 0.62], ['digger', 0.41, 0.46], ['easel', 0.83, 0.68], ['radio', 0.34, 0.8], ['kennel', 0.57, 0.86]]) {
        const spot = { x: frame.x + frame.width * u, y: farthest + (bottom - farthest) * v }
        const size = sizeAt(spot.y)
        items.push({ ...STORIES[kind](spot.x, spot.y, size * (kind === 'cat' ? 0.86 : 1)), story: kind })
        // Nobody stands on top of it, or so close in front that it is hidden
        const wide = (kind === 'net' ? 25 : 9 + dogSize * 0.3) * size
        const front = dogSize * 0.72 * size
        for (let i = places.length - 1; i >= 0; i -= 1) {
          const place = places[i]
          if (Math.abs(place.x - spot.x) < wide && place.y > spot.y - 7 * size && place.y < spot.y + front) places.splice(i, 1)
        }
      }
    }

    const small = ['towel', 'towel', 'castle', 'bucket', 'bucket', 'ball', 'ball', 'chair', 'chair', 'board', 'cooler', 'crab', 'starfish', 'bone']
    let waiting = []
    const nextDog = () => {
      if (!waiting.length) waiting = shuffle(random, crowd.dogs)
      return waiting.pop()
    }
    // Put a dog on the sand, or in the sea. `doing` is what dressToon() chose for it.
    const cartoon = style === 'cartoon'
    const addDog = (dog, x, y, size, { swims = false } = {}) => {
      const flip = random() < 0.5
      if (!cartoon) {
        return createDog(dog, x, y, dogSize * 1.2 * size * (dog.size ?? 1), {
          flip, waterline: swims ? 0.45 : 0, wears: dressUp ? pickHat(random, dog) : undefined, angle: between(40, 70)
        })
      }
      const doing = dressToon(random, toons.get(dog), { dressUp, swims })
      return createToon(toons.get(dog), x, y, dogSize * size, { ...doing, flip, seed: Math.floor(random() * 1e6) })
    }
    const taken = []
    let count = 0
    for (const place of shuffle(random, places)) {
      if (random() < props || count >= dogs) {
        const kind = small[Math.floor(random() * small.length)]
        const item = PROPS[kind](place.x, place.y, place.size, random)
        items.push(item.flat ? { ...item, y: item.y - 9 * place.size } : item)
        continue
      }
      const item = addDog(nextDog(), place.x, place.y, place.size)
      items.push(item)
      taken.push(item)
      // A shadow on the sand, away from the sun
      const wide = dogSize * 0.42 * place.size
      for (let k = 0; k < 5; k += 1) {
        const reach = wide * Math.sqrt(1 - ((k - 2) / 3) ** 2)
        backdrop.push(makeLine([{ x: place.x + wide * 0.5 - reach, y: place.y + (k - 1) * 0.62 * mm }, { x: place.x + wide * 0.5 + reach, y: place.y + (k - 1) * 0.62 * mm }], { layer: SAND }))
      }
      count += 1
    }

    // 5. Swimmers and boats
    const afloat = items.length
    for (const [u, v, kind] of [[0.12, 0.22, 'sailboat'], [0.55, 0.12, 'sailboat'], [0.32, 0.4, 'buoy'], [0.8, 0.45, 'duck'], [0.68, 0.24, 'sailboat']]) {
      items.push(FLOATS[kind](frame.x + frame.width * u, horizon + deep * v, (0.4 + v * 0.6) * mm, random))
    }
    if (stories) {
      for (const [kind, u, v, size] of [['pirates', 0.33, 0.07, 0.62], ['whale', 0.74, 0.3, 0.62], ['octopus', 0.215, 0.4, 0.7], ['shark', 0.615, 0.6, 0.72], ['bottle', 0.96, 0.8, 0.62]]) {
        items.push({ ...SEA_STORIES[kind](frame.x + frame.width * u, horizon + deep * v, size * mm), story: kind })
      }
    }
    const floating = items.slice(afloat).map((item) => boundsOf(item.lines.flatMap(({ points }) => points)))
    const swimmers = Math.min(15, dogs)
    for (let i = 0; i < swimmers; i += 1) {
      const far = i % 2
      const p = { x: frame.x + frame.width * (i + 0.5) / swimmers + between(-4, 4) * mm, y: horizon + deep * (far ? between(0.38, 0.5) : between(0.66, 0.78)) }
      const swimmer = addDog(nextDog(), p.x, p.y, (far ? 0.52 : 0.62) * mm, { swims: true })
      // Give the boats and creatures some room
      const crowded = floating.some(({ minX, maxX, minY, maxY }) => p.x > minX - 7 * mm && p.x < maxX + 7 * mm && p.y > minY - 1 * mm && p.y < maxY + 13 * mm)
      if (!crowded) items.push(swimmer)
    }

    // 6. William takes the place of another dog. His face must show, but not all of him.
    let william
    const flip = random() < 0.5
    const pose = WILLIAM_POSES[Math.floor(random() * WILLIAM_POSES.length)]
    const addWilliam = (spot, plain) => cartoon
      ? createToon(williamToon, spot.x, spot.y, dogSize * sizeAt(spot.y), { flip, pose, look: WILLIAM_LOOK, plain })
      : createDog(crowd.william, spot.x, spot.y, dogSize * 1.2 * sizeAt(spot.y), { flip, plain })
    let swap = findHidingPlace(shuffle(random, taken), items, {
      draw: (spot) => addWilliam(spot, true),
      inside: (spot) => spot.x > frame.x + 25 * mm && spot.x < right - 25 * mm && spot.y < bottom - 12 * mm
    })
    // A beach too small to be fussy takes the first
    swap ??= taken[0]
    if (swap) william = addWilliam(swap)
    const scene = william ? [...items.filter((item) => item !== swap), william] : items

    // 7. The plane goes in front of the sky
    const labels = []
    if (title) {
      const [x, y] = [frame.x + frame.width * 0.62, frame.y + 13 * mm]
      const plane = createSketch(x, y, mm)
      plane.shape([[-46, -4.5], [36, -4.5], [36, 4.5], [-46, 4.5], [-43, 0]]).line([[36, -4.5], [41, 0], [36, 4.5]]).line([[41, 0], [47, 0]])
      plane.shape([[47, -1], [47, -5], [50, -5], [52, -1.6], [62, -2], [65, 0], [62, 2.4], [50, 1.4]], { ink: RED_INK, gap: 0.5, angle: 0 })
      plane.shape([[54, 0.4], [51, 4], [53.6, 4], [58, 0.4]], { ink: SUN, gap: 0.45 }).line([[65.6, -3], [65.6, 3]])
      const item = plane.done()
      scene.push({ ...item, y: horizon - 2 })
      labels.push({ x: x - 4.5 * mm, y, text: 'WHERE’S WILLIAM?', size: 7 * mm, color: '#1b1b1f', angle: 0 })
    }

    const lines = stackItems([{ x: 0, y: -Infinity, lines: backdrop, covers: [], box: boxOf(backdrop) }, ...scene])
    const framed = clipToRect(lines, frame.x, frame.y, frame.width, frame.height)
    framed.push(rect(frame.x, frame.y, frame.width, frame.height, { layer: INK }))
    if (answer && william) {
      const { minX, maxX, minY, maxY } = william.box
      const middle = { x: (minX + maxX) / 2, y: (minY + maxY) / 2 }
      const radius = Math.max(maxX - minX, maxY - minY) * 0.68
      for (const grow of [0, 0.5, 1]) framed.push(circle(middle.x, middle.y, radius + grow, { layer: RED_INK }))
    }
    return { lines: framed, labels, pens: BEACH_PENS, william, scene }
  }
}
