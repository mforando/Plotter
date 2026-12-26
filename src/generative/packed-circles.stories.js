import { storiesFor } from '../lib/viewer.js'
import { design } from './packed-circles.js'
import source from './packed-circles.js?raw'

/**
 * Throw a dart at the paper. Grow a circle from that spot until it touches something. If it is too small, throw it away. Repeat thousands of times.
 *
 * Big circles land early while there is room, and small ones fill in later. Nobody designs that mix of sizes. It falls out of the rule.
 *
 * The placing is done by `packCircles()`, which only returns positions. What goes in each circle is up to you, and *River stones* fills them with hatching.
 */
export default { title: 'Generative/Packed circles', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Outlines only, many sizes. */
export const Bubbles = { args: { ringGap: 20, largest: 18 } }
