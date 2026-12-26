import { storiesFor } from '../lib/viewer.js'
import { design } from './2.5.0-more-squares.js'
import source from './2.5.0-more-squares.js?raw'

/**
 * One loop inside another makes a grid of 12 by 16 squares.
 *
 * The outer loop works out `y` for each row. The inner loop works out `x` for each square in it.
 *
 * To centre the grid, add up its full size, subtract that from the page and halve what is left. There is one fewer gap than there are squares, which is why the sum uses `squaresAcross - 1`.
 *
 * [Watch lesson 2.5.0 on YouTube](https://www.youtube.com/watch?v=vzUsfInp-Mc)
 */
export default { title: 'Tutorial/2 Code vs script/2.5.0 More squares', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** Larger squares, small gaps. */
export const Tight = { args: { squareSize: 14, squareGap: 1 } }
