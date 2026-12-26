// Math.random() gives a different drawing every time, which means you can never
// plot the same one twice. These are seeded: same seed, same drawing.

// createRandom(seed) returns a drop-in replacement for Math.random (mulberry32).
export const createRandom = (seed = 1) => {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// createNoise(seed) returns 2D Perlin noise, roughly -1 to 1. Unlike random(),
// nearby inputs give nearby outputs, so it makes flowing, natural variation.
export const createNoise = (seed = 1) => {
  const random = createRandom(seed)
  const table = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[table[i], table[j]] = [table[j], table[i]]
  }
  const gradient = (ix, iy, dx, dy) => {
    const angle = (table[(table[ix & 255] + iy) & 255] / 256) * Math.PI * 2
    return Math.cos(angle) * dx + Math.sin(angle) * dy
  }
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10)
  const mix = (a, b, t) => a + (b - a) * t

  return (x, y) => {
    const ix = Math.floor(x)
    const iy = Math.floor(y)
    const dx = x - ix
    const dy = y - iy
    const top = mix(gradient(ix, iy, dx, dy), gradient(ix + 1, iy, dx - 1, dy), fade(dx))
    const bottom = mix(gradient(ix, iy + 1, dx, dy - 1), gradient(ix + 1, iy + 1, dx - 1, dy - 1), fade(dx))
    return mix(top, bottom, fade(dy)) * 1.5
  }
}
