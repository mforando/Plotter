import{B as we,t as xe,d as ye}from"./quilt-DFf6A8qO.js";import{m as ve}from"./inks-H0oF3sUb.js";const Me={name:"perlin-rings",page:"A3 landscape",pens:[we],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},rings:{value:60,min:5,max:120,about:"Number of rings. They always fill the page, so more rings sit closer together"},wobble:{value:.45,min:0,max:.9,step:.05,about:"How strongly the noise bends each ring. 0 gives plain circles"},loop:{value:1.1,min:.1,max:6,step:.1,about:"Size of the loop through the noise. Bigger gives more bumps"},drift:{value:.02,min:0,max:.5,step:.005,about:"How far up the stack each ring moves. Small keeps neighbours alike, large makes them cross"},offset:{value:10,min:0,max:50,step:.1,about:"Where in the noise the loop sits"},outward:{value:0,min:-1,max:1,step:.1,about:"Above 0, the outer rings are wilder. Below 0, the inner ones are"},detail:{value:0,min:0,max:.5,step:.02,about:"Adds a second, finer noise"},twist:{value:0,min:-6,max:6,step:.1,about:"Turns each ring by this many degrees more than the last"},points:{value:360,min:3,max:720,about:"Points in each ring. Try 3 to 12"}},draw:({seed:pe,rings:f,wobble:me,loop:w,drift:de,offset:p,outward:he,detail:ge,twist:ue,points:h},m)=>{const x=xe(pe),g=[];for(let e=1;e<=f;e+=1){const s=me*(1+he*(2*e/f-1)),d=e*de,c=[];for(let u=0;u<=h;u+=1){const b=u%h/h*Math.PI*2,P=Math.cos(b)*w,C=Math.sin(b)*w,fe=x(p+P,p+C,d)+x(p+P*5,p+C*5,d+40)*ge,T=e*Math.max(.05,1+fe*s),B=b+e*ue*Math.PI/180;c.push({x:Math.cos(B)*T,y:Math.sin(B)*T})}g.push(c)}const be=g.flat(),[y,v,M,k]=["x","y"].flatMap(e=>be.reduce(([s,d],c)=>[Math.min(s,c[e]),Math.max(d,c[e])],[1/0,-1/0])),S=Math.min((m.width-40)/(v-y),(m.height-40)/(k-M));return g.map(e=>ve(e.map(s=>({x:m.width/2+(s.x-(y+v)/2)*S,y:m.height/2+(s.y-(M+k)/2)*S}))))}},ke=`import { BLACK, createNoise3, makeLine } from '../lib/index.js'

export const design = {
  name: 'perlin-rings',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    rings: { value: 60, min: 5, max: 120, about: 'Number of rings. They always fill the page, so more rings sit closer together' },
    wobble: { value: 0.45, min: 0, max: 0.9, step: 0.05, about: 'How strongly the noise bends each ring. 0 gives plain circles' },
    loop: { value: 1.1, min: 0.1, max: 6, step: 0.1, about: 'Size of the loop through the noise. Bigger gives more bumps' },
    drift: { value: 0.02, min: 0, max: 0.5, step: 0.005, about: 'How far up the stack each ring moves. Small keeps neighbours alike, large makes them cross' },
    offset: { value: 10, min: 0, max: 50, step: 0.1, about: 'Where in the noise the loop sits' },
    outward: { value: 0, min: -1, max: 1, step: 0.1, about: 'Above 0, the outer rings are wilder. Below 0, the inner ones are' },
    detail: { value: 0, min: 0, max: 0.5, step: 0.02, about: 'Adds a second, finer noise' },
    twist: { value: 0, min: -6, max: 6, step: 0.1, about: 'Turns each ring by this many degrees more than the last' },
    points: { value: 360, min: 3, max: 720, about: 'Points in each ring. Try 3 to 12' }
  },
  draw: ({ seed, rings, wobble, loop, drift, offset, outward, detail, twist, points: count }, page) => {
    const noise = createNoise3(seed)
    const shapes = []
    for (let ring = 1; ring <= rings; ring += 1) {
      const amount = wobble * (1 + outward * ((2 * ring) / rings - 1))
      const slice = ring * drift
      const points = []
      for (let i = 0; i <= count; i += 1) {
        // Walk round a circle in the noise. It ends where it began, so the ring joins up
        const angle = ((i % count) / count) * Math.PI * 2
        const x = Math.cos(angle) * loop
        const y = Math.sin(angle) * loop
        const value = noise(offset + x, offset + y, slice) + noise(offset + x * 5, offset + y * 5, slice + 40) * detail
        const radius = ring * Math.max(0.05, 1 + value * amount)
        const turned = angle + (ring * twist * Math.PI) / 180
        points.push({ x: Math.cos(turned) * radius, y: Math.sin(turned) * radius })
      }
      shapes.push(points)
    }

    // Make the whole drawing fit the page
    const all = shapes.flat()
    const [minX, maxX, minY, maxY] = ['x', 'y'].flatMap((k) =>
      all.reduce(([low, high], p) => [Math.min(low, p[k]), Math.max(high, p[k])], [Infinity, -Infinity]))
    const fit = Math.min((page.width - 40) / (maxX - minX), (page.height - 40) / (maxY - minY))
    return shapes.map((points) => makeLine(points.map((p) => ({
      x: page.width / 2 + (p.x - (minX + maxX) / 2) * fit,
      y: page.height / 2 + (p.y - (minY + maxY) / 2) * fit
    }))))
  }
}
`,Se={title:"Generative/Perlin noise/Rings",parameters:{designSource:ke,docs:{description:{component:`Circles inside circles, all bent by the same noise until they look like tree rings.\r

Based on the idea in [How to Create Emergent Complexity](https://penplotter.art/p/algorithmic-art-tutorial-emergent-complexity) from Ink & Algorithms. **Perlin noise / Explained** goes through it step by step.`}}},...ye(Me)},t={},n={args:{wobble:0}},a={args:{loop:2,detail:.16,wobble:.35}},o={args:{outward:1,loop:2.4,wobble:.4}},r={args:{twist:1.5,loop:1.4}},i={args:{points:7,twist:1,wobble:.3}},l={args:{drift:.3,rings:40,wobble:.35}};var A,I,X,Y,_;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:"{}",...(X=(I=t.parameters)==null?void 0:I.docs)==null?void 0:X.source},description:{story:"The settings as designed.",...(_=(Y=t.parameters)==null?void 0:Y.docs)==null?void 0:_.description}}};var E,L,N,H,R;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    wobble: 0
  }
}`,...(N=(L=n.parameters)==null?void 0:L.docs)==null?void 0:N.source},description:{story:"No noise at all: where every one of these drawings starts.",...(R=(H=n.parameters)==null?void 0:H.docs)==null?void 0:R.description}}};var W,j,z,D,F;a.parameters={...a.parameters,docs:{...(W=a.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    loop: 2,
    detail: 0.16,
    wobble: 0.35
  }
}`,...(z=(j=a.parameters)==null?void 0:j.docs)==null?void 0:z.source},description:{story:"More bumps, with a second, finer noise on top.",...(F=(D=a.parameters)==null?void 0:D.docs)==null?void 0:F.description}}};var K,O,G,$,q;o.parameters={...o.parameters,docs:{...(K=o.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    outward: 1,
    loop: 2.4,
    wobble: 0.4
  }
}`,...(G=(O=o.parameters)==null?void 0:O.docs)==null?void 0:G.source},description:{story:"Calm in the middle, wild at the edge.",...(q=($=o.parameters)==null?void 0:$.docs)==null?void 0:q.description}}};var J,Q,U,V,Z;r.parameters={...r.parameters,docs:{...(J=r.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    twist: 1.5,
    loop: 1.4
  }
}`,...(U=(Q=r.parameters)==null?void 0:Q.docs)==null?void 0:U.source},description:{story:"Each ring turns a little further than the last.",...(Z=(V=r.parameters)==null?void 0:V.docs)==null?void 0:Z.description}}};var ee,se,te,ne,ae;i.parameters={...i.parameters,docs:{...(ee=i.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    points: 7,
    twist: 1,
    wobble: 0.3
  }
}`,...(te=(se=i.parameters)==null?void 0:se.docs)==null?void 0:te.source},description:{story:"Seven points in each ring, turned as they grow.",...(ae=(ne=i.parameters)==null?void 0:ne.docs)==null?void 0:ae.description}}};var oe,re,ie,le,ce;l.parameters={...l.parameters,docs:{...(oe=l.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  args: {
    drift: 0.3,
    rings: 40,
    wobble: 0.35
  }
}`,...(ie=(re=l.parameters)==null?void 0:re.docs)==null?void 0:ie.source},description:{story:"Each ring looks at a very different sheet of noise, so they tangle.",...(ce=(le=l.parameters)==null?void 0:le.docs)==null?void 0:ce.description}}};const Pe=["Default","PlainCircles","RoughBark","WildEdges","Twisted","FewPoints","Tangled"],Be=Object.freeze(Object.defineProperty({__proto__:null,Default:t,FewPoints:i,PlainCircles:n,RoughBark:a,Tangled:l,Twisted:r,WildEdges:o,__namedExportsOrder:Pe,default:Se},Symbol.toStringTag,{value:"Module"}));export{t as D,Be as p,ke as r};
