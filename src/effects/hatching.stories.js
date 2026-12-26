import { storiesFor } from '../lib/viewer.js'
import { design } from './hatching.js'
import source from './hatching.js?raw'

/**
 * Pens cannot draw grey. Hatching fakes it by filling a shape with parallel lines: the closer they are, the darker it looks.
 *
 * `hatch(points, { gap, angle, layer })` works on any closed shape, including ones with dents. Lines alternate direction to cut down travel.
 *
 * **Watch the gap.** Once it is below the pen width you get solid ink, a long plot and possibly torn paper. Each square here is 1.5 times denser than the last, so plot this page with a new pen and you have a shading chart for it.
 *
 * For a hand-drawn version, see *Effects / Rough / 2 Rough hatching*.
 */
export default { title: 'Effects/Hatching', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** No cross-hatching, level lines. */
export const Horizontal = { args: { angle: 0, cross: false } }
