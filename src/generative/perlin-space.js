import { BLACK, BLUE, RED, circle, createNoise3, makeLine } from '../lib/index.js'

export const design = {
  name: 'perlin-space',
  page: 'A4 landscape',
  pens: [BLACK, RED, BLUE],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different map' },
    loop: { value: 1.6, min: 0.1, max: 3.5, step: 0.1, about: 'Size of the red loop. A bigger loop crosses more hills, so the ring gets more bumps' },
    offset: { value: 10, min: 0, max: 50, step: 0.1, about: 'Where on the map the loop sits' },
    slice: { value: 0, min: 0, max: 3, step: 0.02, about: 'Which sheet of the stack you are looking at. Move it slowly' },
    wobble: { value: 0.4, min: 0, max: 0.8, step: 0.05, about: 'How strongly the noise bends the ring' }
  },
  draw: ({ seed, loop, offset, slice, wobble }, page) => {
    const noise = createNoise3(seed)
    const lines = []
    const labels = []
    const size = page.width * 0.42
    const top = page.height / 2 - size / 2
    const left = page.width * 0.05
    const cell = size / 38
    const zoom = size / 8 // the map is 8 units of noise wide

    // The map: a big dot is a high value
    for (let i = 0; i < 38; i += 1) {
      for (let j = 0; j < 38; j += 1) {
        const x = (i + 0.5) * cell
        const y = (j + 0.5) * cell
        const value = noise(offset + x / zoom - 4, offset + y / zoom - 4, slice)
        const radius = cell * 0.46 * Math.min(1, Math.max(0, 0.5 + value * 0.6))
        if (radius > 0.12) lines.push(circle(left + x, top + y, radius))
      }
    }

    // The loop, and the ring it makes. Both are drawn from the same 360 samples
    const onMap = []
    const ring = []
    const right = page.width * 0.75
    for (let i = 0; i <= 360; i += 1) {
      const angle = (i / 180) * Math.PI
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      onMap.push({ x: left + size / 2 + cos * loop * zoom, y: top + size / 2 + sin * loop * zoom })
      const radius = size * 0.32 * (1 + noise(offset + cos * loop, offset + sin * loop, slice) * wobble)
      ring.push({ x: right + cos * radius, y: page.height / 2 + sin * radius })
    }
    lines.push(makeLine(onMap, { layer: 1 }), makeLine(ring, { layer: 1 }), circle(right, page.height / 2, size * 0.32, { layer: 2 }))

    const text = { y: top + size + page.height * 0.045, size: page.height * 0.024, color: '#55534d' }
    labels.push({ ...text, text: 'The noise, and the loop we walk', x: left + size / 2 })
    labels.push({ ...text, text: 'Blue: a plain circle. Red: bent by the loop', x: right })
    return { lines, labels }
  }
}
