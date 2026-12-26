import { storiesFor } from '../lib/viewer.js'
import { design } from './overlapping.js'
import source from './overlapping.js?raw'

/**
 * Makes shapes look solid. Give a shape `fill: true` and it hides everything drawn before it.
 *
 * This is lesson 2.6 put to work. The filling never reaches the paper. It only tells `removeHidden()` what to cut, so order matters: draw the back of the picture first.
 *
 * **Try it:** turn `solid` off to see how confusing the same discs are without it.
 *
 * For a hand-drawn version, see *Effects / Rough / 6 Rough overlapping*.
 */
export default { title: 'Effects/Overlapping', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** The same discs with nothing hidden. */
export const SeeThrough = { args: { solid: false } }
