import { storiesFor } from '../lib/viewer.js'
import { design } from './smoothing.js'
import source from './smoothing.js?raw'

/**
 * Turns a zigzag into a curve by cutting off its corners again and again. This is Chaikin's algorithm.
 *
 * Each pass replaces every corner with two gentler ones and doubles the number of points. After three or four passes the result is smooth at pen size, and more only makes the file bigger.
 *
 * Use it whenever you have a few rough points and want a flowing line.
 */
export default { title: 'Effects/Smoothing', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** The zigzag before smoothing. */
export const Raw = { args: { times: 0 } }
