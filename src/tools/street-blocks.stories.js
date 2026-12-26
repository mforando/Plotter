import { storiesFor } from '../lib/viewer.js'
import { design } from './street-blocks.js'
import source from './street-blocks.js?raw'

/**
 * The land left over between the roads. These blocks are what the portrait is drawn with.
 *
 * The map tool widens every road to its real drawn width, joins them all up and subtracts them from the page. What remains is a few hundred separate shapes. Water is kept apart, shown here in blue.
 *
 * `blockAngle()` finds which way most of a block's edge runs, and `hatchRings()` fills it in that direction. That is why each neighbourhood has its own grain.
 *
 * `hatchRings()` also copes with holes, such as a square inside a ring road.
 */
export default { title: 'Tools/2 Street blocks', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Hatching at right angles to the street. */
export const AcrossTheStreet = { args: { turn: 90 } }

/** Without outlines, streets show up as gaps. */
export const HatchingOnly = { args: { outlines: false, gap: 1 } }
