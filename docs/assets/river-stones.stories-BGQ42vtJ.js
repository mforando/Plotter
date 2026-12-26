import{i as _,O as D,B as G,d as T,w as h,e as j,g as F,c as q}from"./cartoon-BpAg_fAX.js";import{m as I,c as J}from"./inks-H0oF3sUb.js";import{p as Q}from"./pack-CAcngil6.js";const V={name:"river-stones",page:"A3 landscape",pens:[_,D,G],params:{seed:{value:4,min:1,max:999,about:"Change this for a different drawing"},stones:{value:900,min:50,max:4e3,step:50,about:"Attempts at placing a stone"},largest:{value:34,min:10,max:60,about:"Largest stone radius in mm"},ripple:{value:2.4,min:1.2,max:8,step:.2,about:"Gap between water lines in mm"},margin:{value:25,min:10,max:60,about:"Margin in mm"}},draw:({seed:c,stones:z,largest:H,ripple:P,margin:e},l)=>{const r=F(c),m=T(c),p=l.width-e,d=l.height-e,u=[];for(let s=e+6;s<=d-6;s+=P)u.push(I([{x:e,y:s},{x:p,y:s}]));const o=h(u,m,{amount:5,size:60}),K={x:e+8,y:e+8,width:p-e-16,height:d-e-16},M=Q(r,K,{tries:z,smallest:4,largest:H,space:3});for(const{x:s,y:N,radius:i}of M){const g=h([J(s,N,i*.92,{layer:2,fill:!0})],m,{amount:i*.13,size:i*1.4})[0],U=r()*180;o.push(g);const W=r()<.35?1:2;o.push(...j(g.points,{gap:1+r()*2.2,angle:U,layer:W}))}return o}},X=`import {
  BLACK, BLUE, OCHRE, circle, createNoise, createRandom, hatch, makeLine, packCircles, wobble
} from '../lib/index.js'

export const design = {
  name: 'river-stones',
  page: 'A3 landscape',
  pens: [BLUE, OCHRE, BLACK],
  params: {
    seed: { value: 4, min: 1, max: 999, about: 'Change this for a different drawing' },
    stones: { value: 900, min: 50, max: 4000, step: 50, about: 'Attempts at placing a stone' },
    largest: { value: 34, min: 10, max: 60, about: 'Largest stone radius in mm' },
    ripple: { value: 2.4, min: 1.2, max: 8, step: 0.2, about: 'Gap between water lines in mm' },
    margin: { value: 25, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, stones, largest, ripple, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const right = page.width - margin
    const bottom = page.height - margin

    // Water first: straight lines, bent by noise
    const water = []
    for (let y = margin + 6; y <= bottom - 6; y += ripple) {
      water.push(makeLine([{ x: margin, y }, { x: right, y }]))
    }
    const lines = wobble(water, noise, { amount: 5, size: 60 })

    // Stones: filled, so the water stops at their edge
    const area = { x: margin + 8, y: margin + 8, width: right - margin - 16, height: bottom - margin - 16 }
    const packed = packCircles(random, area, { tries: stones, smallest: 4, largest, space: 3 })
    for (const { x, y, radius } of packed) {
      const outline = wobble([circle(x, y, radius * 0.92, { layer: 2, fill: true })], noise, {
        amount: radius * 0.13, size: radius * 1.4
      })[0]
      const angle = random() * 180
      lines.push(outline)
      const layer = random() < 0.35 ? 1 : 2
      lines.push(...hatch(outline.points, { gap: 1 + random() * 2.2, angle, layer }))
    }
    return lines
  }
}
`,ee={title:"Compositions/River stones",parameters:{designSource:X,docs:{description:{component:`Stones in moving water, in three pens on A3.\r

**What it uses**\r

- *Wobble* on straight lines for the water, and on circles so the stones are not perfect\r
- *Packed circles* to place the stones without touching\r
- *Overlapping*, so the water stops at each stone\r
- *Hatching*, with a random angle and gap for each stone\r

**Plotting:** blue, ochre, then black. Blue has many short lines where water meets stone, so expect plenty of pen lifts.`}}},...q(V,{penTable:!0})},n={},t={args:{stones:4e3,largest:12}},a={args:{stones:100,largest:60}};var b,w,f,x,y;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(f=(w=n.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"The settings as designed.",...(y=(x=n.parameters)==null?void 0:x.docs)==null?void 0:y.description}}};var v,C,k,L,B;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    stones: 4000,
    largest: 12
  }
}`,...(k=(C=t.parameters)==null?void 0:C.docs)==null?void 0:k.source},description:{story:"Many small stones.",...(B=(L=t.parameters)==null?void 0:L.docs)==null?void 0:B.description}}};var A,E,R,S,O;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    stones: 100,
    largest: 60
  }
}`,...(R=(E=a.parameters)==null?void 0:E.docs)==null?void 0:R.source},description:{story:"A few large ones.",...(O=(S=a.parameters)==null?void 0:S.docs)==null?void 0:O.description}}};const se=["Default","Pebbles","Boulders"];export{a as Boulders,n as Default,t as Pebbles,se as __namedExportsOrder,ee as default};
