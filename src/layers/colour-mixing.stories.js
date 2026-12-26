import { storiesFor } from '../lib/viewer.js'
import { design } from './colour-mixing.js'
import source from './colour-mixing.js?raw'

/**
 * Three pens, seven colours. Where hatched discs overlap, the eye blends the thin lines into new colours: yellow and cyan make green, cyan and magenta make blue.
 *
 * Each pen hatches at its own angle, 60 degrees apart. With the same angle, lines would land on top of each other in some places and beside each other in others, which gives muddy stripes.
 *
 * **Pen order matters.** Go from light to dark, and let each layer dry. A yellow tip that crosses wet magenta stays dirty.
 *
 * The colours on screen are only a guess. Plot a small one to see what your inks do.
 */
export default { title: 'Layers/Colour mixing', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Stronger colour, about twice the ink. */
export const Fine = { args: { gap: 0.6 } }

/** Loose enough to see each line. */
export const Open = { args: { gap: 3, outline: true } }
