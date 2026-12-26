import { storiesFor } from '../lib/viewer.js'
import { design } from './1.5.0-nine-squares.js'
import source from './1.5.0-nine-squares.js?raw'

/**
 * Nine 30mm squares on A4, written by hand as an SVG file. It shows how an SVG describes a drawing.
 *
 * Two attributes make an SVG safe to plot:
 *
 * - `width="210mm" height="297mm"` gives the real paper size.
 * - `viewBox="0 0 210 297"` makes one unit equal one millimetre.
 *
 * With both in place, `M 30,30 60,30` means "put the pen down 30mm in and 30mm down, then draw a 30mm line to the right". Y grows down the page.
 *
 * Each square needs five points, because the pen has to return to where it started.
 *
 * **Try it:** save the SVG and open it in a text editor. Then plot it and measure a square with a ruler.
 *
 * [Watch lesson 1.5.0 on YouTube](https://www.youtube.com/watch?v=rRkd4wMt_Ew)
 */
export default { title: 'Tutorial/1 Groundwork/1.5.0 Nine squares', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}
