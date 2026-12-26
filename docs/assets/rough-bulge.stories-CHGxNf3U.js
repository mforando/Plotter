import{B as M,x as K,l as P,g as S,c as T}from"./cartoon-BpAg_fAX.js";import{m as g}from"./inks-H0oF3sUb.js";const _={name:"rough-bulge",page:"A4 landscape",pens:[M],params:{seed:{value:1,min:1,max:999,about:"Change this for a different hand"},roughness:{value:1,min:0,max:4,step:.1,about:"How unsteady the hand is. 0 is ruler-straight"},amount:{value:.7,min:-.8,max:1,step:.1,about:"Above 0 swells, below 0 pinches"},gap:{value:9,min:4,max:20,about:"Grid spacing in mm"},double:{value:!0,about:"Go over each line twice, as a sketch would. Takes twice as long"}},draw:({seed:A,roughness:k,amount:C,gap:e,double:B},s)=>{const R=S(A),h=20,r=Math.floor((s.width-h*2)/e),i=Math.floor((s.height-h*2)/e),u=(s.width-r*e)/2,d=(s.height-i*e)/2,c=[];for(let n=0;n<=r;n+=1){const t=u+n*e;c.push(g([{x:t,y:d},{x:t,y:d+i*e}]))}for(let n=0;n<=i;n+=1){const t=d+n*e;c.push(g([{x:u,y:t},{x:u+r*e,y:t}]))}const G=K(c,{x:s.width/2,y:s.height/2,radius:80,amount:C});return P(G,R,{roughness:k,double:B})}},D=`import { BLACK, bulge, createRandom, makeLine, roughLines } from '../lib/index.js'

export const design = {
  name: 'rough-bulge',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    amount: { value: 0.7, min: -0.8, max: 1, step: 0.1, about: 'Above 0 swells, below 0 pinches' },
    gap: { value: 9, min: 4, max: 20, about: 'Grid spacing in mm' },
    double: { value: true, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, amount, gap, double }, page) => {
    const random = createRandom(seed)
    const margin = 20
    const across = Math.floor((page.width - margin * 2) / gap)
    const down = Math.floor((page.height - margin * 2) / gap)
    const left = (page.width - across * gap) / 2
    const top = (page.height - down * gap) / 2
    const grid = []
    for (let i = 0; i <= across; i += 1) {
      const x = left + i * gap
      grid.push(makeLine([{ x, y: top }, { x, y: top + down * gap }]))
    }
    for (let i = 0; i <= down; i += 1) {
      const y = top + i * gap
      grid.push(makeLine([{ x: left, y }, { x: left + across * gap, y }]))
    }
    const bent = bulge(grid, { x: page.width / 2, y: page.height / 2, radius: 80, amount })
    return roughLines(bent, random, { roughness, double })
  }
}
`,j={title:"Effects/Rough/7 Rough bulge",parameters:{designSource:D,docs:{description:{component:"An exact effect with a rough finish. `bulge()` bends the grid, and `roughLines()` redraws the result by hand.\r\n\nAny effect can be finished this way: wrap its result in `roughLines()` as the last step. Clipping is the exception. Clip *after* roughening if you need a clean edge, or before it if you want lines to stray over."}}},...T(_)},a={},o={args:{amount:-.6}};var l,m,p,f,b;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source},description:{story:"The settings as designed.",...(b=(f=a.parameters)==null?void 0:f.docs)==null?void 0:b.description}}};var w,x,y,v,L;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    amount: -0.6
  }
}`,...(y=(x=o.parameters)==null?void 0:x.docs)==null?void 0:y.source},description:{story:"Pulled in towards the middle.",...(L=(v=o.parameters)==null?void 0:v.docs)==null?void 0:L.description}}};const F=["Default","Pinch"];export{a as Default,o as Pinch,F as __namedExportsOrder,j as default};
