// Paper sizes in millimetres. Everything in this project is measured in mm,
// so a value of 10 in a design is 10mm on the paper.
const SIZES = {
  A3: [297, 420],
  A4: [210, 297],
  A5: [148, 210]
}

export const PAGE_NAMES = Object.keys(SIZES).flatMap((size) => [`${size} portrait`, `${size} landscape`])

// getPage('A3 landscape') -> { name, width: 420, height: 297 }
export const getPage = (name) => {
  if (!PAGE_NAMES.includes(name)) {
    throw new Error(`Unknown page "${name}". Use one of: ${PAGE_NAMES.join(', ')}`)
  }
  const [size, orientation] = name.split(' ')
  const [short, long] = SIZES[size]
  return orientation === 'portrait'
    ? { name, width: short, height: long }
    : { name, width: long, height: short }
}
