import{B as g,c as x}from"./cartoon-BpAg_fAX.js";import{m as o}from"./inks-H0oF3sUb.js";const w={name:"every-third",page:"A4 portrait",fixedPage:!0,pens:[g],params:{step:{value:1.7,min:.5,max:10,step:.1,about:"Gap between lines in mm"},every:{value:3,min:2,max:12,about:"Which line in each group is short"}},draw:({step:f,every:a})=>{const s=[];let e=30,r=1;for(;e<=267;)r===a?s.push(o([{x:90,y:e},{x:150,y:e}])):s.push(o([{x:60,y:e},{x:150,y:e}])),e=e+f,r=r+1,r>a&&(r=1);return s}},b=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'every-third',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 1.7, min: 0.5, max: 10, step: 0.1, about: 'Gap between lines in mm' },
    every: { value: 3, min: 2, max: 12, about: 'Which line in each group is short' }
  },
  draw: ({ step, every }) => {
    const lines = []
    let y = 30
    let counter = 1
    while (y <= 267) {
      if (counter === every) {
        lines.push(makeLine([{ x: 90, y }, { x: 150, y }]))
      } else {
        lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      }
      y = y + step
      counter = counter + 1
      if (counter > every) counter = 1
    }
    return lines
  }
}
`,k={title:"Tutorial/2 Code vs script/2.3.0 (1) Every third line",parameters:{designSource:b,docs:{description:{component:"An `if` statement makes every third line shorter.\r\n\nA counter goes 1, 2, 3 and back to 1. When it reaches 3, the line starts at 90mm instead of 60mm. A single repeating rule is enough for the eye to see a pattern.\r\n\nThe tutorial compares with `==`. This version uses `===`, which also checks that both sides are the same type.\r\n\n[Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)"}}},...x(w)},t={},n={args:{every:5}};var i,c,p,m,u;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source},description:{story:"The settings used in the tutorial.",...(u=(m=t.parameters)==null?void 0:m.docs)==null?void 0:u.description}}};var h,l,d,y,v;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    every: 5
  }
}`,...(d=(l=n.parameters)==null?void 0:l.docs)==null?void 0:d.source},description:{story:"A slower rhythm.",...(v=(y=n.parameters)==null?void 0:y.docs)==null?void 0:v.description}}};const _=["Default","EveryFifth"];export{t as Default,n as EveryFifth,_ as __namedExportsOrder,k as default};
