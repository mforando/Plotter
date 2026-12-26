import{B as q,c as E}from"./cartoon-BpAg_fAX.js";import{m as I}from"./inks-H0oF3sUb.js";const B=(n,e)=>e?B(e,n%e):n,O={name:"spirograph",page:"A3 portrait",pens:[q],params:{ring:{value:105,min:20,max:150,about:"Teeth on the fixed ring"},wheel:{value:36,min:5,max:149,about:"Teeth on the rolling wheel"},pen:{value:.8,min:.1,max:1,step:.05,about:"How far out the pen hole is, 0 to 1"},copies:{value:4,min:1,max:12,about:"Repeats, each with the pen a little further in"}},draw:({ring:n,wheel:e,pen:H,copies:K},r)=>{const c=Math.min(r.width,r.height)/2-25,_=e/B(n,e)*240,p=[];for(let a=0;a<K;a+=1){const l=H*(1-a*.06),m=[];for(let i=0;i<=_;i+=1){const h=i/240*Math.PI*2,u=h*(n-e)/e,d=Math.abs(n-e)+e;m.push({x:r.width/2+c/d*((n-e)*Math.cos(h)+e*l*Math.cos(u)),y:r.height/2+c/d*((n-e)*Math.sin(h)-e*l*Math.sin(u))})}p.push(I(m))}return p}},P=`import { BLACK, makeLine } from '../lib/index.js'

const commonDivisor = (a, b) => (b ? commonDivisor(b, a % b) : a)

export const design = {
  name: 'spirograph',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    ring: { value: 105, min: 20, max: 150, about: 'Teeth on the fixed ring' },
    wheel: { value: 36, min: 5, max: 149, about: 'Teeth on the rolling wheel' },
    pen: { value: 0.8, min: 0.1, max: 1, step: 0.05, about: 'How far out the pen hole is, 0 to 1' },
    copies: { value: 4, min: 1, max: 12, about: 'Repeats, each with the pen a little further in' }
  },
  draw: ({ ring, wheel, pen, copies }, page) => {
    const radius = Math.min(page.width, page.height) / 2 - 25
    // The pattern closes after this many trips round the ring
    const turns = wheel / commonDivisor(ring, wheel)
    const steps = turns * 240
    const lines = []
    for (let copy = 0; copy < copies; copy += 1) {
      const arm = pen * (1 - copy * 0.06)
      const points = []
      for (let i = 0; i <= steps; i += 1) {
        const angle = (i / 240) * Math.PI * 2
        const roll = (angle * (ring - wheel)) / wheel
        const reach = Math.abs(ring - wheel) + wheel
        points.push({
          x: page.width / 2 + (radius / reach) * ((ring - wheel) * Math.cos(angle) + wheel * arm * Math.cos(roll)),
          y: page.height / 2 + (radius / reach) * ((ring - wheel) * Math.sin(angle) - wheel * arm * Math.sin(roll))
        })
      }
      lines.push(makeLine(points))
    }
    return lines
  }
}
`,G={title:"Generative/Spirograph",parameters:{designSource:P,docs:{description:{component:`A wheel rolls inside a ring with a pen through one of its holes. The maths is two circles added together.\r

The pattern closes when the wheel has gone round enough times for the teeth to line up again. Numbers that share a large factor close quickly, and numbers that share none make dense lace.\r

**Avoid patterns that keep crossing the middle.** Hundreds of wet lines through one spot will tear the paper. A smaller wheel leaves the centre open.\r

**Check the time estimate.** Each copy is one very long line. The figure above the drawing shows how much ink that is.`}}},...E(O)},t={},s={args:{ring:100,wheel:60,copies:8}},o={args:{copies:1}};var g,w,f,v,b;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(f=(w=t.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"The settings as designed.",...(b=(v=t.parameters)==null?void 0:v.docs)==null?void 0:b.description}}};var x,y,M,k,S;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ring: 100,
    wheel: 60,
    copies: 8
  }
}`,...(M=(y=s.parameters)==null?void 0:y.docs)==null?void 0:M.source},description:{story:"Closes after a few trips.",...(S=(k=s.parameters)==null?void 0:k.docs)==null?void 0:S.description}}};var T,A,D,L,C;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    copies: 1
  }
}`,...(D=(A=o.parameters)==null?void 0:A.docs)==null?void 0:D.source},description:{story:"One line, much quicker.",...(C=(L=o.parameters)==null?void 0:L.docs)==null?void 0:C.description}}};const N=["Default","Star","Single"];export{t as Default,o as Single,s as Star,N as __namedExportsOrder,G as default};
