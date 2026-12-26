import{B as c,c as m}from"./cartoon-BpAg_fAX.js";import{m as u}from"./inks-H0oF3sUb.js";const l={name:"corner-square",page:"A4 portrait",fixedPage:!0,pens:[c],params:{step:{value:2,min:.5,max:20,step:.5,about:"Gap between lines in mm"}},draw:({step:p})=>{const t=[];let e=0;for(;e<=60;)t.push(u([{x:150,y:e},{x:210,y:e}])),e=e+p;return t}},h=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'corner-square',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ step }) => {
    const lines = []
    let y = 0
    // 60mm x 60mm, tight against the top right corner of the paper
    while (y <= 60) {
      lines.push(makeLine([{ x: 150, y }, { x: 210, y }]))
      y = y + step
    }
    return lines
  }
}
`,f={title:"Tutorial/2 Code vs script/2.2.0 (4) Corner square",parameters:{designSource:h,docs:{description:{component:`A 60mm square of lines pushed tight into the top right corner.\r

This one is a test of position. If the page size or origin is wrong, a shape in the middle can still look fine, but a shape in the corner will be cut off or in the wrong place.\r

It draws right on the paper's edge, so check your calibration first.\r

[Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)`}}},...m(l)},n={};var r,s,o,a,i;n.parameters={...n.parameters,docs:{...(r=n.parameters)==null?void 0:r.docs,source:{originalSource:"{}",...(o=(s=n.parameters)==null?void 0:s.docs)==null?void 0:o.source},description:{story:"The settings used in the tutorial.",...(i=(a=n.parameters)==null?void 0:a.docs)==null?void 0:i.description}}};const w=["Default"];export{n as Default,w as __namedExportsOrder,f as default};
