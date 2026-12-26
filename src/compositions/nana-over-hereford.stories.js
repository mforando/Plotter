import { storiesFor } from '../lib/viewer.js'
import { design } from './nana-over-hereford.js'
import source from './nana-over-hereford.js?raw'

/**
 * Nana, drawn over the place she was born: Hereford Township, Berks County, Pennsylvania.
 *
 * The map covers the whole township and its neighbours. Look for Huffs Church by her shoulder, Dale and Clayton on her collar, and Hereford itself beside her glasses. Her face is kept free of names.
 *
 * It is a study of the way [Ed Fairburn](https://mymodernmet.com/ed-fairburn-map-portraits-crosshatching) draws portraits on old maps. The shading between each pair of roads follows the line of those roads.
 *
 * Around her is what an old printed map would have: a border marked in degrees and minutes at their true places, and a title panel with a compass, a scale, barn stars and the tulips of Pennsylvania Dutch birth certificates.
 *
 * **The layers**
 *
 * 1. *Map*: one colour for all land, blue-green for water, brown for roads, orange and red for main roads, and purple dashes for township lines
 * 2. *Hatching and stippling*: the portrait. Her face and hair are in black ink, with crosshatching on her cheeks and neck. In her hair it curves along the locks, and crosses over them where they are darker. Dots shade around her eyes, nose, lips and chin, where hatching looks too coarse. The map's colours show through. No portrait line or dot touches a road, creek or pond, so the map runs unbroken through her
 * 3. *Shirt*: three blues, built up like a print. Light blue goes everywhere but the white stripes, denim covers the main cloth, navy crosses both in the darker cloth, and black strokes go over them in the dark stripes and folds
 * 4. *Pen strokes*: her glasses and the loose strands of her hair, traced from the photo because they are too fine and pale to hatch. So are the gaps between her teeth, the light in her eyes, her necklace and the button on her shirt
 * 5. *Labels*: towns, churches, cemeteries, creeks and roads, kept as real text. Landmarks are larger and in sepia brown.
 *
 * **About the map.** The roads and names are today's, drawn in a vintage style. The historical map used for London has almost nothing here yet. Houses, shops and driveways are left out.
 *
 * **Plotting it**
 *
 * - Expect several hours. Do the map first, then the blues from light to dark, and the black ink last.
 * - Use white paper. There are 11 pens, and the land colour takes the most ink of the map pens, so plot it first.
 * - The names need converting to paths first. See *Map portrait pipeline*.
 * - Use heavy paper. The shirt crosses the same spots many times.
 *
 * For a hand-drawn version, see *Nana over Hereford, rough*.
 *
 * **Try it:** move `faceX` and `faceY` in small steps to line up different roads with her features.
 *
 * Map data: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Map style: OpenHistoricalMap Historical, CC0.
 */
export default { title: 'Compositions/Nana over Hereford', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The settings as designed. */
export const Default = {}

/** The pale colours of the original map style. */
export const OriginalColors = { args: { mapColors: 'original', land: 0, greens: true } }

/** Black ink on white paper, with the map only around her. */
export const WhiteFigure = { args: { showThrough: false } }

/** The shirt in black, like the rest of the portrait. */
export const BlackShirt = { args: { shirt: 'black' } }

/** A tighter crop on her smile. */
export const Closer = { args: { faceWidth: 340, faceX: -38, faceY: -6 } }

/** The portrait and map alone, without the border and title. */
export const NoSurround = { args: { surround: false } }

/** Lines only, ready to plot. */
export const NoNames = { args: { labels: false } }
