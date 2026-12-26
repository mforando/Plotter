import { storiesFor } from '../lib/viewer.js'
import { design } from './nana-over-hereford-rough.js'
import source from './nana-over-hereford-rough.js?raw'

/**
 * *Nana over Hereford*, sketched by hand.
 *
 * The map, names, dots and shading are the same as in the exact version. Here [rough.js](https://roughjs.com) redraws every crosshatching stroke, along with her hair and glasses. Strokes bend slightly, drift closer or further apart and miss their ends a little, as they would with a pen in the hand.
 *
 * **What changes**
 *
 * - The spacing is the same, so no detail is lost. Only their steadiness changes.
 * - The map stays exact, which makes the sketch stand out against it.
 *
 * Strokes are cut after they are roughened, so none of them stray onto a road or water.
 *
 * Raise `roughness` in small steps. Above about 1, strokes begin to tangle and fine detail goes. A wider `gap` gives them more room.
 *
 * **How it works:** `compose()` in the exact version draws everything, and passes its pen strokes through `roughLines()` on the way. The full drawing code is on the *Nana over Hereford* page.
 *
 * **Plotting it:** it takes about as long as the exact version. Leave `double` off: going over each stroke twice fills in the shadows and adds hours.
 *
 * Map data: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Map style: OpenHistoricalMap Historical, CC0.
 */
export default { title: 'Compositions/Nana over Hereford, rough', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** A looser sketch, with fewer and shakier strokes. */
export const Looser = { args: { roughness: 1.6, bowing: 2, gap: 0.85 } }

/** Black ink on white paper, with the map only around her. */
export const WhiteFigure = { args: { showThrough: false } }
