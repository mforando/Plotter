import { storiesFor } from '../lib/viewer.js'
import { design } from './1.5.1-calibration.js'
import source from './1.5.1-calibration.js?raw'

/**
 * Four small ticks, one in each corner of the paper. Plot this before anything else.
 *
 * If the ticks run exactly into the corners, the paper is straight and the plotter's idea of the page matches the real one. If not, you can see which way to move the paper.
 *
 * **How to use it**
 *
 * 1. Tape down a sheet and plot the file.
 * 2. If all four ticks are off by the same amount, slide the paper or change your start position.
 * 3. If only some are off, the paper is rotated. Straighten it.
 * 4. When it is right, mark the corners on the bed with tape. Next time, line the paper up with the tape.
 *
 * Ticks that touch the paper edge can catch the pen. The larger sizes are easier to see, and the page setting covers A5 to A3.
 *
 * [Watch lesson 1.5.1 on YouTube](https://www.youtube.com/watch?v=RkPKnUvx-64)
 */
export default { title: 'Tutorial/1 Groundwork/1.5.1 Calibration', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** The tutorial also supplies an A4 version. */
export const SmallerPaper = { args: { page: 'A4 portrait' } }

/** Easier to see from a distance. */
export const LargeTicks = { args: { size: 10 } }
