import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'calibration',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    size: { value: 2, min: 1, max: 20, about: 'Length of each corner tick, in mm across and down' }
  },
  draw: ({ size }, { width, height }) => [
    makeLine([{ x: 0, y: 0 }, { x: size, y: size }]),
    makeLine([{ x: width, y: 0 }, { x: width - size, y: size }]),
    makeLine([{ x: width, y: height }, { x: width - size, y: height - size }]),
    makeLine([{ x: 0, y: height }, { x: size, y: height - size }])
  ]
}
