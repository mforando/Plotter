import { storiesFor } from '../lib/viewer.js'
import { design } from './clipping.js'
import source from './clipping.js?raw'

/**
 * Cuts lines to a shape. `clipLines(lines, shape, 'inside')` keeps what is inside it, and `'outside'` keeps the rest.
 *
 * Here level lines fill the window and upright lines fill everything around it. There is no outline, yet the circle is obvious.
 *
 * Any closed list of points can be the shape.
 */
export default { title: 'Effects/Clipping', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Just the inside. */
export const WindowOnly = { args: { outside: false } }
