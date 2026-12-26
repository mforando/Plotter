import { getPage } from './page.js'

// A design file exports one object:
//
//   export const design = {
//     name: 'my-piece',            used for file names
//     page: 'A3 landscape',        default paper
//     fixedPage: false,            true if coordinates only suit that paper
//     pens: [BLACK],               pens[n] draws layer n
//     params: { gap: { value: 2, min: 0.5, max: 10, step: 0.5, about: '...' } },
//     draw: (params, page) => [lines]
//   }
//
// draw() may also return { lines, labels, pens }. Labels are words to be written as
// real text, and `pens` replaces the fixed list when the pens depend on the data.
//
// The same object drives Storybook, the command line export and the tests.

export const defaultsOf = (design) =>
  Object.fromEntries(Object.entries(design.params ?? {}).map(([key, param]) => [key, param.value]))

export const runDesign = (design, overrides = {}) => {
  const { page: pageName = design.page, ...params } = overrides
  const page = getPage(design.fixedPage ? design.page : pageName)
  const drawn = design.draw({ ...defaultsOf(design), ...params }, page)
  const { lines, labels = [], pens = design.pens } = Array.isArray(drawn) ? { lines: drawn } : drawn
  return { page, lines, labels, pens }
}
