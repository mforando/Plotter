import { BLACK, square } from '../lib/index.js'

export const design = {
  name: 'nine-squares',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  draw: () => [
    square(30, 30, 30), square(70, 30, 30), square(110, 30, 30),
    square(30, 70, 30), square(70, 70, 30), square(110, 70, 30),
    square(30, 110, 30), square(70, 110, 30), square(110, 110, 30)
  ]
}
