import{B as b,f as p,c as A}from"./cartoon-BpAg_fAX.js";import{m as d,c as k}from"./inks-H0oF3sUb.js";const C={name:"clipping",page:"A4 landscape",pens:[b],params:{radius:{value:65,min:20,max:95,about:"Radius of the window in mm"},gap:{value:3,min:1,max:10,step:.5,about:"Gap between lines in mm"},outside:{value:!0,about:"Also draw what falls outside the window, as upright lines"}},draw:({radius:v,gap:t,outside:L},i)=>{const a=[];for(let e=15;e<=i.height-15;e+=t)a.push(d([{x:15,y:e},{x:i.width-15,y:e}]));const r=[];for(let e=15;e<=i.width-15;e+=t)r.push(d([{x:e,y:15},{x:e,y:i.height-15}]));const o=k(i.width/2,i.height/2,v).points;return[...p(a,o,"inside"),...L?p(r,o,"outside"):[]]}},B=`import { BLACK, circle, clipLines, makeLine } from '../lib/index.js'

export const design = {
  name: 'clipping',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    radius: { value: 65, min: 20, max: 95, about: 'Radius of the window in mm' },
    gap: { value: 3, min: 1, max: 10, step: 0.5, about: 'Gap between lines in mm' },
    outside: { value: true, about: 'Also draw what falls outside the window, as upright lines' }
  },
  draw: ({ radius, gap, outside }, page) => {
    const margin = 15
    const level = []
    for (let y = margin; y <= page.height - margin; y += gap) {
      level.push(makeLine([{ x: margin, y }, { x: page.width - margin, y }]))
    }
    const upright = []
    for (let x = margin; x <= page.width - margin; x += gap) {
      upright.push(makeLine([{ x, y: margin }, { x, y: page.height - margin }]))
    }

    const window = circle(page.width / 2, page.height / 2, radius).points
    return [
      ...clipLines(level, window, 'inside'),
      ...(outside ? clipLines(upright, window, 'outside') : [])
    ]
  }
}
`,_={title:"Effects/Clipping",parameters:{designSource:B,docs:{description:{component:"Cuts lines to a shape. `clipLines(lines, shape, 'inside')` keeps what is inside it, and `'outside'` keeps the rest.\r\n\nHere level lines fill the window and upright lines fill everything around it. There is no outline, yet the circle is obvious.\r\n\nAny closed list of points can be the shape."}}},...A(C)},n={},s={args:{outside:!1}};var l,m,c,u,g;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(c=(m=n.parameters)==null?void 0:m.docs)==null?void 0:c.source},description:{story:"The settings as designed.",...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.description}}};var h,w,f,x,y;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    outside: false
  }
}`,...(f=(w=s.parameters)==null?void 0:w.docs)==null?void 0:f.source},description:{story:"Just the inside.",...(y=(x=s.parameters)==null?void 0:x.docs)==null?void 0:y.description}}};const D=["Default","WindowOnly"];export{n as Default,s as WindowOnly,D as __namedExportsOrder,_ as default};
