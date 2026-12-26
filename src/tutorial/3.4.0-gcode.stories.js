import { storiesFor } from '../lib/viewer.js'
import { design } from './3.4.0-gcode.js'
import source from './3.4.0-gcode.js?raw'

/**
 * G-code is a list of instructions for a machine: go here, lower the pen, draw to there, lift. This lesson writes it from the same list of lines.
 *
 * **Do not send the tutorial's own G-code file to a UUNA TEK iDraw.** It was written for the author's machine, where Z8 is pen down and Z15 is pen up. On the iDraw's controller a bigger Z pushes the pen *down*, so both of those numbers mean "down" and the pen would drag across the page.
 *
 * The **Save G-code** button here uses a separate iDraw profile. Read *Your UUNA TEK A3* before using it.
 *
 * Two more things to know:
 *
 * - The tutorial flips Y, because its machine measures from the bottom of the page. The iDraw profile measures from the top left.
 * - The original ignores `fill`, so it would draw the croppers as boxes. `createGCODE()` refuses filled shapes instead.
 *
 * [Watch lesson 3.4.0 on YouTube](https://www.youtube.com/watch?v=3ke8haNqGdw)
 */
export default { title: 'Tutorial/3 Cleaning things up/3.4.0 G-code', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** The original gives a new pattern on every load. Here you pick one. */
export const AnotherSeed = { args: { seed: 12 } }
