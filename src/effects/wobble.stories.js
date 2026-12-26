import { storiesFor } from '../lib/viewer.js'
import { design } from './wobble.js'
import source from './wobble.js?raw'

/**
 * Straight lines pushed around by noise.
 *
 * Random numbers would shake every point separately and look like static. Noise changes gradually from place to place, so neighbouring lines bend together, like cloth or water.
 *
 * `wobble(lines, noise, { amount, size })` first adds a point every millimetre, because a line with only two points has nothing to bend.
 *
 * For a hand-drawn version, see *Effects / Rough / 3 Rough lines*.
 */
export default { title: 'Effects/Wobble', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Small bends look hand-drawn. */
export const Nervous = { args: { amount: 2, size: 6 } }

/** Large, slow bends. */
export const Swell = { args: { amount: 25, size: 110 } }
