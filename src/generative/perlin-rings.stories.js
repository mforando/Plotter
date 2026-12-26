import { storiesFor } from '../lib/viewer.js'
import { design } from './perlin-rings.js'
import source from './perlin-rings.js?raw'

/**
 * Circles inside circles, all bent by the same noise until they look like tree rings.
 *
 * Based on the idea in [How to Create Emergent Complexity](https://penplotter.art/p/algorithmic-art-tutorial-emergent-complexity) from Ink & Algorithms. **Perlin noise / Explained** goes through it step by step.
 */
export default { title: 'Generative/Perlin noise/Rings', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** No noise at all: where every one of these drawings starts. */
export const PlainCircles = { args: { wobble: 0 } }

/** More bumps, with a second, finer noise on top. */
export const RoughBark = { args: { loop: 2, detail: 0.16, wobble: 0.35 } }

/** Calm in the middle, wild at the edge. */
export const WildEdges = { args: { outward: 1, loop: 2.4, wobble: 0.4 } }

/** Each ring turns a little further than the last. */
export const Twisted = { args: { twist: 1.5, loop: 1.4 } }

/** Seven points in each ring, turned as they grow. */
export const FewPoints = { args: { points: 7, twist: 1, wobble: 0.3 } }

/** Each ring looks at a very different sheet of noise, so they tangle. */
export const Tangled = { args: { drift: 0.3, rings: 40, wobble: 0.35 } }
