import{B as L,g as S,c as C}from"./cartoon-BpAg_fAX.js";import{m as R}from"./inks-H0oF3sUb.js";const _={name:"random-lines",page:"A4 portrait",fixedPage:!0,pens:[L],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},chance:{value:.75,min:0,max:1,step:.01,about:"How likely each line is to be drawn, 0 to 1"},left:{value:90,min:10,max:140,about:"Where lines start, in mm"},step:{value:2,min:.5,max:20,step:.5,about:"Gap between lines in mm"}},draw:({seed:x,chance:v,left:k,step:A})=>{const T=S(x),t=[];let e=30;for(;e<=267;)T()<v&&t.push(R([{x:k,y:e},{x:150,y:e}])),e=e+A;return t}},B=`import { BLACK, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'random-lines',
  page: 'A4 portrait',
  fixedPage: true,
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.75, min: 0, max: 1, step: 0.01, about: 'How likely each line is to be drawn, 0 to 1' },
    left: { value: 90, min: 10, max: 140, about: 'Where lines start, in mm' },
    step: { value: 2, min: 0.5, max: 20, step: 0.5, about: 'Gap between lines in mm' }
  },
  draw: ({ seed, chance, left, step }) => {
    const random = createRandom(seed)
    const lines = []
    let y = 30
    while (y <= 267) {
      if (random() < chance) lines.push(makeLine([{ x: left, y }, { x: 150, y }]))
      y = y + step
    }
    return lines
  }
}
`,q={title:"Tutorial/2 Code vs script/2.4.0 (1) Random lines",parameters:{designSource:B,docs:{description:{component:"`random()` gives a number from 0 up to 1. If it is below 0.75 the line is drawn, so about three quarters of them appear.\r\n\n**One change from the tutorial:** it uses `Math.random()`, which is different on every page load. A drawing you like is then gone for good. Here `createRandom(seed)` always gives the same numbers for the same seed, so write the seed on the back of the plot and you can make it again.\r\n\nThe Node and Python versions of this lesson use a lower chance and longer lines. That is the second example below.\r\n\n[Watch lesson 2.4.0 on YouTube](https://www.youtube.com/watch?v=teqy3BJql8o)"}}},...C(_)},n={},a={args:{chance:.333,left:60}},s={args:{seed:42}};var r,o,i,m,d;n.parameters={...n.parameters,docs:{...(r=n.parameters)==null?void 0:r.docs,source:{originalSource:"{}",...(i=(o=n.parameters)==null?void 0:o.docs)==null?void 0:i.source},description:{story:"The settings used in the tutorial.",...(d=(m=n.parameters)==null?void 0:m.docs)==null?void 0:d.description}}};var c,l,p,u,h;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    chance: 0.333,
    left: 60
  }
}`,...(p=(l=a.parameters)==null?void 0:l.docs)==null?void 0:p.source},description:{story:"The settings from the Node and Python versions.",...(h=(u=a.parameters)==null?void 0:u.docs)==null?void 0:h.description}}};var f,g,w,b,y;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    seed: 42
  }
}`,...(w=(g=s.parameters)==null?void 0:g.docs)==null?void 0:w.source},description:{story:"Same rules, different numbers.",...(y=(b=s.parameters)==null?void 0:b.docs)==null?void 0:y.description}}};const H=["Default","OneThird","AnotherSeed"];export{s as AnotherSeed,n as Default,a as OneThird,H as __namedExportsOrder,q as default};
