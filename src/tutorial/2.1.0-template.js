import { BLACK, square } from '../lib/index.js'

export const design = {
  name: 'template',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  draw: () => [
    square(30, 30, 30),
    square(70, 30, 30),
    square(110, 30, 30)
  ]
}
