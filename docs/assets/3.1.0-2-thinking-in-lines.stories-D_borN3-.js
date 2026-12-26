import{B as b,c as S}from"./cartoon-BpAg_fAX.js";import{m as v}from"./inks-H0oF3sUb.js";const L={name:"thinking-in-lines",page:"A4 portrait",pens:[b],params:{squareSize:{value:10,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:12,min:1,max:30,about:"Number of columns"},squaresDown:{value:16,min:1,max:40,about:"Number of rows"}},draw:({squareSize:n,squareGap:t,squaresAcross:o,squaresDown:r},p)=>{const f=o*n+(o-1)*t,w=r*n+(r-1)*t,y=(p.width-f)/2,q=(p.height-w)/2,c=[];for(let u=0;u<r;u+=1){const e=q+(n+t)*u;for(let l=0;l<o;l+=1){const i=y+(n+t)*l,s=[];s.push({x:i,y:e}),s.push({x:i+n,y:e}),s.push({x:i+n,y:e+n}),s.push({x:i,y:e+n}),s.push({x:i,y:e}),c.push(v(s))}}return c}},A=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'thinking-in-lines',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 12, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 16, min: 1, max: 40, about: 'Number of rows' }
  },
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown }, page) => {
    const designWidth = squaresAcross * squareSize + (squaresAcross - 1) * squareGap
    const designHeight = squaresDown * squareSize + (squaresDown - 1) * squareGap
    // Share the leftover space equally, which centres the design
    const sideMargin = (page.width - designWidth) / 2
    const topMargin = (page.height - designHeight) / 2

    // This is where we store our design
    const allLines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        // A line is a list of points...
        const points = []
        points.push({ x: x, y: y })
        points.push({ x: x + squareSize, y: y })
        points.push({ x: x + squareSize, y: y + squareSize })
        points.push({ x: x, y: y + squareSize })
        points.push({ x: x, y: y })
        // ...and a design is a list of lines
        allLines.push(makeLine(points))
      }
    }
    return allLines
  }
}
`,C={title:"Tutorial/3 Cleaning things up/3.1.0 (2) Thinking in lines",parameters:{designSource:A,docs:{description:{component:"Same drawing again, one step further. The tutorial gets here in three files:\r\n\n1. Collect the points of each square in a list called `line` and print it. This file draws nothing.\r\n2. Build the SVG path from that list.\r\n3. Collect every `line` in a list called `allLines`.\r\n\nSo a point is `{ x, y }`, a line is a list of points, and a design is a list of lines. Everything else in this project is built on that.\r\n\n[Watch lesson 3.1.0 on YouTube](https://www.youtube.com/watch?v=j7mBMcDFCgo)"}}},...S(L)},a={};var h,m,d,g,x;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.source},description:{story:"The settings used in the tutorial.",...(x=(g=a.parameters)==null?void 0:g.docs)==null?void 0:x.description}}};const D=["Default"];export{a as Default,D as __namedExportsOrder,C as default};
