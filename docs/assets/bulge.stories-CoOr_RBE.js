import{B as S,x as k,c as B}from"./cartoon-BpAg_fAX.js";import{m as u}from"./inks-H0oF3sUb.js";const M={name:"bulge",page:"A4 landscape",pens:[S],params:{amount:{value:.7,min:-.8,max:1,step:.1,about:"Above 0 swells, below 0 pinches"},radius:{value:80,min:20,max:140,about:"Size of the affected area in mm"},gap:{value:6,min:2,max:15,about:"Grid spacing in mm"}},draw:({amount:A,radius:L,gap:e},s)=>{const r=Math.floor((s.width-40)/e),i=Math.floor((s.height-40)/e),c=(s.width-r*e)/2,d=(s.height-i*e)/2,m=[];for(let n=0;n<=r;n+=1){const a=c+n*e;m.push(u([{x:a,y:d},{x:a,y:d+i*e}]))}for(let n=0;n<=i;n+=1){const a=d+n*e;m.push(u([{x:c,y:a},{x:c+r*e,y:a}]))}return k(m,{x:s.width/2,y:s.height/2,radius:L,amount:A})}},C=`import { BLACK, bulge, makeLine } from '../lib/index.js'

export const design = {
  name: 'bulge',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    amount: { value: 0.7, min: -0.8, max: 1, step: 0.1, about: 'Above 0 swells, below 0 pinches' },
    radius: { value: 80, min: 20, max: 140, about: 'Size of the affected area in mm' },
    gap: { value: 6, min: 2, max: 15, about: 'Grid spacing in mm' }
  },
  draw: ({ amount, radius, gap }, page) => {
    const margin = 20
    const across = Math.floor((page.width - margin * 2) / gap)
    const down = Math.floor((page.height - margin * 2) / gap)
    const left = (page.width - across * gap) / 2
    const top = (page.height - down * gap) / 2
    const lines = []
    for (let i = 0; i <= across; i += 1) {
      const x = left + i * gap
      lines.push(makeLine([{ x, y: top }, { x, y: top + down * gap }]))
    }
    for (let i = 0; i <= down; i += 1) {
      const y = top + i * gap
      lines.push(makeLine([{ x: left, y }, { x: left + across * gap, y }]))
    }
    return bulge(lines, { x: page.width / 2, y: page.height / 2, radius, amount })
  }
}
`,_={title:"Effects/Bulge",parameters:{designSource:C,docs:{description:{component:`Swells everything around one spot, as if a ball were pushed up under the drawing. A negative \`amount\` pinches inwards instead.\r

It works on any lines, and the effect fades to nothing at the edge of the radius, so it blends into its surroundings.\r

For a hand-drawn version, see *Effects / Rough / 7 Rough bulge*.`}}},...B(M)},t={},o={args:{amount:-.6}};var l,p,g,h,f;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(g=(p=t.parameters)==null?void 0:p.docs)==null?void 0:g.source},description:{story:"The settings as designed.",...(f=(h=t.parameters)==null?void 0:h.docs)==null?void 0:f.description}}};var w,x,b,y,v;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    amount: -0.6
  }
}`,...(b=(x=o.parameters)==null?void 0:x.docs)==null?void 0:b.source},description:{story:"Pulled in towards the middle.",...(v=(y=o.parameters)==null?void 0:y.docs)==null?void 0:v.description}}};const z=["Default","Pinch"];export{t as Default,o as Pinch,z as __namedExportsOrder,_ as default};
