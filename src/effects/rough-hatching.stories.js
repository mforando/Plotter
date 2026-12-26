import { storiesFor } from '../lib/viewer.js'
import { design } from './rough-hatching.js'
import source from './rough-hatching.js?raw'

/**
 * Six ways to fill a shape. Along the top: **hachure**, **cross-hatch** and **zigzag**. Below: **zigzag-line**, **dashed** and **dots**.
 *
 * `roughHatch(points, random, { style, gap, angle, roughness, double })` fills any closed shape.
 *
 * **Zigzag is the plotter's favourite.** Its lines join at the ends, so the pen runs back and forth and lifts far less often than with hachure.
 *
 * **Dashed and zigzag-line are slow.** Every small mark is a pen lift.
 *
 * For even spacing or a smooth range of greys, use *Effects / Hatching*.
 */
export default { title: 'Effects/Rough/2 Rough hatching', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Each line drawn once, in half the time. */
export const OneStroke = { args: { double: false } }

/** A tighter gap gives a darker fill. */
export const Dense = { args: { gap: 2, roughness: 0.7 } }
