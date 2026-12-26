import{B as C,c as H}from"./cartoon-BpAg_fAX.js";import{r as M}from"./inks-H0oF3sUb.js";import{c as K,a as _}from"./portrait-ByLMQUHX.js";import{p as t}from"./pearl-W8ZQ6pB2.js";const j={name:"tone-to-hatching",page:"A4 portrait",pens:[{...C,name:"Black 0.3",width:.3}],params:{gap:{value:.8,min:.5,max:3,step:.05,about:"Distance between hatch lines in mm"},lightest:{value:.06,min:0,max:.6,step:.02,about:"Anything lighter than this stays blank, 0 to 1"},outline:{value:!0,about:"Draw the edge of the figure"},flip:{value:!1,about:"Mirror the portrait"}},draw:({gap:P,lightest:D,outline:B,flip:L},o)=>{const s={x:12,y:12,width:o.width-24,height:o.height-24},n=Math.min(s.width,s.height*t.width/t.height),h=(o.width-n)/2,c=(o.height-n*t.height/t.width)/2,i=K(t,{x:h,y:c,width:n,flip:L}),S={rings:[M(h,c,n,i.height).points]};return[..._([S],i.tone,{frame:s,gap:P,lightest:D,streetTone:1,edgeTone:1,followStreets:!1}),...B?i.outline():[]]}},E=`import { BLACK, createPortrait, hatchPortrait, rect } from '../lib/index.js'
import pearl from '../assets/portraits/pearl.js'

export const design = {
  name: 'tone-to-hatching',
  page: 'A4 portrait',
  pens: [{ ...BLACK, name: 'Black 0.3', width: 0.3 }],
  params: {
    gap: { value: 0.8, min: 0.5, max: 3, step: 0.05, about: 'Distance between hatch lines in mm' },
    lightest: { value: 0.06, min: 0, max: 0.6, step: 0.02, about: 'Anything lighter than this stays blank, 0 to 1' },
    outline: { value: true, about: 'Draw the edge of the figure' },
    flip: { value: false, about: 'Mirror the portrait' }
  },
  draw: ({ gap, lightest, outline, flip }, page) => {
    const margin = 12
    const frame = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const width = Math.min(frame.width, (frame.height * pearl.width) / pearl.height)
    const x = (page.width - width) / 2
    const y = (page.height - (width * pearl.height) / pearl.width) / 2
    const portrait = createPortrait(pearl, { x, y, width, flip })
    // No map here, so the whole picture is one block
    const block = { rings: [rect(x, y, width, portrait.height).points] }
    return [
      ...hatchPortrait([block], portrait.tone, { frame, gap, lightest, streetTone: 1, edgeTone: 1, followStreets: false }),
      ...(outline ? portrait.outline() : [])
    ]
  }
}
`,V={title:"Tools/3 Tone to hatching",parameters:{designSource:E,docs:{description:{component:`How a picture becomes crosshatching, before any map is involved.\r

\`npm run portrait\` turns a picture into a tone map: one number for each spot, from 0 (blank) to 1 (darkest). Then \`hatchPortrait()\` builds up the tone in four passes, each at a new angle:\r

1. Along\r
2. Across\r
3. Diagonal\r
4. The other diagonal\r

Light areas get part of the first pass and dark areas get all four. Neighbouring lines stop at slightly different tones, so shading fades out and has no hard steps.\r

The amount of ink follows from the pen width and the gap. Two passes do not look twice as dark as one, because some lines cross, and the sums allow for that.\r

The picture is *Girl with a Pearl Earring* by Johannes Vermeer, about 1665, which is in the public domain.`}}},...H(j)},e={},a={args:{gap:1.6}},r={args:{lightest:.4}};var p,l,g,m,d;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(g=(l=e.parameters)==null?void 0:l.docs)==null?void 0:g.source},description:{story:"The settings as designed.",...(d=(m=e.parameters)==null?void 0:m.docs)==null?void 0:d.description}}};var u,f,w,b,y;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    gap: 1.6
  }
}`,...(w=(f=a.parameters)==null?void 0:f.docs)==null?void 0:w.source},description:{story:"Wide gaps, closer to a sketch.",...(y=(b=a.parameters)==null?void 0:b.docs)==null?void 0:y.description}}};var k,x,T,v,A;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    lightest: 0.4
  }
}`,...(T=(x=r.parameters)==null?void 0:x.docs)==null?void 0:T.source},description:{story:"Only the darker half is drawn.",...(A=(v=r.parameters)==null?void 0:v.docs)==null?void 0:A.description}}};const W=["Default","Loose","HighContrast"];export{e as Default,r as HighContrast,a as Loose,W as __namedExportsOrder,V as default};
