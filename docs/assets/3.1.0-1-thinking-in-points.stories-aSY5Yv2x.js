import{B as A,c as k}from"./cartoon-BpAg_fAX.js";import{m as D}from"./inks-H0oF3sUb.js";const M={name:"thinking-in-points",page:"A4 portrait",pens:[A],params:{squareSize:{value:10,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:12,min:1,max:30,about:"Number of columns"},squaresDown:{value:16,min:1,max:40,about:"Number of rows"}},draw:({squareSize:n,squareGap:s,squaresAcross:t,squaresDown:r},u)=>{const w=t*n+(t-1)*s,b=r*n+(r-1)*s,q=(u.width-w)/2,f=(u.height-b)/2,m=[];for(let i=0;i<r;i+=1){const o=f+(n+s)*i;for(let c=0;c<t;c+=1){const a=q+(n+s)*c,p={x:a,y:o},y={x:a+n,y:o},v={x:a+n,y:o+n},S={x:a,y:o+n};m.push(D([p,y,v,S,p]))}}return m}},T=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'thinking-in-points',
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

    const lines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        // Name the corners first, then join them up
        const p1 = { x: x, y: y }
        const p2 = { x: x + squareSize, y: y }
        const p3 = { x: x + squareSize, y: y + squareSize }
        const p4 = { x: x, y: y + squareSize }
        lines.push(makeLine([p1, p2, p3, p4, p1]))
      }
    }
    return lines
  }
}
`,_={title:"Tutorial/3 Cleaning things up/3.1.0 (1) Thinking in points",parameters:{designSource:T,docs:{description:{component:"The drawing is the same as lesson 2.5. The change is in how the code thinks.\r\n\nEach corner becomes an object with an `x` and a `y`, called `p1` to `p4`. Named points are easier to move, rotate or bend than numbers buried in a string.\r\n\n[Watch lesson 3.1.0 on YouTube](https://www.youtube.com/watch?v=j7mBMcDFCgo)"}}},...k(M)},e={};var d,h,g,l,x;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(g=(h=e.parameters)==null?void 0:h.docs)==null?void 0:g.source},description:{story:"The settings used in the tutorial.",...(x=(l=e.parameters)==null?void 0:l.docs)==null?void 0:x.description}}};const B=["Default"];export{e as Default,B as __namedExportsOrder,_ as default};
