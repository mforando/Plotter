import{B as y,g as b,c as w}from"./cartoon-BpAg_fAX.js";import{m as L}from"./inks-H0oF3sUb.js";const v={name:"random-gaps",page:"A4 portrait",fixedPage:!0,pens:[y],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},step:{value:2,min:0,max:20,step:.5,about:"Largest random part of the gap, in mm"},minimum:{value:.5,min:.2,max:5,step:.1,about:"Smallest possible gap, in mm"}},draw:({seed:g,step:h,minimum:x})=>{const f=b(g),t=[];let e=30;for(;e<=267;)t.push(L([{x:60,y:e},{x:150,y:e}])),e=e+h*f()+x;return t}},_=`import { BLACK, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'random-gaps',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    step: { value: 2, min: 0, max: 20, step: 0.5, about: 'Largest random part of the gap, in mm' },
    minimum: { value: 0.5, min: 0.2, max: 5, step: 0.1, about: 'Smallest possible gap, in mm' }
  },
  draw: ({ seed, step, minimum }) => {
    const random = createRandom(seed)
    const lines = []
    let y = 30
    while (y <= 267) {
      lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      y = y + step * random() + minimum
    }
    return lines
  }
}
`,B={title:"Tutorial/2 Code vs script/2.4.0 (2) Random gaps",parameters:{designSource:_,docs:{description:{component:`Every line is drawn, but the gap to the next one is random: up to 2mm, plus 0.5mm.\r

The extra 0.5mm matters. Without it a gap could be almost zero, and the pen would go over the same spot until the paper tears.\r

This is the Python example \`sample_02_random_y.py\`.\r

[Watch lesson 2.4.0 on YouTube](https://www.youtube.com/watch?v=teqy3BJql8o)`}}},...w(v)},a={},s={args:{step:8}};var n,r,o,m,i;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(o=(r=a.parameters)==null?void 0:r.docs)==null?void 0:o.source},description:{story:"The settings used in the tutorial.",...(i=(m=a.parameters)==null?void 0:m.docs)==null?void 0:i.description}}};var p,d,u,c,l;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    step: 8
  }
}`,...(u=(d=s.parameters)==null?void 0:d.docs)==null?void 0:u.source},description:{story:"Larger gaps, more air.",...(l=(c=s.parameters)==null?void 0:c.docs)==null?void 0:l.description}}};const R=["Default","Loose"];export{a as Default,s as Loose,R as __namedExportsOrder,B as default};
