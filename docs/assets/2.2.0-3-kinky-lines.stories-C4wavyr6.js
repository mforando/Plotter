import{B as x,c as y}from"./cartoon-BpAg_fAX.js";import{m as f}from"./inks-H0oF3sUb.js";const g={name:"kinky-lines",page:"A4 portrait",fixedPage:!0,pens:[x],params:{step:{value:2,min:.5,max:20,step:.5,about:"Gap between lines in mm"},kinkX:{value:90,min:60,max:150,about:"Where along the line the bend sits, in mm"},kinkDepth:{value:2,min:-30,max:30,about:"How far down the bend drops, in mm"}},draw:({step:k,kinkX:u,kinkDepth:w})=>{const s=[];let e=30;for(;e<=267;)s.push(f([{x:60,y:e},{x:u,y:e+w},{x:150,y:e}])),e=e+k;return s}},b=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'kinky-lines',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' },
    kinkX: { value: 90, min: 60, max: 150, about: 'Where along the line the bend sits, in mm' },
    kinkDepth: { value: 2, min: -30, max: 30, about: 'How far down the bend drops, in mm' }
  },
  draw: ({ step, kinkX, kinkDepth }) => {
    const lines = []
    let y = 30
    while (y <= 267) {
      // Three points now, with the middle one lower than the ends
      lines.push(makeLine([{ x: 60, y }, { x: kinkX, y: y + kinkDepth }, { x: 150, y }]))
      y = y + step
    }
    return lines
  }
}
`,L={title:"Tutorial/2 Code vs script/2.2.0 (3) Kinky lines",parameters:{designSource:b,docs:{description:{component:`Each line now has three points instead of two, and the middle one sits 2mm lower. One extra point turns flat stripes into a fold.\r

The bend is at 90mm while the line runs from 60 to 150, so it is off-centre and looks like light falling on a creased sheet.\r

**Try it:** move \`kinkX\`, or make \`kinkDepth\` negative to fold the other way.\r

[Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)`}}},...y(g)},n={},t={args:{kinkX:105,kinkDepth:25}};var i,o,a,r,m;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(a=(o=n.parameters)==null?void 0:o.docs)==null?void 0:a.source},description:{story:"The settings used in the tutorial.",...(m=(r=n.parameters)==null?void 0:r.docs)==null?void 0:m.description}}};var p,d,l,c,h;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    kinkX: 105,
    kinkDepth: 25
  }
}`,...(l=(d=t.parameters)==null?void 0:d.docs)==null?void 0:l.source},description:{story:"A 25mm drop reads as a chevron.",...(h=(c=t.parameters)==null?void 0:c.docs)==null?void 0:h.description}}};const X=["Default","DeepFold"];export{t as DeepFold,n as Default,X as __namedExportsOrder,L as default};
