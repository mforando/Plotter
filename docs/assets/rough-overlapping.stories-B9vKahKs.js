import{B as L,z as R,l as S,g as z,c as C}from"./cartoon-BpAg_fAX.js";import{c as H}from"./inks-H0oF3sUb.js";const B={name:"rough-overlapping",page:"A4 landscape",pens:[L],params:{seed:{value:1,min:1,max:999,about:"Change this for a different hand"},roughness:{value:1.2,min:0,max:4,step:.1,about:"How unsteady the hand is. 0 is ruler-straight"},count:{value:24,min:2,max:60,about:"Number of discs"},solid:{value:!0,about:"Discs hide what is behind them"},double:{value:!1,about:"Go over each line twice, as a sketch would. Takes twice as long"}},draw:({seed:y,roughness:r,count:k,solid:T,double:A},i)=>{const e=z(y),d=["hachure","zigzag","cross-hatch","dots"],o=[];for(let h=0;h<k;h+=1){const c=12+e()*20,n=c+12,t=H(n+e()*(i.width-n*2),n+e()*(i.height-n*2),c);T&&o.push({...t,fill:!0,stroke:!1}),o.push(...R(t.points,e,{style:d[Math.floor(e()*d.length)],gap:2+e()*2.5,angle:e()*180,roughness:r,double:A}),...S([t],e,{roughness:r}))}return o}},D=`import { BLACK, circle, createRandom, roughHatch, roughLines } from '../lib/index.js'

export const design = {
  name: 'rough-overlapping',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different hand' },
    roughness: { value: 1.2, min: 0, max: 4, step: 0.1, about: 'How unsteady the hand is. 0 is ruler-straight' },
    count: { value: 24, min: 2, max: 60, about: 'Number of discs' },
    solid: { value: true, about: 'Discs hide what is behind them' },
    double: { value: false, about: 'Go over each line twice, as a sketch would. Takes twice as long' }
  },
  draw: ({ seed, roughness, count, solid, double }, page) => {
    const random = createRandom(seed)
    const styles = ['hachure', 'zigzag', 'cross-hatch', 'dots']
    const lines = []
    for (let i = 0; i < count; i += 1) {
      const radius = 12 + random() * 20
      const edge = radius + 12
      const disc = circle(
        edge + random() * (page.width - edge * 2),
        edge + random() * (page.height - edge * 2),
        radius
      )
      // The exact disc does the hiding, but is never drawn
      if (solid) lines.push({ ...disc, fill: true, stroke: false })
      lines.push(
        ...roughHatch(disc.points, random, {
          style: styles[Math.floor(random() * styles.length)], gap: 2 + random() * 2.5, angle: random() * 180, roughness, double
        }),
        ...roughLines([disc], random, { roughness })
      )
    }
    return lines
  }
}
`,_={title:"Effects/Rough/6 Rough overlapping",parameters:{designSource:D,docs:{description:{component:"Sketched discs that still hide what is behind them.\r\n\nA rough outline is not closed, so it cannot hide anything itself. The trick is to add the exact shape with `fill: true` and `stroke: false`, and then draw the rough version on top. The exact shape does the hiding and never reaches the paper.\r\n\nRough lines stray a little past the true edge, so small overlaps are part of the look."}}},...C(B)},s={},a={args:{solid:!1}};var l,u,g,p,m;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:"The settings as designed.",...(m=(p=s.parameters)==null?void 0:p.docs)==null?void 0:m.description}}};var f,b,v,w,x;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    solid: false
  }
}`,...(v=(b=a.parameters)==null?void 0:b.docs)==null?void 0:v.source},description:{story:"Nothing hidden, for a scribbled look.",...(x=(w=a.parameters)==null?void 0:w.docs)==null?void 0:x.description}}};const E=["Default","SeeThrough"];export{s as Default,a as SeeThrough,E as __namedExportsOrder,_ as default};
