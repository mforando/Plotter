import { createRandom, roughLines } from '../lib/index.js'
import { compose, design as exact } from './nana-over-hereford.js'

export const design = {
  ...exact,
  name: 'nana-over-hereford-rough',
  params: {
    ...exact.params,
    // The lines are only 0.55mm apart, so a little goes a long way
    roughness: { value: 0.7, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    bowing: { value: 1.5, min: 0, max: 6, step: 0.5, about: 'How much the strokes bend in the middle' },
    double: { value: false, about: 'Go over each stroke twice. Darker, and takes far longer' }
  },
  draw: ({ roughness, bowing, double, ...params }, page) => {
    const random = createRandom(params.seed + 1000)
    // The same map, portrait and dots. Only the pen strokes are redrawn by hand.
    return compose(params, page, {
      sketch: (lines) => roughLines(lines, random, { roughness, bowing, double })
    })
  }
}
