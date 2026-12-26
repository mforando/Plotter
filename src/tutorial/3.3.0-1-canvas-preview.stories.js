import { storiesFor } from '../lib/viewer.js'
import { design } from './3.3.0-1-canvas-preview.js'
import source from './3.3.0-1-canvas-preview.js?raw'

/**
 * Until now you had to save a file and open it to see the drawing. This lesson adds a preview on the page, using the same list of lines.
 *
 * A canvas is measured in pixels, so every position is multiplied by a scale. The tutorial uses 10 pixels per mm.
 *
 * The preview you see here is this lesson's idea. It is `drawCanvas()`, and it also draws lines at the pen's real width.
 *
 * [Watch lesson 3.3.0 on YouTube](https://www.youtube.com/watch?v=Cf0bhtWWX90)
 */
export default { title: 'Tutorial/3 Cleaning things up/3.3.0 (1) Canvas preview', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}
