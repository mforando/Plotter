import { storiesFor } from '../lib/viewer.js'
import { design } from './truchet-tiles.js'
import source from './truchet-tiles.js?raw'

/**
 * One tile, two ways round, chosen by a coin toss. Curves always meet at the tile edges, so long winding paths appear that nobody planned.
 *
 * Named after Sébastien Truchet, who studied tile patterns like this in 1704.
 *
 * The curves are drawn tile by tile, but `optimise()` joins ends that touch. The pen follows each long path in one go rather than lifting at every tile.
 */
export default { title: 'Generative/Truchet tiles', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** A coin that always lands the same way. */
export const OrderedRows = { args: { chance: 0 } }

/** One thin path per curve. */
export const SingleLine = { args: { bands: 1, size: 14 } }
