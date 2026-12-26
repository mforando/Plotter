import{B as k,z as A,l as q,g as C,c as R}from"./cartoon-BpAg_fAX.js";import{s as S}from"./inks-H0oF3sUb.js";const B={name:"rough-stippling",page:"A4 landscape",pens:[k],params:{seed:{value:1,min:1,max:999,about:"Change this for a different hand"},gap:{value:1.8,min:1.2,max:6,step:.1,about:"Distance between dots in the darkest box, in mm"},dot:{value:.4,min:.2,max:3,step:.1,about:"Dot size in mm. Above 0.5 they become small loops"},roughness:{value:1,min:0,max:4,step:.1,about:"How unsteady the hand is. 0 is ruler-straight"}},draw:({seed:v,gap:y,dot:z,roughness:r},a)=>{const i=C(v),e=a.width/7,p=e/5,D=(a.width-e*5-p*4)/2,H=(a.height-e)/2,n=[];for(let o=0;o<5;o+=1){const d=S(D+o*(e+p),H,e),L=y/Math.sqrt((o+1)/5);n.push(...A(d.points,i,{style:"dots",gap:L,dot:z,roughness:r})),n.push(...q([d],i,{roughness:r}))}return n}},E=`import { BLACK, createRandom, roughHatch, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'rough-stippling',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    gap: { value: 1.8, min: 1.2, max: 6, step: 0.1, about: 'Distance between dots in the darkest box, in mm' },
    dot: { value: 0.4, min: 0.2, max: 3, step: 0.1, about: 'Dot size in mm. Above 0.5 they become small loops' },
    roughness: { value: 1, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
  },
  draw: ({ seed, gap, dot, roughness }, page) => {
    const random = createRandom(seed)
    const size = page.width / 7
    const space = size / 5
    const left = (page.width - size * 5 - space * 4) / 2
    const top = (page.height - size) / 2
    const lines = []
    for (let i = 0; i < 5; i += 1) {
      const box = square(left + i * (size + space), top, size)
      // Half as dark means half as many dots, so the gap grows by a square root
      const spread = gap / Math.sqrt((i + 1) / 5)
      lines.push(...roughHatch(box.points, random, { style: 'dots', gap: spread, dot, roughness }))
      lines.push(...roughLines([box], random, { roughness }))
    }
    return lines
  }
}
`,_={title:"Effects/Rough/5 Rough stippling",parameters:{designSource:E,docs:{description:{component:`Dots set out in loose rows, each nudged out of place.\r

Compare it with *Effects / Stippling*. There, dots keep a minimum distance and never line up. Here you can still sense the rows, which looks more like a printed texture or a pattern drawn by a patient person.\r

This version fills a shape with one even tone. For a fade or a shaded ball, use the exact \`stipple()\`, which can change tone from spot to spot.\r

rough.js places its dots with a random number that ignores the seed. \`roughHatch()\` works round that, so the same seed always gives the same dots.`}}},...R(B)},s={},t={args:{dot:2,gap:3.6}};var c,h,m,u,l;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(m=(h=s.parameters)==null?void 0:h.docs)==null?void 0:m.source},description:{story:"The settings as designed.",...(l=(u=s.parameters)==null?void 0:u.docs)==null?void 0:l.description}}};var g,f,b,w,x;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    dot: 2,
    gap: 3.6
  }
}`,...(b=(f=t.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:"Dots large enough to be drawn as little circles.",...(x=(w=t.parameters)==null?void 0:w.docs)==null?void 0:x.description}}};const j=["Default","Loops"];export{s as Default,t as Loops,j as __namedExportsOrder,_ as default};
