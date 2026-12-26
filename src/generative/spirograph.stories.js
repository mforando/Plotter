import { storiesFor } from '../lib/viewer.js'
import { design } from './spirograph.js'
import source from './spirograph.js?raw'

/**
 * A wheel rolls inside a ring with a pen through one of its holes. The maths is two circles added together.
 *
 * The pattern closes when the wheel has gone round enough times for the teeth to line up again. Numbers that share a large factor close quickly, and numbers that share none make dense lace.
 *
 * **Avoid patterns that keep crossing the middle.** Hundreds of wet lines through one spot will tear the paper. A smaller wheel leaves the centre open.
 *
 * **Check the time estimate.** Each copy is one very long line. The figure above the drawing shows how much ink that is.
 */
export default { title: 'Generative/Spirograph', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Closes after a few trips. */
export const Star = { args: { ring: 100, wheel: 60, copies: 8 } }

/** One line, much quicker. */
export const Single = { args: { copies: 1 } }
