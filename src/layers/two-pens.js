import { BLUE, RED, createRandom, square } from '../lib/index.js'

export const design = {
  name: 'two-pens',
  page: 'A3 portrait',
  // Position in this list = layer number
  pens: [BLUE, RED],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.25, min: 0, max: 1, step: 0.05, about: 'How many squares use the second pen, 0 to 1' },
    size: { value: 15, min: 5, max: 40, about: 'Side of each square in mm' },
    gap: { value: 5, min: 0, max: 20, about: 'Space between squares in mm' }
  },
  draw: ({ seed, chance, size, gap }, page) => {
    const random = createRandom(seed)
    const across = Math.floor((page.width - 40 + gap) / (size + gap))
    const down = Math.floor((page.height - 40 + gap) / (size + gap))
    const left = (page.width - across * (size + gap) + gap) / 2
    const top = (page.height - down * (size + gap) + gap) / 2
    const lines = []
    for (let row = 0; row < down; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const layer = random() < chance ? 1 : 0
        const x = left + column * (size + gap)
        const y = top + row * (size + gap)
        lines.push(square(x, y, size, { layer }))
        // The second pen also gets smaller squares inside
        for (let inset = 2; layer === 1 && inset < size / 2; inset += 2) {
          lines.push(square(x + inset, y + inset, size - inset * 2, { layer }))
        }
      }
    }
    return lines
  }
}
