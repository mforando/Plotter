import{B as L,a3 as y,d as E}from"./park-C7dsdaXF.js";import{c as A}from"./inks-H0oF3sUb.js";const B={name:"dashes",page:"A4 landscape",pens:[L],params:{on:{value:5,min:.5,max:30,step:.5,about:"Length of the smallest dash in mm"},off:{value:2,min:.5,max:20,step:.5,about:"Length of the gaps in mm"},growth:{value:1,min:0,max:3,step:.25,about:"Extra dash length on each ring, in mm"},rings:{value:22,min:1,max:40,about:"Number of circles"}},draw:({on:f,off:w,growth:b,rings:t},n)=>{const x=Math.min(n.width,n.height)/2-20,o=[];for(let a=1;a<=t;a+=1){const v=A(n.width/2,n.height/2,x*a/t);o.push(...y([v],{on:f+b*(a-1),off:w}))}return o}},D=`import { BLACK, circle, dash } from '../lib/index.js'

export const design = {
  name: 'dashes',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    on: { value: 5, min: 0.5, max: 30, step: 0.5, about: 'Length of the smallest dash in mm' },
    off: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Length of the gaps in mm' },
    growth: { value: 1, min: 0, max: 3, step: 0.25, about: 'Extra dash length on each ring, in mm' },
    rings: { value: 22, min: 1, max: 40, about: 'Number of circles' }
  },
  draw: ({ on, off, growth, rings }, page) => {
    const biggest = Math.min(page.width, page.height) / 2 - 20
    const lines = []
    for (let i = 1; i <= rings; i += 1) {
      const ring = circle(page.width / 2, page.height / 2, (biggest * i) / rings)
      lines.push(...dash([ring], { on: on + growth * (i - 1), off }))
    }
    return lines
  }
}
`,K={title:"Effects/Dashes",parameters:{designSource:D,docs:{description:{component:`Breaks lines into dashes. The length is measured along the line, so dashes carry on evenly round corners and curves.\r

SVG has its own dash setting, but plotter software may ignore it. Cutting the lines ourselves means the file contains the real dashes.\r

**Every dash is a pen lift.** Lifts are slow, so a fine dash pattern can take longer than the solid lines would.\r

For a hand-drawn version, see *Effects / Rough / 4 Rough dashes*.`}}},...E(B)},e={},s={args:{on:.5,off:3,growth:0}};var r,i,h,m,c;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:"{}",...(h=(i=e.parameters)==null?void 0:i.docs)==null?void 0:h.source},description:{story:"The settings as designed.",...(c=(m=e.parameters)==null?void 0:m.docs)==null?void 0:c.description}}};var d,g,l,p,u;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    on: 0.5,
    off: 3,
    growth: 0
  }
}`,...(l=(g=s.parameters)==null?void 0:g.docs)==null?void 0:l.source},description:{story:"Short dashes with wide gaps.",...(u=(p=s.parameters)==null?void 0:p.docs)==null?void 0:u.description}}};const _=["Default","Dots"];export{e as Default,s as Dots,_ as __namedExportsOrder,K as default};
