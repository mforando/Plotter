import{B as L,g as R,c as X}from"./cartoon-BpAg_fAX.js";import{a as Y,s as _}from"./inks-H0oF3sUb.js";const H={name:"tumbling-squares",page:"A3 portrait",pens:[L],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},size:{value:18,min:8,max:40,about:"Side of each square in mm"},across:{value:12,min:2,max:24,about:"Number of columns"},down:{value:18,min:2,max:36,about:"Number of rows"},chaos:{value:1,min:0,max:3,step:.1,about:"How far the bottom row tumbles"}},draw:({seed:N,size:e,across:u,down:i,chaos:P},h)=>{const c=R(N),B=(h.width-u*e)/2,G=(h.height-i*e)/2,p=[];for(let a=0;a<i;a+=1){const m=(a/Math.max(1,i-1))**2*P;for(let d=0;d<u;d+=1){const n=(c()-.5)*m*(Math.PI/2),D=(c()-.5)*m*e,F=(c()-.5)*m*e,I=B+(d+.5)*e,K=G+(a+.5)*e;p.push(...Y([_(-e/2,-e/2,e)],r=>({x:I+D+r.x*Math.cos(n)-r.y*Math.sin(n),y:K+F+r.x*Math.sin(n)+r.y*Math.cos(n)})))}}return p}},j=`import { BLACK, createRandom, mapPoints, square } from '../lib/index.js'

export const design = {
  name: 'tumbling-squares',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    size: { value: 18, min: 8, max: 40, about: 'Side of each square in mm' },
    across: { value: 12, min: 2, max: 24, about: 'Number of columns' },
    down: { value: 18, min: 2, max: 36, about: 'Number of rows' },
    chaos: { value: 1, min: 0, max: 3, step: 0.1, about: 'How far the bottom row tumbles' }
  },
  draw: ({ seed, size, across, down, chaos }, page) => {
    const random = createRandom(seed)
    const left = (page.width - across * size) / 2
    const top = (page.height - down * size) / 2
    const lines = []
    for (let row = 0; row < down; row += 1) {
      // 0 at the top, 1 at the bottom, and rising faster as it goes
      const disorder = (row / Math.max(1, down - 1)) ** 2 * chaos
      for (let column = 0; column < across; column += 1) {
        const turn = (random() - 0.5) * disorder * (Math.PI / 2)
        const shiftX = (random() - 0.5) * disorder * size
        const shiftY = (random() - 0.5) * disorder * size
        const cx = left + (column + 0.5) * size
        const cy = top + (row + 0.5) * size
        // Draw it around 0,0, then turn it and move it into place
        lines.push(...mapPoints([square(-size / 2, -size / 2, size)], (p) => ({
          x: cx + shiftX + p.x * Math.cos(turn) - p.y * Math.sin(turn),
          y: cy + shiftY + p.x * Math.sin(turn) + p.y * Math.cos(turn)
        })))
      }
    }
    return lines
  }
}
`,O={title:"Generative/Tumbling squares",parameters:{designSource:j,docs:{description:{component:`A neat grid that falls apart towards the bottom. It is a homage to Georg Nees, whose plotter drawing *Schotter* (gravel) from 1968 is one of the first famous pieces of computer art.\r

The grid is lesson 2.5. The only new part is \`disorder\`, which goes from 0 at the top to 1 at the bottom and multiplies the random turn and shift of each square.\r

**The idea to take away:** randomness is most interesting when something controls how much of it there is.`}}},...X(H)},s={},o={args:{chaos:3}},t={args:{size:10,across:24,down:36}};var l,f,g,w,b;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(g=(f=s.parameters)==null?void 0:f.docs)==null?void 0:g.source},description:{story:"The settings as designed.",...(b=(w=s.parameters)==null?void 0:w.docs)==null?void 0:b.description}}};var x,y,v,M,q;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    chaos: 3
  }
}`,...(v=(y=o.parameters)==null?void 0:y.docs)==null?void 0:v.source},description:{story:"Three times the disorder.",...(q=(M=o.parameters)==null?void 0:M.docs)==null?void 0:q.description}}};var S,C,z,A,T;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    size: 10,
    across: 24,
    down: 36
  }
}`,...(z=(C=t.parameters)==null?void 0:C.docs)==null?void 0:z.source},description:{story:"Smaller squares, more of them.",...(T=(A=t.parameters)==null?void 0:A.docs)==null?void 0:T.description}}};const J=["Default","Collapse","FineGrain"];export{o as Collapse,s as Default,t as FineGrain,J as __namedExportsOrder,O as default};
