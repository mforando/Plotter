import { storiesFor } from '../lib/viewer.js'
import { design } from './broken-grid.js'
import source from './broken-grid.js?raw'

/**
 * A Pennsylvania Dutch quilt coming apart over a red barn star. One red thread still runs through the loose pieces, to a needle. Two pens on A3.
 *
 * The grid of tumbling squares is a classic of computer art, first drawn by Georg Nees in 1968. Here the squares are quilt blocks, so there is something to lose when they fall.
 *
 * **What to look for**
 *
 * - The blocks are traditional patterns: stars, hearts, tulips, log cabins, pinwheels and more, each with its own stitching
 * - The blocks furthest out are only loose at the seams. Near the star they turn, lift and fall over each other
 * - The border is *flying geese*, all heading the same way round
 *
 * **What it uses:** the controlled disorder of *Tumbling squares*, *Hatching* at different angles as the cloth, and *Overlapping* so each piece hides what is under it.
 *
 * **Plotting:** black, then red, about three hours. The red fills must meet the black seams, so check your alignment with *Registration marks* first.
 */
export default { title: 'Compositions/Broken grid', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** The quilt before anything happened to it. */
export const Whole = { args: { chaos: 0 } }

/** Only a few blocks have come loose. */
export const FirstTear = { args: { chaos: 0.6, radius: 45, seed: 12 } }

/** Twice the disorder over a wider area. */
export const Storm = { args: { chaos: 2, radius: 110 } }
