import { storiesFor } from '../lib/viewer.js'
import { design } from './tumbling-squares.js'
import source from './tumbling-squares.js?raw'

/**
 * A neat grid that falls apart towards the bottom. It is a homage to Georg Nees, whose plotter drawing *Schotter* (gravel) from 1968 is one of the first famous pieces of computer art.
 *
 * The grid is lesson 2.5. The only new part is `disorder`, which goes from 0 at the top to 1 at the bottom and multiplies the random turn and shift of each square.
 *
 * **The idea to take away:** randomness is most interesting when something controls how much of it there is.
 */
export default { title: 'Generative/Tumbling squares', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Three times the disorder. */
export const Collapse = { args: { chaos: 3 } }

/** Smaller squares, more of them. */
export const FineGrain = { args: { size: 10, across: 24, down: 36 } }
