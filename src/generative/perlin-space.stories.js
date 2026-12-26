import { storiesFor } from '../lib/viewer.js'
import { design } from './perlin-space.js'
import source from './perlin-space.js?raw'

/**
 * A map of the noise with a loop drawn on it, and the ring that loop makes.
 *
 * Big dots are high values. Where the red loop crosses big dots, the ring bulges out. Where it crosses small ones, the ring dips in.
 *
 * **Try it:** move `slice` slowly. The map changes a little at a time, and so does the ring.
 */
export default { title: 'Generative/Perlin noise/Noise space', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** A small loop crosses few hills, so the ring hardly changes shape. */
export const SmallLoop = { args: { loop: 0.4 } }

/** A big loop gives a ring with many bumps. */
export const BigLoop = { args: { loop: 3.4 } }
