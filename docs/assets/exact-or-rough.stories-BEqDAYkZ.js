import{B as P,e as R,z as B,l as D,g as j,c as q}from"./cartoon-BpAg_fAX.js";import{s as K,c as O,m as _,a as g}from"./inks-H0oF3sUb.js";const F={name:"exact-or-rough",page:"A4 landscape",pens:[P],params:{seed:{value:1,min:1,max:999,about:"Change this for a different hand"},roughness:{value:1.2,min:0,max:4,step:.1,about:"How unsteady the hand is. 0 is ruler-straight"},gap:{value:2.5,min:1,max:8,step:.5,about:"Distance between hatch lines in mm"},double:{value:!0,about:"Go over each line twice, as a sketch would. Takes twice as long"}},draw:({seed:H,roughness:i,gap:h,double:c},s)=>{const u=j(H),e=s.width/6;return[[K(-e*.9,-e*.9,e),0],[O(e*.35,-e*.1,e*.6),45],[_([{x:-e*.35,y:-e*.2},{x:e*.4,y:e},{x:-e*1.1,y:e},{x:-e*.35,y:-e*.2}]),120]].flatMap(([d,l])=>{const[p]=g([d],a=>({x:a.x+s.width*.27,y:a.y+s.height/2})),[o]=g([d],a=>({x:a.x+s.width*.75,y:a.y+s.height/2}));return[{...p,fill:!0},...R(p.points,{gap:h,angle:l}),{...o,fill:!0,stroke:!1},...B(o.points,u,{gap:h,angle:l,roughness:i,double:c}),...D([o],u,{roughness:i,double:c})]})}},G=`import { BLACK, circle, createRandom, hatch, makeLine, mapPoints, roughHatch, roughLines, square } from '../lib/index.js'

export const design = {
  name: 'exact-or-rough',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1.2, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    gap: { value: 2.5, min: 1, max: 8, step: 0.5, about: 'Distance between hatch lines in mm' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, gap, double }, page) => {
    const random = createRandom(seed)
    const size = page.width / 6
    // The same three shapes, back to front, each with its own hatching angle
    const shapes = [
      [square(-size * 0.9, -size * 0.9, size), 0],
      [circle(size * 0.35, -size * 0.1, size * 0.6), 45],
      [makeLine([
        { x: -size * 0.35, y: -size * 0.2 }, { x: size * 0.4, y: size }, { x: -size * 1.1, y: size }, { x: -size * 0.35, y: -size * 0.2 }
      ]), 120]
    ]
    return shapes.flatMap(([shape, angle]) => {
      const [exact] = mapPoints([shape], (p) => ({ x: p.x + page.width * 0.27, y: p.y + page.height / 2 }))
      const [rough] = mapPoints([shape], (p) => ({ x: p.x + page.width * 0.75, y: p.y + page.height / 2 }))
      return [
        { ...exact, fill: true },
        ...hatch(exact.points, { gap, angle }),
        // The true shape hides what is behind it, and only the sketch is drawn
        { ...rough, fill: true, stroke: false },
        ...roughHatch(rough.points, random, { gap, angle, roughness, double }),
        ...roughLines([rough], random, { roughness, double })
      ]
    })
  }
}
`,Y={title:"Effects/Rough/1 Exact or rough",parameters:{designSource:G,docs:{description:{component:`The same three shapes, drawn exactly on the left and roughly on the right.\r

The rough versions use [rough.js](https://roughjs.com) by Preet Shihn, which draws the way a person sketches: lines bow, corners overshoot and strokes are doubled. The results are ordinary lines, so they work with clipping, layers and everything else here.\r

| | Exact | Rough |\r
| --- | --- | --- |\r
| Suits | Patterns, optical effects, fine shading | Sketches, diagrams, loose and friendly pieces |\r
| Spacing | Always even | Uneven, and lines may touch |\r
| Edges | Clean | Overshoot by up to a millimetre or so |\r
| Several pens | Lines up precisely | Forgives small errors |\r
| Time | Shorter | About double, because of the second stroke |\r

**You can mix them.** Exact hatching inside a rough outline looks careful but handmade. The other way round looks like a neat diagram coloured in by hand.\r

| Exact effect | Rough version |\r
| --- | --- |\r
| \`hatch()\` | \`roughHatch()\` with six styles |\r
| \`stipple()\` | \`roughHatch()\` with \`style: 'dots'\` |\r
| \`wobble()\` | \`roughLines()\` |\r
| Any other effect | Pass its result to \`roughLines()\` |`}}},...q(F)},n={},r={args:{roughness:.4,double:!1}},t={args:{roughness:3.5}};var m,y,x,f,w;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(x=(y=n.parameters)==null?void 0:y.docs)==null?void 0:x.source},description:{story:"The settings as designed.",...(w=(f=n.parameters)==null?void 0:f.docs)==null?void 0:w.description}}};var b,k,v,z,L;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    roughness: 0.4,
    double: false
  }
}`,...(v=(k=r.parameters)==null?void 0:k.docs)==null?void 0:v.source},description:{story:"A steady hand, one stroke per line.",...(L=(z=r.parameters)==null?void 0:z.docs)==null?void 0:L.description}}};var S,T,A,C,E;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    roughness: 3.5
  }
}`,...(A=(T=t.parameters)==null?void 0:T.docs)==null?void 0:A.source},description:{story:"Barely holding together.",...(E=(C=t.parameters)==null?void 0:C.docs)==null?void 0:E.description}}};const I=["Default","Careful","Wild"];export{r as Careful,n as Default,t as Wild,I as __namedExportsOrder,Y as default};
