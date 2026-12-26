import{O as d,R as g,B as f,c as y}from"./cartoon-BpAg_fAX.js";import{s as w,m as o,c as k}from"./inks-H0oF3sUb.js";const m=(e,n,s)=>[o([{x:e-5,y:n},{x:e+5,y:n}],{layer:s}),o([{x:e,y:n-5},{x:e,y:n+5}],{layer:s}),k(e,n,3,{layer:s})],x={name:"registration-marks",page:"A4 landscape",pens:[d,g,f],params:{inset:{value:12,min:8,max:30,about:"Distance of the marks from the paper edge, in mm"},rings:{value:12,min:3,max:30,about:"Number of nested squares"}},draw:({inset:e,rings:n},s)=>{const t=[];for(let a=0;a<3;a+=1)t.push(...m(e,e,a),...m(s.width-e,s.height-e,a));for(let a=1;a<=n;a+=1){const i=(s.height-e*4)*a/n;t.push(w((s.width-i)/2,(s.height-i)/2,i,{layer:a%3}))}return t}},b=`import { BLACK, OCHRE, RED, circle, makeLine, square } from '../lib/index.js'

const mark = (x, y, layer) => [
  makeLine([{ x: x - 5, y }, { x: x + 5, y }], { layer }),
  makeLine([{ x, y: y - 5 }, { x, y: y + 5 }], { layer }),
  circle(x, y, 3, { layer })
]

export const design = {
  name: 'registration-marks',
  page: 'A4 landscape',
  pens: [OCHRE, RED, BLACK],
  params: {
    inset: { value: 12, min: 8, max: 30, about: 'Distance of the marks from the paper edge, in mm' },
    rings: { value: 12, min: 3, max: 30, about: 'Number of nested squares' }
  },
  draw: ({ inset, rings }, page) => {
    const lines = []
    for (let layer = 0; layer < 3; layer += 1) {
      // Every pen draws the same marks in the same places
      lines.push(...mark(inset, inset, layer), ...mark(page.width - inset, page.height - inset, layer))
    }
    // Neighbouring squares use different pens, so any drift shows at once
    for (let i = 1; i <= rings; i += 1) {
      const size = ((page.height - inset * 4) * i) / rings
      lines.push(square((page.width - size) / 2, (page.height - size) / 2, size, { layer: i % 3 }))
    }
    return lines
  }
}
`,L={title:"Layers/Registration marks",parameters:{designSource:b,docs:{description:{component:`A test for how well your layers line up.\r

All three pens draw the same crosshair in two corners. If they land on top of each other, the pens are lined up. If you see a double cross, measure the gap and move the pen or the paper by that much.\r

The nested squares alternate between pens, so an error shows as uneven spacing.\r

**If the layers do not line up,** the usual causes are a pen sitting at a different angle in its holder, paper that moved during the swap, or a tip with a different shape. Tape all four corners and use pens from the same range.`}}},...y(x)},r={};var p,h,l,c,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(l=(h=r.parameters)==null?void 0:h.docs)==null?void 0:l.source},description:{story:"The settings as designed.",...(u=(c=r.parameters)==null?void 0:c.docs)==null?void 0:u.description}}};const R=["Default"];export{r as Default,R as __namedExportsOrder,L as default};
