import { storiesFor } from '../lib/viewer.js'
import { design } from './evening-ridges.js'
import source from './evening-ridges.js?raw'

/**
 * A farm valley in Berks County at dusk, drawn like an engraving, with a spaniel watching the sun go down. Four pens on A3.
 *
 * **What to look for**
 *
 * - The sky is one set of rings around the sun. They change from gold to rose to blue as they spread
 * - Geese fly south, the first stars are out, and there is smoke from the farmhouse chimney
 * - The barn has a hex star. The fields are ploughed in strips along the hills, as they are there
 * - Queen Anne's lace and seed heads stand in the grass at the front
 *
 * **What it uses**
 *
 * - *Contours* of a noise field for the sky and clouds
 * - *Hatching* that follows a tone, so ridges have a lit side and a dark side
 * - *Overlapping*, from the furthest ridge to the nearest blade of grass
 *
 * **Plotting:** ochre, red, blue, then indigo, about two and a half hours. The frame is on the last pen, so it covers any small error at the edges.
 */
export default { title: 'Compositions/Evening ridges', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** A larger sun, over lower hills. */
export const LowSun = { args: { sunSize: 42, height: 18, seed: 21 } }

/** More ridges, one behind another. */
export const ManyRanges = { args: { ranges: 8, height: 42, seed: 5 } }

/** The valley with nobody there to see it. */
export const Alone = { args: { dog: false, seed: 14 } }
