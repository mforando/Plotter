import { clearBoxes, drawMap, fitMap, placeLabels, rect } from '../lib/index.js'
import map from '../assets/maps/london-1895.js'

const FRAME = { name: 'Frame and markers', color: '#23222b', width: 0.3 }

export const design = {
  name: 'vintage-map',
  page: 'A3 portrait',
  paper: '#f6efdf',
  pens: [FRAME],
  params: {
    names: { value: 'everything', options: ['everything', 'landmarks', 'streets', 'none'], about: 'Which names to print' },
    nameSize: { value: 1, min: 0.6, max: 2, step: 0.1, about: 'Size of the names. Larger means fewer fit' },
    fills: { value: true, about: 'Hatch water and open land in their own colours' },
    buildings: { value: true, about: 'Outline buildings' }
  },
  draw: ({ names, nameSize, fills, buildings }, page) => {
    const fit = fitMap(map, page)
    const { lines, pens } = drawMap(map, fit, { fills, buildings })
    const layer = pens.length
    const { labels, markers, boxes } = placeLabels(map, fit, {
      size: nameSize,
      layer,
      kinds: { everything: undefined, landmarks: ['place', 'water', 'poi'], streets: ['road'], none: [] }[names]
    })
    const { x, y, width, height } = fit.frame
    return {
      lines: [...clearBoxes(lines, boxes), ...markers, rect(x, y, width, height, { layer })],
      labels,
      pens: [...pens, FRAME]
    }
  }
}
