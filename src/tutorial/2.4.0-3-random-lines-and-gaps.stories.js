import { storiesFor } from '../lib/viewer.js'
import { design } from './2.4.0-3-random-lines-and-gaps.js'
import source from './2.4.0-3-random-lines-and-gaps.js?raw'

/**
 * Both ideas together. The gap is random, and each line has only a one in three chance of being drawn.
 *
 * Two layers of randomness give clusters and empty stretches, a bit like a barcode or rock strata.
 *
 * This is the Python example `sample_03_simple+random_y.py`.
 *
 * [Watch lesson 2.4.0 on YouTube](https://www.youtube.com/watch?v=teqy3BJql8o)
 */
export default { title: 'Tutorial/2 Code vs script/2.4.0 (3) Random lines and gaps', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** Most lines survive. */
export const Crowded = { args: { chance: 0.8 } }
