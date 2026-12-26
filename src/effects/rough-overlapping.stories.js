import { storiesFor } from '../lib/viewer.js'
import { design } from './rough-overlapping.js'
import source from './rough-overlapping.js?raw'

/**
 * Sketched discs that still hide what is behind them.
 *
 * A rough outline is not closed, so it cannot hide anything itself. The trick is to add the exact shape with `fill: true` and `stroke: false`, and then draw the rough version on top. The exact shape does the hiding and never reaches the paper.
 *
 * Rough lines stray a little past the true edge, so small overlaps are part of the look.
 */
export default { title: 'Effects/Rough/6 Rough overlapping', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Nothing hidden, for a scribbled look. */
export const SeeThrough = { args: { solid: false } }
