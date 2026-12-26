import{B as O,a as b,g as T,c as _}from"./cartoon-BpAg_fAX.js";import{s as F,r as N}from"./inks-H0oF3sUb.js";const j={name:"stippling",page:"A4 landscape",pens:[O],params:{seed:{value:1,min:1,max:999,about:"Change this for a different scatter of dots"},gap:{value:1.3,min:.8,max:5,step:.1,about:"Distance between dots where it is darkest, in mm"},dot:{value:.3,min:.1,max:3,step:.1,about:"Dot size in mm. Above 0.5 they become small circles"},outline:{value:!0,about:"Draw round each box"}},draw:({seed:K,gap:c,dot:l,outline:m},i)=>{const u=T(K),e=i.width/7,r=e/5,p=e*5+r*4,d=(i.width-p)/2,h=(i.height-e*2-r)/2,t=[];for(let s=0;s<5;s+=1){const g=F(d+s*(e+r),h,e);m&&t.push(g),t.push(...b(g.points,u,{gap:c,dot:l,shade:(s+1)/5}))}const f=N(d,h+e+r,p,e);return m&&t.push(f),t.push(...b(f.points,u,{gap:c,dot:l,shade:({x:s})=>(s-d)/p})),t}},H=`import { BLACK, createRandom, rect, square, stipple } from '../lib/index.js'

export const design = {
  name: 'stippling',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different scatter of dots' },
    gap: { value: 1.3, min: 0.8, max: 5, step: 0.1, about: 'Distance between dots where it is darkest, in mm' },
    dot: { value: 0.3, min: 0.1, max: 3, step: 0.1, about: 'Dot size in mm. Above 0.5 they become small circles' },
    outline: { value: true, about: 'Draw round each box' }
  },
  draw: ({ seed, gap, dot, outline }, page) => {
    const random = createRandom(seed)
    const size = page.width / 7
    const space = size / 5
    const width = size * 5 + space * 4
    const left = (page.width - width) / 2
    const top = (page.height - size * 2 - space) / 2
    const lines = []

    // Top: five steps from light to dark
    for (let i = 0; i < 5; i += 1) {
      const box = square(left + i * (size + space), top, size)
      if (outline) lines.push(box)
      lines.push(...stipple(box.points, random, { gap, dot, shade: (i + 1) / 5 }))
    }

    // Bottom: one smooth fade, using a function for the shade
    const strip = rect(left, top + size + space, width, size)
    if (outline) lines.push(strip)
    lines.push(...stipple(strip.points, random, { gap, dot, shade: ({ x }) => (x - left) / width }))
    return lines
  }
}
`,P={title:"Effects/Stippling",parameters:{designSource:H,docs:{description:{component:`Shading with dots. More dots look darker, fewer look lighter, and there are no lines to give the area a direction.\r

\`stipple(points, random, { gap, shade, dot, layer })\` fills any closed shape. \`shade\` goes from 0 to 1. It can be one number, as in the five boxes, or a function that gives a different value at each spot, as in the fade below them.\r

Dots land at random but never too close together. Pure chance would leave clumps and holes, and a grid would show rows.\r

**Every dot is a pen lift, so stippling is slow.** Halving \`gap\` means about four times as many dots. Check the time estimate, and try a small area first.\r

**Look after your pen.** Thousands of taps can flatten a fine fibre tip. Use the lightest pressure that still leaves a mark, and lower the pen slowly.\r

For a hand-drawn version, see *Effects / Rough / 5 Rough stippling*.`}}},..._(j)},a={},o={args:{dot:1.8,gap:2.6}},n={args:{outline:!1}};var w,v,x,y,z;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:"{}",...(x=(v=a.parameters)==null?void 0:v.docs)==null?void 0:x.source},description:{story:"The settings as designed.",...(z=(y=a.parameters)==null?void 0:y.docs)==null?void 0:z.description}}};var D,k,A,B,C;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    dot: 1.8,
    gap: 2.6
  }
}`,...(A=(k=o.parameters)==null?void 0:k.docs)==null?void 0:A.source},description:{story:"Dots above 0.5mm are drawn as small circles.",...(C=(B=o.parameters)==null?void 0:B.docs)==null?void 0:C.description}}};var S,R,E,L,q;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    outline: false
  }
}`,...(E=(R=n.parameters)==null?void 0:R.docs)==null?void 0:E.source},description:{story:"Without outlines, the dots alone show the edges.",...(q=(L=n.parameters)==null?void 0:L.docs)==null?void 0:q.description}}};const U=["Default","Bubbles","NoOutline"];export{o as Bubbles,a as Default,n as NoOutline,U as __namedExportsOrder,P as default};
