// G-code is a list of moves for one particular machine, so it needs a profile.
//
// WARNING: the two profiles below move the pen in OPPOSITE directions.
//   tutorial: Z8 = pen down, Z15 = pen up   (the tutorial author's machine)
//   idraw:    Z5 = pen down, Z0.5 = pen up  (UUNA TEK iDraw, DrawCore board)
// Sending the tutorial's file to an iDraw would drag the pen across the page.
//
// The idraw values come from community drivers, not from UUNA TEK documentation,
// and have not been tested on your machine. Do the first run with no pen fitted.
export const PROFILES = {
  idraw: {
    label: 'UUNA TEK iDraw (DrawCore) - experimental',
    penUp: 0.5,
    penDown: 5,
    drawSpeed: 2000,
    travelSpeed: 8000,
    penSpeed: 5000,
    // Reach of the machine in its own X and Y, for an A3 model.
    bed: { width: 297, height: 420 },
    // Origin is the top left of the paper, with Y running negative down the page.
    toMachine: (p) => ({ x: p.x, y: -p.y }),
    // Millimetres and absolute positions come first. In relative mode Z0.5 would
    // push the pen down rather than lift it.
    head: ['G21', 'G90', 'G1 Z0.5 F5000', 'G92 X0 Y0'],
    tail: ['G1 X0 Y0 F8000']
  },
  tutorial: {
    label: 'Drawing Machines 101 lesson 3.4 - NOT for the iDraw',
    penUp: 15,
    penDown: 8,
    drawSpeed: 3000,
    travelSpeed: null, // null = use G0 rapid moves
    penSpeed: 3000,
    bed: null,
    toMachine: (p, page) => ({ x: p.x, y: page.height - p.y }),
    head: [
      'G10 L2 P1 X0 Y0 Z0', 'G10 L2 P6 X0 Y0 Z0', 'G90', 'G54', 'G1 Z15 F3000',
      'G53 G0 X0 Y0', 'G53 G1 Z13.5 F3000', 'M0', 'G53 G1 Z15 F3000'
    ],
    tail: ['G53 G0 X0 Y0', 'M5', 'M2']
  }
}

const round = (n) => Number(n.toFixed(3)) + 0 // "+ 0" turns -0 into 0

// Pass lines that have been through prepareForPlot(), one layer at a time.
export const createGCODE = (page, lines, profile = PROFILES.idraw) => {
  if (lines.some((line) => line.fill)) {
    throw new Error('G-code cannot fill or mask. Run the design through prepareForPlot() first.')
  }

  // Turn the page a quarter turn if that is the only way it fits the machine.
  let sheet = page
  let turn = (p) => p
  const fits = (w, h) => !profile.bed || (w <= profile.bed.width && h <= profile.bed.height)
  if (!fits(page.width, page.height)) {
    if (!fits(page.height, page.width)) {
      throw new Error(`${page.name} is larger than the machine's drawing area`)
    }
    sheet = { ...page, width: page.height, height: page.width }
    turn = (p) => ({ x: page.height - p.y, y: p.x })
  }

  const place = (p) => {
    if (p.x < -0.001 || p.y < -0.001 || p.x > page.width + 0.001 || p.y > page.height + 0.001) {
      throw new Error(`Point ${round(p.x)},${round(p.y)} is off the page`)
    }
    const { x, y } = profile.toMachine(turn(p), sheet)
    return `X${round(x)} Y${round(y)}`
  }
  const penUp = `G1 Z${profile.penUp} F${profile.penSpeed}`
  const penDown = `G1 Z${profile.penDown} F${profile.penSpeed}`
  const travel = (p) => profile.travelSpeed ? `G1 ${place(p)} F${profile.travelSpeed}` : `G0 ${place(p)}`

  return [
    `( ${profile.label.replace(/[()]/g, '')} )`,
    sheet === page ? '( Page as drawn )' : '( Page turned 90 degrees clockwise to fit the machine )',
    ...profile.head,
    ...lines.flatMap(({ points }) => [
      travel(points[0]),
      penDown,
      ...points.slice(1).map((p) => `G1 ${place(p)} F${profile.drawSpeed}`),
      penUp
    ]),
    ...profile.tail
  ].join('\n') + '\n'
}
