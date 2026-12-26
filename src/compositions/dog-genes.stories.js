import { storiesFor } from '../lib/viewer.js'
import { design } from './dog-genes.js'
import source from './dog-genes.js?raw'

/**
 * Which dog breeds have been mixed together? The [full chart](https://mforando.github.io/DogGenes/tree/?step=full-chart) from the [DogGenes](https://github.com/mforando/DogGenes) website, redrawn for pens.
 *
 * **How to read it**
 *
 * - Each block is a breed, 168 in all. The band outside it is its family.
 * - Each ribbon joins two breeds of different families that share long stretches of DNA. A wider ribbon means more shared DNA, though ribbons are squeezed where a busy breed runs out of room.
 * - A ribbon takes the colour of whichever of its two breeds has more ribbons.
 * - The dogs around the edge are the same breeds in the same order, each in the colour of its family. The wolf is at the top, just as in the ring.
 * - In three corners are the best connected breeds, each built from the breeds it shares DNA with. Every stripe is one partner, in the colour of its family, and a deeper stripe means more shared DNA.
 * - The grey lines are the family tree. Forks nearer the centre are older.
 *
 * **How it was made plottable**
 *
 * - *Ribbons* are bundles of strokes that follow the curve, not filled shapes. Ribbons narrow in the middle, so strokes drop out there and the paper does not get soaked.
 * - *Blocks and bands* are each one stroke, back and forth, so the pen rarely lifts.
 * - *Dogs* are outlined, then filled with one stroke, back and forth, where their shape allows. Each is drawn with its family's pen, so they add no pens.
 * - *Overlaps* mix on the paper, as the website's see-through ribbons do on screen.
 *
 * **Plotting it:** the website's colours need 26 pens. Set `colors` to `fewer pens` for 14. The layers are already in order: the tree first, then one family at a time. Names are real text, so convert them to single lines before plotting, for example with Hershey Text in Inkscape.
 *
 * **Data:** Parker et al. (2017), [*Genomic Analyses Reveal the Influence of Geographic Origin, Migration, and Hybridization on Modern Dog Breed Development*](https://doi.org/10.1016/j.celrep.2017.03.079), CC BY 4.0. Give this credit if you share the drawing. `npm run dog-genes` downloads the data again from the website's repository.
 *
 * **Dogs:** the [LilPuppies](https://mforando.github.io/LilPuppies/) font. It has no dog for the Puli, Mastino Abruzzese or Levriero Meridionale, so they get a paw print. Its dogs are traced from photos, some of which need a credit too: see the [table in its README](https://github.com/mforando/LilPuppies#breeds). `npm run puppies` makes the outlines again from the font.
 */
export default { title: 'Compositions/Dog genes', parameters: { designSource: source }, ...storiesFor(design, { penTable: true }) }

/** The whole chart, in the website's colours. */
export const Default = {}

/** The same chart with 14 pens. Similar families share one, but never side by side. */
export const FewerPens = { args: { colors: 'fewer pens' } }

/** One family's ribbons. With fewer to fit in, they spread out to their true widths. */
export const Terriers = { args: { family: 'Terrier' } }

/** Only the chart, as large as the paper allows. */
export const NoDogs = { args: { puppies: false, corners: false } }

/** Ribbons only, without the family tree, dogs or names. */
export const NoNames = { args: { tree: false, puppies: false, corners: false, labels: false } }
