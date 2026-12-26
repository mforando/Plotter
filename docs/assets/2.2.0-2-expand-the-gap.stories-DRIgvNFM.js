import{B as w,c as x}from"./cartoon-BpAg_fAX.js";import{m as y}from"./inks-H0oF3sUb.js";const f={name:"expand-the-gap",page:"A4 portrait",fixedPage:!0,pens:[w],params:{step:{value:1,min:.5,max:10,step:.5,about:"First gap in mm"},growth:{value:1.02,min:1,max:1.3,step:.01,about:"Each gap is this many times the last one"}},draw:({step:s,growth:g})=>{const n=[];let e=30;for(;e<=267;)n.push(y([{x:60,y:e},{x:150,y:e}])),e=e+s,s=s*g;return n}},b=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'expand-the-gap',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 1, min: 0.5, max: 10, step: 0.5, about: 'First gap in mm' },
    growth: { value: 1.02, min: 1, max: 1.3, step: 0.01, about: 'Each gap is this many times the last one' }
  },
  draw: ({ step, growth }) => {
    const lines = []
    let y = 30
    while (y <= 267) {
      lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      y = y + step
      // The gap itself grows a little each time
      step = step * growth
    }
    return lines
  }
}
`,A={title:"Tutorial/2 Code vs script/2.2.0 (2) Expand the gap",parameters:{designSource:b,docs:{description:{component:`The same loop, with one extra line: \`step\` is multiplied by 1.02 every time round. The gaps start at 1mm and slowly open up.\r

Multiplying gives a smooth acceleration. Adding a fixed amount instead would give an even, more mechanical spread.\r

**Try it:** small changes to \`growth\` matter a lot, because they build up over the whole page.\r

[Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)`}}},...x(f)},t={},a={args:{growth:1.15}};var r,o,i,p,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:"{}",...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source},description:{story:"The settings used in the tutorial.",...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.description}}};var c,l,u,d,h;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    growth: 1.15
  }
}`,...(u=(l=a.parameters)==null?void 0:l.docs)==null?void 0:u.source},description:{story:"Only a few lines before the gaps run away.",...(h=(d=a.parameters)==null?void 0:d.docs)==null?void 0:h.description}}};const E=["Default","FastGrowth"];export{t as Default,a as FastGrowth,E as __namedExportsOrder,A as default};
