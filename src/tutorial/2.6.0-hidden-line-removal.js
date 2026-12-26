import { BLACK, addMargins, square } from '../lib/index.js'

export const design = {
  name: 'hidden-line-removal',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 20, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 20, min: 1, max: 40, about: 'Number of rows' },
    margin: { value: 25, min: 5, max: 70, about: 'Everything outside this margin is hidden, in mm' }
  },
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown, margin }, page) => {
    const designWidth = squaresAcross * squareSize + (squaresAcross - 1) * squareGap
    const designHeight = squaresDown * squareSize + (squaresDown - 1) * squareGap
    // Share the leftover space equally, which centres the design
    const sideMargin = (page.width - designWidth) / 2
    const topMargin = (page.height - designHeight) / 2

    // This grid is deliberately bigger than the paper
    const lines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        lines.push(square(x, y, squareSize))
      }
    }

    // Four filled blocks cover the edges, then the frame goes on top
    return addMargins(page, lines, margin)
  }
}
