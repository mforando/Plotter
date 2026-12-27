import { storiesFor } from '../lib/viewer.js'
import { design } from './bailey-in-the-grass.js'
import source from './bailey-in-the-grass.js?raw'

/**
 * Bailey, upside down in the lawn, with her feet in the air and nowhere else to be.
 *
 * Tens of thousands of strokes each follow her fur or a blade of grass, as they run in the photo. From close up they are only marks. From across the room they are Bailey.
 *
 * **What to look for**
 *
 * - *The coat* is drawn with hair-fine pens, in long strokes that overlap and gather in locks. There is no line round her: she ends where the hairs end, and a few stick out over the grass. The dark ear, the freckles, the whorl on her neck and the patches on her back leg are where they were on her
 * - *White fur* is never quite empty. It has faint grey and blue hairs, and pink where her skin showed through
 * - *Her jacket* is plum in the sun and violet in the shade. The smooth cloth is short strokes that melt into one colour, and follow the gathers at her neck. The fuzzy fastening on her chest is dots and loose hairs. The flap and the edges are lines and stitches
 * - *Black* is saved for the darkest places: her mouth, inside the ear, under the arm, the middle of each patch, and the ground right under her
 * - *The lawn* is a heart, in short strokes of green and straw. It thins out to a few light blades at the edge, with her shadow whole inside it. It is greener here than on the day, when the grass was dry
 * - *Her shadow* follows the light in the photo: nearly black under her, and opening to greens and browns further out
 * - *The kick.* One foot is out of the heart, and torn blades of grass fly off it
 * - *The lettering* is grown from the same grass by `growLetters`. Every stroke of a letter is a blade that tapers to a point
 *
 * **How it was made.** `tools/ink-photo.js` keeps a map of the ink that is still missing: the photo, less every stroke so far. Each new stroke starts where a lot is missing, follows the direction of the photo there, and uses the pen that brings the drawing closest. Strokes that would not help are thrown away. The most important strokes come first, so `detail` can stop early. Her coat and jacket come from the full-size photo, so nothing about her is made up.
 *
 * **Plotting it:** twelve pens on A3, from light to dark. Her coat needs 0.15 mm pens, and the rest 0.25 mm. Umber and black are needed in both sizes. Use smooth paper, and plot a small patch first to see that the fine pens last. The colours sit side by side and mix in the eye, so line the pens up carefully: see *Registration marks*.
 *
 * **Adding colour by hand.** Tick *Hand-painted colour* to see watercolour over the ink. The plotter does not draw it, and it is not in the saved files. It is pale yellow and yellow-green in the lawn, soft green in the shadow, plum and violet in the jacket, and cool grey in the shaded fur. The sunlit fur stays bare. Paint only over waterproof ink that has dried: the Staedtler pens in the table are water-based and will run, so use the fade-resistant choices, and test every pen and paint on a spare piece of the same board first.
 *
 * **Making it again:** run `python tools/trace_bailey.py baileygrass.jpg` and `python tools/cut_bailey.py bailey/20200322_150202.jpg`, then `node tools/ink-photo.js`. `python tools/wash_bailey.py bailey/20200322_150202.jpg` mixes the watercolour. The photos stay on this computer, but the strokes drawn from them are part of the studio, so sharing the site shares them.
 */
export default { title: 'Compositions/Bailey in the grass', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** The first half of the strokes: a looser drawing, and a quicker plot. */
export const Sketch = { args: { detail: 0.5 } }

/** Only the most important strokes, where the drawing began. */
export const FirstMarks = { args: { detail: 0.2 } }
