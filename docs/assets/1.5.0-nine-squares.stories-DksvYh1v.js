import{B as i,c as u}from"./cartoon-BpAg_fAX.js";import{s as e}from"./inks-H0oF3sUb.js";const d={name:"nine-squares",page:"A4 portrait",fixedPage:!0,pens:[i],draw:()=>[e(30,30,30),e(70,30,30),e(110,30,30),e(30,70,30),e(70,70,30),e(110,70,30),e(30,110,30),e(70,110,30),e(110,110,30)]},m=`import { BLACK, square } from '../lib/index.js'

export const design = {
  name: 'nine-squares',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  draw: () => [
    square(30, 30, 30), square(70, 30, 30), square(110, 30, 30),
    square(30, 70, 30), square(70, 70, 30), square(110, 70, 30),
    square(30, 110, 30), square(70, 110, 30), square(110, 110, 30)
  ]
}
`,h={title:"Tutorial/1 Groundwork/1.5.0 Nine squares",parameters:{designSource:m,docs:{description:{component:`Nine 30mm squares on A4, written by hand as an SVG file. It shows how an SVG describes a drawing.\r

Two attributes make an SVG safe to plot:\r

- \`width="210mm" height="297mm"\` gives the real paper size.\r
- \`viewBox="0 0 210 297"\` makes one unit equal one millimetre.\r

With both in place, \`M 30,30 60,30\` means "put the pen down 30mm in and 30mm down, then draw a 30mm line to the right". Y grows down the page.\r

Each square needs five points, because the pen has to return to where it started.\r

**Try it:** save the SVG and open it in a text editor. Then plot it and measure a square with a ruler.\r

[Watch lesson 1.5.0 on YouTube](https://www.youtube.com/watch?v=rRkd4wMt_Ew)`}}},...u(d)},r={};var n,s,t,a,o;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(t=(s=r.parameters)==null?void 0:s.docs)==null?void 0:t.source},description:{story:"The settings used in the tutorial.",...(o=(a=r.parameters)==null?void 0:a.docs)==null?void 0:o.description}}};const w=["Default"];export{r as Default,w as __namedExportsOrder,h as default};
