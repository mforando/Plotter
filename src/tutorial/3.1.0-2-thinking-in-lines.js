import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'thinking-in-lines',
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

    // This is where we store our design
    const allLines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        // A line is a list of points...
        const points = []
        points.push({ x: x, y: y })
        points.push({ x: x + squareSize, y: y })
        points.push({ x: x + squareSize, y: y + squareSize })
        points.push({ x: x, y: y + squareSize })
        points.push({ x: x, y: y })
        // ...and a design is a list of lines
        allLines.push(makeLine(points))
      }
    }
    return allLines
  }
}
