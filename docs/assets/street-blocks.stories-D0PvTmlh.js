import{B as M,a5 as R,ad as E,ae as j,h as C,b as H,d as K}from"./park-C7dsdaXF.js";import{m as o}from"./inks-H0oF3sUb.js";import{m as i}from"./london-1895-CMFjECJi.js";const O={name:"street-blocks",page:"A3 portrait",pens:[M,R],params:{gap:{value:1.4,min:.6,max:5,step:.1,about:"Distance between hatch lines in mm"},outlines:{value:!0,about:"Draw the edge of each block"},turn:{value:0,min:0,max:90,step:5,about:"Turn the hatching away from the street, in degrees"}},draw:({gap:L,outlines:T,turn:v},x)=>E(i,j(i,x)).flatMap(({kind:S,rings:s})=>{const n=S==="water"?1:0;return[...C(s,{gap:L,angle:H(s[0])+v}).map(({from:r,to:D})=>o([r,D],{layer:n})),...T?s.map(r=>o(r,{layer:n})):[]]})},U=`import { BLACK, BLUE, blockAngle, fitMap, hatchRings, makeLine, mapBlocks } from '../lib/index.js'
import map from '../assets/maps/london-1895.js'

export const design = {
  name: 'street-blocks',
  page: 'A3 portrait',
  pens: [BLACK, BLUE],
  params: {
    gap: { value: 1.4, min: 0.6, max: 5, step: 0.1, about: 'Distance between hatch lines in mm' },
    outlines: { value: true, about: 'Draw the edge of each block' },
    turn: { value: 0, min: 0, max: 90, step: 5, about: 'Turn the hatching away from the street, in degrees' }
  },
  draw: ({ gap, outlines, turn }, page) => mapBlocks(map, fitMap(map, page)).flatMap(({ kind, rings }) => {
    const layer = kind === 'water' ? 1 : 0
    const hatching = hatchRings(rings, { gap, angle: blockAngle(rings[0]) + turn })
    return [
      ...hatching.map(({ from, to }) => makeLine([from, to], { layer })),
      ...(outlines ? rings.map((ring) => makeLine(ring, { layer })) : [])
    ]
  })
}
`,z={title:"Tools/2 Street blocks",parameters:{designSource:U,docs:{description:{component:"The land left over between the roads. These blocks are what the portrait is drawn with.\r\n\nThe map tool widens every road to its real drawn width, joins them all up and subtracts them from the page. What remains is a few hundred separate shapes. Water is kept apart, shown here in blue.\r\n\n`blockAngle()` finds which way most of a block's edge runs, and `hatchRings()` fills it in that direction. That is why each neighbourhood has its own grain.\r\n\n`hatchRings()` also copes with holes, such as a square inside a ring road."}}},...K(O)},e={},a={args:{turn:90}},t={args:{outlines:!1,gap:1}};var c,p,h,m,l;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(h=(p=e.parameters)==null?void 0:p.docs)==null?void 0:h.source},description:{story:"The settings as designed.",...(l=(m=e.parameters)==null?void 0:m.docs)==null?void 0:l.description}}};var g,d,u,f,b;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    turn: 90
  }
}`,...(u=(d=a.parameters)==null?void 0:d.docs)==null?void 0:u.source},description:{story:"Hatching at right angles to the street.",...(b=(f=a.parameters)==null?void 0:f.docs)==null?void 0:b.description}}};var w,k,y,A,B;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    outlines: false,
    gap: 1
  }
}`,...(y=(k=t.parameters)==null?void 0:k.docs)==null?void 0:y.source},description:{story:"Without outlines, streets show up as gaps.",...(B=(A=t.parameters)==null?void 0:A.docs)==null?void 0:B.description}}};const G=["Default","AcrossTheStreet","HatchingOnly"];export{a as AcrossTheStreet,e as Default,t as HatchingOnly,G as __namedExportsOrder,z as default};
