import { storiesFor } from '../lib/viewer.js'
import { design } from './2.3.0-2-three-and-five.js'
import source from './2.3.0-2-three-and-five.js?raw'

/**
 * Two counters run side by side. Every 3rd line loses its left end and every 5th line loses its right end.
 *
 * Because 3 and 5 share no common factor, the whole pattern only repeats every 15 lines. Two simple rules give something that looks far less regular than either one.
 *
 * **Try it:** 4 and 6 repeat after 12 lines, while 5 and 7 take 35.
 *
 * [Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)
 */
export default { title: 'Tutorial/2 Code vs script/2.3.0 (2) Three and five', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** Takes 35 lines to repeat. */
export const FiveAndSeven = { args: { first: 5, second: 7 } }
