import{B as H,d as P,c as W}from"./cartoon-BpAg_fAX.js";import{m as c}from"./inks-H0oF3sUb.js";const j={name:"ridgelines",page:"A3 portrait",pens:[H],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},rows:{value:70,min:10,max:120,about:"Number of lines"},height:{value:60,min:0,max:120,about:"Height of the tallest peaks in mm"},size:{value:22,min:5,max:100,about:"Width of the peaks in mm"}},draw:({seed:B,rows:m,height:N,size:M},a)=>{const D=P(B),r=45,l=r+40,K=a.height-r,h=[];for(let o=0;o<m;o+=1){const d=l+(K-l)*o/(m-1),e=[];for(let s=r;s<=a.width-r;s+=1){const T=Math.exp(-(((s-a.width/2)/(a.width*.17))**2)),_=Math.max(0,D(s/M,o*.35)+.25)*N*T;e.push({x:s,y:d-_})}const R=[...e,{x:e[e.length-1].x,y:d+1},{x:e[0].x,y:d+1},e[0]];h.push(c(R,{stroke:!1,fill:!0}),c(e))}return h}},E=`import { BLACK, createNoise, makeLine } from '../lib/index.js'

export const design = {
  name: 'ridgelines',
  page: 'A3 portrait',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    rows: { value: 70, min: 10, max: 120, about: 'Number of lines' },
    height: { value: 60, min: 0, max: 120, about: 'Height of the tallest peaks in mm' },
    size: { value: 22, min: 5, max: 100, about: 'Width of the peaks in mm' }
  },
  draw: ({ seed, rows, height, size }, page) => {
    const noise = createNoise(seed)
    const margin = 45
    const top = margin + 40
    const bottom = page.height - margin
    const lines = []
    // Back to front, so nearer ridges hide farther ones
    for (let row = 0; row < rows; row += 1) {
      const base = top + ((bottom - top) * row) / (rows - 1)
      const ridge = []
      for (let x = margin; x <= page.width - margin; x += 1) {
        // Tall in the middle of the page, flat at the sides
        const middle = Math.exp(-(((x - page.width / 2) / (page.width * 0.17)) ** 2))
        const lift = Math.max(0, noise(x / size, row * 0.35) + 0.25) * height * middle
        ridge.push({ x, y: base - lift })
      }
      // An invisible filled skirt hides what is behind, then the ridge is drawn
      const skirt = [
        ...ridge,
        { x: ridge[ridge.length - 1].x, y: base + 1 },
        { x: ridge[0].x, y: base + 1 },
        ridge[0]
      ]
      lines.push(makeLine(skirt, { stroke: false, fill: true }), makeLine(ridge))
    }
    return lines
  }
}
`,I={title:"Generative/Ridgelines",parameters:{designSource:E,docs:{description:{component:`Rows of noise stacked like a mountain range. Similar plots of signals from a pulsar became famous on the cover of Joy Division's *Unknown Pleasures*.\r

It needs hidden line removal. Rows go from back to front, and each has an invisible filled skirt that hides whatever is behind it.\r

Peaks are tall in the middle and flat at the sides, because the height is multiplied by a bell curve.`}}},...W(j)},n={},t={args:{height:25,size:60}},i={args:{height:110,size:9}};var g,p,u,f,x;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(u=(p=n.parameters)==null?void 0:p.docs)==null?void 0:u.source},description:{story:"The settings as designed.",...(x=(f=n.parameters)==null?void 0:f.docs)==null?void 0:x.description}}};var w,b,k,v,y;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    height: 25,
    size: 60
  }
}`,...(k=(b=t.parameters)==null?void 0:b.docs)==null?void 0:k.source},description:{story:"Low, wide hills.",...(y=(v=t.parameters)==null?void 0:v.docs)==null?void 0:y.description}}};var z,L,C,S,A;i.parameters={...i.parameters,docs:{...(z=i.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    height: 110,
    size: 9
  }
}`,...(C=(L=i.parameters)==null?void 0:L.docs)==null?void 0:C.source},description:{story:"Tall and narrow.",...(A=(S=i.parameters)==null?void 0:S.docs)==null?void 0:A.description}}};const J=["Default","Calm","Spiky"];export{t as Calm,n as Default,i as Spiky,J as __namedExportsOrder,I as default};
