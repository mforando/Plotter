import { storiesFor } from '../lib/viewer.js'
import { design } from './2.1.0-template.js'
import source from './2.1.0-template.js?raw'

/**
 * The first drawing made by code: three squares.
 *
 * The tutorial splits the SVG text into three parts. The `head` and `tail` never change, and the `body` holds the paths. Every later lesson only changes the body.
 *
 * In this project `createSVG()` writes the head and tail, so a design only describes its lines.
 *
 * The original lesson has the same template in p5.js, Processing, Node and Python. Those files are in `reference/drawing-machines-101`.
 *
 * [Watch lesson 2.1.0 on YouTube](https://www.youtube.com/watch?v=_rQPaB2O5kM)
 */
export default { title: 'Tutorial/2 Code vs script/2.1.0 Template', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings used in the tutorial. */
export const Default = {}
