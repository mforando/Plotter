import { storiesFor } from '../lib/viewer.js'
import { design } from './2.4.0-2-random-gaps.js'
import source from './2.4.0-2-random-gaps.js?raw'

/**
 * Every line is drawn, but the gap to the next one is random: up to 2mm, plus 0.5mm.
 *
 * The extra 0.5mm matters. Without it a gap could be almost zero, and the pen would go over the same spot until the paper tears.
 *
 * This is the Python example `sample_02_random_y.py`.
 *
 * [Watch lesson 2.4.0 on YouTube](https://www.youtube.com/watch?v=teqy3BJql8o)
 */
export default { title: 'Tutorial/2 Code vs script/2.4.0 (2) Random gaps', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** Larger gaps, more air. */
export const Loose = { args: { step: 8 } }
