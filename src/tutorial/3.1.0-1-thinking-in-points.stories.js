import { storiesFor } from '../lib/viewer.js'
import { design } from './3.1.0-1-thinking-in-points.js'
import source from './3.1.0-1-thinking-in-points.js?raw'

/**
 * The drawing is the same as lesson 2.5. The change is in how the code thinks.
 *
 * Each corner becomes an object with an `x` and a `y`, called `p1` to `p4`. Named points are easier to move, rotate or bend than numbers buried in a string.
 *
 * [Watch lesson 3.1.0 on YouTube](https://www.youtube.com/watch?v=j7mBMcDFCgo)
 */
export default { title: 'Tutorial/3 Cleaning things up/3.1.0 (1) Thinking in points', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}
