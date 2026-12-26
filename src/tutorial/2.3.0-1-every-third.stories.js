import { storiesFor } from '../lib/viewer.js'
import { design } from './2.3.0-1-every-third.js'
import source from './2.3.0-1-every-third.js?raw'

/**
 * An `if` statement makes every third line shorter.
 *
 * A counter goes 1, 2, 3 and back to 1. When it reaches 3, the line starts at 90mm instead of 60mm. A single repeating rule is enough for the eye to see a pattern.
 *
 * The tutorial compares with `==`. This version uses `===`, which also checks that both sides are the same type.
 *
 * [Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)
 */
export default { title: 'Tutorial/2 Code vs script/2.3.0 (1) Every third line', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}

/** A slower rhythm. */
export const EveryFifth = { args: { every: 5 } }
