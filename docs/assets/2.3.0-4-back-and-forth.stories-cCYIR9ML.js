import{B as I,c as v}from"./cartoon-BpAg_fAX.js";import{m as T}from"./inks-H0oF3sUb.js";const k={name:"back-and-forth",page:"A4 portrait",fixedPage:!0,pens:[I],params:{step:{value:4,min:.5,max:10,step:.5,about:"Gap between lines in mm"},bothIndent:{value:30,min:0,max:44,about:"Indent when both counters line up, in mm"}},draw:({step:y,bothIndent:L})=>{const a=[];let t=30,e=1,n=1,s=!0;for(;t<=267;){let o=0;e===3&&(o=15),n===5&&(o=30),e===3&&n===5&&(o=L);const c={x:60+o,y:t},d={x:150-o,y:t};a.push(T(s?[c,d]:[d,c])),s=!s,t=t+y,e=e+1,n=n+1,e>3&&(e=1),n>5&&(n=1)}return a}},A=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'back-and-forth',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 4, min: 0.5, max: 10, step: 0.5, about: 'Gap between lines in mm' },
    bothIndent: { value: 30, min: 0, max: 44, about: 'Indent when both counters line up, in mm' }
  },
  draw: ({ step, bothIndent }) => {
    const lines = []
    let y = 30
    let counter1 = 1
    let counter2 = 1
    let drawingLeftToRight = true

    while (y <= 267) {
      let indent = 0
      if (counter1 === 3) indent = 15
      if (counter2 === 5) indent = 30
      if (counter1 === 3 && counter2 === 5) indent = bothIndent

      const left = { x: 60 + indent, y }
      const right = { x: 150 - indent, y }
      // Swap direction every line so the pen never flies back empty
      lines.push(makeLine(drawingLeftToRight ? [left, right] : [right, left]))
      drawingLeftToRight = !drawingLeftToRight

      y = y + step
      counter1 = counter1 + 1
      counter2 = counter2 + 1
      if (counter1 > 3) counter1 = 1
      if (counter2 > 5) counter2 = 1
    }
    return lines
  }
}
`,C={title:"Tutorial/2 Code vs script/2.3.0 (4) Back and forth",parameters:{designSource:A,docs:{description:{component:"Lines alternate direction: left to right, then right to left. The pen finishes each line next to the start of the next one, so it barely travels in the air.\r\n\nTurn on **Show travel** to see the pen-up moves in pink. In this project `optimise()` does the same job for any design.\r\n\n**A bug in the original:** when both counters line up, the code sets `index = 45` instead of `indent = 45`, so the indent stays at 30. Fixing the spelling would shrink that line to nothing, because 45mm from each end of a 90mm line meets in the middle. The `bothIndent` setting lets you explore up to 44.\r\n\n[Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)"}}},...v(k)},r={},i={args:{bothIndent:40}};var u,h,l,p,m;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(l=(h=r.parameters)==null?void 0:h.docs)==null?void 0:l.source},description:{story:"The settings used in the tutorial.",...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.description}}};var f,g,b,w,x;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    bothIndent: 40
  }
}`,...(b=(g=i.parameters)==null?void 0:g.docs)==null?void 0:b.source},description:{story:"Close to what the original seems to intend.",...(x=(w=i.parameters)==null?void 0:w.docs)==null?void 0:x.description}}};const R=["Default","LongIndent"];export{r as Default,i as LongIndent,R as __namedExportsOrder,C as default};
