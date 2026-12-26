import { storiesFor } from '../lib/viewer.js'
import { design } from './3.5.0-moving-code-into-functions.js'
import source from './3.5.0-moving-code-into-functions.js?raw'

/**
 * The last lesson tidies up. Saving, previewing and exporting move to `tools.js`, and the page gets boxes to type settings into. What remains is one function that makes the design.
 *
 * This whole project is that idea carried on. `src/lib` is the `tools.js`, and the settings panel in Storybook replaces the input boxes.
 *
 * **Unfinished in the original:** `addMargins()` just returns what it was given, and the Update button does not call it. Turn on `addMargin` to use the working version from this project.
 *
 * [Watch lesson 3.5.0 on YouTube](https://www.youtube.com/watch?v=gNqaIGaOCyw)
 */
export default { title: 'Tutorial/3 Cleaning things up/3.5.0 Moving code into functions', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** addMargins() doing its job. */
export const WithMargins = { args: { addMargin: true, squaresAcross: 14, squaresDown: 20 } }
