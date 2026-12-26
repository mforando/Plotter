import { storiesFor } from '../lib/viewer.js'
import { design } from './broken-grid.js'
import source from './broken-grid.js?raw'

/**
 * A calm grid, disturbed by a red disc. Two pens on A3.
 *
 * **What it uses**
 *
 * - The grid from lesson 2.5
 * - The controlled disorder from *Tumbling squares*, except that distance from the disc decides how much
 * - *Wobble*, stronger near the middle
 * - *Hatching* for the disc, clipped so that it only shows between the squares
 *
 * **Plotting:** black, then red. The colours meet at the edges of the squares, so check your alignment with *Registration marks* first.
 */
export default { title: 'Compositions/Broken grid', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** No disorder at all, only the clipping. */
export const Still = { args: { chaos: 0 } }

/** Twice the disorder over a wider area. */
export const Storm = { args: { chaos: 2, radius: 120 } }
