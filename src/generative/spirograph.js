import { BLACK, makeLine } from '../lib/index.js'

const commonDivisor = (a, b) => (b ? commonDivisor(b, a % b) : a)

export const design = {
  name: 'spirograph',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    ring: { value: 105, min: 20, max: 150, about: 'Teeth on the fixed ring' },
    wheel: { value: 36, min: 5, max: 149, about: 'Teeth on the rolling wheel' },
    pen: { value: 0.8, min: 0.1, max: 1, step: 0.05, about: 'How far out the pen hole is, 0 to 1' },
    copies: { value: 4, min: 1, max: 12, about: 'Repeats, each with the pen a little further in' }
  },
  draw: ({ ring, wheel, pen, copies }, page) => {
    const radius = Math.min(page.width, page.height) / 2 - 25
    // The pattern closes after this many trips round the ring
    const turns = wheel / commonDivisor(ring, wheel)
    const steps = turns * 240
    const lines = []
    for (let copy = 0; copy < copies; copy += 1) {
      const arm = pen * (1 - copy * 0.06)
      const points = []
      for (let i = 0; i <= steps; i += 1) {
        const angle = (i / 240) * Math.PI * 2
        const roll = (angle * (ring - wheel)) / wheel
        const reach = Math.abs(ring - wheel) + wheel
        points.push({
          x: page.width / 2 + (radius / reach) * ((ring - wheel) * Math.cos(angle) + wheel * arm * Math.cos(roll)),
          y: page.height / 2 + (radius / reach) * ((ring - wheel) * Math.sin(angle) - wheel * arm * Math.sin(roll))
        })
      }
      lines.push(makeLine(points))
    }
    return lines
  }
}
