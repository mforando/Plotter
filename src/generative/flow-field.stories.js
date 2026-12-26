import { storiesFor } from '../lib/viewer.js'
import { design } from './flow-field.js'
import source from './flow-field.js?raw'

/**
 * Imagine an arrow at every spot on the paper, with noise deciding which way each one points. Drop a pen anywhere and follow the arrows.
 *
 * Each line stops when it gets too close to another one. That keeps the spacing even and means the pen never soaks one spot, which makes this a good first long plot.
 *
 * **Try it:** `size` changes the character completely. Small values curl, large ones sweep.
 */
export default { title: 'Generative/Flow field', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Small swirls and short lines. */
export const TightCurls = { args: { size: 50, longest: 60 } }

/** Dense and slow to plot. */
export const Fur = { args: { gap: 1.2, longest: 40 } }
