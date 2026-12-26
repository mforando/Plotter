import { storiesFor } from '../lib/viewer.js'
import { design } from './2.4.0-1-random-lines.js'
import source from './2.4.0-1-random-lines.js?raw'

/**
 * `random()` gives a number from 0 up to 1. If it is below 0.75 the line is drawn, so about three quarters of them appear.
 *
 * **One change from the tutorial:** it uses `Math.random()`, which is different on every page load. A drawing you like is then gone for good. Here `createRandom(seed)` always gives the same numbers for the same seed, so write the seed on the back of the plot and you can make it again.
 *
 * The Node and Python versions of this lesson use a lower chance and longer lines. That is the second example below.
 *
 * [Watch lesson 2.4.0 on YouTube](https://www.youtube.com/watch?v=teqy3BJql8o)
 */
export default { title: 'Tutorial/2 Code vs script/2.4.0 (1) Random lines', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** The settings from the Node and Python versions. */
export const OneThird = { args: { chance: 0.333, left: 60 } }

/** Same rules, different numbers. */
export const AnotherSeed = { args: { seed: 42 } }
