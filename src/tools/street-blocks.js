import { BLACK, BLUE, blockAngle, fitMap, hatchRings, makeLine, mapBlocks } from '../lib/index.js'
import map from '../assets/maps/london-1895.js'

export const design = {
  name: 'street-blocks',
  page: 'A3 portrait',
  pens: [BLACK, BLUE],
  params: {
    gap: { value: 1.4, min: 0.6, max: 5, step: 0.1, about: 'Distance between hatch lines in mm' },
    outlines: { value: true, about: 'Draw the edge of each block' },
    turn: { value: 0, min: 0, max: 90, step: 5, about: 'Turn the hatching away from the street, in degrees' }
  },
  draw: ({ gap, outlines, turn }, page) => mapBlocks(map, fitMap(map, page)).flatMap(({ kind, rings }) => {
    const layer = kind === 'water' ? 1 : 0
    const hatching = hatchRings(rings, { gap, angle: blockAngle(rings[0]) + turn })
    return [
      ...hatching.map(({ from, to }) => makeLine([from, to], { layer })),
      ...(outlines ? rings.map((ring) => makeLine(ring, { layer })) : [])
    ]
  })
}
