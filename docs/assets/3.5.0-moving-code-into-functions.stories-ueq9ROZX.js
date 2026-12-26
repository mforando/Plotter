import{B as A,D as j,c as k}from"./cartoon-BpAg_fAX.js";import{s as W}from"./inks-H0oF3sUb.js";const C=({squareSize:n,squareGap:e,squaresAcross:a,squaresDown:s},t)=>{const M=a*n+(a-1)*e,v=s*n+(s-1)*e,x=(t.width-M)/2,S=(t.height-v)/2,d=[];for(let r=0;r<s;r+=1){const y=S+(n+e)*r;for(let u=0;u<a;u+=1){const D=x+(n+e)*u;d.push(W(D,y,n))}}return d},T={name:"moving-code-into-functions",page:"A4 portrait",pens:[A],params:{squareSize:{value:10,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:8,min:1,max:30,about:"Number of columns"},squaresDown:{value:10,min:1,max:40,about:"Number of rows"},margin:{value:30,min:5,max:70,about:"Margin in mm"},addMargin:{value:!1,about:"Use the finished addMargins(). In the tutorial it is still a placeholder"}},draw:({margin:n,addMargin:e,...a},s)=>{const t=C(a,s);return e?j(s,t,n):t}},_=`import { BLACK, addMargins, square } from '../lib/index.js'

// One function makes the design...
const makeDesign = ({ squareSize, squareGap, squaresAcross, squaresDown }, page) => {
  const designWidth = squaresAcross * squareSize + (squaresAcross - 1) * squareGap
  const designHeight = squaresDown * squareSize + (squaresDown - 1) * squareGap
  // Share the leftover space equally, which centres the design
  const sideMargin = (page.width - designWidth) / 2
  const topMargin = (page.height - designHeight) / 2

  const lines = []
  for (let down = 0; down < squaresDown; down += 1) {
    const y = topMargin + (squareSize + squareGap) * down
    for (let across = 0; across < squaresAcross; across += 1) {
      const x = sideMargin + (squareSize + squareGap) * across
      lines.push(square(x, y, squareSize))
    }
  }
  return lines
}

export const design = {
  name: 'moving-code-into-functions',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 8, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 10, min: 1, max: 40, about: 'Number of rows' },
    margin: { value: 30, min: 5, max: 70, about: 'Margin in mm' },
    addMargin: { value: false, about: 'Use the finished addMargins(). In the tutorial it is still a placeholder' }
  },
  // ...and the main function only says what happens, in order
  draw: ({ margin, addMargin, ...settings }, page) => {
    const lines = makeDesign(settings, page)
    return addMargin ? addMargins(page, lines, margin) : lines
  }
}
`,z={title:"Tutorial/3 Cleaning things up/3.5.0 Moving code into functions",parameters:{designSource:_,docs:{description:{component:"The last lesson tidies up. Saving, previewing and exporting move to `tools.js`, and the page gets boxes to type settings into. What remains is one function that makes the design.\r\n\nThis whole project is that idea carried on. `src/lib` is the `tools.js`, and the settings panel in Storybook replaces the input boxes.\r\n\n**Unfinished in the original:** `addMargins()` just returns what it was given, and the Update button does not call it. Turn on `addMargin` to use the working version from this project.\r\n\n[Watch lesson 3.5.0 on YouTube](https://www.youtube.com/watch?v=gNqaIGaOCyw)"}}},...k(T)},o={},i={args:{addMargin:!0,squaresAcross:14,squaresDown:20}};var c,g,m,l,p;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(m=(g=o.parameters)==null?void 0:g.docs)==null?void 0:m.source},description:{story:"The settings used in the tutorial.",...(p=(l=o.parameters)==null?void 0:l.docs)==null?void 0:p.description}}};var h,w,f,q,b;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    addMargin: true,
    squaresAcross: 14,
    squaresDown: 20
  }
}`,...(f=(w=i.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"addMargins() doing its job.",...(b=(q=i.parameters)==null?void 0:q.docs)==null?void 0:b.description}}};const B=["Default","WithMargins"];export{o as Default,i as WithMargins,B as __namedExportsOrder,z as default};
