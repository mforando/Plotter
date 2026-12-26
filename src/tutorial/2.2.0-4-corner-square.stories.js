import { storiesFor } from '../lib/viewer.js'
import { design } from './2.2.0-4-corner-square.js'
import source from './2.2.0-4-corner-square.js?raw'

/**
 * A 60mm square of lines pushed tight into the top right corner.
 *
 * This one is a test of position. If the page size or origin is wrong, a shape in the middle can still look fine, but a shape in the corner will be cut off or in the wrong place.
 *
 * It draws right on the paper's edge, so check your calibration first.
 *
 * [Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)
 */
export default { title: 'Tutorial/2 Code vs script/2.2.0 (4) Corner square', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}
