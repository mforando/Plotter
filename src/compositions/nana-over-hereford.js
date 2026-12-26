import {
  clearBoxes, clipLines, clipToRect, createPortrait, createRandom, cutOut, drawMap, fitMap, hatchHair, hatchPortrait, mapBlocks, mapKeepOut, placeLabels, pointInPolygon, rect, stipplePortrait
} from '../lib/index.js'
import map from '../assets/maps/hereford-township.js'
import nana from '../assets/portraits/nana.js'

export const INK = { name: 'Black', color: '#111111', width: 0.3 }

// Three blues for the shirt, each for darker cloth than the last. Dark folds get all of them.
const BLUES = [
  { pen: { name: 'Shirt light blue', color: '#7aa5d8', width: 0.3 }, inks: [{ turn: 0, from: 0.05, to: 0.3 }] },
  { pen: { name: 'Shirt denim', color: '#3866ad', width: 0.3 }, inks: [{ turn: 90, from: 0.22, to: 0.5 }] },
  { pen: { name: 'Shirt navy', color: '#1b2c5c', width: 0.3 }, inks: [{ turn: 45, from: 0.45, to: 0.7 }] }
]

// Black goes over the blues in the dark stripes and folds, and crosses itself in the very darkest
const SHIRT_BLACK = [{ turn: 135, from: 0.52, to: 0.8 }, { turn: 20, from: 0.7, to: 0.92 }]

const SEPIA = '#6b3f17'

// The whole drawing. `sketch` can redraw the hatching, hair and glasses in another style.
export const compose = ({ faceWidth, faceX, faceY, gap, stippling, hair, shirt, seed, keepClear, mapColors, land, greens, showThrough, outline, labels: showLabels, landmarkSize }, page, { sketch = (lines) => lines } = {}) => {
  const fit = fitMap(map, page)
  const { frame, scale } = fit

  // 1. The map, with one colour for each kind of thing
  const { lines: mapLines, pens } = drawMap(map, fit, { colors: mapColors, land, greens })
  const blues = shirt === 'blue' ? BLUES : []
  const ink = pens.length + blues.length

  // 2. The portrait in black: dots around the eyes, nose and lips, and hatching block by block elsewhere
  const portrait = createPortrait(nana, {
    x: frame.x + faceX * scale, y: frame.y + faceY * scale, width: faceWidth * scale
  })
  const { tone, dots } = stipplePortrait(portrait, createRandom(seed), { amount: stippling, layer: ink })
  const blocks = mapBlocks(map, fit)
  const hatching = [...hatchHair(portrait, { gap, amount: hair, layer: ink }), ...hatchPortrait(blocks, (p) => {
    const dark = tone(p)
    return dark && (portrait.inHair(p) || (blues.length && portrait.inShirt(p))) ? 0 : dark
  }, {
    frame, gap, layer: ink, streetTone: keepClear ? 1 : 0.5
  })]
  if (blues.length) {
    const inks = blues.flatMap((blue, i) => blue.inks.map((settings) => ({ ...settings, layer: pens.length + i })))
    inks.push(...SHIRT_BLACK.map((settings) => ({ ...settings, layer: ink })))
    hatching.push(...hatchPortrait(blocks, (p) => {
      const dark = tone(p)
      return dark && portrait.inShirt(p) ? dark : 0
    }, { frame, gap, inks }))
  }
  const [figure] = portrait.outline()
  const inFigure = (p) => pointInPolygon(p, figure.points)
  // The map runs on under the portrait, apart from her teeth
  const base = showThrough ? clearBoxes(mapLines, portrait.light) : clipLines(mapLines, figure.points, 'outside')
  const edge = [...portrait.strokes(ink), ...(outline ? portrait.outline(ink) : [])]

  // 3. Names, with the lines cleared away behind them
  const { labels, markers, boxes } = placeLabels(map, fit, {
    layer: ink,
    styles: { poi: { size: landmarkSize, color: SEPIA } },
    kinds: showLabels ? undefined : [],
    // Nothing goes on the face. Towns and hamlets may go on the rest of the figure, but other names stay on the map.
    avoid: (p, { kind }) => portrait.onFace(p) || (kind !== 'place' && inFigure(p))
  })
  // Cut last, so that a sketched line cannot wander back onto a road
  const drawn = [...sketch(hatching), ...dots, ...sketch(edge)]
  const figureLines = keepClear ? cutOut(drawn, mapKeepOut(map, fit)) : drawn
  const lines = clipToRect([...base, ...figureLines], frame.x, frame.y, frame.width, frame.height)

  return {
    lines: [...clearBoxes(lines, boxes), ...markers, rect(frame.x, frame.y, frame.width, frame.height, { layer: ink })],
    labels: labels.map((label) => (inFigure(label) ? { ...label, color: INK.color } : label)),
    pens: [...pens, ...blues.map(({ pen }) => pen), INK]
  }
}

export const design = {
  name: 'nana-over-hereford',
  page: 'A3 portrait',
  // White paper, so the map colours stay clean
  paper: '#ffffff',
  // The map brings its own pens, one for each colour
  pens: [INK],
  params: {
    faceWidth: { value: 276, min: 150, max: 500, step: 5, about: 'Width of the portrait picture in mm, on A3' },
    faceX: { value: -5, min: -200, max: 200, step: 2, about: 'Move the portrait right (or left, below 0), in mm on A3' },
    faceY: { value: 22, min: -200, max: 200, step: 2, about: 'Move the portrait down (or up, below 0), in mm on A3' },
    gap: { value: 0.55, min: 0.5, max: 2, step: 0.05, about: 'Distance between hatch lines in mm' },
    stippling: { value: 1, min: 0, max: 1, step: 0.1, about: 'How much of the shading around the eyes, nose and lips is dots. 0 for hatching only' },
    hair: { value: 1, min: 0, max: 1.5, step: 0.1, about: 'How much crosshatching her hair gets. 0 leaves only the loose strands' },
    shirt: { value: 'blue', options: ['blue', 'black'], about: 'Three blue inks for her shirt with black in the dark folds, or black only' },
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different scatter of dots' },
    keepClear: { value: true, about: 'Keep every portrait line and dot off the roads and water' },
    mapColors: { value: 'strong', options: ['strong', 'original'], about: 'Strong inks, or the exact pale colours of the original style' },
    land: { value: 0.8, min: 0, max: 3, step: 0.1, about: 'Gap in mm between the lines that colour the land. 0 for bare paper' },
    greens: { value: false, about: 'Show woods and parks in green' },
    showThrough: { value: true, about: 'Let the map colours show through the portrait' },
    outline: { value: false, about: 'Draw one firm line around the figure' },
    labels: { value: true, about: 'Street and landmark names, as real text' },
    landmarkSize: { value: 1.4, min: 0.8, max: 2.5, step: 0.1, about: 'Size of churches, schools, cemeteries, parks and hills, compared with the original style' }
  },
  draw: (params, page) => compose(params, page)
}
