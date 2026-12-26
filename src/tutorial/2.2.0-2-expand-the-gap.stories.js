import { storiesFor } from '../lib/viewer.js'
import { design } from './2.2.0-2-expand-the-gap.js'
import source from './2.2.0-2-expand-the-gap.js?raw'

/**
 * The same loop, with one extra line: `step` is multiplied by 1.02 every time round. The gaps start at 1mm and slowly open up.
 *
 * Multiplying gives a smooth acceleration. Adding a fixed amount instead would give an even, more mechanical spread.
 *
 * **Try it:** small changes to `growth` matter a lot, because they build up over the whole page.
 *
 * [Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)
 */
export default { title: 'Tutorial/2 Code vs script/2.2.0 (2) Expand the gap', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** Only a few lines before the gaps run away. */
export const FastGrowth = { args: { growth: 1.15 } }
