import { storiesFor } from '../lib/viewer.js'
import { design } from './2.6.0-hidden-line-removal.js'
import source from './2.6.0-hidden-line-removal.js?raw'

/**
 * The grid is bigger than the paper. Four filled blocks cover the edges and a frame goes on top, giving a clean margin.
 *
 * On screen the blocks hide the squares behind them. **A plotter would still draw those squares**, because a pen cannot be covered up. The lines have to be cut before plotting.
 *
 * The tutorial leaves that step to other software. Here `removeHidden()` does it: for every filled shape, it cuts away the parts of earlier lines that fall inside.
 *
 * **Try it:** switch **As plotted** off and on. The picture looks the same either way, and that is the point. The difference is that the file you save only contains the visible lines.
 *
 * [Watch lesson 2.6.0 on YouTube](https://www.youtube.com/watch?v=p6l03tN4OMo)
 */
export default { title: 'Tutorial/2 Code vs script/2.6.0 Hidden line removal', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** The same grid with more of it cut away. */
export const WideMargin = { args: { margin: 60 } }
