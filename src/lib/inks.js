import { lineLength } from './lines.js'

// Pens to buy, and which one to use for each colour in a design.
//
// Triplus colours were measured from Staedtler's photo of each pen's cap. Those marked
// `guess` have no such photo, so they are estimates. Links are to Blick Art Materials.

const BLICK = 'https://www.dickblick.com/items/'
const triplus = (number, name, color, page, more) =>
  ({ brand: 'Staedtler Triplus', number, name, color, tip: 0.3, url: `${BLICK}staedtler-triplus-fineliner-pen-${page}/`, ...more })
const stabilo = (number, name, color, page) =>
  ({ brand: 'Stabilo Point 88', number, name, color, tip: 0.4, url: `${BLICK}stabilo-point-88-fineliner-pen-${page}/`, guess: true })

export const INKS = [
  triplus(9, 'Black', '#1f1e1f', 'black'),
  triplus(8, 'Gray', '#4a434a', 'gray'),
  triplus(82, 'Light Gray', '#979797', 'light-gray'),
  triplus(76, 'Brown', '#65251e', 'brown'),
  triplus(77, 'Tobacco Brown', '#7d4a2b', 'tobacco-brown', { guess: true }),
  triplus(7, 'Light Brown', '#c45f1c', 'light-brown'),
  triplus(16, 'Golden Ochre', '#cc9a3f', 'assorted-colors-set-of-60', { guess: true, set: 'Set of 60' }),
  triplus(450, 'Sand', '#cca287', 'assorted-colors-set-of-60', { set: 'Set of 60' }),
  triplus(83, 'Warm Gray', '#607c7b', 'assorted-colors-set-of-60', { set: 'Set of 60' }),
  triplus(32, 'Azure', '#5188be', 'assorted-colors-set-of-60', { set: 'Set of 60' }),
  triplus(68, 'Lilac', '#794e85', 'assorted-colors-set-of-60', { set: 'Set of 60' }),
  triplus(61, 'Red Violet', '#aa1e7e', 'assorted-colors-set-of-60', { set: 'Set of 60' }),
  triplus(222, 'Salmon', '#f28c75', 'assorted-colors-set-of-60', { set: 'Set of 60' }),
  triplus(1, 'Yellow', '#f6d21f', 'yellow', { guess: true }),
  triplus(110, 'Bright Yellow', '#fbaa1f', 'bright-yellow'),
  triplus(43, 'Light Orange', '#fb932f', 'light-orange'),
  triplus(4, 'Orange', '#f94d1f', 'orange'),
  triplus(2, 'Red', '#d62a2c', 'red', { guess: true }),
  triplus(23, 'Bordeaux', '#d3204f', 'bordeaux'),
  triplus(21, 'Light Carmine', '#d696a2', 'light-carmine'),
  triplus(20, 'Magenta', '#ed2488', 'magenta'),
  triplus(260, 'Mauve', '#78516b', 'mauve'),
  triplus(62, 'Lavender', '#bd9bc5', 'lavender'),
  triplus(6, 'Violet', '#5c1e7a', 'violet'),
  triplus(36, 'Indigo Blue', '#26335c', 'indigo-blue', { guess: true }),
  triplus(3, 'Blue', '#2b2aa6', 'blue'),
  triplus(37, 'Ultramarine Blue', '#1e51b0', 'ultramarine-blue'),
  triplus(63, 'Delft Blue', '#306a90', 'delft-blue'),
  triplus(30, 'Pale Blue', '#2083c0', 'pale-blue'),
  triplus(34, 'Aqua Blue', '#23a6c2', 'aqua'),
  triplus(54, 'Turquoise', '#1eac9a', 'turquoise'),
  triplus(550, 'Pale Green', '#23ae62', 'pale-green'),
  triplus(5, 'Green', '#1c7c44', 'green'),
  triplus(51, 'Willow Green', '#699a1e', 'willow-green'),
  triplus(53, 'Lime Green', '#c1d26c', 'lime-green'),
  triplus(57, 'Olive Green', '#44471e', 'olive-green'),
  stabilo(46, 'Black', '#1b1b1f', 'black'),
  stabilo(40, 'Red', '#d1322b', 'red'),
  stabilo(41, 'Dark Blue', '#23459b', 'dark-blue'),
  stabilo(89, 'Dark Ochre', '#c98a1b', 'dark-ochre')
]

// Pigment inks, which resist fading far better than the dye in most colour fineliners.
//
// Pigma Micron pens are ready to use, but come in few colours, and these are estimates.
// FW is bottled ink for a refillable technical pen. Its colours are from Daler-Rowney's own
// chart, and so are the `stars` for lightfastness: 4 is permanent, 3 moderately permanent.
const micron = (size, name, color, page, more) =>
  ({ brand: `Pigma Micron ${size}`, number: '', name, color, tip: size === '01' ? 0.25 : 0.45, url: `${BLICK}${page}/`, guess: true, ...more })
const micron01 = (name, color, page) => micron('01', name, color, `sakura-pigma-micron-pen-${page}`)
const FW_RANGE = 'https://www.dickblick.com/products/daler-rowney-fw-acrylic-water-resistant-artists-ink/'
// `page` is the end of the address at Blick. Without one, the link is to the whole range.
const fw = (number, name, color, page, stars = 4) => ({
  brand: 'FW ink', number, name, color, stars, bottle: true,
  url: page ? `${BLICK}daler-rowney-fw-acrylic-water-resistant-artists-ink-1-oz-${page}/` : FW_RANGE
})

