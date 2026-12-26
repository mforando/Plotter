import { storiesFor } from '../lib/viewer.js'
import { design } from './ridgelines.js'
import source from './ridgelines.js?raw'

/**
 * Rows of noise stacked like a mountain range. Similar plots of signals from a pulsar became famous on the cover of Joy Division's *Unknown Pleasures*.
 *
 * It needs hidden line removal. Rows go from back to front, and each has an invisible filled skirt that hides whatever is behind it.
 *
 * Peaks are tall in the middle and flat at the sides, because the height is multiplied by a bell curve.
 */
export default { title: 'Generative/Ridgelines', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Low, wide hills. */
export const Calm = { args: { height: 25, size: 60 } }

/** Tall and narrow. */
export const Spiky = { args: { height: 110, size: 9 } }
