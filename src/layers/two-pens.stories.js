import { storiesFor } from '../lib/viewer.js'
import { design } from './two-pens.js'
import source from './two-pens.js?raw'

/**
 * A layer is everything drawn with one pen. Each line has a `layer` number, and that number picks a pen from the design's `pens` list.
 *
 * The saved SVG has one Inkscape layer per pen, named `1 - Blue 0.4` and `2 - Red 0.4`.
 *
 * **To plot it**
 *
 * 1. Fit the first pen and plot layer 1.
 * 2. Swap the pen. Do not move the paper.
 * 3. Set the new pen to the same height, then plot layer 2.
 *
 * This starts from the grid in lesson 2.5, with a random choice of pen.
 */
export default { title: 'Layers/Two pens', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Half and half. */
export const EvenSplit = { args: { chance: 0.5 } }
