import{B as J,R as Q,d as U,w as V,e as q,f as X,g as Y,c as Z}from"./cartoon-BpAg_fAX.js";import{c as $,a as S,s as R}from"./inks-H0oF3sUb.js";const ee={name:"broken-grid",page:"A3 portrait",pens:[J,Q],params:{seed:{value:3,min:1,max:999,about:"Change this for a different drawing"},across:{value:12,min:4,max:24,about:"Number of columns"},radius:{value:85,min:20,max:120,about:"Size of the red disc in mm"},chaos:{value:1,min:0,max:2,step:.1,about:"How disturbed the squares are inside the disc"},margin:{value:30,min:10,max:60,about:"Margin in mm"}},draw:({seed:g,across:x,radius:b,chaos:f,margin:m},n)=>{const y=Y(g),j=U(g),t=(n.width-m*2)/x,s=t*.72,w=Math.floor((n.height-m*2)/t),F=(n.height-w*t)/2,c={x:n.width*.56,y:n.height*.4},G=$(c.x,c.y,b).points,d=[];for(let o=0;o<w;o+=1)for(let e=0;e<x;e+=1){const u=m+(e+.5)*t,M=F+(o+.5)*t,v=Math.max(0,1-Math.hypot(u-c.x,M-c.y)/b),h=(y()-.5)*v*f*Math.PI,z=p=>({x:u+p.x*Math.cos(h)-p.y*Math.sin(h),y:M+p.x*Math.sin(h)+p.y*Math.cos(h)}),O=S([R(-s/2,-s/2,s)],z);d.push(...V(O,j,{amount:v*f*6,size:14})),y()<.12&&d.push(...q(S([R(-s/2,-s/2,s)],z)[0].points,{gap:1.5,angle:45}))}let l=q(G,{gap:1.6,angle:20,layer:1});for(const o of d){const e=o.points;e.length>4&&Math.hypot(e[0].x-e.at(-1).x,e[0].y-e.at(-1).y)<1e-6&&(l=X(l,e,"outside"))}return[...d,...l]}},se=`import {
  BLACK, RED, circle, clipLines, createNoise, createRandom, hatch, mapPoints, square, wobble
} from '../lib/index.js'

export const design = {
  name: 'broken-grid',
  page: 'A3 portrait',
  pens: [BLACK, RED],
  params: {
    seed: { value: 3, min: 1, max: 999, about: 'Change this for a different drawing' },
    across: { value: 12, min: 4, max: 24, about: 'Number of columns' },
    radius: { value: 85, min: 20, max: 120, about: 'Size of the red disc in mm' },
    chaos: { value: 1, min: 0, max: 2, step: 0.1, about: 'How disturbed the squares are inside the disc' },
    margin: { value: 30, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, across, radius, chaos, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const pitch = (page.width - margin * 2) / across
    const size = pitch * 0.72
    const down = Math.floor((page.height - margin * 2) / pitch)
    const top = (page.height - down * pitch) / 2
    const sun = { x: page.width * 0.56, y: page.height * 0.4 }
    const disc = circle(sun.x, sun.y, radius).points

    const lines = []
    for (let row = 0; row < down; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const cx = margin + (column + 0.5) * pitch
        const cy = top + (row + 0.5) * pitch
        // 1 in the middle of the disc, 0 at its edge and beyond
        const near = Math.max(0, 1 - Math.hypot(cx - sun.x, cy - sun.y) / radius)
        const turn = (random() - 0.5) * near * chaos * Math.PI
        const place = (p) => ({
          x: cx + p.x * Math.cos(turn) - p.y * Math.sin(turn),
          y: cy + p.x * Math.sin(turn) + p.y * Math.cos(turn)
        })
        const box = mapPoints([square(-size / 2, -size / 2, size)], place)
        lines.push(...wobble(box, noise, { amount: near * chaos * 6, size: 14 }))
        if (random() < 0.12) {
          lines.push(...hatch(mapPoints([square(-size / 2, -size / 2, size)], place)[0].points, { gap: 1.5, angle: 45 }))
        }
      }
    }

    // Red hatching over the disc, but only between the squares it covers
    let red = hatch(disc, { gap: 1.6, angle: 20, layer: 1 })
    for (const line of lines) {
      const points = line.points
      const closed = points.length > 4 && Math.hypot(points[0].x - points.at(-1).x, points[0].y - points.at(-1).y) < 1e-6
      if (closed) red = clipLines(red, points, 'outside')
    }
    return [...lines, ...red]
  }
}
`,oe={title:"Compositions/Broken grid",parameters:{designSource:se,docs:{description:{component:`A calm grid, disturbed by a red disc. Two pens on A3.\r

**What it uses**\r

- The grid from lesson 2.5\r
- The controlled disorder from *Tumbling squares*, except that distance from the disc decides how much\r
- *Wobble*, stronger near the middle\r
- *Hatching* for the disc, clipped so that it only shows between the squares\r

**Plotting:** black, then red. The colours meet at the edges of the squares, so check your alignment with *Registration marks* first.`}}},...Z(ee,{penTable:!0})},a={},r={args:{chaos:0}},i={args:{chaos:2,radius:120}};var T,k,A,P,C;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:"{}",...(A=(k=a.parameters)==null?void 0:k.docs)==null?void 0:A.source},description:{story:"The settings as designed.",...(C=(P=a.parameters)==null?void 0:P.docs)==null?void 0:C.description}}};var L,N,B,D,E;r.parameters={...r.parameters,docs:{...(L=r.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    chaos: 0
  }
}`,...(B=(N=r.parameters)==null?void 0:N.docs)==null?void 0:B.source},description:{story:"No disorder at all, only the clipping.",...(E=(D=r.parameters)==null?void 0:D.docs)==null?void 0:E.description}}};var H,K,_,I,W;i.parameters={...i.parameters,docs:{...(H=i.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    chaos: 2,
    radius: 120
  }
}`,...(_=(K=i.parameters)==null?void 0:K.docs)==null?void 0:_.source},description:{story:"Twice the disorder over a wider area.",...(W=(I=i.parameters)==null?void 0:I.docs)==null?void 0:W.description}}};const ae=["Default","Still","Storm"];export{a as Default,r as Still,i as Storm,ae as __namedExportsOrder,oe as default};