export const LASTING_INKS = [
  micron01('Black', '#1b1b1f', '01-025-mm-tip-black'),
  micron01('Cool Gray', '#85898f', 'cool-gray-01'),
  micron01('Sepia', '#4d3a2c', '01-025-mm-tip-sepia'),
  micron01('Brown', '#7a4327', '01-025-mm-tip-brown'),
  micron('01', 'Red', '#d2302f', 'sakura-pigma-micron-pen-cube-set-16-assorted-01', { set: 'Cube set of 16' }),
  micron01('Orange', '#ee7430', '01-025-mm-tip-orange'),
  micron01('Yellow', '#f4cf1c', 'yellow-01'),
  micron01('Fresh Green', '#6fb23f', 'fresh-green-01'),
  micron01('Green', '#1f8a52', '01-025-mm-tip-green'),
  micron01('Blue', '#2159a8', '01-025-mm-tip-blue'),
  micron01('Royal Blue', '#2b3f94', 'royal-blue-01'),
  micron01('Purple', '#6a3a8c', '01-025-mm-tip-purple'),
  micron('05', 'Black', '#1b1b1f', 'sakura-pigma-micron-pen-set-of-6-05-045-tip-mm-assorted-colors', { set: 'Set of 6' }),
  micron('05', 'Red', '#d2302f', '20702-3005'),
  micron('05', 'Blue', '#2159a8', '20702-5004'),
  micron('05', 'Brown', '#7a4327', '20702-8015'),
  fw('028', 'Black', '#262422', 'black'),
  fw('053', 'Cool Grey', '#8e9193'),
  fw('251', 'Sepia', '#603417', 'sepia', 3),
  fw('223', 'Burnt Umber', '#4a2619', 'burnt-umber'),
  fw('667', 'Raw Sienna', '#af6b2b', null, 3),
  fw('663', 'Yellow Ochre', '#c69029', 'yellow-ochre', 3),
  fw('578', 'Peach Pink', '#e89b6e', 'peach-pink', 3),
  fw('643', 'Indian Yellow', '#fec13c', null, 3),
  fw('675', 'Process Yellow', '#fadf06', 'process-yellow', 3),
  fw('687', 'Flame Orange', '#f37332', 'flame-orange', 3),
  fw('517', 'Flame Red', '#d41f3a'),
  fw('567', 'Scarlet', '#df313c', 'scarlet', 3),
  fw('412', 'Process Magenta', '#ed247f'),
  fw('437', 'Purple Lake', '#702a80', null, 3),
  fw('454', 'Velvet Violet', '#7b68ae', 'velvet-violet'),
  fw('127', 'Indigo', '#0b1f3f', 'indigo'),
  fw('119', 'Rowney Blue', '#153b66', 'rowney-blue'),
  fw('120', 'Process Cyan', '#169bd7', 'process-cyan'),
  fw('145', 'Turquoise', '#00b0d2', 'turquoise'),
  fw('151', 'Marine Blue', '#00777b', 'marine-blue'),
  fw('326', 'Dark Green', '#008269'),
  fw('335', 'Emerald Green', '#007f5b', 'emerald-green', 3),
  fw('375', 'Sap Green', '#225036', null, 3),
  fw('363', 'Olive Green', '#475732', null, 3),
  fw('348', 'Light Green', '#8ec63f', null, 3)
]

export const inkName = (ink) => `${ink.brand} ${ink.name} ${ink.number}`.trim()
export const inkId = inkName

const labOf = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92
  })
  const f = (t) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505)
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b)
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089)
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
}

// How different two colours look. Under 15 is close, and over 35 is another colour.
// Brightness counts for less than hue, because gaps between strokes lighten any ink.
export const colorGap = (a, b) => {
  const [p, q] = [labOf(a), labOf(b)]
  return Math.hypot((p[0] - q[0]) * 0.7, p[1] - q[1], p[2] - q[2])
}

// One ink for each pen in a design. No ink is used twice unless the only ones left are far
// off, so that colours which differ on screen also differ on paper. `lasting` picks from the
// inks that resist fading, and prefers a ready-made pen to a bottle if both are close.
export const suggestInks = (pens, { lasting = false } = {}) => {
  const fits = lasting
    ? (ink, pen) => ink.bottle || (ink.tip === 0.45) === (pen.width >= 0.35)
    : (ink, pen) => ink.tip === (pen.width >= 0.35 ? 0.4 : 0.3)
  const result = pens.map(() => null)
  const used = new Set()
  const pairs = pens.flatMap((pen, i) => (lasting ? LASTING_INKS : INKS)
    .filter((ink) => fits(ink, pen))
    .map((ink) => {
      const gap = colorGap(pen.color, ink.color)
      return { i, ink, gap, order: gap - (lasting && !ink.bottle && gap < 15 ? 15 : 0) }
    }))
    .sort((a, b) => a.order - b.order)
  for (const { i, ink, gap } of pairs) {
    if (result[i] || used.has(ink)) continue
    const best = pairs.find((pair) => pair.i === i)
    const shared = gap > 30 && gap > best.gap + 8
    const choice = shared ? best : { ink, gap }
    result[i] = {
      ink: choice.ink,
      shared,
      match: choice.gap < 15 ? 'close' : choice.gap < 30 ? 'similar' : 'nearest'
    }
    used.add(choice.ink)
  }
  return result
}

// What each pen has to draw, in plotting order. `lines` should be ready to plot.
export const penUse = (lines, pens) => {
  const use = pens.map((pen) => ({ pen, lines: 0, drawn: 0 }))
  for (const { layer, points } of lines) {
    const row = use[layer] ?? use[use.length - 1]
    row.lines += 1
    row.drawn += lineLength(points)
  }
  return use
}
