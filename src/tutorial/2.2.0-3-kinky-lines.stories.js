import { storiesFor } from '../lib/viewer.js'
import { design } from './2.2.0-3-kinky-lines.js'
import source from './2.2.0-3-kinky-lines.js?raw'

/**
 * Each line now has three points instead of two, and the middle one sits 2mm lower. One extra point turns flat stripes into a fold.
 *
 * The bend is at 90mm while the line runs from 60 to 150, so it is off-centre and looks like light falling on a creased sheet.
 *
 * **Try it:** move `kinkX`, or make `kinkDepth` negative to fold the other way.
 *
 * [Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)
 */
export default { title: 'Tutorial/2 Code vs script/2.2.0 (3) Kinky lines', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** A 25mm drop reads as a chevron. */
export const DeepFold = { args: { kinkX: 105, kinkDepth: 25 } }
