import { storiesFor } from '../lib/viewer.js'
import { design } from './perlin-line.js'
import source from './perlin-line.js?raw'

/**
 * The same line drawn three ways: with random heights, with noise, and with two noises added together.
 *
 * **Try it:** raise `scale` until the noise looks almost random. Then lower it to 0.01.
 */
export default { title: 'Generative/Perlin noise/Random or noise', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** A tiny step through the noise gives long, slow hills. */
export const Slow = { args: { scale: 0.015 } }
