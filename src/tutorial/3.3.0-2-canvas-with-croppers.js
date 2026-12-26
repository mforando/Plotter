import { BLACK, addMargins, square } from '../lib/index.js'

export const design = {
  name: 'canvas-with-croppers',
  page: 'A4 portrait',
  // Squares are on layer 0 and croppers on layer 1, as in the original.
  // Both use the same pen.
  pens: [BLACK, BLACK],
  params: {
    squareSize: { value: 15, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 10, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 14, min: 1, max: 40, about: 'Number of rows' },
    margin: { value: 15, min: 5, max: 70, about: 'Crop margin in mm' }
  },
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown, margin }, page) => {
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
        lines.push(square(x, y, squareSize))
      }
    }
    return addMargins(page, lines, margin, { layer: 1 })
  }
}
