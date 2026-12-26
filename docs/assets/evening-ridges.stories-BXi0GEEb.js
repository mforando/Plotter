import{O as j,R as q,i as F,d as P,j as W,k as G,c as I}from"./cartoon-BpAg_fAX.js";import{c as J,m as x,r as K}from"./inks-H0oF3sUb.js";const Q={name:"evening-ridges",page:"A3 portrait",pens:[j,q,F],params:{seed:{value:7,min:1,max:999,about:"Change this for a different landscape"},sunSize:{value:62,min:20,max:100,about:"Radius of the sun in mm"},ranges:{value:7,min:2,max:12,about:"Number of mountain ranges"},height:{value:55,min:10,max:100,about:"Height of the mountains in mm"},margin:{value:30,min:10,max:60,about:"Margin in mm"}},draw:({seed:B,sunSize:m,ranges:f,height:y,margin:n},s)=>{const b=P(B),l=s.width-n*2,o=[],t={x:s.width*.6,y:s.height*.32};o.push(J(t.x,t.y,m));let p=5;for(let e=t.y-m+p;e<t.y+m;e+=p){const r=Math.sqrt(m**2-(e-t.y)**2);o.push(x([{x:t.x-r,y:e},{x:t.x+r,y:e}])),p=Math.max(1,p*.95)}for(let e=0;e<f;e+=1){const r=e/Math.max(1,f-1),v=s.height*(.42+.42*r),U=r<.5?1:2,i=[];for(let a=n;a<=n+l;a+=1){const h=b(a/70,e*9.1),u=b(a/16,e*9.1+50)*.22;i.push({x:a,y:v-(h+u)*y})}const _=[...i,{x:i[i.length-1].x,y:s.height},{x:n,y:s.height},i[0]];o.push(x(_,{stroke:!1,fill:!0}));for(let a=0,h=0;h<s.height-v+y;a+=1)o.push(x(i.map(u=>({x:u.x,y:u.y+h})),{layer:U})),h+=1.4+a*(.35-r*.15)}return[...W(G(o),n,n,l,s.height-n*2),K(n,n,l,s.height-n*2,{layer:2})]}},V=`import {
  BLUE, OCHRE, RED, circle, clipToRect, createNoise, makeLine, rect, removeHidden
} from '../lib/index.js'

export const design = {
  name: 'evening-ridges',
  page: 'A3 portrait',
  pens: [OCHRE, RED, BLUE],
  params: {
    seed: { value: 7, min: 1, max: 999, about: 'Change this for a different landscape' },
    sunSize: { value: 62, min: 20, max: 100, about: 'Radius of the sun in mm' },
    ranges: { value: 7, min: 2, max: 12, about: 'Number of mountain ranges' },
    height: { value: 55, min: 10, max: 100, about: 'Height of the mountains in mm' },
    margin: { value: 30, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, sunSize, ranges, height, margin }, page) => {
    const noise = createNoise(seed)
    const width = page.width - margin * 2
    const lines = []

    // Sun: hatching that gets denser towards the horizon
    const sun = { x: page.width * 0.6, y: page.height * 0.32 }
    lines.push(circle(sun.x, sun.y, sunSize))
    let gap = 5
    for (let y = sun.y - sunSize + gap; y < sun.y + sunSize; y += gap) {
      const half = Math.sqrt(sunSize ** 2 - (y - sun.y) ** 2)
      lines.push(makeLine([{ x: sun.x - half, y }, { x: sun.x + half, y }]))
      gap = Math.max(1, gap * 0.95)
    }

    // Mountains, far to near. Each range is solid, so it hides what is behind.
    for (let i = 0; i < ranges; i += 1) {
      const near = i / Math.max(1, ranges - 1)
      const base = page.height * (0.42 + 0.42 * near)
      const layer = near < 0.5 ? 1 : 2
      const ridge = []
      for (let x = margin; x <= margin + width; x += 1) {
        const big = noise(x / 70, i * 9.1)
        const small = noise(x / 16, i * 9.1 + 50) * 0.22
        ridge.push({ x, y: base - (big + small) * height })
      }
      const shape = [
        ...ridge,
        { x: ridge[ridge.length - 1].x, y: page.height },
        { x: margin, y: page.height },
        ridge[0]
      ]
      lines.push(makeLine(shape, { stroke: false, fill: true }))
      // The slopes echo the ridge, spreading out as they fall
      for (let k = 0, drop = 0; drop < page.height - base + height; k += 1) {
        lines.push(makeLine(ridge.map((p) => ({ x: p.x, y: p.y + drop })), { layer }))
        drop += 1.4 + k * (0.35 - near * 0.15)
      }
    }

    const picture = clipToRect(
      removeHidden(lines), margin, margin, width, page.height - margin * 2
    )
    return [...picture, rect(margin, margin, width, page.height - margin * 2, { layer: 2 })]
  }
}
`,$={title:"Compositions/Evening ridges",parameters:{designSource:V,docs:{description:{component:`Mountains under a low sun, in three pens on A3.\r

**What it uses**\r

- *Expand the gap* (lesson 2.2) for the sun, whose lines close up towards the horizon\r
- Noise for the ridges, with a large slow wave and a small fast one added together\r
- *Overlapping*, so each range hides the one behind\r
- *Clipping* to keep everything inside the frame\r

**Plotting:** ochre, red, then blue. The frame is on the last pen, so it covers any small error at the edges.`}}},...I(Q,{penTable:!0})},g={},c={args:{sunSize:95,height:28,seed:21}},d={args:{ranges:12,height:35}};var w,R,k,E,M;g.parameters={...g.parameters,docs:{...(w=g.parameters)==null?void 0:w.docs,source:{originalSource:"{}",...(k=(R=g.parameters)==null?void 0:R.docs)==null?void 0:k.source},description:{story:"The settings as designed.",...(M=(E=g.parameters)==null?void 0:E.docs)==null?void 0:M.description}}};var S,L,z,H,C;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    sunSize: 95,
    height: 28,
    seed: 21
  }
}`,...(z=(L=c.parameters)==null?void 0:L.docs)==null?void 0:z.source},description:{story:"A larger sun and flatter land.",...(C=(H=c.parameters)==null?void 0:H.docs)==null?void 0:C.description}}};var T,N,O,D,A;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ranges: 12,
    height: 35
  }
}`,...(O=(N=d.parameters)==null?void 0:N.docs)==null?void 0:O.source},description:{story:"More layers of distance.",...(A=(D=d.parameters)==null?void 0:D.docs)==null?void 0:A.description}}};const ee=["Default","LowSun","ManyRanges"];export{g as Default,c as LowSun,d as ManyRanges,ee as __namedExportsOrder,$ as default};
