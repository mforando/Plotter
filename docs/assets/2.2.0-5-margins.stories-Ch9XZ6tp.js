import{B as f,c as y}from"./cartoon-BpAg_fAX.js";import{m as L}from"./inks-H0oF3sUb.js";const M={name:"margins",page:"A4 portrait",pens:[f],params:{sideMargin:{value:60,min:0,max:70,about:"Left and right margin in mm"},topBottomMargin:{value:60,min:0,max:70,about:"Top and bottom margin in mm"},step:{value:2,min:.5,max:20,step:.5,about:"Gap between lines in mm"}},draw:({sideMargin:t,topBottomMargin:s,step:w},{width:b,height:x})=>{const r=[];let e=s;for(;e<=x-s;)r.push(L([{x:t,y:e},{x:b-t,y:e}])),e=e+w;return r}},T=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'margins',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    sideMargin: { value: 60, min: 0, max: 70, about: 'Left and right margin in mm' },
    topBottomMargin: { value: 60, min: 0, max: 70, about: 'Top and bottom margin in mm' },
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ sideMargin, topBottomMargin, step }, { width, height }) => {
    const lines = []
    let y = topBottomMargin
    while (y <= height - topBottomMargin) {
      lines.push(makeLine([{ x: sideMargin, y }, { x: width - sideMargin, y }]))
      y = y + step
    }
    return lines
  }
}
`,A={title:"Tutorial/2 Code vs script/2.2.0 (5) Margins",parameters:{designSource:T,docs:{description:{component:`The same lines, but no fixed numbers. The start and end points are worked out from the page size and the margins.\r

This matters because the design now fits any paper. Change \`page\` to A3 and it fills the space without editing the code.\r

**Try it:** look for fixed numbers in your own sketches and ask whether each should depend on the page.\r

[Watch lesson 2.2.0 on YouTube](https://www.youtube.com/watch?v=CeRw9BIJEus)`}}},...y(M)},n={},a={args:{page:"A3 landscape"}};var o,i,m,p,d;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(m=(i=n.parameters)==null?void 0:i.docs)==null?void 0:m.source},description:{story:"The settings used in the tutorial.",...(d=(p=n.parameters)==null?void 0:p.docs)==null?void 0:d.description}}};var c,u,g,h,l;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    page: 'A3 landscape'
  }
}`,...(g=(u=a.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:"The same code on a larger sheet.",...(l=(h=a.parameters)==null?void 0:h.docs)==null?void 0:l.description}}};const k=["Default","LargerPaper"];export{n as Default,a as LargerPaper,k as __namedExportsOrder,A as default};
