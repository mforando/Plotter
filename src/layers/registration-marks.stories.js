import { storiesFor } from '../lib/viewer.js'
import { design } from './registration-marks.js'
import source from './registration-marks.js?raw'

/**
 * A test for how well your layers line up.
 *
 * All three pens draw the same crosshair in two corners. If they land on top of each other, the pens are lined up. If you see a double cross, measure the gap and move the pen or the paper by that much.
 *
 * The nested squares alternate between pens, so an error shows as uneven spacing.
 *
 * **If the layers do not line up,** the usual causes are a pen sitting at a different angle in its holder, paper that moved during the swap, or a tip with a different shape. Tape all four corners and use pens from the same range.
 */
export default { title: 'Layers/Registration marks', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}
