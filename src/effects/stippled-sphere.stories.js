import { storiesFor } from '../lib/viewer.js'
import { design } from './stippled-sphere.js'
import source from './stippled-sphere.js?raw'

/**
 * A ball that looks round, made only of dots. Nothing outlines it.
 *
 * It uses `stipple()` with a function for the shade. For each spot, the function works out which way the ball's surface faces. Facing the light gives few dots, and facing away gives many.
 *
 * The shadow is a flattened circle that fades from its middle. Without it the ball would seem to float.
 *
 * **Try it:** move `light` from side to side. The shadow moves the opposite way.
 *
 * Any function of `x` and `y` works as a shade, so you could use noise for clouds, or distance from a line for a soft edge.
 */
export default { title: 'Effects/Stippled sphere', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Light from the right, with a harder edge. */
export const FromTheRight = { args: { light: 60, contrast: 2.6 } }

/** Fewer dots, for a quick test plot. */
export const Quick = { args: { gap: 2.2 } }
