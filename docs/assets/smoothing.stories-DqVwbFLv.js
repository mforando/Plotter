import{B as R,s as T,g as B,c as S}from"./cartoon-BpAg_fAX.js";import{m as j}from"./inks-H0oF3sUb.js";const E={name:"smoothing",page:"A4 landscape",pens:[R],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},times:{value:4,min:0,max:6,about:"How many times corners are cut. 0 leaves the zigzag"},copies:{value:24,min:1,max:60,about:"Number of lines"}},draw:({seed:y,times:x,copies:o},r)=>{const A=B(y),s=30,i=10,m=()=>Array.from({length:i},()=>A()),C=m(),L=m(),c=[];for(let t=0;t<o;t+=1){const a=o===1?0:t/(o-1);c.push(j(C.map((k,g)=>({x:s+(r.width-s*2)*g/(i-1),y:s+(r.height-s*2)*(a*.6+.4*(k*(1-a)+L[g]*a))}))))}return T(c,{times:x})}},K=`import { BLACK, createRandom, makeLine, smooth } from '../lib/index.js'

export const design = {
  name: 'smoothing',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    times: { value: 4, min: 0, max: 6, about: 'How many times corners are cut. 0 leaves the zigzag' },
    copies: { value: 24, min: 1, max: 60, about: 'Number of lines' }
  },
  draw: ({ seed, times, copies }, page) => {
    const random = createRandom(seed)
    const margin = 30
    const stops = 10
    // Two rough zigzags, then every line in between
    const zigzag = () => Array.from({ length: stops }, () => random())
    const top = zigzag()
    const bottom = zigzag()
    const lines = []
    for (let i = 0; i < copies; i += 1) {
      const t = copies === 1 ? 0 : i / (copies - 1)
      lines.push(makeLine(top.map((height, j) => ({
        x: margin + ((page.width - margin * 2) * j) / (stops - 1),
        y: margin + (page.height - margin * 2) * (t * 0.6 + 0.4 * (height * (1 - t) + bottom[j] * t))
      }))))
    }
    return smooth(lines, { times })
  }
}
`,H={title:"Effects/Smoothing",parameters:{designSource:K,docs:{description:{component:`Turns a zigzag into a curve by cutting off its corners again and again. This is Chaikin's algorithm.\r

Each pass replaces every corner with two gentler ones and doubles the number of points. After three or four passes the result is smooth at pen size, and more only makes the file bigger.\r

Use it whenever you have a few rough points and want a flowing line.`}}},...S(E)},e={},n={args:{times:0}};var p,d,h,u,l;e.parameters={...e.parameters,docs:{...(p=e.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(h=(d=e.parameters)==null?void 0:d.docs)==null?void 0:h.source},description:{story:"The settings as designed.",...(l=(u=e.parameters)==null?void 0:u.docs)==null?void 0:l.description}}};var f,z,b,w,v;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    times: 0
  }
}`,...(b=(z=n.parameters)==null?void 0:z.docs)==null?void 0:b.source},description:{story:"The zigzag before smoothing.",...(v=(w=n.parameters)==null?void 0:w.docs)==null?void 0:v.description}}};const N=["Default","Raw"];export{e as Default,n as Raw,N as __namedExportsOrder,H as default};
