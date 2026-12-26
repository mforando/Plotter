import { storiesFor } from '../lib/viewer.js'
import { design } from './dashes.js'
import source from './dashes.js?raw'

/**
 * Breaks lines into dashes. The length is measured along the line, so dashes carry on evenly round corners and curves.
 *
 * SVG has its own dash setting, but plotter software may ignore it. Cutting the lines ourselves means the file contains the real dashes.
 *
 * **Every dash is a pen lift.** Lifts are slow, so a fine dash pattern can take longer than the solid lines would.
 *
 * For a hand-drawn version, see *Effects / Rough / 4 Rough dashes*.
 */
export default { title: 'Effects/Dashes', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Short dashes with wide gaps. */
export const Dots = { args: { on: 0.5, off: 3, growth: 0 } }
