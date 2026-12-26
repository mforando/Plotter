import{i as L,R as M,g as A,c as H}from"./cartoon-BpAg_fAX.js";import{s as u}from"./inks-H0oF3sUb.js";const U={name:"two-pens",page:"A3 portrait",pens:[L,M],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},chance:{value:.25,min:0,max:1,step:.05,about:"How many squares use the second pen, 0 to 1"},size:{value:15,min:5,max:40,about:"Side of each square in mm"},gap:{value:5,min:0,max:20,about:"Space between squares in mm"}},draw:({seed:R,chance:D,size:n,gap:e},o)=>{const T=A(R),m=Math.floor((o.width-40+e)/(n+e)),d=Math.floor((o.height-40+e)/(n+e)),z=(o.width-m*(n+e)+e)/2,B=(o.height-d*(n+e)+e)/2,r=[];for(let i=0;i<d;i+=1)for(let c=0;c<m;c+=1){const p=T()<D?1:0,l=z+c*(n+e),h=B+i*(n+e);r.push(u(l,h,n,{layer:p}));for(let s=2;p===1&&s<n/2;s+=2)r.push(u(l+s,h+s,n-s*2,{layer:p}))}return r}},_=`import { BLUE, RED, createRandom, square } from '../lib/index.js'

export const design = {
  name: 'two-pens',
  page: 'A3 portrait',
  // Position in this list = layer number
  pens: [BLUE, RED],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    chance: { value: 0.25, min: 0, max: 1, step: 0.05, about: 'How many squares use the second pen, 0 to 1' },
    size: { value: 15, min: 5, max: 40, about: 'Side of each square in mm' },
    gap: { value: 5, min: 0, max: 20, about: 'Space between squares in mm' }
  },
  draw: ({ seed, chance, size, gap }, page) => {
    const random = createRandom(seed)
    const across = Math.floor((page.width - 40 + gap) / (size + gap))
    const down = Math.floor((page.height - 40 + gap) / (size + gap))
    const left = (page.width - across * (size + gap) + gap) / 2
    const top = (page.height - down * (size + gap) + gap) / 2
    const lines = []
    for (let row = 0; row < down; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const layer = random() < chance ? 1 : 0
        const x = left + column * (size + gap)
        const y = top + row * (size + gap)
        lines.push(square(x, y, size, { layer }))
        // The second pen also gets smaller squares inside
        for (let inset = 2; layer === 1 && inset < size / 2; inset += 2) {
          lines.push(square(x + inset, y + inset, size - inset * 2, { layer }))
        }
      }
    }
    return lines
  }
}
`,F={title:"Layers/Two pens",parameters:{designSource:_,docs:{description:{component:`A layer is everything drawn with one pen. Each line has a \`layer\` number, and that number picks a pen from the design's \`pens\` list.\r

The saved SVG has one Inkscape layer per pen, named \`1 - Blue 0.4\` and \`2 - Red 0.4\`.\r

**To plot it**\r

1. Fit the first pen and plot layer 1.\r
2. Swap the pen. Do not move the paper.\r
3. Set the new pen to the same height, then plot layer 2.\r

This starts from the grid in lesson 2.5, with a random choice of pen.`}}},...H(U)},a={},t={args:{chance:.5}};var f,g,w,y,x;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:"{}",...(w=(g=a.parameters)==null?void 0:g.docs)==null?void 0:w.source},description:{story:"The settings as designed.",...(x=(y=a.parameters)==null?void 0:y.docs)==null?void 0:x.description}}};var b,v,S,q,E;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    chance: 0.5
  }
}`,...(S=(v=t.parameters)==null?void 0:v.docs)==null?void 0:S.source},description:{story:"Half and half.",...(E=(q=t.parameters)==null?void 0:q.docs)==null?void 0:E.description}}};const P=["Default","EvenSplit"];export{a as Default,t as EvenSplit,P as __namedExportsOrder,F as default};
