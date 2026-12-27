import { storiesFor } from '../lib/viewer.js'
import { design } from './wheres-william-park.js'
import source from './wheres-william-park.js?raw'

/**
 * A lovely day in the park, and more than 250 dogs have all had the same idea at once. One of them is William. Can you find him?
 *
 * **Who to look for:** a black and white dog with wavy black ears, a white stripe between his eyes, freckles on his nose and legs, his tongue out and a **red collar**. He never wears a hat, sunglasses or clothes. Plenty of black and white dogs are there to fool you, but none of them has a red collar. And yes, he is busy too.
 *
 * Turn on `answer` to circle him. Change `seed` for a new crowd with William somewhere else. His face and collar are always in full view.
 *
 * **When you have found him,** look for these:
 *
 * - a dog who climbed a tree to do it
 * - one who brought a toilet and a newspaper, and one who found the portable kind
 * - a cat, the only one here with any manners
 * - a squirrel holding its nose, and a beetle having the best day of its life
 * - a picnic that is over, a sign that nobody has read, and a cloud worth a second look
 *
 * **How it was made**
 *
 * - *The dogs* are the cartoon dogs from the beach, with their breeds and colours from 120 photos from the [Dog CEO API](https://dog.ceo/dog-api/). They have three new poses, from the side, from the front and looking back, drawn by `createToon` in `src/lib/cartoon.js`.
 * - *The lawn* is rows of zigzags in two greens, in mown stripes that lean away from you. The rows and the dogs get smaller up the hill, for depth.
 * - *Trees and jokes* are in `src/lib/park.js`.
 * - *Stacking:* everything is placed back to front. Lines hidden behind something nearer are cut away, so the pen never draws one dog over another.
 * - *The lettering* is drawn with pen strokes, so the plotter writes it. There is no text to convert.
 *
 * **Plotting it:** 11 pens on A3, from light to dark, with black last. Use 0.3 mm pens: thicker ones will fill in the smallest faces. The time is shown above the drawing.
 *
 * **Before you share it:** many of the Dog CEO photos come from the Stanford Dogs collection, which is meant for research and not for commercial use. Check before selling prints.
 */
export default { title: 'Compositions/Where’s William in the park', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** He is in here somewhere. */
export const Default = {}

/** Another day, with William in a new place. */
export const AnotherDay = { args: { seed: 16 } }

/** An easier one, with fewer and bigger dogs. */
export const Easier = { args: { seed: 5, dogs: 90, dogSize: 46 } }

/** Spoiler! The first park again, with William circled. */
export const Answer = { args: { answer: true } }
