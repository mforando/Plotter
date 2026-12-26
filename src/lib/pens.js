// A pen is a name, a preview colour and a tip width in mm. A design's `pens`
// array lines up with its layer numbers: layer 0 uses pens[0], and so on.
export const BLACK = { name: 'Black 0.4', color: '#1b1b1f', width: 0.4 }
export const RED = { name: 'Red 0.4', color: '#d1392b', width: 0.4 }
export const BLUE = { name: 'Blue 0.4', color: '#1f4fa3', width: 0.4 }
export const OCHRE = { name: 'Ochre 0.4', color: '#d08a16', width: 0.4 }
export const CYAN = { name: 'Cyan 0.4', color: '#00a0d2', width: 0.4 }
export const MAGENTA = { name: 'Magenta 0.4', color: '#d6237a', width: 0.4 }
export const YELLOW = { name: 'Yellow 0.4', color: '#f0c000', width: 0.4 }

export const penFor = (pens, layer) => pens[layer] ?? pens[pens.length - 1] ?? BLACK
