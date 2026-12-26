import { storiesFor } from '../lib/viewer.js'
import { design } from './rough-bulge.js'
import source from './rough-bulge.js?raw'

/**
 * An exact effect with a rough finish. `bulge()` bends the grid, and `roughLines()` redraws the result by hand.
 *
 * Any effect can be finished this way: wrap its result in `roughLines()` as the last step. Clipping is the exception. Clip *after* roughening if you need a clean edge, or before it if you want lines to stray over.
 */
export default { title: 'Effects/Rough/7 Rough bulge', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Pulled in towards the middle. */
export const Pinch = { args: { amount: -0.6 } }
