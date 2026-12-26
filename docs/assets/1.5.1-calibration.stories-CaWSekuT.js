import{B as b,c as A}from"./cartoon-BpAg_fAX.js";import{m as n}from"./inks-H0oF3sUb.js";const T={name:"calibration",page:"A3 portrait",pens:[b],params:{size:{value:2,min:1,max:20,about:"Length of each corner tick, in mm across and down"}},draw:({size:e},{width:s,height:o})=>[n([{x:0,y:0},{x:e,y:e}]),n([{x:s,y:0},{x:s-e,y:e}]),n([{x:s,y:o},{x:s-e,y:o-e}]),n([{x:0,y:o},{x:e,y:o-e}])]},v=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'calibration',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    size: { value: 2, min: 1, max: 20, about: 'Length of each corner tick, in mm across and down' }
  },
  draw: ({ size }, { width, height }) => [
    makeLine([{ x: 0, y: 0 }, { x: size, y: size }]),
    makeLine([{ x: width, y: 0 }, { x: width - size, y: size }]),
    makeLine([{ x: width, y: height }, { x: width - size, y: height - size }]),
    makeLine([{ x: 0, y: height }, { x: size, y: height - size }])
  ]
}
`,_={title:"Tutorial/1 Groundwork/1.5.1 Calibration",parameters:{designSource:v,docs:{description:{component:`Four small ticks, one in each corner of the paper. Plot this before anything else.\r

If the ticks run exactly into the corners, the paper is straight and the plotter's idea of the page matches the real one. If not, you can see which way to move the paper.\r

**How to use it**\r

1. Tape down a sheet and plot the file.\r
2. If all four ticks are off by the same amount, slide the paper or change your start position.\r
3. If only some are off, the paper is rotated. Straighten it.\r
4. When it is right, mark the corners on the bed with tape. Next time, line the paper up with the tape.\r

Ticks that touch the paper edge can catch the pen. The larger sizes are easier to see, and the page setting covers A5 to A3.\r

[Watch lesson 1.5.1 on YouTube](https://www.youtube.com/watch?v=RkPKnUvx-64)`}}},...A(T)},r={},t={args:{page:"A4 portrait"}},a={args:{size:10}};var i,c,p,m,h;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source},description:{story:"The settings used in the tutorial.",...(h=(m=r.parameters)==null?void 0:m.docs)==null?void 0:h.description}}};var d,l,u,g,y;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    page: 'A4 portrait'
  }
}`,...(u=(l=t.parameters)==null?void 0:l.docs)==null?void 0:u.source},description:{story:"The tutorial also supplies an A4 version.",...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.description}}};var x,f,k,w,L;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    size: 10
  }
}`,...(k=(f=a.parameters)==null?void 0:f.docs)==null?void 0:k.source},description:{story:"Easier to see from a distance.",...(L=(w=a.parameters)==null?void 0:w.docs)==null?void 0:L.description}}};const C=["Default","SmallerPaper","LargeTicks"];export{r as Default,a as LargeTicks,t as SmallerPaper,C as __namedExportsOrder,_ as default};
