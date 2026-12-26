import{B as y,c as g}from"./cartoon-BpAg_fAX.js";import{m as w}from"./inks-H0oF3sUb.js";const f={name:"simple-lines",page:"A4 portrait",fixedPage:!0,pens:[y],params:{step:{value:2,min:.5,max:20,step:.5,about:"Gap between lines in mm"}},draw:({step:h})=>{const t=[];let e=30;for(;e<=267;)t.push(w([{x:60,y:e},{x:150,y:e}])),e=e+h;return t}},x=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'simple-lines',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ step }) => {
    const lines = []
    let y = 30
    while (y <= 267) {
      lines.push(makeLine([{ x: 60, y }, { x: 150, y }]))
      // Without this, y never passes 267 and the loop never ends
      y = y + step
    }
    return lines
  }
}
`,A={title:"Tutorial/2 Code vs script/2.2.0 (1) Simple lines",parameters:{designSource:x,docs:{description:{component:"A `while` loop draws 119 horizontal lines, 2mm apart.\r\n\nEach time round, the loop draws a line at `y` and then moves `y` down by `step`. It stops once `y` passes 267, which leaves a 30mm margin at the bottom.\r\n\nIf `y` never changed, the loop would never end and the page would freeze. If that happens to you, look for a missing `y = y + step`.\r\n\n**Try it:** set `step` close to your pen's width and the lines merge into solid ink.\r\n\n[Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)"}}},...g(f)},s={},n={args:{step:.5}};var o,r,a,i,p;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(a=(r=s.parameters)==null?void 0:r.docs)==null?void 0:a.source},description:{story:"The settings used in the tutorial.",...(p=(i=s.parameters)==null?void 0:i.docs)==null?void 0:p.description}}};var m,l,c,d,u;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    step: 0.5
  }
}`,...(c=(l=n.parameters)==null?void 0:l.docs)==null?void 0:c.source},description:{story:"At 0.5mm most pens fill the gaps completely. It takes four times as long.",...(u=(d=n.parameters)==null?void 0:d.docs)==null?void 0:u.description}}};const L=["Default","Dense"];export{s as Default,n as Dense,L as __namedExportsOrder,A as default};
