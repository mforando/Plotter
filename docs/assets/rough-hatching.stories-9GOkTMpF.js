import{B as T,A as _,z as B,l as C,g as G,c as M}from"./cartoon-BpAg_fAX.js";import{s as q}from"./inks-H0oF3sUb.js";const K={name:"rough-hatching",page:"A4 landscape",pens:[T],params:{seed:{value:1,min:1,max:999,about:"Change this for a different hand"},roughness:{value:1,min:0,max:4,step:.1,about:"How unsteady the hand is. 0 is ruler-straight"},gap:{value:4,min:1.5,max:10,step:.5,about:"Distance between hatch lines in mm"},angle:{value:45,min:0,max:180,step:5,about:"Direction of the hatching in degrees"},double:{value:!0,about:"Go over each line twice, as a sketch would. Takes twice as long"}},draw:({seed:D,roughness:r,gap:L,angle:A,double:i},o)=>{const c=G(D),e=o.width/4.6,t=e/5,E=(o.width-e*3-t*2)/2,R=(o.height-e*2-t)/2;return _.flatMap((O,h)=>{const d=q(E+h%3*(e+t),R+Math.floor(h/3)*(e+t),e);return[...B(d.points,c,{style:O,gap:L,angle:A,roughness:r,double:i}),...C([d],c,{roughness:r,double:i})]})}},U=`import { BLACK, ROUGH_STYLES, createRandom, roughHatch, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'rough-hatching',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    gap: { value: 4, min: 1.5, max: 10, step: 0.5, about: 'Distance between hatch lines in mm' },
    angle: { value: 45, min: 0, max: 180, step: 5, about: 'Direction of the hatching in degrees' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, gap, angle, double }, page) => {
    const random = createRandom(seed)
    const size = page.width / 4.6
    const space = size / 5
    const left = (page.width - size * 3 - space * 2) / 2
    const top = (page.height - size * 2 - space) / 2
    // One box for each style: hachure, cross-hatch, zigzag, zigzag-line, dashed, dots
    return ROUGH_STYLES.flatMap((style, i) => {
      const box = square(left + (i % 3) * (size + space), top + Math.floor(i / 3) * (size + space), size)
      return [
        ...roughHatch(box.points, random, { style, gap, angle, roughness, double }),
        ...roughLines([box], random, { roughness, double })
      ]
    })
  }
}
`,F={title:"Effects/Rough/2 Rough hatching",parameters:{designSource:U,docs:{description:{component:`Six ways to fill a shape. Along the top: **hachure**, **cross-hatch** and **zigzag**. Below: **zigzag-line**, **dashed** and **dots**.\r

\`roughHatch(points, random, { style, gap, angle, roughness, double })\` fills any closed shape.\r

**Zigzag is the plotter's favourite.** Its lines join at the ends, so the pen runs back and forth and lifts far less often than with hachure.\r

**Dashed and zigzag-line are slow.** Every small mark is a pen lift.\r

For even spacing or a smooth range of greys, use *Effects / Hatching*.`}}},...M(K)},a={},s={args:{double:!1}},n={args:{gap:2,roughness:.7}};var g,u,l,p,m;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(l=(u=a.parameters)==null?void 0:u.docs)==null?void 0:l.source},description:{story:"The settings as designed.",...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.description}}};var f,b,w,z,x;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    double: false
  }
}`,...(w=(b=s.parameters)==null?void 0:b.docs)==null?void 0:w.source},description:{story:"Each line drawn once, in half the time.",...(x=(z=s.parameters)==null?void 0:z.docs)==null?void 0:x.description}}};var v,y,S,H,k;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    gap: 2,
    roughness: 0.7
  }
}`,...(S=(y=n.parameters)==null?void 0:y.docs)==null?void 0:S.source},description:{story:"A tighter gap gives a darker fill.",...(k=(H=n.parameters)==null?void 0:H.docs)==null?void 0:k.description}}};const I=["Default","OneStroke","Dense"];export{a as Default,n as Dense,s as OneStroke,I as __namedExportsOrder,F as default};
