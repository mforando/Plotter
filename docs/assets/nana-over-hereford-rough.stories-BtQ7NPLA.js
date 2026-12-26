import{j as S,k as O,d as j}from"./quilt-DFf6A8qO.js";import"./inks-H0oF3sUb.js";import{d as o,c as R}from"./nana-over-hereford-CAs-1Q3k.js";import"./portrait-GVVmf3ve.js";import"./engrave-DcuuF6QD.js";const A={...o,name:"nana-over-hereford-rough",params:{...o.params,roughness:{value:.7,min:0,max:4,step:.1,about:"How unsteady the hand is. 0 is ruler-straight"},bowing:{value:1.5,min:0,max:6,step:.5,about:"How much the strokes bend in the middle"},double:{value:!1,about:"Go over each stroke twice. Darker, and takes far longer"}},draw:({roughness:v,bowing:y,double:x,...a},H)=>{const T=S(a.seed+1e3);return R(a,H,{sketch:L=>O(L,T,{roughness:v,bowing:y,double:x})})}},D=`import { createRandom, roughLines } from '../lib/index.js'
import { compose, design as exact } from './nana-over-hereford.js'

export const design = {
  ...exact,
  name: 'nana-over-hereford-rough',
  params: {
    ...exact.params,
    // The lines are only 0.55mm apart, so a little goes a long way
    roughness: { value: 0.7, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    bowing: { value: 1.5, min: 0, max: 6, step: 0.5, about: 'How much the strokes bend in the middle' },
    double: { value: false, about: 'Go over each stroke twice. Darker, and takes far longer' }
  },
  draw: ({ roughness, bowing, double, ...params }, page) => {
    const random = createRandom(params.seed + 1000)
    // The same map, portrait and dots. Only the pen strokes are redrawn by hand.
    return compose(params, page, {
      sketch: (lines) => roughLines(lines, random, { roughness, bowing, double })
    })
  }
}
`,_={title:"Compositions/Nana over Hereford, rough",parameters:{designSource:D,docs:{description:{component:`*Nana over Hereford*, sketched by hand.\r

The map, names, dots and shading are the same as in the exact version. Here [rough.js](https://roughjs.com) redraws every crosshatching stroke, along with her hair and glasses. Strokes bend slightly, drift closer or further apart and miss their ends a little, as they would with a pen in the hand.\r

**What changes**\r

- The spacing is the same, so no detail is lost. Only their steadiness changes.\r
- The map stays exact, which makes the sketch stand out against it.\r

Strokes are cut after they are roughened, so none of them stray onto a road or water.\r

Raise \`roughness\` in small steps. Above about 1, strokes begin to tangle and fine detail goes. A wider \`gap\` gives them more room.\r

**How it works:** \`compose()\` in the exact version draws everything, and passes its pen strokes through \`roughLines()\` on the way. The full drawing code is on the *Nana over Hereford* page.\r

**Plotting it:** it takes about as long as the exact version. Leave \`double\` off: going over each stroke twice fills in the shadows and adds hours.\r

Map data: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Map style: OpenHistoricalMap Historical, CC0.`}}},...j(A,{penTable:!0})},e={},s={args:{roughness:1.6,bowing:2,gap:.85}},r={args:{showThrough:!1}};var n,t,i,h,d;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(i=(t=e.parameters)==null?void 0:t.docs)==null?void 0:i.source},description:{story:"The settings as designed.",...(d=(h=e.parameters)==null?void 0:h.docs)==null?void 0:d.description}}};var c,p,m,g,u;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    roughness: 1.6,
    bowing: 2,
    gap: 0.85
  }
}`,...(m=(p=s.parameters)==null?void 0:p.docs)==null?void 0:m.source},description:{story:"A looser sketch, with fewer and shakier strokes.",...(u=(g=s.parameters)==null?void 0:g.docs)==null?void 0:u.description}}};var l,w,f,b,k;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    showThrough: false
  }
}`,...(f=(w=r.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"Black ink on white paper, with the map only around her.",...(k=(b=r.parameters)==null?void 0:b.docs)==null?void 0:k.description}}};const G=["Default","Looser","WhiteFigure"];export{e as Default,s as Looser,r as WhiteFigure,G as __namedExportsOrder,_ as default};
