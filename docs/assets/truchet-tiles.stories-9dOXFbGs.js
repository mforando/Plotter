import{B as E,g as H,c as I}from"./cartoon-BpAg_fAX.js";import{m as P}from"./inks-H0oF3sUb.js";const F={name:"truchet-tiles",page:"A3 landscape",pens:[E],params:{seed:{value:1,min:1,max:999,about:"Change this for a different drawing"},size:{value:24,min:10,max:60,about:"Tile size in mm"},bands:{value:5,min:1,max:10,about:"Lines in each curve"},chance:{value:.5,min:0,max:1,step:.05,about:"How often a tile is turned"}},draw:({seed:k,size:e,bands:h,chance:B},l)=>{const K=H(k),p=Math.floor((l.width-40)/e),f=Math.floor((l.height-40)/e),j=(l.width-p*e)/2,D=(l.height-f*e)/2,m=(r,o,s,a)=>P(Array.from({length:17},(g,i)=>{const n=(a+i/16*90)*Math.PI/180;return{x:r+Math.cos(n)*s,y:o+Math.sin(n)*s}})),t=[];for(let r=0;r<f;r+=1)for(let o=0;o<p;o+=1){const s=j+o*e,a=D+r*e,g=K()<B;for(let i=0;i<h;i+=1){const n=e*(i+.5)/h,b=n>e/2;g?(t.push(m(s,a,n,0)),b||t.push(m(s+e,a+e,n,180))):(t.push(m(s+e,a,n,90)),b||t.push(m(s,a+e,n,270)))}}return t}},G=`import { BLACK, createRandom, makeLine } from '../lib/index.js'

export const design = {
  name: 'truchet-tiles',
  page: 'A3 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different drawing' },
    size: { value: 24, min: 10, max: 60, about: 'Tile size in mm' },
    bands: { value: 5, min: 1, max: 10, about: 'Lines in each curve' },
    chance: { value: 0.5, min: 0, max: 1, step: 0.05, about: 'How often a tile is turned' }
  },
  draw: ({ seed, size, bands, chance }, page) => {
    const random = createRandom(seed)
    const across = Math.floor((page.width - 40) / size)
    const down = Math.floor((page.height - 40) / size)
    const left = (page.width - across * size) / 2
    const top = (page.height - down * size) / 2

    const quarter = (cx, cy, radius, from) => makeLine(Array.from({ length: 17 }, (_, i) => {
      const angle = ((from + (i / 16) * 90) * Math.PI) / 180
      return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius }
    }))

    const lines = []
    for (let row = 0; row < down; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const x = left + column * size
        const y = top + row * size
        const turned = random() < chance
        for (let band = 0; band < bands; band += 1) {
          // Radii are symmetrical about half a tile, so bands meet at every edge
          const radius = (size * (band + 0.5)) / bands
          const beyond = radius > size / 2
          if (turned) {
            lines.push(quarter(x, y, radius, 0))
            // Large arcs from both corners would cross, so only one corner gets them
            if (!beyond) lines.push(quarter(x + size, y + size, radius, 180))
          } else {
            lines.push(quarter(x + size, y, radius, 90))
            if (!beyond) lines.push(quarter(x, y + size, radius, 270))
          }
        }
      }
    }
    return lines
  }
}
`,Q={title:"Generative/Truchet tiles",parameters:{designSource:G,docs:{description:{component:`One tile, two ways round, chosen by a coin toss. Curves always meet at the tile edges, so long winding paths appear that nobody planned.\r

Named after Sébastien Truchet, who studied tile patterns like this in 1704.\r

The curves are drawn tile by tile, but \`optimise()\` joins ends that touch. The pen follows each long path in one go rather than lifting at every tile.`}}},...I(F)},c={},d={args:{chance:0}},u={args:{bands:1,size:14}};var w,y,x,v,L;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:"{}",...(x=(y=c.parameters)==null?void 0:y.docs)==null?void 0:x.source},description:{story:"The settings as designed.",...(L=(v=c.parameters)==null?void 0:v.docs)==null?void 0:L.description}}};var M,z,A,T,S;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    chance: 0
  }
}`,...(A=(z=d.parameters)==null?void 0:z.docs)==null?void 0:A.source},description:{story:"A coin that always lands the same way.",...(S=(T=d.parameters)==null?void 0:T.docs)==null?void 0:S.description}}};var q,C,R,O,_;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    bands: 1,
    size: 14
  }
}`,...(R=(C=u.parameters)==null?void 0:C.docs)==null?void 0:R.source},description:{story:"One thin path per curve.",...(_=(O=u.parameters)==null?void 0:O.docs)==null?void 0:_.description}}};const U=["Default","OrderedRows","SingleLine"];export{c as Default,d as OrderedRows,u as SingleLine,U as __namedExportsOrder,Q as default};
