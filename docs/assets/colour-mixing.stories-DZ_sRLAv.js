import{a9 as k,aa as S,ab as N,i as O,d as Y}from"./park-C7dsdaXF.js";import{c as W}from"./inks-H0oF3sUb.js";const C={name:"colour-mixing",page:"A3 landscape",pens:[k,S,N],params:{gap:{value:1.2,min:.6,max:5,step:.1,about:"Hatch gap in mm. Tighter gives stronger colour"},radius:{value:75,min:30,max:90,about:"Size of each disc in mm"},spread:{value:45,min:0,max:60,about:"How far apart the discs sit, in mm"},outline:{value:!1,about:"Draw round each disc"}},draw:({gap:M,radius:L,spread:r,outline:E},t)=>[0,60,120].flatMap((T,s)=>{const o=(s*120-90)*Math.PI/180,i=W(t.width/2+Math.cos(o)*r,t.height/2+Math.sin(o)*r,L,{layer:s});return[...O(i.points,{gap:M,angle:T,layer:s}),...E?[i]:[]]})},D=`import { CYAN, MAGENTA, YELLOW, circle, hatch } from '../lib/index.js'

export const design = {
  name: 'colour-mixing',
  page: 'A3 landscape',
  // Lightest first, so dark ink never gets dragged into a pale pen tip
  pens: [YELLOW, CYAN, MAGENTA],
  params: {
    gap: { value: 1.2, min: 0.6, max: 5, step: 0.1, about: 'Hatch gap in mm. Tighter gives stronger colour' },
    radius: { value: 75, min: 30, max: 90, about: 'Size of each disc in mm' },
    spread: { value: 45, min: 0, max: 60, about: 'How far apart the discs sit, in mm' },
    outline: { value: false, about: 'Draw round each disc' }
  },
  draw: ({ gap, radius, spread, outline }, page) => {
    // A different angle for each pen stops the lines landing on top of each other
    const angles = [0, 60, 120]
    return angles.flatMap((angle, layer) => {
      const around = ((layer * 120 - 90) * Math.PI) / 180
      const disc = circle(
        page.width / 2 + Math.cos(around) * spread,
        page.height / 2 + Math.sin(around) * spread,
        radius,
        { layer }
      )
      return [...hatch(disc.points, { gap, angle, layer }), ...(outline ? [disc] : [])]
    })
  }
}
`,F={title:"Layers/Colour mixing",parameters:{designSource:D,docs:{description:{component:`Three pens, seven colours. Where hatched discs overlap, the eye blends the thin lines into new colours: yellow and cyan make green, cyan and magenta make blue.\r

Each pen hatches at its own angle, 60 degrees apart. With the same angle, lines would land on top of each other in some places and beside each other in others, which gives muddy stripes.\r

**Pen order matters.** Go from light to dark, and let each layer dry. A yellow tip that crosses wet magenta stays dirty.\r

The colours on screen are only a guess. Plot a small one to see what your inks do.`}}},...Y(C)},e={},a={args:{gap:.6}},n={args:{gap:3,outline:!0}};var c,d,p,l,u;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(p=(d=e.parameters)==null?void 0:d.docs)==null?void 0:p.source},description:{story:"The settings as designed.",...(u=(l=e.parameters)==null?void 0:l.docs)==null?void 0:u.description}}};var m,g,h,f,y;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    gap: 0.6
  }
}`,...(h=(g=a.parameters)==null?void 0:g.docs)==null?void 0:h.source},description:{story:"Stronger colour, about twice the ink.",...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.description}}};var w,b,v,x,A;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    gap: 3,
    outline: true
  }
}`,...(v=(b=n.parameters)==null?void 0:b.docs)==null?void 0:v.source},description:{story:"Loose enough to see each line.",...(A=(x=n.parameters)==null?void 0:x.docs)==null?void 0:A.description}}};const _=["Default","Fine","Open"];export{e as Default,a as Fine,n as Open,_ as __namedExportsOrder,F as default};
