import { clipToRect, createPortrait, fitMap, hatchPortrait, mapBlocks } from '../lib/index.js'
import map from '../assets/maps/london-1895.js'
import pearl from '../assets/portraits/pearl.js'

export const design = {
  name: 'street-hatching',
  page: 'A3 portrait',
  paper: '#f6efdf',
  pens: [{ name: 'Portrait ink', color: '#23222b', width: 0.3 }],
  params: {
    gap: { value: 0.65, min: 0.5, max: 2, step: 0.05, about: 'Distance between hatch lines in mm' },
    streetTone: { value: 0.5, min: 0.3, max: 1, step: 0.02, about: 'How dark it must be before streets are inked over. 1 keeps them all open' },
    edgeTone: { value: 0.4, min: 0, max: 1, step: 0.05, about: 'How dark it must be before kerbs are drawn. 1 leaves them out' },
    followStreets: { value: true, about: 'Hatch each block along its own streets. Off uses one direction everywhere' }
  },
  draw: ({ gap, streetTone, edgeTone, followStreets }, page) => {
    const fit = fitMap(map, page)
    const { frame, scale } = fit
    const portrait = createPortrait(pearl, { x: frame.x - 92 * scale, y: frame.y - 36 * scale, width: 400 * scale })
    const lines = hatchPortrait(mapBlocks(map, fit), portrait.tone, { frame, gap, streetTone, edgeTone, followStreets })
    return clipToRect(lines, frame.x, frame.y, frame.width, frame.height)
  }
}
