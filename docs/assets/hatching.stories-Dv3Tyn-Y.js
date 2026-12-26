import{B as A,e as l,c as E}from"./cartoon-BpAg_fAX.js";import{s as B}from"./inks-H0oF3sUb.js";const D={name:"hatching",page:"A4 landscape",pens:[A],params:{gap:{value:4,min:1,max:10,step:.5,about:"Hatch gap in the lightest square, in mm"},angle:{value:45,min:0,max:180,step:5,about:"Direction of the hatching in degrees"},cross:{value:!0,about:"Hatch the bottom row a second time, at right angles"}},draw:({gap:z,angle:h,cross:H},r)=>{const e=r.width/7,n=e/5,q=(r.width-e*5-n*4)/2,k=(r.height-e*2-n)/2,i=[];for(let a=0;a<2;a+=1)for(let o=0;o<5;o+=1){const c=B(q+o*(e+n),k+a*(e+n),e),p=z/1.5**o;i.push(c,...l(c.points,{gap:p,angle:h})),H&&a===1&&i.push(...l(c.points,{gap:p,angle:h+90}))}return i}},L=`import { BLACK, hatch, square } from '../lib/index.js'

export const design = {
  name: 'hatching',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    gap: { value: 4, min: 1, max: 10, step: 0.5, about: 'Hatch gap in the lightest square, in mm' },
    angle: { value: 45, min: 0, max: 180, step: 5, about: 'Direction of the hatching in degrees' },
    cross: { value: true, about: 'Hatch the bottom row a second time, at right angles' }
  },
  draw: ({ gap, angle, cross }, page) => {
    const size = page.width / 7
    const space = size / 5
    const left = (page.width - size * 5 - space * 4) / 2
    const top = (page.height - size * 2 - space) / 2
    const lines = []
    for (let row = 0; row < 2; row += 1) {
      for (let i = 0; i < 5; i += 1) {
        const box = square(left + i * (size + space), top + row * (size + space), size)
        // Each square is 1.5 times denser than the one before
        const density = gap / 1.5 ** i
        lines.push(box, ...hatch(box.points, { gap: density, angle }))
        if (cross && row === 1) lines.push(...hatch(box.points, { gap: density, angle: angle + 90 }))
      }
    }
    return lines
  }
}
`,S={title:"Effects/Hatching",parameters:{designSource:L,docs:{description:{component:`Pens cannot draw grey. Hatching fakes it by filling a shape with parallel lines: the closer they are, the darker it looks.\r

\`hatch(points, { gap, angle, layer })\` works on any closed shape, including ones with dents. Lines alternate direction to cut down travel.\r

**Watch the gap.** Once it is below the pen width you get solid ink, a long plot and possibly torn paper. Each square here is 1.5 times denser than the last, so plot this page with a new pen and you have a shading chart for it.\r

For a hand-drawn version, see *Effects / Rough / 2 Rough hatching*.`}}},...E(D)},s={},t={args:{angle:0,cross:!1}};var g,d,u,m,f;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(u=(d=s.parameters)==null?void 0:d.docs)==null?void 0:u.source},description:{story:"The settings as designed.",...(f=(m=s.parameters)==null?void 0:m.docs)==null?void 0:f.description}}};var w,b,y,x,v;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    angle: 0,
    cross: false
  }
}`,...(y=(b=t.parameters)==null?void 0:b.docs)==null?void 0:y.source},description:{story:"No cross-hatching, level lines.",...(v=(x=t.parameters)==null?void 0:x.docs)==null?void 0:v.description}}};const _=["Default","Horizontal"];export{s as Default,t as Horizontal,_ as __namedExportsOrder,S as default};
