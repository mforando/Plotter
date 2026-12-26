import{B as b,g as w,c as v}from"./cartoon-BpAg_fAX.js";import{m as L}from"./inks-H0oF3sUb.js";const _={name:"random-lines-and-gaps",page:"A4 portrait",fixedPage:!0,pens:[b],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},chance:{value:.333,min:0,max:1,step:.001,about:"How likely each line is to be drawn, 0 to 1"},step:{value:2,min:0,max:20,step:.5,about:"Largest random part of the gap, in mm"},minimum:{value:.5,min:.2,max:5,step:.1,about:"Smallest possible gap, in mm"}},draw:({seed:g,chance:f,step:x,minimum:y})=>{const s=w(g),t=[];let e=30;for(;e<=267;)s()<f&&t.push(L([{x:60,y:e},{x:150,y:e}])),e=e+x*s()+y;return t}},C=`import { BLACK, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'random-lines-and-gaps',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.333, min: 0, max: 1, step: 0.001, about: 'How likely each line is to be drawn, 0 to 1' },
    step: { value: 2, min: 0, max: 20, step: 0.5, about: 'Largest random part of the gap, in mm' },
    minimum: { value: 0.5, min: 0.2, max: 5, step: 0.1, about: 'Smallest possible gap, in mm' }
  },
  draw: ({ seed, chance, step, minimum }) => {
    const random = createRandom(seed)
    const lines = []
    let y = 30
    while (y <= 267) {
      if (random() < chance) lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      y = y + step * random() + minimum
    }
    return lines
  }
}
`,B={title:"Tutorial/2 Code vs script/2.4.0 (3) Random lines and gaps",parameters:{designSource:C,docs:{description:{component:`Both ideas together. The gap is random, and each line has only a one in three chance of being drawn.\r

Two layers of randomness give clusters and empty stretches, a bit like a barcode or rock strata.\r

This is the Python example \`sample_03_simple+random_y.py\`.\r

[Watch lesson 2.4.0 on YouTube](https://www.youtube.com/watch?v=teqy3BJql8o)`}}},...v(_)},a={},n={args:{chance:.8}};var r,o,i,m,d;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:"{}",...(i=(o=a.parameters)==null?void 0:o.docs)==null?void 0:i.source},description:{story:"The settings used in the tutorial.",...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.description}}};var c,p,l,u,h;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    chance: 0.8
  }
}`,...(l=(p=n.parameters)==null?void 0:p.docs)==null?void 0:l.source},description:{story:"Most lines survive.",...(h=(u=n.parameters)==null?void 0:u.docs)==null?void 0:h.description}}};const T=["Default","Crowded"];export{n as Crowded,a as Default,T as __namedExportsOrder,B as default};
