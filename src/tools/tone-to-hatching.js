import { BLACK, createPortrait, hatchPortrait, rect } from '../lib/index.js'
import pearl from '../assets/portraits/pearl.js'

export const design = {
  name: 'tone-to-hatching',
  page: 'A4 portrait',
  pens: [{ ...BLACK, name: 'Black 0.3', width: 0.3 }],
  params: {
    gap: { value: 0.8, min: 0.5, max: 3, step: 0.05, about: 'Distance between hatch lines in mm' },
    lightest: { value: 0.06, min: 0, max: 0.6, step: 0.02, about: 'Anything lighter than this stays blank, 0 to 1' },
    outline: { value: true, about: 'Draw the edge of the figure' },
    flip: { value: false, about: 'Mirror the portrait' }
  },
  draw: ({ gap, lightest, outline, flip }, page) => {
    const margin = 12
    const frame = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const width = Math.min(frame.width, (frame.height * pearl.width) / pearl.height)
    const x = (page.width - width) / 2
    const y = (page.height - (width * pearl.height) / pearl.width) / 2
    const portrait = createPortrait(pearl, { x, y, width, flip })
    // No map here, so the whole picture is one block
    const block = { rings: [rect(x, y, width, portrait.height).points] }
    return [
      ...hatchPortrait([block], portrait.tone, { frame, gap, lightest, streetTone: 1, edgeTone: 1, followStreets: false }),
      ...(outline ? portrait.outline() : [])
    ]
  }
}
