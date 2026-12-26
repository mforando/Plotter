import { storiesFor } from '../lib/viewer.js'
import { design } from './2.3.0-4-back-and-forth.js'
import source from './2.3.0-4-back-and-forth.js?raw'

/**
 * Lines alternate direction: left to right, then right to left. The pen finishes each line next to the start of the next one, so it barely travels in the air.
 *
 * Turn on **Show travel** to see the pen-up moves in pink. In this project `optimise()` does the same job for any design.
 *
 * **A bug in the original:** when both counters line up, the code sets `index = 45` instead of `indent = 45`, so the indent stays at 30. Fixing the spelling would shrink that line to nothing, because 45mm from each end of a 90mm line meets in the middle. The `bothIndent` setting lets you explore up to 44.
 *
 * [Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)
 */
export default { title: 'Tutorial/2 Code vs script/2.3.0 (4) Back and forth', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** Close to what the original seems to intend. */
export const LongIndent = { args: { bothIndent: 40 } }
