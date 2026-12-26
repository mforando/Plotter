import{B as A,c as b}from"./cartoon-BpAg_fAX.js";import{m as w}from"./inks-H0oF3sUb.js";const D={name:"checking",page:"A4 portrait",fixedPage:!0,pens:[A],params:{step:{value:4,min:.5,max:10,step:.5,about:"Gap between lines in mm"},fixed:{value:!1,about:"Make the fourth check reachable (see the note above)"}},draw:({step:x,fixed:k})=>{const i=[];let a=30,n=1,t=1;const o=(e,c)=>i.push(w([{x:e,y:a},{x:c,y:a}]));for(;a<=267;){let e=!0;n+t===4&&(o(60,90),o(120,150),e=!1),n===3&&t===5&&e&&(o(90,120),e=!1),t===5&&e&&(o(120,150),e=!1),(k?n===3:t===5)&&e&&(o(60,90),e=!1),e&&o(60,150),a=a+x,n=n+1,t=t+1,n>3&&(n=1),t>5&&(t=1)}return i}},W=`import { BLACK, makeLine } from '../lib/index.js'

export const design = {
  name: 'checking',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    step: { value: 4, min: 0.5, max: 10, step: 0.5, about: 'Gap between lines in mm' },
    fixed: { value: false, about: 'Make the fourth check reachable (see the note above)' }
  },
  draw: ({ step, fixed }) => {
    const lines = []
    let y = 30
    let counter1 = 1
    let counter2 = 1
    const add = (from, to) => lines.push(makeLine([{ x: from, y }, { x: to, y }]))

    while (y <= 267) {
      let haveWeNotDoneAnythingYet = true

      if (counter1 + counter2 === 4) {
        add(60, 90)
        add(120, 150)
        haveWeNotDoneAnythingYet = false
      }
      if (counter1 === 3 && counter2 === 5 && haveWeNotDoneAnythingYet) {
        add(90, 120)
        haveWeNotDoneAnythingYet = false
      }
      if (counter2 === 5 && haveWeNotDoneAnythingYet) {
        add(120, 150)
        haveWeNotDoneAnythingYet = false
      }
      // The original repeats counter2 === 5 here, so it can never be true
      const lastCheck = fixed ? counter1 === 3 : counter2 === 5
      if (lastCheck && haveWeNotDoneAnythingYet) {
        add(60, 90)
        haveWeNotDoneAnythingYet = false
      }
      if (haveWeNotDoneAnythingYet) add(60, 150)

      y = y + step
      counter1 = counter1 + 1
      counter2 = counter2 + 1
      if (counter1 > 3) counter1 = 1
      if (counter2 > 5) counter2 = 1
    }
    return lines
  }
}
`,N={title:"Tutorial/2 Code vs script/2.3.0 (3) Checking",parameters:{designSource:W,docs:{description:{component:"Several `if` statements compete for each line, and a flag called `haveWeNotDoneAnythingYet` makes sure only the first match draws.\r\n\n**A bug in the original:** the third and fourth checks both test `counter2 == 5`. The third always wins, so the fourth can never run. It looks as if the fourth was meant to test `counter1 == 3`.\r\n\nThe default matches the tutorial exactly. Turn on `fixed` to see the pattern with that change.\r\n\n[Watch lesson 2.3.0 on YouTube](https://www.youtube.com/watch?v=PrfVs5_-LCA)"}}},...b(D)},r={},s={args:{fixed:!0}};var h,u,d,l,f;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:"{}",...(d=(u=r.parameters)==null?void 0:u.docs)==null?void 0:d.source},description:{story:"The settings used in the tutorial.",...(f=(l=r.parameters)==null?void 0:l.docs)==null?void 0:f.description}}};var p,m,g,y,v;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    fixed: true
  }
}`,...(g=(m=s.parameters)==null?void 0:m.docs)==null?void 0:g.source},description:{story:"With the fourth check testing counter1 instead.",...(v=(y=s.parameters)==null?void 0:y.docs)==null?void 0:v.description}}};const L=["Default","Fixed"];export{r as Default,s as Fixed,L as __namedExportsOrder,N as default};
