import{u as o,j as e,M as s,S as a}from"./iframe-CiTUCqGz.js";import"./preload-helper-Dp1pzeXC.js";const i=`// Math.random() gives a different drawing every time, which means you can never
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

// createNoise3(seed) is the same with a third number. Picture a stack of 2D noise sheets
// that change gradually from one to the next: \`z\` says how far up the stack to look.
export const createNoise3 = (seed = 1) => {
  const random = createRandom(seed)
  const table = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[table[i], table[j]] = [table[j], table[i]]
  }
  // The twelve directions from the middle of a cube to its edges, as Ken Perlin chose
  const EDGES = [
    [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0], [1, 0, 1], [-1, 0, 1],
    [1, 0, -1], [-1, 0, -1], [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]
  ]
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10)

  return (x, y, z) => {
    const [ix, iy, iz] = [x, y, z].map(Math.floor)
    let total = 0
    // Each corner of the cube pulls the value its own way, and near corners pull hardest
    for (let corner = 0; corner < 8; corner += 1) {
      const [cx, cy, cz] = [corner & 1, (corner >> 1) & 1, corner >> 2]
      const [dx, dy, dz] = [x - ix - cx, y - iy - cy, z - iz - cz]
      const hash = table[(table[(table[(ix + cx) & 255] + iy + cy) & 255] + iz + cz) & 255]
      const [gx, gy, gz] = EDGES[hash % 12]
      total += (gx * dx + gy * dy + gz * dz) * fade(1 - Math.abs(dx)) * fade(1 - Math.abs(dy)) * fade(1 - Math.abs(dz))
    }
    return total
  }
}
`,d=`import { distance } from './lines.js'

// Fill a rectangle with circles that never touch. Throw a dart, grow it until
// it would hit a neighbour or the edge, keep it if it is big enough.
export const packCircles = (random, area, { tries = 5000, smallest = 2, largest = 40, space = 1 } = {}) => {
  const placed = []
  for (let i = 0; i < tries; i += 1) {
    const p = { x: area.x + random() * area.width, y: area.y + random() * area.height }
    let radius = Math.min(
      largest, p.x - area.x, area.x + area.width - p.x, p.y - area.y, area.y + area.height - p.y
    )
    for (const other of placed) {
      radius = Math.min(radius, distance(p, other) - other.radius - space)
      if (radius < smallest) break
    }
    if (radius >= smallest) placed.push({ ...p, radius })
  }
  return placed
}
`;function r(t){const n={code:"code",h1:"h1",h2:"h2",p:"p",strong:"strong",...o(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Toolkit/2 Randomness"}),`
`,e.jsx(n.h1,{id:"2-randomness",children:"2 Randomness"}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.code,{children:"createRandom"})," for choices and ",e.jsx(n.code,{children:"createNoise"})," for smooth variation. ",e.jsx(n.code,{children:"createNoise3"})," is the same with a third number: see ",e.jsx(n.strong,{children:"Generative / Perlin noise / Explained"}),". ",e.jsx(n.code,{children:"packCircles"})," places circles that never touch."]}),`
`,e.jsx(n.h2,{id:"srclibrandomjs",children:"src/lib/random.js"}),`
`,e.jsx(a,{code:i,language:"js",dark:!0}),`
`,e.jsx(n.h2,{id:"srclibpackjs",children:"src/lib/pack.js"}),`
`,e.jsx(a,{code:d,language:"js",dark:!0})]})}function h(t={}){const{wrapper:n}={...o(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{h as default};
