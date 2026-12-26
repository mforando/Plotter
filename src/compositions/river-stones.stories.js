import { storiesFor } from '../lib/viewer.js'
import { design } from './river-stones.js'
import source from './river-stones.js?raw'

/**
 * Stones in moving water, in three pens on A3.
 *
 * **What it uses**
 *
 * - *Wobble* on straight lines for the water, and on circles so the stones are not perfect
 * - *Packed circles* to place the stones without touching
 * - *Overlapping*, so the water stops at each stone
 * - *Hatching*, with a random angle and gap for each stone
 *
 * **Plotting:** blue, ochre, then black. Blue has many short lines where water meets stone, so expect plenty of pen lifts.
 */
export default { title: 'Compositions/River stones', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** Many small stones. */
export const Pebbles = { args: { stones: 4000, largest: 12 } }

/** A few large ones. */
export const Boulders = { args: { stones: 100, largest: 60 } }
