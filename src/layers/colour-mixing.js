import { CYAN, MAGENTA, YELLOW, circle, hatch } from '../lib/index.js'

export const design = {
  name: 'colour-mixing',
  page: 'A3 landscape',
  // Lightest first, so dark ink never gets dragged into a pale pen tip
  pens: [YELLOW, CYAN, MAGENTA],
  params: {
    gap: { value: 1.2, min: 0.6, max: 5, step: 0.1, about: 'Hatch gap in mm. Tighter gives stronger colour' },
    radius: { value: 75, min: 30, max: 90, about: 'Size of each disc in mm' },
    spread: { value: 45, min: 0, max: 60, about: 'How far apart the discs sit, in mm' },
    outline: { value: false, about: 'Draw round each disc' }
  },
  draw: ({ gap, radius, spread, outline }, page) => {
    // A different angle for each pen stops the lines landing on top of each other
    const angles = [0, 60, 120]
    return angles.flatMap((angle, layer) => {
      const around = ((layer * 120 - 90) * Math.PI) / 180
      const disc = circle(
        page.width / 2 + Math.cos(around) * spread,
        page.height / 2 + Math.sin(around) * spread,
        radius,
        { layer }
      )
      return [...hatch(disc.points, { gap, angle, layer }), ...(outline ? [disc] : [])]
    })
  }
}
