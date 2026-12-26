import{B as C,l as S,y as A,g as D,c as R}from"./cartoon-BpAg_fAX.js";import{c as T}from"./inks-H0oF3sUb.js";const B={name:"rough-dashes",page:"A4 landscape",pens:[C],params:{seed:{value:1,min:1,max:999,about:"Change this for a different hand"},roughness:{value:1.2,min:0,max:4,step:.1,about:"How unsteady the hand is. 0 is ruler-straight"},on:{value:7,min:2,max:30,step:.5,about:"Length of the smallest dash in mm"},off:{value:3,min:1,max:20,step:.5,about:"Length of the gaps in mm"},rings:{value:14,min:1,max:30,about:"Number of circles"},double:{value:!1,about:"Go over each line twice, as a sketch would. Takes twice as long"}},draw:({seed:f,roughness:b,on:w,off:v,rings:o,double:x},a)=>{const y=D(f),L=Math.min(a.width,a.height)/2-20,t=[];for(let n=1;n<=o;n+=1){const k=T(a.width/2,a.height/2,L*n/o);t.push(...S(A([k],{on:w+n,off:v}),y,{roughness:b,double:x,spacing:4}))}return t}},K=`import { BLACK, circle, createRandom, dash, roughLines } from '../lib/index.js'

export const design = {
  name: 'rough-dashes',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1.2, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    on: { value: 7, min: 2, max: 30, step: 0.5, about: 'Length of the smallest dash in mm' },
    off: { value: 3, min: 1, max: 20, step: 0.5, about: 'Length of the gaps in mm' },
    rings: { value: 14, min: 1, max: 30, about: 'Number of circles' },
    double: { value: false, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, on, off, rings, double }, page) => {
    const random = createRandom(seed)
    const biggest = Math.min(page.width, page.height) / 2 - 20
    const lines = []
    for (let i = 1; i <= rings; i += 1) {
      const ring = circle(page.width / 2, page.height / 2, (biggest * i) / rings)
      // Cut exact dashes first, then redraw each one by hand
      lines.push(...roughLines(dash([ring], { on: on + i, off }), random, { roughness, double, spacing: 4 }))
    }
    return lines
  }
}
`,E={title:"Effects/Rough/4 Rough dashes",parameters:{designSource:K,docs:{description:{component:"Dashes that look flicked on by hand.\r\n\nTwo effects work one after the other here. `dash()` cuts the circles into even pieces, and `roughLines()` redraws each piece. The order matters: roughen first, and you would get tidy dashes along an untidy line.\r\n\nDouble strokes are off, because two passes over a short dash just look heavy."}}},...R(B)},e={},s={args:{on:3,off:4,roughness:3}};var r,i,h,c,d;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:"{}",...(h=(i=e.parameters)==null?void 0:i.docs)==null?void 0:h.source},description:{story:"The settings as designed.",...(d=(c=e.parameters)==null?void 0:c.docs)==null?void 0:d.description}}};var u,m,g,l,p;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    on: 3,
    off: 4,
    roughness: 3
  }
}`,...(g=(m=s.parameters)==null?void 0:m.docs)==null?void 0:g.source},description:{story:"Short, unsteady marks.",...(p=(l=s.parameters)==null?void 0:l.docs)==null?void 0:p.description}}};const G=["Default","Scratches"];export{e as Default,s as Scratches,G as __namedExportsOrder,E as default};
