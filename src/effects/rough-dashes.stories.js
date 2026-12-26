import { storiesFor } from '../lib/viewer.js'
import { design } from './rough-dashes.js'
import source from './rough-dashes.js?raw'

/**
 * Dashes that look flicked on by hand.
 *
 * Two effects work one after the other here. `dash()` cuts the circles into even pieces, and `roughLines()` redraws each piece. The order matters: roughen first, and you would get tidy dashes along an untidy line.
 *
 * Double strokes are off, because two passes over a short dash just look heavy.
 */
export default { title: 'Effects/Rough/4 Rough dashes', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Short, unsteady marks. */
export const Scratches = { args: { on: 3, off: 4, roughness: 3 } }
