import { storiesFor } from '../lib/viewer.js'
import { design } from './evening-ridges.js'
import source from './evening-ridges.js?raw'

/**
 * Mountains under a low sun, in three pens on A3.
 *
 * **What it uses**
 *
 * - *Expand the gap* (lesson 2.2) for the sun, whose lines close up towards the horizon
 * - Noise for the ridges, with a large slow wave and a small fast one added together
 * - *Overlapping*, so each range hides the one behind
 * - *Clipping* to keep everything inside the frame
 *
 * **Plotting:** ochre, red, then blue. The frame is on the last pen, so it covers any small error at the edges.
 */
export default { title: 'Compositions/Evening ridges', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** A larger sun and flatter land. */
export const LowSun = { args: { sunSize: 95, height: 28, seed: 21 } }

/** More layers of distance. */
export const ManyRanges = { args: { ranges: 12, height: 35 } }
