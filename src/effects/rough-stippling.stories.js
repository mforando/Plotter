import { storiesFor } from '../lib/viewer.js'
import { design } from './rough-stippling.js'
import source from './rough-stippling.js?raw'

/**
 * Dots set out in loose rows, each nudged out of place.
 *
 * Compare it with *Effects / Stippling*. There, dots keep a minimum distance and never line up. Here you can still sense the rows, which looks more like a printed texture or a pattern drawn by a patient person.
 *
 * This version fills a shape with one even tone. For a fade or a shaded ball, use the exact `stipple()`, which can change tone from spot to spot.
 *
 * rough.js places its dots with a random number that ignores the seed. `roughHatch()` works round that, so the same seed always gives the same dots.
 */
export default { title: 'Effects/Rough/5 Rough stippling', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Dots large enough to be drawn as little circles. */
export const Loops = { args: { dot: 2, gap: 3.6 } }
