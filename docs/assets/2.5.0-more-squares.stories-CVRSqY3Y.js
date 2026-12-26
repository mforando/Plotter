import{B as M,c as z}from"./cartoon-BpAg_fAX.js";import{s as D}from"./inks-H0oF3sUb.js";const G={name:"more-squares",page:"A4 portrait",pens:[M],params:{squareSize:{value:10,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:12,min:1,max:30,about:"Number of columns"},squaresDown:{value:16,min:1,max:40,about:"Number of rows"}},draw:({squareSize:e,squareGap:a,squaresAcross:o,squaresDown:n},u)=>{const x=o*e+(o-1)*a,S=n*e+(n-1)*a,v=(u.width-x)/2,y=(u.height-S)/2,c=[];for(let t=0;t<n;t+=1){const A=y+(e+a)*t;for(let i=0;i<o;i+=1){const T=v+(e+a)*i;c.push(D(T,A,e))}}return c}},_=`import { BLACK, square } from '../lib/index.js'

export const design = {
  name: 'more-squares',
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
    // The outer loop goes down the rows, the inner loop goes across each one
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
`,L={title:"Tutorial/2 Code vs script/2.5.0 More squares",parameters:{designSource:_,docs:{description:{component:"One loop inside another makes a grid of 12 by 16 squares.\r\n\nThe outer loop works out `y` for each row. The inner loop works out `x` for each square in it.\r\n\nTo centre the grid, add up its full size, subtract that from the page and halve what is left. There is one fewer gap than there are squares, which is why the sum uses `squaresAcross - 1`.\r\n\n[Watch lesson 2.5.0 on YouTube](https://www.youtube.com/watch?v=vzUsfInp-Mc)"}}},...z(G)},s={},r={args:{squareSize:14,squareGap:1}};var m,p,d,h,l;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(d=(p=s.parameters)==null?void 0:p.docs)==null?void 0:d.source},description:{story:"The settings used in the tutorial.",...(l=(h=s.parameters)==null?void 0:h.docs)==null?void 0:l.description}}};var g,q,w,f,b;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    squareSize: 14,
    squareGap: 1
  }
}`,...(w=(q=r.parameters)==null?void 0:q.docs)==null?void 0:w.source},description:{story:"Larger squares, small gaps.",...(b=(f=r.parameters)==null?void 0:f.docs)==null?void 0:b.description}}};const N=["Default","Tight"];export{s as Default,r as Tight,N as __namedExportsOrder,L as default};
