import{B as y,e as k,g as A,c as C}from"./cartoon-BpAg_fAX.js";import{c as R}from"./inks-H0oF3sUb.js";const S={name:"overlapping",page:"A4 landscape",pens:[y],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},count:{value:40,min:2,max:120,about:"Number of discs"},solid:{value:!0,about:"Discs hide what is behind them. Turn off to see every line"}},draw:({seed:b,count:T,solid:x},a)=>{const e=A(b),o=[];for(let t=0;t<T;t+=1){const i=8+e()*18,r=i+15,d=R(r+e()*(a.width-r*2),r+e()*(a.height-r*2),i,{fill:x});o.push(d,...k(d.points,{gap:1+e()*3,angle:e()*180}))}return o}},B=`import { BLACK, circle, createRandom, hatch } from '../lib/index.js'

export const design = {
  name: 'overlapping',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    count: { value: 40, min: 2, max: 120, about: 'Number of discs' },
    solid: { value: true, about: 'Discs hide what is behind them. Turn off to see every line' }
  },
  draw: ({ seed, count, solid }, page) => {
    const random = createRandom(seed)
    const lines = []
    for (let i = 0; i < count; i += 1) {
      const radius = 8 + random() * 18
      const edge = radius + 15
      const disc = circle(
        edge + random() * (page.width - edge * 2),
        edge + random() * (page.height - edge * 2),
        radius,
        // fill: true is all it takes to hide everything drawn before
        { fill: solid }
      )
      lines.push(disc, ...hatch(disc.points, { gap: 1 + random() * 3, angle: random() * 180 }))
    }
    return lines
  }
}
`,K={title:"Effects/Overlapping",parameters:{designSource:B,docs:{description:{component:"Makes shapes look solid. Give a shape `fill: true` and it hides everything drawn before it.\r\n\nThis is lesson 2.6 put to work. The filling never reaches the paper. It only tells `removeHidden()` what to cut, so order matters: draw the back of the picture first.\r\n\n**Try it:** turn `solid` off to see how confusing the same discs are without it.\r\n\nFor a hand-drawn version, see *Effects / Rough / 6 Rough overlapping*."}}},...C(S)},s={},n={args:{solid:!1}};var c,l,p,h,u;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(p=(l=s.parameters)==null?void 0:l.docs)==null?void 0:p.source},description:{story:"The settings as designed.",...(u=(h=s.parameters)==null?void 0:h.docs)==null?void 0:u.description}}};var m,g,f,v,w;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    solid: false
  }
}`,...(f=(g=n.parameters)==null?void 0:g.docs)==null?void 0:f.source},description:{story:"The same discs with nothing hidden.",...(w=(v=n.parameters)==null?void 0:v.docs)==null?void 0:w.description}}};const L=["Default","SeeThrough"];export{s as Default,n as SeeThrough,L as __namedExportsOrder,K as default};
