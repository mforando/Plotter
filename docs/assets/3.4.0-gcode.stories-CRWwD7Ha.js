import{B as N,g as H,c as M}from"./cartoon-BpAg_fAX.js";import{s as _}from"./inks-H0oF3sUb.js";const k={name:"gcode",page:"A4 portrait",pens:[N],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},chance:{value:.66,min:0,max:1,step:.01,about:"How likely each square is to be drawn, 0 to 1"},squareSize:{value:15,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:8,min:1,max:30,about:"Number of columns"},squaresDown:{value:12,min:1,max:40,about:"Number of rows"}},draw:({seed:x,chance:v,squareSize:e,squareGap:n,squaresAcross:o,squaresDown:r},c)=>{const S=H(x),A=o*e+(o-1)*n,D=r*e+(r-1)*n,T=(c.width-A)/2,y=(c.height-D)/2,u=[];for(let t=0;t<r;t+=1){const G=y+(e+n)*t;for(let i=0;i<o;i+=1){const C=T+(e+n)*i;S()<v&&u.push(_(C,G,e))}}return u}},K=`import { BLACK, createRandom, square } from '../lib/index.js'

export const design = {
  name: 'gcode',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.66, min: 0, max: 1, step: 0.01, about: 'How likely each square is to be drawn, 0 to 1' },
    squareSize: { value: 15, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 8, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 12, min: 1, max: 40, about: 'Number of rows' }
  },
  draw: ({ seed, chance, squareSize, squareGap, squaresAcross, squaresDown }, page) => {
    const random = createRandom(seed)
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
        if (random() < chance) lines.push(square(x, y, squareSize))
      }
    }
    return lines
  }
}
`,E={title:"Tutorial/3 Cleaning things up/3.4.0 G-code",parameters:{designSource:K,docs:{description:{component:`G-code is a list of instructions for a machine: go here, lower the pen, draw to there, lift. This lesson writes it from the same list of lines.\r

**Do not send the tutorial's own G-code file to a UUNA TEK iDraw.** It was written for the author's machine, where Z8 is pen down and Z15 is pen up. On the iDraw's controller a bigger Z pushes the pen *down*, so both of those numbers mean "down" and the pen would drag across the page.\r

The **Save G-code** button here uses a separate iDraw profile. Read *Your UUNA TEK A3* before using it.\r

Two more things to know:\r

- The tutorial flips Y, because its machine measures from the bottom of the page. The iDraw profile measures from the top left.\r
- The original ignores \`fill\`, so it would draw the croppers as boxes. \`createGCODE()\` refuses filled shapes instead.\r

[Watch lesson 3.4.0 on YouTube](https://www.youtube.com/watch?v=3ke8haNqGdw)`}}},...M(k)},s={},a={args:{seed:12}};var d,m,h,p,l;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(h=(m=s.parameters)==null?void 0:m.docs)==null?void 0:h.source},description:{story:"The settings used in the tutorial.",...(l=(p=s.parameters)==null?void 0:p.docs)==null?void 0:l.description}}};var g,w,f,b,q;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    seed: 12
  }
}`,...(f=(w=a.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"The original gives a new pattern on every load. Here you pick one.",...(q=(b=a.parameters)==null?void 0:b.docs)==null?void 0:q.description}}};const R=["Default","AnotherSeed"];export{a as AnotherSeed,s as Default,R as __namedExportsOrder,E as default};
