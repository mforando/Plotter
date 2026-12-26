import { storiesFor } from '../lib/viewer.js'
import { design } from './vintage-map.js'
import source from './vintage-map.js?raw'

/**
 * Central London in 1895, from OpenHistoricalMap. Everything on it existed that year.
 *
 * **Colours come from the original map style.** Each colour in it becomes one pen and one Inkscape layer. The layer is named after the style layers that used the colour, such as `roads_primary-case`.
 *
 * **Names are real text.** In the saved SVG each name is a `<text>` element, so you can search, edit or restyle it. They sit in a layer of their own, called *Labels (text)*.
 *
 * **A plotter cannot draw text directly.** Before plotting, work on a copy in Inkscape and use *Extensions > Text > Hershey Text* for single-line letters, or *Path > Object to Path* for outlined ones. G-code files leave the names out.
 *
 * Names are placed largest first, and one that would overlap another is skipped. Map lines stop short of each name so it stays readable.
 *
 * Pens cannot fill, so water and parks become light hatching in their own colour.
 *
 * To make a map of somewhere else, see *Map portrait pipeline*.
 */
export default { title: 'Tools/1 Vintage map', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Points of interest without street names. */
export const Landmarks = { args: { names: 'landmarks', nameSize: 1.3 } }

/** No names, fills or buildings. */
export const LinesOnly = { args: { names: 'none', fills: false, buildings: false } }
