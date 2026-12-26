import{B as K,d as N,g as _,c as E}from"./cartoon-BpAg_fAX.js";import{m as P}from"./inks-H0oF3sUb.js";const j={name:"flow-field",page:"A3 landscape",pens:[K],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},size:{value:130,min:30,max:400,about:"Size of the swirls in mm"},gap:{value:2.2,min:1,max:8,step:.2,about:"Closest two lines may get, in mm"},longest:{value:160,min:10,max:400,step:10,about:"Longest line in mm"},margin:{value:25,min:5,max:60,about:"Margin in mm"}},draw:({seed:g,size:h,gap:a,longest:$,margin:c},p)=>{const I=N(g),u=_(g),m=1,d=new Map,f=(e,s)=>`${Math.floor(e/a)},${Math.floor(s/a)}`,y=e=>{if(e.x<c||e.y<c||e.x>p.width-c||e.y>p.height-c)return!1;for(let s=-1;s<=1;s+=1)for(let t=-1;t<=1;t+=1)for(const n of d.get(f(e.x+s*a,e.y+t*a))??[])if(Math.hypot(e.x-n.x,e.y-n.y)<a)return!1;return!0},x=(e,s)=>{const t=[];let n=e;for(;t.length*m<$/2;){const o=I(n.x/h,n.y/h)*Math.PI*2;if(n={x:n.x+Math.cos(o)*m*s,y:n.y+Math.sin(o)*m*s},!y(n))break;t.push(n)}return t},w=[];for(let e=0;e<12e3;e+=1){const s={x:u()*p.width,y:u()*p.height};if(!y(s))continue;const t=[...x(s,-1).reverse(),s,...x(s,1)];if(!(t.length*m<6)){for(const n of t){const o=f(n.x,n.y);d.has(o)||d.set(o,[]),d.get(o).push(n)}w.push(P(t))}}return w}},G=`import { BLACK, createNoise, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'flow-field',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    size: { value: 130, min: 30, max: 400, about: 'Size of the swirls in mm' },
    gap: { value: 2.2, min: 1, max: 8, step: 0.2, about: 'Closest two lines may get, in mm' },
    longest: { value: 160, min: 10, max: 400, step: 10, about: 'Longest line in mm' },
    margin: { value: 25, min: 5, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, size, gap, longest, margin }, page) => {
    const noise = createNoise(seed)
    const random = createRandom(seed)
    const step = 1

    // Remember where ink already is, in a grid of gap-sized cells, so checking
    // for neighbours only looks at the nine cells around a point.
    const cells = new Map()
    const key = (x, y) => \`\${Math.floor(x / gap)},\${Math.floor(y / gap)}\`
    const isFree = (p) => {
      if (p.x < margin || p.y < margin || p.x > page.width - margin || p.y > page.height - margin) return false
      for (let dx = -1; dx <= 1; dx += 1) {
        for (let dy = -1; dy <= 1; dy += 1) {
          for (const q of cells.get(key(p.x + dx * gap, p.y + dy * gap)) ?? []) {
            if (Math.hypot(p.x - q.x, p.y - q.y) < gap) return false
          }
        }
      }
      return true
    }

    // From a starting point, keep stepping in the direction the noise says
    const follow = (start, direction) => {
      const points = []
      let p = start
      while (points.length * step < longest / 2) {
        const angle = noise(p.x / size, p.y / size) * Math.PI * 2
        p = { x: p.x + Math.cos(angle) * step * direction, y: p.y + Math.sin(angle) * step * direction }
        if (!isFree(p)) break
        points.push(p)
      }
      return points
    }

    const lines = []
    for (let i = 0; i < 12000; i += 1) {
      const start = { x: random() * page.width, y: random() * page.height }
      if (!isFree(start)) continue
      const points = [...follow(start, -1).reverse(), start, ...follow(start, 1)]
      if (points.length * step < 6) continue
      for (const p of points) {
        const cell = key(p.x, p.y)
        if (!cells.has(cell)) cells.set(cell, [])
        cells.get(cell).push(p)
      }
      lines.push(makeLine(points))
    }
    return lines
  }
}
`,J={title:"Generative/Flow field",parameters:{designSource:G,docs:{description:{component:`Imagine an arrow at every spot on the paper, with noise deciding which way each one points. Drop a pen anywhere and follow the arrows.\r

Each line stops when it gets too close to another one. That keeps the spacing even and means the pen never soaks one spot, which makes this a good first long plot.\r

**Try it:** \`size\` changes the character completely. Small values curl, large ones sweep.`}}},...E(j)},r={},i={args:{size:50,longest:60}},l={args:{gap:1.2,longest:40}};var v,k,M,b,z;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:"{}",...(M=(k=r.parameters)==null?void 0:k.docs)==null?void 0:M.source},description:{story:"The settings as designed.",...(z=(b=r.parameters)==null?void 0:b.docs)==null?void 0:z.description}}};var F,C,L,S,A;i.parameters={...i.parameters,docs:{...(F=i.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    size: 50,
    longest: 60
  }
}`,...(L=(C=i.parameters)==null?void 0:C.docs)==null?void 0:L.source},description:{story:"Small swirls and short lines.",...(A=(S=i.parameters)==null?void 0:S.docs)==null?void 0:A.description}}};var T,q,B,D,R;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    gap: 1.2,
    longest: 40
  }
}`,...(B=(q=l.parameters)==null?void 0:q.docs)==null?void 0:B.source},description:{story:"Dense and slow to plot.",...(R=(D=l.parameters)==null?void 0:D.docs)==null?void 0:R.description}}};const Q=["Default","TightCurls","Fur"];export{r as Default,l as Fur,i as TightCurls,Q as __namedExportsOrder,J as default};
