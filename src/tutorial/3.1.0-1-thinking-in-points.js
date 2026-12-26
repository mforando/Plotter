import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'thinking-in-points',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 12, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 16, min: 1, max: 40, about: 'Number of rows' }
  },
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown }, page) => {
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
        // Name the corners first, then join them up
        const p1 = { x: x, y: y }
        const p2 = { x: x + squareSize, y: y }
        const p3 = { x: x + squareSize, y: y + squareSize }
        const p4 = { x: x, y: y + squareSize }
        lines.push(makeLine([p1, p2, p3, p4, p1]))
      }
    }
    return lines
  }
}
