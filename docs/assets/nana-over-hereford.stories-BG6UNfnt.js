import{c as K}from"./cartoon-BpAg_fAX.js";import{d as W}from"./nana-over-hereford-Bg7RVs03.js";import"./inks-H0oF3sUb.js";import"./portrait-ByLMQUHX.js";const D=`import {
  clearBoxes, clipLines, clipToRect, createPortrait, createRandom, cutOut, drawMap, fitMap, hatchHair, hatchPortrait, mapBlocks, mapKeepOut, placeLabels, pointInPolygon, rect, stipplePortrait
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

// The whole drawing. \`sketch\` can redraw the hatching, hair and glasses in another style.
export const compose = ({ faceWidth, faceX, faceY, gap, stippling, hair, shirt, seed, keepClear, mapColors, land, greens, showThrough, outline, labels: showLabels, landmarkSize }, page, { sketch = (lines) => lines } = {}) => {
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
  const inFigure = (p) => pointInPolygon(p, figure.points)
  // The map runs on under the portrait, apart from her teeth
  const base = showThrough ? clearBoxes(mapLines, portrait.light) : clipLines(mapLines, figure.points, 'outside')
  const edge = [...portrait.strokes(ink), ...(outline ? portrait.outline(ink) : [])]

  // 3. Names, with the lines cleared away behind them
  const { labels, markers, boxes } = placeLabels(map, fit, {
    layer: ink,
    styles: { poi: { size: landmarkSize, color: SEPIA } },
    kinds: showLabels ? undefined : [],
    // Nothing goes on the face. Towns and hamlets may go on the rest of the figure, but other names stay on the map.
    avoid: (p, { kind }) => portrait.onFace(p) || (kind !== 'place' && inFigure(p))
  })
  // Cut last, so that a sketched line cannot wander back onto a road
  const drawn = [...sketch(hatching), ...dots, ...sketch(edge)]
  const figureLines = keepClear ? cutOut(drawn, mapKeepOut(map, fit)) : drawn
  const lines = clipToRect([...base, ...figureLines], frame.x, frame.y, frame.width, frame.height)

  return {
    lines: [...clearBoxes(lines, boxes), ...markers, rect(frame.x, frame.y, frame.width, frame.height, { layer: ink })],
    labels: labels.map((label) => (inFigure(label) ? { ...label, color: INK.color } : label)),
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
    landmarkSize: { value: 1.4, min: 0.8, max: 2.5, step: 0.1, about: 'Size of churches, schools, cemeteries, parks and hills, compared with the original style' }
  },
  draw: (params, page) => compose(params, page)
}
`,z={title:"Compositions/Nana over Hereford",parameters:{designSource:D,docs:{description:{component:`Nana, drawn over the place she was born: Hereford Township, Berks County, Pennsylvania.\r

The map covers the whole township and its neighbours. Look for Huffs Church by her shoulder, Dale and Clayton on her collar, and Hereford itself beside her glasses. Her face is kept free of names.\r

It is a study of the way [Ed Fairburn](https://mymodernmet.com/ed-fairburn-map-portraits-crosshatching) draws portraits on old maps. The shading between each pair of roads follows the line of those roads.\r

**The layers**\r

1. *Map*: one colour for all land, blue-green for water, brown for roads, orange and red for main roads, and purple dashes for township lines\r
2. *Hatching and stippling*: the portrait. Her face and hair are in black ink, with crosshatching on her cheeks and neck. In her hair it curves along the locks, and crosses over them where they are darker. Dots shade around her eyes, nose, lips and chin, where hatching looks too coarse. The map's colours show through. No portrait line or dot touches a road, creek or pond, so the map runs unbroken through her\r
3. *Shirt*: three blues, built up like a print. Light blue goes everywhere but the white stripes, denim covers the main cloth, navy crosses both in the darker cloth, and black strokes go over them in the dark stripes and folds\r
4. *Pen strokes*: her glasses and the loose strands of her hair, traced from the photo because they are too fine and pale to hatch\r
5. *Labels*: towns, churches, cemeteries, creeks and roads, kept as real text. Landmarks are larger and in sepia brown.\r

**About the map.** The roads and names are today's, drawn in a vintage style. The historical map used for London has almost nothing here yet. Houses, shops and driveways are left out.\r

**Plotting it**\r

- Expect several hours. Do the map first, then the blues from light to dark, and the black ink last.\r
- Use white paper. There are 11 pens, and the land colour takes the most ink of the map pens, so plot it first.\r
- The names need converting to paths first. See *Map portrait pipeline*.\r
- Use heavy paper. The shirt crosses the same spots many times.\r

For a hand-drawn version, see *Nana over Hereford, rough*.\r

**Try it:** move \`faceX\` and \`faceY\` in small steps to line up different roads with her features.\r

Map data: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Map style: OpenHistoricalMap Historical, CC0.`}}},...K(W,{penTable:!0})},e={},a={args:{mapColors:"original",land:0,greens:!0}},r={args:{showThrough:!1}},n={args:{shirt:"black"}},t={args:{faceWidth:340,faceX:-38,faceY:-6}},o={args:{labels:!1}};var s,i,h,l,p;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:"{}",...(h=(i=e.parameters)==null?void 0:i.docs)==null?void 0:h.source},description:{story:"The settings as designed.",...(p=(l=e.parameters)==null?void 0:l.docs)==null?void 0:p.description}}};var c,d,m,u,f;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    mapColors: 'original',
    land: 0,
    greens: true
  }
}`,...(m=(d=a.parameters)==null?void 0:d.docs)==null?void 0:m.source},description:{story:"The pale colours of the original map style.",...(f=(u=a.parameters)==null?void 0:u.docs)==null?void 0:f.description}}};var g,b,k,w,y;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    showThrough: false
  }
}`,...(k=(b=r.parameters)==null?void 0:b.docs)==null?void 0:k.source},description:{story:"Black ink on white paper, with the map only around her.",...(y=(w=r.parameters)==null?void 0:w.docs)==null?void 0:y.description}}};var v,T,S,x,C;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    shirt: 'black'
  }
}`,...(S=(T=n.parameters)==null?void 0:T.docs)==null?void 0:S.source},description:{story:"The shirt in black, like the rest of the portrait.",...(C=(x=n.parameters)==null?void 0:x.docs)==null?void 0:C.description}}};var L,H,B,N,P;t.parameters={...t.parameters,docs:{...(L=t.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    faceWidth: 340,
    faceX: -38,
    faceY: -6
  }
}`,...(B=(H=t.parameters)==null?void 0:H.docs)==null?void 0:B.source},description:{story:"A tighter crop on her smile.",...(P=(N=t.parameters)==null?void 0:N.docs)==null?void 0:P.description}}};var M,I,A,O,F;o.parameters={...o.parameters,docs:{...(M=o.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    labels: false
  }
}`,...(A=(I=o.parameters)==null?void 0:I.docs)==null?void 0:A.source},description:{story:"Lines only, ready to plot.",...(F=(O=o.parameters)==null?void 0:O.docs)==null?void 0:F.description}}};const _=["Default","OriginalColors","WhiteFigure","BlackShirt","Closer","NoNames"];export{n as BlackShirt,t as Closer,e as Default,o as NoNames,a as OriginalColors,r as WhiteFigure,_ as __namedExportsOrder,z as default};
