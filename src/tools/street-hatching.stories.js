import { storiesFor } from '../lib/viewer.js'
import { design } from './street-hatching.js'
import source from './street-hatching.js?raw'

/**
 * The same portrait and the same crosshatching, but each street block is hatched separately and in line with its own streets.
 *
 * There is no map in this picture. The streets appear because nothing is drawn on them.
 *
 * - **streetTone** sets when shading may run over the streets. The deepest shadows need it, or the face breaks up.
 * - **edgeTone** sets when kerbs are drawn. A street in shadow then becomes a brow line or a fold.
 * - **followStreets** is the setting to try. Turn it off and the city disappears.
 */
export default { title: 'Tools/4 Street hatching', parameters: { designSource: source }, ...storiesFor(design) }

/** The settings as designed. */
export const Default = {}

/** Every street stays clear. */
export const StreetsOpen = { args: { streetTone: 1 } }

/** The same blocks, all hatched one way. */
export const OneDirection = { args: { followStreets: false } }
