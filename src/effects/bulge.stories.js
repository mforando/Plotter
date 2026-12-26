import { storiesFor } from '../lib/viewer.js'
import { design } from './bulge.js'
import source from './bulge.js?raw'

/**
 * Swells everything around one spot, as if a ball were pushed up under the drawing. A negative `amount` pinches inwards instead.
 *
 * It works on any lines, and the effect fades to nothing at the edge of the radius, so it blends into its surroundings.
 *
 * For a hand-drawn version, see *Effects / Rough / 7 Rough bulge*.
 */
export default { title: 'Effects/Bulge', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Pulled in towards the middle. */
export const Pinch = { args: { amount: -0.6 } }
