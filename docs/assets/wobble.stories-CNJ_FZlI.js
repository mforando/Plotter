import{B as L,w as N,d as A,c as C}from"./cartoon-BpAg_fAX.js";import{m as B}from"./inks-H0oF3sUb.js";const j={name:"wobble",page:"A4 landscape",pens:[L],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},amount:{value:8,min:0,max:30,about:"How far points move, in mm"},size:{value:45,min:5,max:150,about:"Size of the bends in mm. Small is jittery, large is lazy"},gap:{value:2.5,min:1,max:10,step:.5,about:"Gap between lines in mm"}},draw:({seed:v,amount:z,size:S,gap:k},o)=>{const r=[];for(let s=35;s<=o.height-35;s+=k)r.push(B([{x:35,y:s},{x:o.width-35,y:s}]));return N(r,A(v),{amount:z,size:S})}},E=`import { BLACK, createNoise, makeLine, wobble } from '../lib/index.js'

export const design = {
  name: 'wobble',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    amount: { value: 8, min: 0, max: 30, about: 'How far points move, in mm' },
    size: { value: 45, min: 5, max: 150, about: 'Size of the bends in mm. Small is jittery, large is lazy' },
    gap: { value: 2.5, min: 1, max: 10, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ seed, amount, size, gap }, page) => {
    const margin = 35
    const lines = []
    for (let y = margin; y <= page.height - margin; y += gap) {
      lines.push(makeLine([{ x: margin, y }, { x: page.width - margin, y }]))
    }
    return wobble(lines, createNoise(seed), { amount, size })
  }
}
`,D={title:"Effects/Wobble",parameters:{designSource:E,docs:{description:{component:`Straight lines pushed around by noise.\r

Random numbers would shake every point separately and look like static. Noise changes gradually from place to place, so neighbouring lines bend together, like cloth or water.\r

\`wobble(lines, noise, { amount, size })\` first adds a point every millimetre, because a line with only two points has nothing to bend.\r

For a hand-drawn version, see *Effects / Rough / 3 Rough lines*.`}}},...C(j)},e={},a={args:{amount:2,size:6}},n={args:{amount:25,size:110}};var i,t,m,l,d;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(m=(t=e.parameters)==null?void 0:t.docs)==null?void 0:m.source},description:{story:"The settings as designed.",...(d=(l=e.parameters)==null?void 0:l.docs)==null?void 0:d.description}}};var p,c,u,g,b;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    amount: 2,
    size: 6
  }
}`,...(u=(c=a.parameters)==null?void 0:c.docs)==null?void 0:u.source},description:{story:"Small bends look hand-drawn.",...(b=(g=a.parameters)==null?void 0:g.docs)==null?void 0:b.description}}};var h,w,f,y,x;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    amount: 25,
    size: 110
  }
}`,...(f=(w=n.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"Large, slow bends.",...(x=(y=n.parameters)==null?void 0:y.docs)==null?void 0:x.description}}};const F=["Default","Nervous","Swell"];export{e as Default,a as Nervous,n as Swell,F as __namedExportsOrder,D as default};
