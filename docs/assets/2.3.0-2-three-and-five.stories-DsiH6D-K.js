import{B as b,c as A}from"./cartoon-BpAg_fAX.js";import{m as C}from"./inks-H0oF3sUb.js";const T={name:"three-and-five",page:"A4 portrait",fixedPage:!0,pens:[b],params:{step:{value:1.7,min:.5,max:10,step:.1,about:"Gap between lines in mm"},first:{value:3,min:2,max:12,about:"Count that shortens the left end"},second:{value:5,min:2,max:12,about:"Count that shortens the right end"}},draw:({step:w,first:o,second:a})=>{const i=[];let e=30,t=1,n=1;for(;e<=267;){let c=60,u=150;t===o&&(c=90),n===a&&(u=120),i.push(C([{x:c,y:e},{x:u,y:e}])),e=e+w,t=t+1,n=n+1,t>o&&(t=1),n>a&&(n=1)}return i}},L=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'three-and-five',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 1.7, min: 0.5, max: 10, step: 0.1, about: 'Gap between lines in mm' },
    first: { value: 3, min: 2, max: 12, about: 'Count that shortens the left end' },
    second: { value: 5, min: 2, max: 12, about: 'Count that shortens the right end' }
  },
  draw: ({ step, first, second }) => {
    const lines = []
    let y = 30
    let counter1 = 1
    let counter2 = 1
    while (y <= 267) {
      let start = 60
      let end = 150
      if (counter1 === first) start = 90
      if (counter2 === second) end = 120
      lines.push(makeLine([{ x: start, y }, { x: end, y }]))

      y = y + step
      counter1 = counter1 + 1
      counter2 = counter2 + 1
      if (counter1 > first) counter1 = 1
      if (counter2 > second) counter2 = 1
    }
    return lines
  }
}
`,B={title:"Tutorial/2 Code vs script/2.3.0 (2) Three and five",parameters:{designSource:L,docs:{description:{component:`Two counters run side by side. Every 3rd line loses its left end and every 5th line loses its right end.\r

Because 3 and 5 share no common factor, the whole pattern only repeats every 15 lines. Two simple rules give something that looks far less regular than either one.\r

**Try it:** 4 and 6 repeat after 12 lines, while 5 and 7 take 35.\r

[Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)`}}},...A(T)},r={},s={args:{first:5,second:7}};var d,l,m,p,h;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(m=(l=r.parameters)==null?void 0:l.docs)==null?void 0:m.source},description:{story:"The settings used in the tutorial.",...(h=(p=r.parameters)==null?void 0:p.docs)==null?void 0:h.description}}};var f,v,g,x,y;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    first: 5,
    second: 7
  }
}`,...(g=(v=s.parameters)==null?void 0:v.docs)==null?void 0:g.source},description:{story:"Takes 35 lines to repeat.",...(y=(x=s.parameters)==null?void 0:x.docs)==null?void 0:y.description}}};const S=["Default","FiveAndSeven"];export{r as Default,s as FiveAndSeven,S as __namedExportsOrder,B as default};
