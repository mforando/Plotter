import { storiesFor } from '../lib/viewer.js'
import { design } from './3.2.0-separating-design-from-output.js'
import source from './3.2.0-separating-design-from-output.js?raw'

/**
 * The most important lesson in the course. First make the design, a list of lines. Then, separately, turn it into a file.
 *
 * The tutorial does this in three files. Along the way each line gains some information about itself:
 *
 * - `layer`: which pen draws it
 * - `stroke`: whether the outline is drawn
 * - `fill`: whether it hides what is behind it
 * - `points`: where it goes
 *
 * Because the design knows nothing about SVG, the same lines can go to the screen, an SVG file or G-code.
 *
 * **A bug in the original:** the second and third files leave out the closing quote on `d="`, so the SVG they save is broken. Lesson 3.3 fixes it.
 *
 * [Watch lesson 3.2.0 on YouTube](https://www.youtube.com/watch?v=VVQxkuV1YfA)
 */
export default { title: 'Tutorial/3 Cleaning things up/3.2.0 Separating design from output', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}
