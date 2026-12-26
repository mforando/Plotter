import{B as T,R as C,o as D,e as N,j as k,d as K}from"./quilt-DFf6A8qO.js";import{m as U}from"./inks-H0oF3sUb.js";const _={name:"perlin-line",page:"A4 landscape",pens:[T,C,D],params:{seed:{value:4,min:1,max:999,about:"Change this for different lines"},scale:{value:.05,min:.005,max:.3,step:.005,about:"How far to move through the noise for each mm of paper. Small is smooth"},height:{value:22,min:0,max:30,about:"How far a line may move up or down, in mm"},detail:{value:.35,min:0,max:1,step:.05,about:"How much finer noise to add to the last line"}},draw:({seed:m,scale:t,height:R,detail:E},i)=>{const B=k(m),r=N(m),l=20,S=[{name:"Random: every point ignores the last",at:()=>B()*2-1},{name:"Noise: every point is close to the last",at:e=>r(e*t,.5)},{name:"Two noises added: big shapes with small detail",at:e=>r(e*t,.5)+r(e*t*5,9.5)*E}],d=[],c=[];return S.forEach(({name:e,at:A},n)=>{const H=i.height*(n*2+.9)/6,h=[];for(let a=l;a<=i.width-l;a+=n?.5:3)h.push({x:a,y:H+A(a)*R*.8});d.push(U(h,{layer:n})),c.push({text:e,x:l,y:i.height*((n+1)/3)-8,size:5,color:"#55534d",anchor:"start"})}),{lines:d,labels:c}}},j=`import { BLACK, BLUE, RED, createNoise, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'perlin-line',
  page: 'A4 landscape',
  pens: [BLACK, RED, BLUE],
  params: {
    seed: { value: 4, min: 1, max: 999, about: 'Change this for different lines' },
    scale: { value: 0.05, min: 0.005, max: 0.3, step: 0.005, about: 'How far to move through the noise for each mm of paper. Small is smooth' },
    height: { value: 22, min: 0, max: 30, about: 'How far a line may move up or down, in mm' },
    detail: { value: 0.35, min: 0, max: 1, step: 0.05, about: 'How much finer noise to add to the last line' }
  },
  draw: ({ seed, scale, height, detail }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const left = 20
    const rows = [
      { name: 'Random: every point ignores the last', at: () => random() * 2 - 1 },
      { name: 'Noise: every point is close to the last', at: (x) => noise(x * scale, 0.5) },
      { name: 'Two noises added: big shapes with small detail', at: (x) => noise(x * scale, 0.5) + noise(x * scale * 5, 9.5) * detail }
    ]
    const lines = []
    const labels = []
    rows.forEach(({ name, at }, row) => {
      const middle = (page.height * (row * 2 + 0.9)) / 6
      const points = []
      for (let x = left; x <= page.width - left; x += row ? 0.5 : 3) points.push({ x, y: middle + at(x) * height * 0.8 })
      lines.push(makeLine(points, { layer: row }))
      labels.push({ text: name, x: left, y: page.height * ((row + 1) / 3) - 8, size: 5, color: '#55534d', anchor: 'start' })
    })
    return { lines, labels }
  }
}
`,G={title:"Generative/Perlin noise/Random or noise",parameters:{designSource:j,docs:{description:{component:"The same line drawn three ways: with random heights, with noise, and with two noises added together.\r\n\n**Try it:** raise `scale` until the noise looks almost random. Then lower it to 0.01."}}},...K(_)},s={},o={args:{scale:.015}};var p,u,g,f,w;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:"The settings as designed.",...(w=(f=s.parameters)==null?void 0:f.docs)==null?void 0:w.description}}};var x,v,y,b,L;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    scale: 0.015
  }
}`,...(y=(v=o.parameters)==null?void 0:v.docs)==null?void 0:y.source},description:{story:"A tiny step through the noise gives long, slow hills.",...(L=(b=o.parameters)==null?void 0:b.docs)==null?void 0:L.description}}};const O=["Default","Slow"];export{s as Default,o as Slow,O as __namedExportsOrder,G as default};
