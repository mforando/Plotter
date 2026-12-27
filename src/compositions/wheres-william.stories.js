import { storiesFor } from '../lib/viewer.js'
import { design } from './wheres-william.js'
import source from './wheres-william.js?raw'

/**
 * A crowded beach, with more than 300 cartoon dogs. One of them is William. Can you find him?
 *
 * **Who to look for:** a black and white dog with wavy black ears, a white stripe between his eyes, freckles on his nose and legs, his tongue out and a **red collar**. He never wears a hat, sunglasses or clothes. Plenty of black and white dogs are there to fool you, but none of them has a red collar.
 *
 * Turn on `answer` to circle him. Change `seed` for a new crowd with William somewhere else, doing something else. His face and collar are always in full view.
 *
 * **When you have found him,** look for these:
 *
 * - a cat, in a very poor disguise
 * - an octopus who has borrowed four things, and a shark who has come to the party
 * - a whale, a message in a bottle, and pirates under a skull and bones
 * - two passengers in a balloon, a kite, and two clouds worth a second look
 * - a chest of treasure that any dog would want
 * - a volleyball net, a radio, a hot dog cart, and a kennel made of sand
 * - a dog who has dug too deep, and an artist's portrait of somebody you know
 *
 * **How it was made**
 *
 * - *Breeds and colours* come from 120 photos from the [Dog CEO API](https://dog.ceo/dog-api/). Each photo's breed sets the ears, coat, tail and size of a cartoon dog, and the photo itself sets the colours. William is drawn from his own photos, which never left this computer.
 * - *Cartoon dogs* are built from smooth shapes in nine poses, with a few expressions, hats, shirts and things to hold. `createToon` in `src/lib/cartoon.js` draws them.
 * - *Flat colour* is rows of strokes packed so close that they read as solid, joined back and forth so the pen seldom lifts. There is no crosshatching.
 * - *Sand* is rows of small ripples in yellow and orange, close enough to read as colour. The wet sand by the water is all orange, so the beach stands out from the sea.
 * - *Stacking:* everything is placed back to front. Lines hidden behind something nearer are cut away, so the pen never draws one dog over another.
 *
 * Set `style` to `traced` for the earlier version, with hatched dogs traced straight from their photos.
 *
 * **Plotting it:** 10 pens and about six hours on A3. The layers go from light to dark, with black last. Use 0.3 mm pens: thicker ones will fill in the smallest faces. The banner's words are real text, so convert them to single lines first, for example with Hershey Text in Inkscape.
 *
 * **Before you share it:** many of the Dog CEO photos come from the Stanford Dogs collection, which is meant for research and not for commercial use. Check before selling prints. The traced version of William is part of this studio, so sharing the site shares it too.
 *
 * **New dogs:** run `npm run dogs:photos`, `npm run dogs:cut`, then `npm run dogs:trace`. The dogs to use are listed in `tools/portraits/beach-dogs.json`. A breed that is new to the beach also needs a line in `src/lib/cartoon.js`.
 */
export default { title: 'Compositions/Where’s William', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** He is in here somewhere. */
export const Default = {}

/** Another day at the beach, with William in a new place. */
export const AnotherDay = { args: { seed: 3 } }

/** An easier one, with fewer and bigger dogs. */
export const Easier = { args: { seed: 5, dogs: 100, dogSize: 40 } }

/** Spoiler! The first beach again, with William circled. */
export const Answer = { args: { answer: true } }

/** The earlier style: dogs traced from their photos, with hatched fur. */
export const Traced = { args: { style: 'traced', dogs: 130, props: 0.22 } }
