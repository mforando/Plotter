import{d as z}from"./quilt-DFf6A8qO.js";import{d as X}from"./nana-over-hereford-CAs-1Q3k.js";import"./inks-H0oF3sUb.js";import"./portrait-GVVmf3ve.js";import"./engrave-DcuuF6QD.js";const U=`import {
  barnStar, cartouche, circle, clearBoxes, clipLines, clipToRect, compass, createPortrait, createRandom, curve, cutOut, degreeBorder, drawMap, fitMap, hatchHair, hatchPortrait,
  makeLine, mapBlocks, mapKeepOut, placeLabels, pointInPolygon, rect, removeHidden, resample, scaleBar, stipplePortrait, tulipSpray
} from '../lib/index.js'
import map from '../assets/maps/hereford-township.js'
import nana from '../assets/portraits/nana.js'

export const INK = { name: 'Black', color: '#111111', width: 0.3 }

// Three blues for the shirt, each for darker cloth than the last. Dark folds get all of them.
const BLUES = [
  { pen: { name: 'Shirt light blue', color: '#7aa5d8', width: 0.3 }, inks: [{ turn: 0, from: 0.05, to: 0.3 }] },
  { pen: { name: 'Shirt denim', color: '#3866ad', width: 0.3 }, inks: [{ turn: 90, from: 0.22, to: 0.5 }] },
  { pen: { name: 'Shirt navy', color: '#1b2c5c', width: 0.3 }, inks: [{ turn: 45, from: 0.45, to: 0.7 }] }
]

// Black goes over the blues in the dark stripes and folds, and crosses itself in the very darkest
const SHIRT_BLACK = [{ turn: 135, from: 0.52, to: 0.8 }, { turn: 20, from: 0.7, to: 0.92 }]

const SEPIA = '#6b3f17'

// The small things that make her herself, measured from the photo in percentages across and down
const TEETH = [
  [[41.8, 50.9], [41.75, 51.4], [41.85, 51.85]], [[43.9, 51.3], [43.8, 52], [43.85, 52.8]], [[46.9, 51.65], [46.6, 52.7], [46.4, 53.6]],
  [[49.75, 53], [49.65, 53.5], [49.75, 54.05]], [[51.8, 53.4], [51.7, 53.9], [51.85, 54.4]]
]
const EYES = [[44.1, 32.25], [64.0, 37.55]]
const CHAIN = [
  [[25.2, 58], [27.8, 65], [30.4, 71], [33.4, 75.8], [37, 80.4], [40.4, 84.2], [43.3, 86.4]],
  [[55.2, 69], [53.2, 74], [50.2, 79], [47, 83], [43.9, 86.4]]
]
const BUTTON = [47.5, 91.3]

const drawDetails = (place, unit, layer) => {
  const lines = TEETH.map((tooth) => makeLine(curve(tooth.map(place), { steps: 4 }), { layer }))
  const bare = EYES.map((eye) => {
    const p = place(eye)
    return circle(p.x, p.y, unit * 0.42, { segment: 0.2 }).points
  })
  // Her necklace: a bright thread with tiny links on it
  for (const side of CHAIN) {
    const thread = resample([makeLine(curve(side.map(place)))], 0.4)[0].points
    const edge = (by) => thread.map((p, i) => {
      const q = thread[Math.min(i + 1, thread.length - 1)]
      const o = thread[Math.max(0, i - 1)]
      const long = Math.hypot(q.x - o.x, q.y - o.y) || 1
      return { x: p.x - ((q.y - o.y) / long) * by, y: p.y + ((q.x - o.x) / long) * by }
    })
    const ring = [...edge(0.75), ...edge(-0.75).reverse()]
    bare.push([...ring, ring[0]])
    for (let i = 2; i < thread.length - 2; i += 4) lines.push(circle(thread[i].x, thread[i].y, 0.34, { layer, segment: 0.2 }))
  }
  const drop = place([43.7, 86.6])
  const pendant = curve([[0, -0.6], [0.5, 0.5], [0, 1.3], [-0.5, 0.5]].map(([u, v]) => ({ x: drop.x + u * unit * 0.8, y: drop.y + v * unit * 0.8 })), { closed: true })
  bare.push(pendant)
  lines.push(makeLine(pendant, { layer }))
  // The shell button on her shirt
  const button = place(BUTTON)
  const rim = circle(button.x, button.y, unit * 2.15).points
  bare.push(rim)
  for (const size of [2.15, 1.98, 1.35]) lines.push(circle(button.x, button.y, unit * size, { layer }))
  for (const [u, v] of [[-0.42, -0.42], [0.42, -0.42], [0.42, 0.42], [-0.42, 0.42]]) lines.push(circle(button.x + u * unit, button.y + v * unit, unit * 0.2, { layer, segment: 0.2 }))
  for (const side of [-1, 1]) lines.push(makeLine([{ x: button.x - 0.42 * unit, y: button.y - 0.42 * unit * side }, { x: button.x + 0.42 * unit, y: button.y + 0.42 * unit * side }], { layer }))
  return { lines, bare, clear: [rim] }
}

// A border in degrees, and a title panel with a compass, a scale and tulips
const drawSurround = (fit, layer) => {
  const { frame, scale } = fit
  const border = degreeBorder(map, fit, { layer })
  const [x, y, width] = [frame.x + 5 * scale, frame.y + 5 * scale, 86 * scale]
  const panel = cartouche(x, y, width, 68 * scale, [['HEREFORD', 11], ['Township, Berks County', 4.6, true], ['PENNSYLVANIA', 3.6], ['where Nana was born', 3.9, true]], { layer, scale })
  const middle = x + width / 2
  const rose = compass(middle, y + 48.5 * scale, 6 * scale, { layer })
  const bar = scaleBar(middle, y + 59 * scale, map.settings.scale, { layer, scale: scale * 1 })
  return {
    clear: panel.clear,
    lines: [
      ...border.lines, ...panel.lines, ...bar.lines,
      ...removeHidden([
        ...[-1, 1].flatMap((side) => [...tulipSpray(middle + side * 14 * scale, y + 52.5 * scale, 16 * scale, side, { layer }), ...barnStar(middle + side * 35.5 * scale, y + 29 * scale, 9 * scale, { layer })]),
        ...rose.lines
      ])
    ],
    labels: [...border.labels, ...panel.labels, ...rose.labels, ...bar.labels]
  }
}

// The whole drawing. \`sketch\` can redraw the hatching, hair and glasses in another style.
export const compose = ({ faceWidth, faceX, faceY, gap, stippling, hair, shirt, seed, keepClear, mapColors, land, greens, showThrough, outline, labels: showLabels, landmarkSize, surround }, page, { sketch = (lines) => lines } = {}) => {
  const fit = fitMap(map, page)
  const { frame, scale } = fit

  // 1. The map, with one colour for each kind of thing
  const { lines: mapLines, pens } = drawMap(map, fit, { colors: mapColors, land, greens })
  const blues = shirt === 'blue' ? BLUES : []
  const ink = pens.length + blues.length

  // 2. The portrait in black: dots around the eyes, nose and lips, and hatching block by block elsewhere
  const portrait = createPortrait(nana, {
    x: frame.x + faceX * scale, y: frame.y + faceY * scale, width: faceWidth * scale
  })
  const { tone, dots } = stipplePortrait(portrait, createRandom(seed), { amount: stippling, layer: ink })
  const blocks = mapBlocks(map, fit)
  const hatching = [...hatchHair(portrait, { gap, amount: hair, layer: ink }), ...hatchPortrait(blocks, (p) => {
    const dark = tone(p)
    return dark && (portrait.inHair(p) || (blues.length && portrait.inShirt(p))) ? 0 : dark
  }, {
    frame, gap, layer: ink, streetTone: keepClear ? 1 : 0.5
  })]
  if (blues.length) {
    const inks = blues.flatMap((blue, i) => blue.inks.map((settings) => ({ ...settings, layer: pens.length + i })))
    inks.push(...SHIRT_BLACK.map((settings) => ({ ...settings, layer: ink })))
    hatching.push(...hatchPortrait(blocks, (p) => {
      const dark = tone(p)
      return dark && portrait.inShirt(p) ? dark : 0
    }, { frame, gap, inks }))
  }
  const [figure] = portrait.outline()
  const corner = { x: frame.x + faceX * scale, y: frame.y + faceY * scale }
  const details = drawDetails(([u, v]) => ({ x: corner.x + (u / 100) * faceWidth * scale, y: corner.y + (v / 100) * portrait.height }), (faceWidth * scale) / 100, ink)

  // The title panel sits in the corner of the map that she leaves free
  const dress = surround ? drawSurround(fit, ink) : null
  const inFigure = (p) => pointInPolygon(p, figure.points)
  // The map runs on under the portrait, apart from her teeth
  const base = showThrough ? clearBoxes(mapLines, [...portrait.light, ...details.clear]) : clipLines(mapLines, figure.points, 'outside')
  const edge = [...portrait.strokes(ink), ...(outline ? portrait.outline(ink) : [])]

  // 3. Names, with the lines cleared away behind them
  const { labels, markers, boxes } = placeLabels(map, fit, {
    layer: ink,
    styles: { poi: { size: landmarkSize, color: SEPIA } },
    kinds: showLabels ? undefined : [],
    // Nothing goes on the face. Towns and hamlets may go on the rest of the figure, but other names stay on the map.
    avoid: (p, { kind }) => portrait.onFace(p) || (dress && pointInPolygon(p, dress.clear)) || (kind !== 'place' && inFigure(p))
  })
  // Cut last, so that a sketched line cannot wander back onto a road
  const drawn = [...cutOut([...sketch(hatching), ...dots, ...sketch(edge)], details.bare), ...details.lines]
  const figureLines = keepClear ? cutOut(drawn, mapKeepOut(map, fit)) : drawn
  const lines = clipToRect([...base, ...figureLines], frame.x, frame.y, frame.width, frame.height)

  const names = labels.map((label) => (inFigure(label) ? { ...label, color: INK.color } : label))
  const onMap = clearBoxes([...lines, ...markers], dress ? [...boxes, dress.clear] : boxes)
  return {
    lines: [...onMap, ...(dress?.lines ?? []), rect(frame.x, frame.y, frame.width, frame.height, { layer: ink })],
    labels: [...names, ...(dress?.labels ?? [])],
    pens: [...pens, ...blues.map(({ pen }) => pen), INK]
  }
}

export const design = {
  name: 'nana-over-hereford',
  page: 'A3 portrait',
  // White paper, so the map colours stay clean
  paper: '#ffffff',
  // The map brings its own pens, one for each colour
  pens: [INK],
  params: {
    faceWidth: { value: 276, min: 150, max: 500, step: 5, about: 'Width of the portrait picture in mm, on A3' },
    faceX: { value: -5, min: -200, max: 200, step: 2, about: 'Move the portrait right (or left, below 0), in mm on A3' },
    faceY: { value: 22, min: -200, max: 200, step: 2, about: 'Move the portrait down (or up, below 0), in mm on A3' },
    gap: { value: 0.55, min: 0.5, max: 2, step: 0.05, about: 'Distance between hatch lines in mm' },
    stippling: { value: 1, min: 0, max: 1, step: 0.1, about: 'How much of the shading around the eyes, nose and lips is dots. 0 for hatching only' },
    hair: { value: 1, min: 0, max: 1.5, step: 0.1, about: 'How much crosshatching her hair gets. 0 leaves only the loose strands' },
    shirt: { value: 'blue', options: ['blue', 'black'], about: 'Three blue inks for her shirt with black in the dark folds, or black only' },
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different scatter of dots' },
    keepClear: { value: true, about: 'Keep every portrait line and dot off the roads and water' },
    mapColors: { value: 'strong', options: ['strong', 'original'], about: 'Strong inks, or the exact pale colours of the original style' },
    land: { value: 0.8, min: 0, max: 3, step: 0.1, about: 'Gap in mm between the lines that colour the land. 0 for bare paper' },
    greens: { value: false, about: 'Show woods and parks in green' },
    showThrough: { value: true, about: 'Let the map colours show through the portrait' },
    outline: { value: false, about: 'Draw one firm line around the figure' },
    labels: { value: true, about: 'Street and landmark names, as real text' },
    surround: { value: true, about: 'The border in degrees, and the title panel' },
    landmarkSize: { value: 1.4, min: 0.8, max: 2.5, step: 0.1, about: 'Size of churches, schools, cemeteries, parks and hills, compared with the original style' }
  },
  draw: (params, page) => compose(params, page)
}
`,J={title:"Compositions/Nana over Hereford",parameters:{designSource:U,docs:{description:{component:`Nana, drawn over the place she was born: Hereford Township, Berks County, Pennsylvania.\r

The map covers the whole township and its neighbours. Look for Huffs Church by her shoulder, Dale and Clayton on her collar, and Hereford itself beside her glasses. Her face is kept free of names.\r

It is a study of the way [Ed Fairburn](https://mymodernmet.com/ed-fairburn-map-portraits-crosshatching) draws portraits on old maps. The shading between each pair of roads follows the line of those roads.\r

Around her is what an old printed map would have: a border marked in degrees and minutes at their true places, and a title panel with a compass, a scale, barn stars and the tulips of Pennsylvania Dutch birth certificates.\r

**The layers**\r

1. *Map*: one colour for all land, blue-green for water, brown for roads, orange and red for main roads, and purple dashes for township lines\r
2. *Hatching and stippling*: the portrait. Her face and hair are in black ink, with crosshatching on her cheeks and neck. In her hair it curves along the locks, and crosses over them where they are darker. Dots shade around her eyes, nose, lips and chin, where hatching looks too coarse. The map's colours show through. No portrait line or dot touches a road, creek or pond, so the map runs unbroken through her\r
3. *Shirt*: three blues, built up like a print. Light blue goes everywhere but the white stripes, denim covers the main cloth, navy crosses both in the darker cloth, and black strokes go over them in the dark stripes and folds\r
4. *Pen strokes*: her glasses and the loose strands of her hair, traced from the photo because they are too fine and pale to hatch. So are the gaps between her teeth, the light in her eyes, her necklace and the button on her shirt\r
5. *Labels*: towns, churches, cemeteries, creeks and roads, kept as real text. Landmarks are larger and in sepia brown.\r

**About the map.** The roads and names are today's, drawn in a vintage style. The historical map used for London has almost nothing here yet. Houses, shops and driveways are left out.\r

**Plotting it**\r

- Expect several hours. Do the map first, then the blues from light to dark, and the black ink last.\r
- Use white paper. There are 11 pens, and the land colour takes the most ink of the map pens, so plot it first.\r
- The names need converting to paths first. See *Map portrait pipeline*.\r
- Use heavy paper. The shirt crosses the same spots many times.\r

For a hand-drawn version, see *Nana over Hereford, rough*.\r

**Try it:** move \`faceX\` and \`faceY\` in small steps to line up different roads with her features.\r

Map data: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Map style: OpenHistoricalMap Historical, CC0.`}}},...z(X,{penTable:!0})},e={},n={args:{mapColors:"original",land:0,greens:!0}},a={args:{showThrough:!1}},r={args:{shirt:"black"}},t={args:{faceWidth:340,faceX:-38,faceY:-6}},s={args:{surround:!1}},o={args:{labels:!1}};var i,l,c,h,p;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(c=(l=e.parameters)==null?void 0:l.docs)==null?void 0:c.source},description:{story:"The settings as designed.",...(p=(h=e.parameters)==null?void 0:h.docs)==null?void 0:p.description}}};var d,u,m,f,g;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    mapColors: 'original',
    land: 0,
    greens: true
  }
}`,...(m=(u=n.parameters)==null?void 0:u.docs)==null?void 0:m.source},description:{story:"The pale colours of the original map style.",...(g=(f=n.parameters)==null?void 0:f.docs)==null?void 0:g.description}}};var b,y,k,w,v;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    showThrough: false
  }
}`,...(k=(y=a.parameters)==null?void 0:y.docs)==null?void 0:k.source},description:{story:"Black ink on white paper, with the map only around her.",...(v=(w=a.parameters)==null?void 0:w.docs)==null?void 0:v.description}}};var x,T,S,L,H;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    shirt: 'black'
  }
}`,...(S=(T=r.parameters)==null?void 0:T.docs)==null?void 0:S.source},description:{story:"The shirt in black, like the rest of the portrait.",...(H=(L=r.parameters)==null?void 0:L.docs)==null?void 0:H.description}}};var C,N,B,M,E;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    faceWidth: 340,
    faceX: -38,
    faceY: -6
  }
}`,...(B=(N=t.parameters)==null?void 0:N.docs)==null?void 0:B.source},description:{story:"A tighter crop on her smile.",...(E=(M=t.parameters)==null?void 0:M.docs)==null?void 0:E.description}}};var A,P,I,O,D;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    surround: false
  }
}`,...(I=(P=s.parameters)==null?void 0:P.docs)==null?void 0:I.source},description:{story:"The portrait and map alone, without the border and title.",...(D=(O=s.parameters)==null?void 0:O.docs)==null?void 0:D.description}}};var W,F,Y,K,R;o.parameters={...o.parameters,docs:{...(W=o.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    labels: false
  }
}`,...(Y=(F=o.parameters)==null?void 0:F.docs)==null?void 0:Y.source},description:{story:"Lines only, ready to plot.",...(R=(K=o.parameters)==null?void 0:K.docs)==null?void 0:R.description}}};const Q=["Default","OriginalColors","WhiteFigure","BlackShirt","Closer","NoSurround","NoNames"];export{r as BlackShirt,t as Closer,e as Default,o as NoNames,s as NoSurround,n as OriginalColors,a as WhiteFigure,Q as __namedExportsOrder,J as default};
