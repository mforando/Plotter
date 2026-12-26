import{B as K,l as _,g as D,c as E}from"./cartoon-BpAg_fAX.js";import{s as G,c as O,m as U}from"./inks-H0oF3sUb.js";const j={name:"rough-lines",page:"A4 landscape",pens:[K],params:{seed:{value:1,min:1,max:999,about:"Change this for a different hand"},roughness:{value:3,min:0,max:5,step:.1,about:"Unsteadiness in the last column. The first is always 0"},bowing:{value:1,min:0,max:6,step:.5,about:"How much straight lines bend in the middle"},double:{value:!0,about:"Go over each line twice, as a sketch would. Takes twice as long"}},draw:({seed:B,roughness:C,bowing:A,double:T},c)=>{const q=D(B),l=5,s=(c.width-40)/l,e=s*.68,d=[];for(let r=0;r<l;r+=1){const i=20+s*(r+.5),t=c.height/2,H=[G(i-e/2,t-s-e/2,e),O(i,t,e/2),...[0,1,2,3,4].map(u=>U([{x:i-e/2,y:t+s-e/2+u*e/4},{x:i+e/2,y:t+s-e/2+u*e/4}]))];d.push(..._(H,q,{roughness:C*r/(l-1),bowing:A,double:T}))}return d}},F=`import { BLACK, circle, createRandom, makeLine, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'rough-lines',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 3, min: 0, max: 5, step: 0.1, about: 'Unsteadiness in the last column. The first is always 0' },
    bowing: { value: 1, min: 0, max: 6, step: 0.5, about: 'How much straight lines bend in the middle' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, bowing, double }, page) => {
    const random = createRandom(seed)
    const columns = 5
    const cell = (page.width - 40) / columns
    const size = cell * 0.68
    const lines = []
    for (let i = 0; i < columns; i += 1) {
      const x = 20 + cell * (i + 0.5)
      const y = page.height / 2
      const shapes = [
        square(x - size / 2, y - cell - size / 2, size),
        circle(x, y, size / 2),
        // Straight lines, to show the bowing
        ...[0, 1, 2, 3, 4].map((n) => makeLine([
          { x: x - size / 2, y: y + cell - size / 2 + (n * size) / 4 },
          { x: x + size / 2, y: y + cell - size / 2 + (n * size) / 4 }
        ]))
      ]
      lines.push(...roughLines(shapes, random, { roughness: (roughness * i) / (columns - 1), bowing, double }))
    }
    return lines
  }
}
`,M={title:"Effects/Rough/3 Rough lines",parameters:{designSource:F,docs:{description:{component:`Redraws lines as if by hand, getting less steady from left to right.\r

\`roughLines(lines, random, { roughness, bowing, double })\` works on any lines, including a whole finished design.\r

- **roughness** moves the ends and shifts each stroke.\r
- **bowing** bends the middle of straight lines.\r
- **double** goes over everything twice, slightly differently each time.\r

**How this differs from wobble:** \`wobble()\` bends neighbouring lines together, like cloth. \`roughLines()\` treats every line separately, like someone drawing them one at a time.\r

Curves are thinned to a point every 6mm first. Raise \`spacing\` for a looser curve, or lower it to keep more detail.`}}},...E(j)},n={},o={args:{bowing:6,roughness:2}},a={args:{double:!1}};var m,h,g,p,b;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(g=(h=n.parameters)==null?void 0:h.docs)==null?void 0:g.source},description:{story:"The settings as designed.",...(b=(p=n.parameters)==null?void 0:p.docs)==null?void 0:b.description}}};var w,f,y,x,v;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    bowing: 6,
    roughness: 2
  }
}`,...(y=(f=o.parameters)==null?void 0:f.docs)==null?void 0:y.source},description:{story:"Long, lazy bends.",...(v=(x=o.parameters)==null?void 0:x.docs)==null?void 0:v.description}}};var k,z,L,S,R;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    double: false
  }
}`,...(L=(z=a.parameters)==null?void 0:z.docs)==null?void 0:L.source},description:{story:"One pass per line.",...(R=(S=a.parameters)==null?void 0:S.docs)==null?void 0:R.description}}};const N=["Default","Bowed","SingleStroke"];export{o as Bowed,n as Default,a as SingleStroke,N as __namedExportsOrder,M as default};
