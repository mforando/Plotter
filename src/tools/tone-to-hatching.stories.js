import { storiesFor } from '../lib/viewer.js'
import { design } from './tone-to-hatching.js'
import source from './tone-to-hatching.js?raw'

/**
 * How a picture becomes crosshatching, before any map is involved.
 *
 * `npm run portrait` turns a picture into a tone map: one number for each spot, from 0 (blank) to 1 (darkest). Then `hatchPortrait()` builds up the tone in four passes, each at a new angle:
 *
 * 1. Along
 * 2. Across
 * 3. Diagonal
 * 4. The other diagonal
 *
 * Light areas get part of the first pass and dark areas get all four. Neighbouring lines stop at slightly different tones, so shading fades out and has no hard steps.
 *
 * The amount of ink follows from the pen width and the gap. Two passes do not look twice as dark as one, because some lines cross, and the sums allow for that.
 *
 * The picture is *Girl with a Pearl Earring* by Johannes Vermeer, about 1665, which is in the public domain.
 */
export default { title: 'Tools/3 Tone to hatching', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Wide gaps, closer to a sketch. */
export const Loose = { args: { gap: 1.6 } }

/** Only the darker half is drawn. */
export const HighContrast = { args: { lightest: 0.4 } }
