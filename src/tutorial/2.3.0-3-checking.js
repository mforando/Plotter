import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'checking',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 4, min: 0.5, max: 10, step: 0.5, about: 'Gap between lines in mm' },
    fixed: { value: false, about: 'Make the fourth check reachable (see the note above)' }
  },
  draw: ({ step, fixed }) => {
    const lines = []
    let y = 30
    let counter1 = 1
    let counter2 = 1
    const add = (from, to) => lines.push(makeLine([{ x: from, y }, { x: to, y }]))

    while (y <= 267) {
      let haveWeNotDoneAnythingYet = true

      if (counter1 + counter2 === 4) {
        add(60, 90)
        add(120, 150)
        haveWeNotDoneAnythingYet = false
      }
      if (counter1 === 3 && counter2 === 5 && haveWeNotDoneAnythingYet) {
        add(90, 120)
        haveWeNotDoneAnythingYet = false
      }
      if (counter2 === 5 && haveWeNotDoneAnythingYet) {
        add(120, 150)
        haveWeNotDoneAnythingYet = false
      }
      // The original repeats counter2 === 5 here, so it can never be true
      const lastCheck = fixed ? counter1 === 3 : counter2 === 5
      if (lastCheck && haveWeNotDoneAnythingYet) {
        add(60, 90)
        haveWeNotDoneAnythingYet = false
      }
      if (haveWeNotDoneAnythingYet) add(60, 150)

      y = y + step
      counter1 = counter1 + 1
      counter2 = counter2 + 1
      if (counter1 > 3) counter1 = 1
      if (counter2 > 5) counter2 = 1
    }
    return lines
  }
}
