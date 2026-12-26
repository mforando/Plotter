import{B as Q,a as x,g as j,c as N}from"./cartoon-BpAg_fAX.js";import{c as w}from"./inks-H0oF3sUb.js";const O={name:"stippled-sphere",page:"A4 landscape",pens:[Q],params:{seed:{value:1,min:1,max:999,about:"Change this for a different scatter of dots"},gap:{value:1.1,min:.8,max:4,step:.1,about:"Distance between dots where it is darkest, in mm"},dot:{value:.3,min:.1,max:2,step:.1,about:"Dot size in mm. Above 0.5 they become small circles"},light:{value:-45,min:-80,max:80,step:5,about:"Where the light comes from: below 0 is left, above 0 is right"},contrast:{value:1.6,min:.5,max:4,step:.1,about:"Higher keeps more of the ball white"}},draw:({seed:I,gap:h,dot:g,light:K,contrast:W},r)=>{const u=j(I),e=Math.min(r.width,r.height)*.27,t={x:r.width/2,y:r.height*.45},c=K*Math.PI/180,l={x:Math.sin(c)*.75,y:-Math.cos(c)*.75,z:Math.sqrt(1-.75**2)},_=({x:s,y:d})=>{const p=(s-t.x)/e,m=(d-t.y)/e,P=Math.sqrt(Math.max(0,1-p*p-m*m));return((1-(p*l.x+m*l.y+P*l.z))/2)**W*1.6},i={x:t.x-Math.sin(c)*e*.7,y:t.y+e*1.02},f=e*1.25,y=e*.22,E=w(0,0,1,{segment:.05}).points.map(s=>({x:i.x+s.x*f,y:i.y+s.y*y})),H=({x:s,y:d})=>Math.hypot(s-t.x,d-t.y)<e+h?0:1-Math.hypot((s-i.x)/f,(d-i.y)/y)**2;return[...x(w(t.x,t.y,e).points,u,{gap:h,dot:g,shade:_}),...x(E,u,{gap:h,dot:g,shade:H})]}},G=`import { BLACK, circle, createRandom, stipple } from '../lib/index.js'

export const design = {
  name: 'stippled-sphere',
  page: 'A4 landscape',
  pens: [BLACK],
  params: {
    seed: { value: 1, min: 1, max: 999, about: 'Change this for a different scatter of dots' },
    gap: { value: 1.1, min: 0.8, max: 4, step: 0.1, about: 'Distance between dots where it is darkest, in mm' },
    dot: { value: 0.3, min: 0.1, max: 2, step: 0.1, about: 'Dot size in mm. Above 0.5 they become small circles' },
    light: { value: -45, min: -80, max: 80, step: 5, about: 'Where the light comes from: below 0 is left, above 0 is right' },
    contrast: { value: 1.6, min: 0.5, max: 4, step: 0.1, about: 'Higher keeps more of the ball white' }
  },
  draw: ({ seed, gap, dot, light, contrast }, page) => {
    const random = createRandom(seed)
    const radius = Math.min(page.width, page.height) * 0.27
    const ball = { x: page.width / 2, y: page.height * 0.45 }
    const angle = (light * Math.PI) / 180
    // Direction towards the light: across, up, and out of the paper
    const toLight = { x: Math.sin(angle) * 0.75, y: -Math.cos(angle) * 0.75, z: Math.sqrt(1 - 0.75 ** 2) }

    // The more a spot on the ball faces away from the light, the darker it is
    const ballShade = ({ x, y }) => {
      const dx = (x - ball.x) / radius
      const dy = (y - ball.y) / radius
      const dz = Math.sqrt(Math.max(0, 1 - dx * dx - dy * dy))
      const facing = dx * toLight.x + dy * toLight.y + dz * toLight.z
      return ((1 - facing) / 2) ** contrast * 1.6
    }

    // The shadow is a flat ellipse on the ground, fading out from its middle
    const shadow = { x: ball.x - Math.sin(angle) * radius * 0.7, y: ball.y + radius * 1.02 }
    const across = radius * 1.25
    const down = radius * 0.22
    const ellipse = circle(0, 0, 1, { segment: 0.05 }).points
      .map((p) => ({ x: shadow.x + p.x * across, y: shadow.y + p.y * down }))
    const shadowShade = ({ x, y }) => {
      // Leave the ball itself clear
      if (Math.hypot(x - ball.x, y - ball.y) < radius + gap) return 0
      return 1 - Math.hypot((x - shadow.x) / across, (y - shadow.y) / down) ** 2
    }

    return [
      ...stipple(circle(ball.x, ball.y, radius).points, random, { gap, dot, shade: ballShade }),
      ...stipple(ellipse, random, { gap, dot, shade: shadowShade })
    ]
  }
}
`,X={title:"Effects/Stippled sphere",parameters:{designSource:G,docs:{description:{component:"A ball that looks round, made only of dots. Nothing outlines it.\r\n\nIt uses `stipple()` with a function for the shade. For each spot, the function works out which way the ball's surface faces. Facing the light gives few dots, and facing away gives many.\r\n\nThe shadow is a flattened circle that fades from its middle. Without it the ball would seem to float.\r\n\n**Try it:** move `light` from side to side. The shadow moves the opposite way.\r\n\nAny function of `x` and `y` works as a shade, so you could use noise for clouds, or distance from a line for a soft edge."}}},...N(O)},a={},o={args:{light:60,contrast:2.6}},n={args:{gap:2.2}};var b,M,v,S,k;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:"{}",...(v=(M=a.parameters)==null?void 0:M.docs)==null?void 0:v.source},description:{story:"The settings as designed.",...(k=(S=a.parameters)==null?void 0:S.docs)==null?void 0:k.description}}};var L,z,A,T,D;o.parameters={...o.parameters,docs:{...(L=o.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    light: 60,
    contrast: 2.6
  }
}`,...(A=(z=o.parameters)==null?void 0:z.docs)==null?void 0:A.source},description:{story:"Light from the right, with a harder edge.",...(D=(T=o.parameters)==null?void 0:T.docs)==null?void 0:D.description}}};var F,q,C,R,B;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    gap: 2.2
  }
}`,...(C=(q=n.parameters)==null?void 0:q.docs)==null?void 0:C.source},description:{story:"Fewer dots, for a quick test plot.",...(B=(R=n.parameters)==null?void 0:R.docs)==null?void 0:B.description}}};const Y=["Default","FromTheRight","Quick"];export{a as Default,o as FromTheRight,n as Quick,Y as __namedExportsOrder,X as default};
