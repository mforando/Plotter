import{B as b,c as x}from"./cartoon-BpAg_fAX.js";import{s as S}from"./inks-H0oF3sUb.js";const y={name:"canvas-preview",page:"A4 portrait",pens:[b],params:{squareSize:{value:15,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:8,min:1,max:30,about:"Number of columns"},squaresDown:{value:12,min:1,max:40,about:"Number of rows"}},draw:({squareSize:e,squareGap:n,squaresAcross:a,squaresDown:r},i)=>{const h=a*e+(a-1)*n,w=r*e+(r-1)*n,g=(i.width-h)/2,q=(i.height-w)/2,u=[];for(let o=0;o<r;o+=1){const v=q+(e+n)*o;for(let t=0;t<a;t+=1){const f=g+(e+n)*t;u.push(S(f,v,e))}}return u}},A=`import { BLACK, square } from '../lib/index.js'

export const design = {
  name: 'canvas-preview',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 15, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 8, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 12, min: 1, max: 40, about: 'Number of rows' }
  },
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown }, page) => {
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
}
`,M={title:"Tutorial/3 Cleaning things up/3.3.0 (1) Canvas preview",parameters:{designSource:A,docs:{description:{component:`Until now you had to save a file and open it to see the drawing. This lesson adds a preview on the page, using the same list of lines.\r

A canvas is measured in pixels, so every position is multiplied by a scale. The tutorial uses 10 pixels per mm.\r

The preview you see here is this lesson's idea. It is \`drawCanvas()\`, and it also draws lines at the pen's real width.\r

[Watch lesson 3.3.0 on YouTube](https://www.youtube.com/watch?v=Cf0bhtWWX90)`}}},...x(y)},s={};var c,m,p,d,l;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(p=(m=s.parameters)==null?void 0:m.docs)==null?void 0:p.source},description:{story:"The settings used in the tutorial.",...(l=(d=s.parameters)==null?void 0:d.docs)==null?void 0:l.description}}};const T=["Default"];export{s as Default,T as __namedExportsOrder,M as default};
