import{B,j as M,d as A}from"./quilt-DFf6A8qO.js";import{d as L,c as R}from"./inks-H0oF3sUb.js";const S=(n,e,{tries:m=5e3,smallest:o=2,largest:d=40,space:c=1}={})=>{const t=[];for(let p=0;p<m;p+=1){const s={x:e.x+n()*e.width,y:e.y+n()*e.height};let a=Math.min(d,s.x-e.x,e.x+e.width-s.x,s.y-e.y,e.y+e.height-s.y);for(const l of t)if(a=Math.min(a,L(s,l)-l.radius-c),a<o)break;a>=o&&t.push({...s,radius:a})}return t},D={name:"packed-circles",page:"A3 landscape",pens:[B],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},tries:{value:6e3,min:100,max:12e3,step:100,about:"More tries fill smaller gaps"},smallest:{value:2,min:1,max:20,about:"Smallest radius in mm"},largest:{value:40,min:5,max:100,about:"Largest radius in mm"},ringGap:{value:3,min:1,max:20,about:"Distance between the rings inside each circle, in mm"}},draw:({seed:n,tries:e,smallest:m,largest:o,ringGap:d},c)=>{const t={x:20,y:20,width:c.width-40,height:c.height-40};return S(M(n),t,{tries:e,smallest:m,largest:o,space:1}).flatMap(({x:s,y:a,radius:l})=>{const h=[];for(let u=l;u>=1;u-=d)h.push(R(s,a,u));return h})}},K=`import { BLACK, circle, createRandom, packCircles } from '../lib/index.js'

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
`,j={title:"Generative/Packed circles",parameters:{designSource:K,docs:{description:{component:`Throw a dart at the paper. Grow a circle from that spot until it touches something. If it is too small, throw it away. Repeat thousands of times.\r

Big circles land early while there is room, and small ones fill in later. Nobody designs that mix of sizes. It falls out of the rule.\r

The placing is done by \`packCircles()\`, which only returns positions. What goes in each circle is up to you, and *River stones* fills them with hatching.`}}},...A(D)},r={},i={args:{ringGap:20,largest:18}};var g,f,x,b,y;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(x=(f=r.parameters)==null?void 0:f.docs)==null?void 0:x.source},description:{story:"The settings as designed.",...(y=(b=r.parameters)==null?void 0:b.docs)==null?void 0:y.description}}};var w,k,v,C,G;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ringGap: 20,
    largest: 18
  }
}`,...(v=(k=i.parameters)==null?void 0:k.docs)==null?void 0:v.source},description:{story:"Outlines only, many sizes.",...(G=(C=i.parameters)==null?void 0:C.docs)==null?void 0:G.description}}};const z=["Default","Bubbles"];export{i as Bubbles,r as Default,z as __namedExportsOrder,j as default};
