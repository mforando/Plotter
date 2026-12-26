import{m as j,o as A,j as B,c as M}from"./cartoon-BpAg_fAX.js";import{c as R,a as _}from"./portrait-ByLMQUHX.js";import"./inks-H0oF3sUb.js";import{m as n}from"./london-1895-CMFjECJi.js";import{p as E}from"./pearl-W8ZQ6pB2.js";const F={name:"street-hatching",page:"A3 portrait",paper:"#f6efdf",pens:[{name:"Portrait ink",color:"#23222b",width:.3}],params:{gap:{value:.65,min:.5,max:2,step:.05,about:"Distance between hatch lines in mm"},streetTone:{value:.5,min:.3,max:1,step:.02,about:"How dark it must be before streets are inked over. 1 keeps them all open"},edgeTone:{value:.4,min:0,max:1,step:.05,about:"How dark it must be before kerbs are drawn. 1 leaves them out"},followStreets:{value:!0,about:"Hatch each block along its own streets. Off uses one direction everywhere"}},draw:({gap:v,streetTone:x,edgeTone:S,followStreets:P},H)=>{const o=j(n,H),{frame:e,scale:s}=o,O=R(E,{x:e.x-92*s,y:e.y-36*s,width:400*s}),D=_(A(n,o),O.tone,{frame:e,gap:v,streetTone:x,edgeTone:S,followStreets:P});return B(D,e.x,e.y,e.width,e.height)}},q=`import { clipToRect, createPortrait, fitMap, hatchPortrait, mapBlocks } from '../lib/index.js'
import map from '../assets/maps/london-1895.js'
import pearl from '../assets/portraits/pearl.js'

export const design = {
  name: 'street-hatching',
  page: 'A3 portrait',
  paper: '#f6efdf',
  pens: [{ name: 'Portrait ink', color: '#23222b', width: 0.3 }],
  params: {
    gap: { value: 0.65, min: 0.5, max: 2, step: 0.05, about: 'Distance between hatch lines in mm' },
    streetTone: { value: 0.5, min: 0.3, max: 1, step: 0.02, about: 'How dark it must be before streets are inked over. 1 keeps them all open' },
    edgeTone: { value: 0.4, min: 0, max: 1, step: 0.05, about: 'How dark it must be before kerbs are drawn. 1 leaves them out' },
    followStreets: { value: true, about: 'Hatch each block along its own streets. Off uses one direction everywhere' }
  },
  draw: ({ gap, streetTone, edgeTone, followStreets }, page) => {
    const fit = fitMap(map, page)
    const { frame, scale } = fit
    const portrait = createPortrait(pearl, { x: frame.x - 92 * scale, y: frame.y - 36 * scale, width: 400 * scale })
    const lines = hatchPortrait(mapBlocks(map, fit), portrait.tone, { frame, gap, streetTone, edgeTone, followStreets })
    return clipToRect(lines, frame.x, frame.y, frame.width, frame.height)
  }
}
`,K={title:"Tools/4 Street hatching",parameters:{designSource:q,docs:{description:{component:`The same portrait and the same crosshatching, but each street block is hatched separately and in line with its own streets.\r

There is no map in this picture. The streets appear because nothing is drawn on them.\r

- **streetTone** sets when shading may run over the streets. The deepest shadows need it, or the face breaks up.\r
- **edgeTone** sets when kerbs are drawn. A street in shadow then becomes a brow line or a fold.\r
- **followStreets** is the setting to try. Turn it off and the city disappears.`}}},...M(F)},t={},r={args:{streetTone:1}},a={args:{followStreets:!1}};var i,c,p,m,l;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source},description:{story:"The settings as designed.",...(l=(m=t.parameters)==null?void 0:m.docs)==null?void 0:l.description}}};var d,h,f,u,g;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    streetTone: 1
  }
}`,...(f=(h=r.parameters)==null?void 0:h.docs)==null?void 0:f.source},description:{story:"Every street stays clear.",...(g=(u=r.parameters)==null?void 0:u.docs)==null?void 0:g.description}}};var w,b,T,k,y;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    followStreets: false
  }
}`,...(T=(b=a.parameters)==null?void 0:b.docs)==null?void 0:T.source},description:{story:"The same blocks, all hatched one way.",...(y=(k=a.parameters)==null?void 0:k.docs)==null?void 0:y.description}}};const L=["Default","StreetsOpen","OneDirection"];export{t as Default,a as OneDirection,r as StreetsOpen,L as __namedExportsOrder,K as default};
