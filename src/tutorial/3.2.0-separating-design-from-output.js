import { BLACK } from '../lib/index.js'

export const design = {
  name: 'separating-design-from-output',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 12, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 16, min: 1, max: 40, about: 'Number of rows' }
  },
  // Nothing in here mentions SVG, canvas or G-code. It only describes lines.
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown }, page) => {
    const designWidth = squaresAcross * squareSize + (squaresAcross - 1) * squareGap
    const designHeight = squaresDown * squareSize + (squaresDown - 1) * squareGap
    // Share the leftover space equally, which centres the design
    const sideMargin = (page.width - designWidth) / 2
    const topMargin = (page.height - designHeight) / 2

    const allLines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        // Written out in full: this is what makeLine() and square() build for you
        allLines.push({
          layer: 0,
          stroke: true,
          fill: false,
          points: [
            { x: x, y: y },
            { x: x + squareSize, y: y },
            { x: x + squareSize, y: y + squareSize },
            { x: x, y: y + squareSize },
            { x: x, y: y }
          ]
        })
      }
    }
    return allLines
  }
}
