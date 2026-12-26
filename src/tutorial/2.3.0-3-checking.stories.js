import { storiesFor } from '../lib/viewer.js'
import { design } from './2.3.0-3-checking.js'
import source from './2.3.0-3-checking.js?raw'

/**
 * Several `if` statements compete for each line, and a flag called `haveWeNotDoneAnythingYet` makes sure only the first match draws.
 *
 * **A bug in the original:** the third and fourth checks both test `counter2 == 5`. The third always wins, so the fourth can never run. It looks as if the fourth was meant to test `counter1 == 3`.
 *
 * The default matches the tutorial exactly. Turn on `fixed` to see the pattern with that change.
 *
 * [Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)
 */
export default { title: 'Tutorial/2 Code vs script/2.3.0 (3) Checking', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** With the fourth check testing counter1 instead. */
export const Fixed = { args: { fixed: true } }
