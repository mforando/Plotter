import { storiesFor } from '../lib/viewer.js'
import { design } from './exact-or-rough.js'
import source from './exact-or-rough.js?raw'

/**
 * The same three shapes, drawn exactly on the left and roughly on the right.
 *
 * The rough versions use [rough.js](https://roughjs.com) by Preet Shihn, which draws the way a person sketches: lines bow, corners overshoot and strokes are doubled. The results are ordinary lines, so they work with clipping, layers and everything else here.
 *
 * | | Exact | Rough |
 * | --- | --- | --- |
 * | Suits | Patterns, optical effects, fine shading | Sketches, diagrams, loose and friendly pieces |
 * | Spacing | Always even | Uneven, and lines may touch |
 * | Edges | Clean | Overshoot by up to a millimetre or so |
 * | Several pens | Lines up precisely | Forgives small errors |
 * | Time | Shorter | About double, because of the second stroke |
 *
 * **You can mix them.** Exact hatching inside a rough outline looks careful but handmade. The other way round looks like a neat diagram coloured in by hand.
 *
 * | Exact effect | Rough version |
 * | --- | --- |
 * | `hatch()` | `roughHatch()` with six styles |
 * | `stipple()` | `roughHatch()` with `style: 'dots'` |
 * | `wobble()` | `roughLines()` |
 * | Any other effect | Pass its result to `roughLines()` |
 */
export default { title: 'Effects/Rough/1 Exact or rough', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** A steady hand, one stroke per line. */
export const Careful = { args: { roughness: 0.4, double: false } }

/** Barely holding together. */
export const Wild = { args: { roughness: 3.5 } }
