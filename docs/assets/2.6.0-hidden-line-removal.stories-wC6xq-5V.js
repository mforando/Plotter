import{B as D,D as H,c as W}from"./cartoon-BpAg_fAX.js";import{s as _}from"./inks-H0oF3sUb.js";const N={name:"hidden-line-removal",page:"A4 portrait",pens:[D],params:{squareSize:{value:10,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:20,min:1,max:30,about:"Number of columns"},squaresDown:{value:20,min:1,max:40,about:"Number of rows"},margin:{value:25,min:5,max:70,about:"Everything outside this margin is hidden, in mm"}},draw:({squareSize:e,squareGap:a,squaresAcross:r,squaresDown:t,margin:q},o)=>{const x=r*e+(r-1)*a,y=t*e+(t-1)*a,M=(o.width-x)/2,S=(o.height-y)/2,u=[];for(let i=0;i<t;i+=1){const A=S+(e+a)*i;for(let d=0;d<r;d+=1){const T=M+(e+a)*d;u.push(_(T,A,e))}}return H(o,u,q)}},k=`import { BLACK, addMargins, square } from '../lib/index.js'

export const design = {
  name: 'hidden-line-removal',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 20, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 20, min: 1, max: 40, about: 'Number of rows' },
    margin: { value: 25, min: 5, max: 70, about: 'Everything outside this margin is hidden, in mm' }
  },
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown, margin }, page) => {
    const designWidth = squaresAcross * squareSize + (squaresAcross - 1) * squareGap
    const designHeight = squaresDown * squareSize + (squaresDown - 1) * squareGap
    // Share the leftover space equally, which centres the design
    const sideMargin = (page.width - designWidth) / 2
    const topMargin = (page.height - designHeight) / 2

    // This grid is deliberately bigger than the paper
    const lines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        lines.push(square(x, y, squareSize))
      }
    }

    // Four filled blocks cover the edges, then the frame goes on top
    return addMargins(page, lines, margin)
  }
}
`,C={title:"Tutorial/2 Code vs script/2.6.0 Hidden line removal",parameters:{designSource:k,docs:{description:{component:`The grid is bigger than the paper. Four filled blocks cover the edges and a frame goes on top, giving a clean margin.\r

On screen the blocks hide the squares behind them. **A plotter would still draw those squares**, because a pen cannot be covered up. The lines have to be cut before plotting.\r

The tutorial leaves that step to other software. Here \`removeHidden()\` does it: for every filled shape, it cuts away the parts of earlier lines that fall inside.\r

**Try it:** switch **As plotted** off and on. The picture looks the same either way, and that is the point. The difference is that the file you save only contains the visible lines.\r

[Watch lesson 2.6.0 on YouTube](https://www.youtube.com/watch?v=p6l03tN4OMo)`}}},...W(N)},s={},n={args:{margin:60}};var c,m,l,h,p;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(l=(m=s.parameters)==null?void 0:m.docs)==null?void 0:l.source},description:{story:"The settings used in the tutorial.",...(p=(h=s.parameters)==null?void 0:h.docs)==null?void 0:p.description}}};var g,f,b,w,v;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    margin: 60
  }
}`,...(b=(f=n.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:"The same grid with more of it cut away.",...(v=(w=n.parameters)==null?void 0:w.docs)==null?void 0:v.description}}};const G=["Default","WideMargin"];export{s as Default,n as WideMargin,G as __namedExportsOrder,C as default};
