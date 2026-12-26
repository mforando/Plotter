import{B as G,g as B,c as A}from"./cartoon-BpAg_fAX.js";import{c as L}from"./inks-H0oF3sUb.js";import{p as R}from"./pack-CAcngil6.js";const S={name:"packed-circles",page:"A3 landscape",pens:[G],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},tries:{value:6e3,min:100,max:12e3,step:100,about:"More tries fill smaller gaps"},smallest:{value:2,min:1,max:20,about:"Smallest radius in mm"},largest:{value:40,min:5,max:100,about:"Largest radius in mm"},ringGap:{value:3,min:1,max:20,about:"Distance between the rings inside each circle, in mm"}},draw:({seed:h,tries:f,smallest:b,largest:x,ringGap:w},r)=>{const y={x:20,y:20,width:r.width-40,height:r.height-40};return R(B(h),y,{tries:f,smallest:b,largest:x,space:1}).flatMap(({x:k,y:v,radius:C})=>{const t=[];for(let s=C;s>=1;s-=w)t.push(L(k,v,s));return t})}},D=`import { BLACK, circle, createRandom, packCircles } from '../lib/index.js'

export const design = {
  name: 'packed-circles',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    tries: { value: 6000, min: 100, max: 12000, step: 100, about: 'More tries fill smaller gaps' },
    smallest: { value: 2, min: 1, max: 20, about: 'Smallest radius in mm' },
    largest: { value: 40, min: 5, max: 100, about: 'Largest radius in mm' },
    ringGap: { value: 3, min: 1, max: 20, about: 'Distance between the rings inside each circle, in mm' }
  },
  draw: ({ seed, tries, smallest, largest, ringGap }, page) => {
    const area = { x: 20, y: 20, width: page.width - 40, height: page.height - 40 }
    const packed = packCircles(createRandom(seed), area, { tries, smallest, largest, space: 1 })
    return packed.flatMap(({ x, y, radius }) => {
      const rings = []
      for (let r = radius; r >= 1; r -= ringGap) rings.push(circle(x, y, r))
      return rings
    })
  }
}
`,z={title:"Generative/Packed circles",parameters:{designSource:D,docs:{description:{component:`Throw a dart at the paper. Grow a circle from that spot until it touches something. If it is too small, throw it away. Repeat thousands of times.\r

Big circles land early while there is room, and small ones fill in later. Nobody designs that mix of sizes. It falls out of the rule.\r

The placing is done by \`packCircles()\`, which only returns positions. What goes in each circle is up to you, and *River stones* fills them with hatching.`}}},...A(S)},e={},a={args:{ringGap:20,largest:18}};var i,n,o,c,l;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(o=(n=e.parameters)==null?void 0:n.docs)==null?void 0:o.source},description:{story:"The settings as designed.",...(l=(c=e.parameters)==null?void 0:c.docs)==null?void 0:l.description}}};var m,p,d,u,g;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    ringGap: 20,
    largest: 18
  }
}`,...(d=(p=a.parameters)==null?void 0:p.docs)==null?void 0:d.source},description:{story:"Outlines only, many sizes.",...(g=(u=a.parameters)==null?void 0:u.docs)==null?void 0:g.description}}};const I=["Default","Bubbles"];export{a as Bubbles,e as Default,I as __namedExportsOrder,z as default};
