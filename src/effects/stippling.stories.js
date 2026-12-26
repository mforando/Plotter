import { storiesFor } from '../lib/viewer.js'
import { design } from './stippling.js'
import source from './stippling.js?raw'

/**
 * Shading with dots. More dots look darker, fewer look lighter, and there are no lines to give the area a direction.
 *
 * `stipple(points, random, { gap, shade, dot, layer })` fills any closed shape. `shade` goes from 0 to 1. It can be one number, as in the five boxes, or a function that gives a different value at each spot, as in the fade below them.
 *
 * Dots land at random but never too close together. Pure chance would leave clumps and holes, and a grid would show rows.
 *
 * **Every dot is a pen lift, so stippling is slow.** Halving `gap` means about four times as many dots. Check the time estimate, and try a small area first.
 *
 * **Look after your pen.** Thousands of taps can flatten a fine fibre tip. Use the lightest pressure that still leaves a mark, and lower the pen slowly.
 *
 * For a hand-drawn version, see *Effects / Rough / 5 Rough stippling*.
 */
export default { title: 'Effects/Stippling', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Dots above 0.5mm are drawn as small circles. */
export const Bubbles = { args: { dot: 1.8, gap: 2.6 } }

/** Without outlines, the dots alone show the edges. */
export const NoOutline = { args: { outline: false } }
