import { storiesFor } from '../lib/viewer.js'
import { design } from './river-stones.js'
import source from './river-stones.js?raw'

/**
 * Looking straight down into a trout stream. Four pens on A3.
 *
 * **What to look for**
 *
 * - The water parts round each boulder and closes up behind it, because every line follows the same current
 * - There are seven kinds of stone: banded, layered, speckled, split by quartz, and more. All are lit from the same side
 * - Brook trout hold still, facing upstream, over their own shadows
 * - One stone has a fossil in it, and a dragonfly has landed on another
 *
 * **What it uses**
 *
 * - *Packed circles* to place the stones without touching
 * - A *flow field* for the water, bent by the stones
 * - *Contours* for the bands in the rock, *Hatching* for its shadow, and *Stippling* for the sand
 *
 * **Plotting:** blue, ochre, black, then red, a little under three hours. The sand is thousands of dots, so expect plenty of pen lifts.
 */
export default { title: 'Compositions/River stones', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** A wide shallow river, full of small stones. */
export const Shallows = { args: { river: 0.9, largest: 14, trout: 5, seed: 9 } }

/** A narrow stream between boulders. */
export const Boulders = { args: { river: 0.4, largest: 45, trout: 1, seed: 2 } }
