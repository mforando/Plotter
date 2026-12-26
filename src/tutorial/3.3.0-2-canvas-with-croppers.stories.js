import { storiesFor } from '../lib/viewer.js'
import { design } from './3.3.0-2-canvas-with-croppers.js'
import source from './3.3.0-2-canvas-with-croppers.js?raw'

/**
 * The margin from lesson 2.6 returns, now as ordinary lines with `fill: true` and `stroke: false`. The canvas and the SVG both read those two values and need no special cases.
 *
 * The croppers are on layer 1 and the squares on layer 0. The tutorial does not use layers any further than this. The **Layers** section picks up from here.
 *
 * [Watch lesson 3.3.0 on YouTube](https://www.youtube.com/watch?v=Cf0bhtWWX90)
 */
export default { title: 'Tutorial/3 Cleaning things up/3.3.0 (2) Canvas with croppers', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** A wider margin slices through the squares. */
export const CutThrough = { args: { margin: 28 } }
