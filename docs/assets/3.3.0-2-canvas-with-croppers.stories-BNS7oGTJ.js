import{B as m,E as W,d as B}from"./quilt-DFf6A8qO.js";import{s as D}from"./inks-H0oF3sUb.js";const _={name:"canvas-with-croppers",page:"A4 portrait",pens:[m,m],params:{squareSize:{value:15,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:10,min:1,max:30,about:"Number of columns"},squaresDown:{value:14,min:1,max:40,about:"Number of rows"},margin:{value:15,min:5,max:70,about:"Crop margin in mm"}},draw:({squareSize:e,squareGap:r,squaresAcross:n,squaresDown:o,margin:x},t)=>{const y=n*e+(n-1)*r,S=o*e+(o-1)*r,C=(t.width-y)/2,A=(t.height-S)/2,c=[];for(let i=0;i<o;i+=1){const T=A+(e+r)*i;for(let u=0;u<n;u+=1){const M=C+(e+r)*u;c.push(D(M,T,e))}}return W(t,c,x,{layer:1})}},G=`import { BLACK, addMargins, square } from '../lib/index.js'

export const design = {
  name: 'canvas-with-croppers',
  page: 'A4 portrait',
  // Squares are on layer 0 and croppers on layer 1, as in the original.
  // Both use the same pen.
  pens: [BLACK, BLACK],
  params: {
    squareSize: { value: 15, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 10, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 14, min: 1, max: 40, about: 'Number of rows' },
    margin: { value: 15, min: 5, max: 70, about: 'Crop margin in mm' }
  },
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown, margin }, page) => {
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
    return addMargins(page, lines, margin, { layer: 1 })
  }
}
`,K={title:"Tutorial/3 Cleaning things up/3.3.0 (2) Canvas with croppers",parameters:{designSource:G,docs:{description:{component:"The margin from lesson 2.6 returns, now as ordinary lines with `fill: true` and `stroke: false`. The canvas and the SVG both read those two values and need no special cases.\r\n\nThe croppers are on layer 1 and the squares on layer 0. The tutorial does not use layers any further than this. The **Layers** section picks up from here.\r\n\n[Watch lesson 3.3.0 on YouTube](https://www.youtube.com/watch?v=Cf0bhtWWX90)"}}},...B(_)},s={},a={args:{margin:28}};var p,d,h,l,g;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(h=(d=s.parameters)==null?void 0:d.docs)==null?void 0:h.source},description:{story:"The settings used in the tutorial.",...(g=(l=s.parameters)==null?void 0:l.docs)==null?void 0:g.description}}};var w,q,f,b,v;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    margin: 28
  }
}`,...(f=(q=a.parameters)==null?void 0:q.docs)==null?void 0:f.source},description:{story:"A wider margin slices through the squares.",...(v=(b=a.parameters)==null?void 0:b.docs)==null?void 0:v.description}}};const N=["Default","CutThrough"];export{a as CutThrough,s as Default,N as __namedExportsOrder,K as default};
