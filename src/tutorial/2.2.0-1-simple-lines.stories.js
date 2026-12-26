import { storiesFor } from '../lib/viewer.js'
import { design } from './2.2.0-1-simple-lines.js'
import source from './2.2.0-1-simple-lines.js?raw'

/**
 * A `while` loop draws 119 horizontal lines, 2mm apart.
 *
 * Each time round, the loop draws a line at `y` and then moves `y` down by `step`. It stops once `y` passes 267, which leaves a 30mm margin at the bottom.
 *
 * If `y` never changed, the loop would never end and the page would freeze. If that happens to you, look for a missing `y = y + step`.
 *
 * **Try it:** set `step` close to your pen's width and the lines merge into solid ink.
 *
 * [Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)
 */
export default { title: 'Tutorial/2 Code vs script/2.2.0 (1) Simple lines', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** At 0.5mm most pens fill the gaps completely. It takes four times as long. */
export const Dense = { args: { step: 0.5 } }
