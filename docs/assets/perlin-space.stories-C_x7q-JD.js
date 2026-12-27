import{B as G,R as O,a5 as q,a6 as J,d as Q}from"./park-C7dsdaXF.js";import{c as B,m as k}from"./inks-H0oF3sUb.js";const V={name:"perlin-space",page:"A4 landscape",pens:[G,O,q],params:{seed:{value:1,min:1,max:999,about:"Change this for a different map"},loop:{value:1.6,min:.1,max:3.5,step:.1,about:"Size of the red loop. A bigger loop crosses more hills, so the ring gets more bumps"},offset:{value:10,min:0,max:50,step:.1,about:"Where on the map the loop sits"},slice:{value:0,min:0,max:3,step:.02,about:"Which sheet of the stack you are looking at. Move it slowly"},wobble:{value:.4,min:0,max:.8,step:.05,about:"How strongly the noise bends the ring"}},draw:({seed:I,loop:c,offset:p,slice:y,wobble:F},s)=>{const w=J(I),d=[],g=[],e=s.width*.42,u=s.height/2-e/2,f=s.width*.05,b=e/38,h=e/8;for(let o=0;o<38;o+=1)for(let t=0;t<38;t+=1){const n=(o+.5)*b,a=(t+.5)*b,m=w(p+n/h-4,p+a/h-4,y),L=b*.46*Math.min(1,Math.max(0,.5+m*.6));L>.12&&d.push(B(f+n,u+a,L))}const z=[],v=[],x=s.width*.75;for(let o=0;o<=360;o+=1){const t=o/180*Math.PI,n=Math.cos(t),a=Math.sin(t);z.push({x:f+e/2+n*c*h,y:u+e/2+a*c*h});const m=e*.32*(1+w(p+n*c,p+a*c,y)*F);v.push({x:x+n*m,y:s.height/2+a*m})}d.push(k(z,{layer:1}),k(v,{layer:1}),B(x,s.height/2,e*.32,{layer:2}));const M={y:u+e+s.height*.045,size:s.height*.024,color:"#55534d"};return g.push({...M,text:"The noise, and the loop we walk",x:f+e/2}),g.push({...M,text:"Blue: a plain circle. Red: bent by the loop",x}),{lines:d,labels:g}}},X=`import { BLACK, BLUE, RED, circle, createNoise3, makeLine } from '../lib/index.js'

export const design = {
  name: 'perlin-space',
  page: 'A4 landscape',
  pens: [BLACK, RED, BLUE],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different map' },
    loop: { value: 1.6, min: 0.1, max: 3.5, step: 0.1, about: 'Size of the red loop. A bigger loop crosses more hills, so the ring gets more bumps' },
    offset: { value: 10, min: 0, max: 50, step: 0.1, about: 'Where on the map the loop sits' },
    slice: { value: 0, min: 0, max: 3, step: 0.02, about: 'Which sheet of the stack you are looking at. Move it slowly' },
    wobble: { value: 0.4, min: 0, max: 0.8, step: 0.05, about: 'How strongly the noise bends the ring' }
  },
  draw: ({ seed, loop, offset, slice, wobble }, page) => {
    const noise = createNoise3(seed)
    const lines = []
    const labels = []
    const size = page.width * 0.42
    const top = page.height / 2 - size / 2
    const left = page.width * 0.05
    const cell = size / 38
    const zoom = size / 8 // the map is 8 units of noise wide

    // The map: a big dot is a high value
    for (let i = 0; i < 38; i += 1) {
      for (let j = 0; j < 38; j += 1) {
        const x = (i + 0.5) * cell
        const y = (j + 0.5) * cell
        const value = noise(offset + x / zoom - 4, offset + y / zoom - 4, slice)
        const radius = cell * 0.46 * Math.min(1, Math.max(0, 0.5 + value * 0.6))
        if (radius > 0.12) lines.push(circle(left + x, top + y, radius))
      }
    }

    // The loop, and the ring it makes. Both are drawn from the same 360 samples
    const onMap = []
    const ring = []
    const right = page.width * 0.75
    for (let i = 0; i <= 360; i += 1) {
      const angle = (i / 180) * Math.PI
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      onMap.push({ x: left + size / 2 + cos * loop * zoom, y: top + size / 2 + sin * loop * zoom })
      const radius = size * 0.32 * (1 + noise(offset + cos * loop, offset + sin * loop, slice) * wobble)
      ring.push({ x: right + cos * radius, y: page.height / 2 + sin * radius })
    }
    lines.push(makeLine(onMap, { layer: 1 }), makeLine(ring, { layer: 1 }), circle(right, page.height / 2, size * 0.32, { layer: 2 }))

    const text = { y: top + size + page.height * 0.045, size: page.height * 0.024, color: '#55534d' }
    labels.push({ ...text, text: 'The noise, and the loop we walk', x: left + size / 2 })
    labels.push({ ...text, text: 'Blue: a plain circle. Red: bent by the loop', x: right })
    return { lines, labels }
  }
}
`,$={title:"Generative/Perlin noise/Noise space",parameters:{designSource:X,docs:{description:{component:`A map of the noise with a loop drawn on it, and the ring that loop makes.\r

Big dots are high values. Where the red loop crosses big dots, the ring bulges out. Where it crosses small ones, the ring dips in.\r

**Try it:** move \`slice\` slowly. The map changes a little at a time, and so does the ring.`}}},...Q(V)},i={},r={args:{loop:.4}},l={args:{loop:3.4}};var A,S,E,T,j;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:"{}",...(E=(S=i.parameters)==null?void 0:S.docs)==null?void 0:E.source},description:{story:"The settings as designed.",...(j=(T=i.parameters)==null?void 0:T.docs)==null?void 0:j.description}}};var R,W,C,D,N;r.parameters={...r.parameters,docs:{...(R=r.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    loop: 0.4
  }
}`,...(C=(W=r.parameters)==null?void 0:W.docs)==null?void 0:C.source},description:{story:"A small loop crosses few hills, so the ring hardly changes shape.",...(N=(D=r.parameters)==null?void 0:D.docs)==null?void 0:N.description}}};var K,P,U,_,H;l.parameters={...l.parameters,docs:{...(K=l.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    loop: 3.4
  }
}`,...(U=(P=l.parameters)==null?void 0:P.docs)==null?void 0:U.source},description:{story:"A big loop gives a ring with many bumps.",...(H=(_=l.parameters)==null?void 0:_.docs)==null?void 0:H.description}}};const ee=["Default","SmallLoop","BigLoop"];export{l as BigLoop,i as Default,r as SmallLoop,ee as __namedExportsOrder,$ as default};
