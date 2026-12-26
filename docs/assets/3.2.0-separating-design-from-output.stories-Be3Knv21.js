import{B as b,c as q}from"./cartoon-BpAg_fAX.js";import"./inks-H0oF3sUb.js";const S={name:"separating-design-from-output",page:"A4 portrait",pens:[b],params:{squareSize:{value:10,min:2,max:40,about:"Side of each square in mm"},squareGap:{value:5,min:0,max:30,about:"Space between squares in mm"},squaresAcross:{value:12,min:1,max:30,about:"Number of columns"},squaresDown:{value:16,min:1,max:40,about:"Number of rows"}},draw:({squareSize:e,squareGap:o,squaresAcross:a,squaresDown:r},c)=>{const f=a*e+(a-1)*o,w=r*e+(r-1)*o,x=(c.width-f)/2,y=(c.height-w)/2,l=[];for(let i=0;i<r;i+=1){const n=y+(e+o)*i;for(let u=0;u<a;u+=1){const s=x+(e+o)*u;l.push({layer:0,stroke:!0,fill:!1,points:[{x:s,y:n},{x:s+e,y:n},{x:s+e,y:n+e},{x:s,y:n+e},{x:s,y:n}]})}}return l}},v=`import { BLACK } from '../lib/index.js'

export const design = {
  name: 'separating-design-from-output',
  page: 'A4 portrait',
  pens: [BLACK],
  params: {
    squareSize: { value: 10, min: 2, max: 40, about: 'Side of each square in mm' },
    squareGap: { value: 5, min: 0, max: 30, about: 'Space between squares in mm' },
    squaresAcross: { value: 12, min: 1, max: 30, about: 'Number of columns' },
    squaresDown: { value: 16, min: 1, max: 40, about: 'Number of rows' }
  },
  // Nothing in here mentions SVG, canvas or G-code. It only describes lines.
  draw: ({ squareSize, squareGap, squaresAcross, squaresDown }, page) => {
    const designWidth = squaresAcross * squareSize + (squaresAcross - 1) * squareGap
    const designHeight = squaresDown * squareSize + (squaresDown - 1) * squareGap
    // Share the leftover space equally, which centres the design
    const sideMargin = (page.width - designWidth) / 2
    const topMargin = (page.height - designHeight) / 2

    const allLines = []
    for (let down = 0; down < squaresDown; down += 1) {
      const y = topMargin + (squareSize + squareGap) * down
      for (let across = 0; across < squaresAcross; across += 1) {
        const x = sideMargin + (squareSize + squareGap) * across
        // Written out in full: this is what makeLine() and square() build for you
        allLines.push({
          layer: 0,
          stroke: true,
          fill: false,
          points: [
            { x: x, y: y },
            { x: x + squareSize, y: y },
            { x: x + squareSize, y: y + squareSize },
            { x: x, y: y + squareSize },
            { x: x, y: y }
          ]
        })
      }
    }
    return allLines
  }
}
`,L={title:"Tutorial/3 Cleaning things up/3.2.0 Separating design from output",parameters:{designSource:v,docs:{description:{component:`The most important lesson in the course. First make the design, a list of lines. Then, separately, turn it into a file.\r

The tutorial does this in three files. Along the way each line gains some information about itself:\r

- \`layer\`: which pen draws it\r
- \`stroke\`: whether the outline is drawn\r
- \`fill\`: whether it hides what is behind it\r
- \`points\`: where it goes\r

Because the design knows nothing about SVG, the same lines can go to the screen, an SVG file or G-code.\r

**A bug in the original:** the second and third files leave out the closing quote on \`d="\`, so the SVG they save is broken. Lesson 3.3 fixes it.\r

[Watch lesson 3.2.0 on YouTube](https://www.youtube.com/watch?v=VVQxkuV1YfA)`}}},...q(S)},t={};var h,m,d,p,g;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source},description:{story:"The settings used in the tutorial.",...(g=(p=t.parameters)==null?void 0:p.docs)==null?void 0:g.description}}};const k=["Default"];export{t as Default,k as __namedExportsOrder,L as default};
