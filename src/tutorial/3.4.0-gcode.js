import { BLACK, createRandom, square } from '../lib/index.js'

export const design = {
  name: 'gcode',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.66, min: 0, max: 1, step: 0.01, about: 'How likely each square is to be drawn, 0 to 1' },
    squareSize: { value: 15, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 8, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 12, min: 1, max: 40, about: 'Number of rows' }
  },
  draw: ({ seed, chance, squareSize, squareGap, squaresAcross, squaresDown }, page) => {
    const random = createRandom(seed)
    const designWidth = squaresAcross * squareSize + (squaresAcross - 1) * squareGap
    const designHeight = squaresDown * squareSize + (squaresDown - 1) * squareGap
    // Share the leftover space equally, which centres the design
    const sideMargin = (page.width - designWidth) / 2
    const topMargin = (page.height - designHeight) / 2

    const lines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        if (random() < chance) lines.push(square(x, y, squareSize))
      }
    }
    return lines
  }
}
