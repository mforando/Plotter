import { storiesFor } from '../lib/viewer.js'
import { design } from './rough-lines.js'
import source from './rough-lines.js?raw'

/**
 * Redraws lines as if by hand, getting less steady from left to right.
 *
 * `roughLines(lines, random, { roughness, bowing, double })` works on any lines, including a whole finished design.
 *
 * - **roughness** moves the ends and shifts each stroke.
 * - **bowing** bends the middle of straight lines.
 * - **double** goes over everything twice, slightly differently each time.
 *
 * **How this differs from wobble:** `wobble()` bends neighbouring lines together, like cloth. `roughLines()` treats every line separately, like someone drawing them one at a time.
 *
 * Curves are thinned to a point every 6mm first. Raise `spacing` for a looser curve, or lower it to keep more detail.
 */
export default { title: 'Effects/Rough/3 Rough lines', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Long, lazy bends. */
export const Bowed = { args: { bowing: 6, roughness: 2 } }

/** One pass per line. */
export const SingleStroke = { args: { double: false } }
