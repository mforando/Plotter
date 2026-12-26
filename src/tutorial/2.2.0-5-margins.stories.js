import { storiesFor } from '../lib/viewer.js'
import { design } from './2.2.0-5-margins.js'
import source from './2.2.0-5-margins.js?raw'

/**
 * The same lines, but no fixed numbers. The start and end points are worked out from the page size and the margins.
 *
 * This matters because the design now fits any paper. Change `page` to A3 and it fills the space without editing the code.
 *
 * **Try it:** look for fixed numbers in your own sketches and ask whether each should depend on the page.
 *
 * [Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)
 */
export default { title: 'Tutorial/2 Code vs script/2.2.0 (5) Margins', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** The same code on a larger sheet. */
export const LargerPaper = { args: { page: 'A3 landscape' } }
