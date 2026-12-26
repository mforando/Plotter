import { BLACK, circle, createRandom, stipple } from '../lib/index.js'

export const design = {
  name: 'stippled-sphere',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different scatter of dots' },
    gap: { value: 1.1, min: 0.8, max: 4, step: 0.1, about: 'Distance between dots where it is darkest, in mm' },
    dot: { value: 0.3, min: 0.1, max: 2, step: 0.1, about: 'Dot size in mm. Above 0.5 they become small circles' },
    light: { value: -45, min: -80, max: 80, step: 5, about: 'Where the light comes from: below 0 is left, above 0 is right' },
    contrast: { value: 1.6, min: 0.5, max: 4, step: 0.1, about: 'Higher keeps more of the ball white' }
  },
  draw: ({ seed, gap, dot, light, contrast }, page) => {
    const random = createRandom(seed)
    const radius = Math.min(page.width, page.height) * 0.27
    const ball = { x: page.width / 2, y: page.height * 0.45 }
    const angle = (light * Math.PI) / 180
    // Direction towards the light: across, up, and out of the paper
    const toLight = { x: Math.sin(angle) * 0.75, y: -Math.cos(angle) * 0.75, z: Math.sqrt(1 - 0.75 ** 2) }

    // The more a spot on the ball faces away from the light, the darker it is
    const ballShade = ({ x, y }) => {
      const dx = (x - ball.x) / radius
      const dy = (y - ball.y) / radius
      const dz = Math.sqrt(Math.max(0, 1 - dx * dx - dy * dy))
      const facing = dx * toLight.x + dy * toLight.y + dz * toLight.z
      return ((1 - facing) / 2) ** contrast * 1.6
    }

    // The shadow is a flat ellipse on the ground, fading out from its middle
    const shadow = { x: ball.x - Math.sin(angle) * radius * 0.7, y: ball.y + radius * 1.02 }
    const across = radius * 1.25
    const down = radius * 0.22
    const ellipse = circle(0, 0, 1, { segment: 0.05 }).points
      .map((p) => ({ x: shadow.x + p.x * across, y: shadow.y + p.y * down }))
    const shadowShade = ({ x, y }) => {
      // Leave the ball itself clear
      if (Math.hypot(x - ball.x, y - ball.y) < radius + gap) return 0
      return 1 - Math.hypot((x - shadow.x) / across, (y - shadow.y) / down) ** 2
    }

    return [
      ...stipple(circle(ball.x, ball.y, radius).points, random, { gap, dot, shade: ballShade }),
      ...stipple(ellipse, random, { gap, dot, shade: shadowShade })
    ]
  }
}
