import{B as i,c as d}from"./cartoon-BpAg_fAX.js";import{s}from"./inks-H0oF3sUb.js";const c={name:"template",page:"A4 portrait",fixedPage:!0,pens:[i],draw:()=>[s(30,30,30),s(70,30,30),s(110,30,30)]},p=`import { BLACK, square } from '../lib/index.js'

export const design = {
  name: 'template',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  draw: () => [
    square(30, 30, 30),
    square(70, 30, 30),
    square(110, 30, 30)
  ]
}
`,m={title:"Tutorial/2 Code vs script/2.1.0 Template",parameters:{designSource:p,docs:{description:{component:"The first drawing made by code: three squares.\r\n\nThe tutorial splits the SVG text into three parts. The `head` and `tail` never change, and the `body` holds the paths. Every later lesson only changes the body.\r\n\nIn this project `createSVG()` writes the head and tail, so a design only describes its lines.\r\n\nThe original lesson has the same template in p5.js, Processing, Node and Python. Those files are in `reference/drawing-machines-101`.\r\n\n[Watch lesson 2.1.0 on YouTube](https://www.youtube.com/watch?v=_rQPaB2O5kM)"}}},...d(c)},e={};var t,r,a,n,o;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:"{}",...(a=(r=e.parameters)==null?void 0:r.docs)==null?void 0:a.source},description:{story:"The settings used in the tutorial.",...(o=(n=e.parameters)==null?void 0:n.docs)==null?void 0:o.description}}};const u=["Default"];export{e as Default,u as __namedExportsOrder,m as default};
