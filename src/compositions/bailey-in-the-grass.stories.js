import { storiesFor } from '../lib/viewer.js'
import { design } from './bailey-in-the-grass.js'
import source from './bailey-in-the-grass.js?raw'

/**
 * Bailey, upside down in the lawn, with her feet in the air and nowhere else to be.
 *
 * Tens of thousands of short strokes each follow her fur or a blade of grass, as they run in the photo. From close up they are only marks. From across the room they are Bailey.
 *
 * **What to look for**
 *
 * - *The coat.* The dark ear, the freckled face, the ring of grey on the cheek and the patches on the back leg are where they are on her. Markings are drawn in brown, grey and black. Shade on white fur is blue, so the two are never confused
 * - *Her jacket* is made of other marks than she is: long lines that wrap round her and cross like a weave, dots where it shines, and a stitched edge
 * - *Black* is saved for the darkest places: inside the ear, under the arm, the middle of each patch, the deepest folds, and the ground right under her
 * - *Bare paper* is the sunlight. The brightest fur is not drawn at all; the grass around it gives it an edge
 * - *The lawn* is a heart. It thins out to a few light blades at the edge, with her shadow whole inside it. It is greener here than on the day, when the grass was dry
 * - *Her shadow* follows the light in the photo: nearly black under her, and opening to greens and browns further out
 * - *The lettering* is drawn with single pen strokes by `handwrite`, and no two letters are quite the same
 *
 * **How it was made.** `tools/ink-photo.js` keeps a map of the ink that is still missing: the photo, less every stroke so far. Each new stroke starts where a lot is missing, follows the direction of the photo there, and uses the pen that brings the drawing closest. Strokes that would not help are thrown away. The most important strokes come first, so `detail` can stop early. The jacket is the exception, with its own *Crosshatching* and *Stippling*.
 *
 * **Plotting it:** ten pens on A3, from light to dark, with black last. Use fine 0.25 mm pens and smooth paper. The colours sit side by side and mix in the eye, so line the pens up carefully: see *Registration marks*.
 *
 * **Making it again:** run `python tools/trace_bailey.py baileygrass.jpg`, then `node tools/ink-photo.js`. The photo stays on this computer, but the strokes drawn from it are part of the studio, so sharing the site shares them.
 */
export default { title: 'Compositions/Bailey in the grass', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** The first half of the strokes: a looser drawing, and a quicker plot. */
export const Sketch = { args: { detail: 0.5 } }

/** Only the most important strokes, where the drawing began. */
export const FirstMarks = { args: { detail: 0.2 } }
