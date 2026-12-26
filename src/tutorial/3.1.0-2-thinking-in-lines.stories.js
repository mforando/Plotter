import { storiesFor } from '../lib/viewer.js'
import { design } from './3.1.0-2-thinking-in-lines.js'
import source from './3.1.0-2-thinking-in-lines.js?raw'

/**
 * Same drawing again, one step further. The tutorial gets here in three files:
 *
 * 1. Collect the points of each square in a list called `line` and print it. This file draws nothing.
 * 2. Build the SVG path from that list.
 * 3. Collect every `line` in a list called `allLines`.
 *
 * So a point is `{ x, y }`, a line is a list of points, and a design is a list of lines. Everything else in this project is built on that.
 *
 * [Watch lesson 3.1.0 on YouTube](https://www.youtube.com/watch?v=j7mBMcDFCgo)
 */
export default { title: 'Tutorial/3 Cleaning things up/3.1.0 (2) Thinking in lines', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}
