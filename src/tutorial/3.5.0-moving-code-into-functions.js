import { BLACK, addMargins, square } from '../lib/index.js'

// One function makes the design...
const makeDesign = ({ squareSize, squareGap, squaresAcross, squaresDown }, page) => {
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
  return lines
}

export const design = {
  name: 'moving-code-into-functions',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 8, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 10, min: 1, max: 40, about: 'Number of rows' },
    margin: { value: 30, min: 5, max: 70, about: 'Margin in mm' },
    addMargin: { value: false, about: 'Use the finished addMargins(). In the tutorial it is still a placeholder' }
  },
  // ...and the main function only says what happens, in order
  draw: ({ margin, addMargin, ...settings }, page) => {
    const lines = makeDesign(settings, page)
    return addMargin ? addMargins(page, lines, margin) : lines
  }
}
