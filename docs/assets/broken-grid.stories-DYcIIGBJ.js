import{B as Pe,R as Ke,e as Qe,f as _e,g as ce,Q as he,r as pe,i as O,j as je,q as We,d as Fe}from"./quilt-DFf6A8qO.js";import{c as q,m as d}from"./inks-H0oF3sUb.js";import{c as P}from"./engrave-DcuuF6QD.js";const H=Math.PI*2,K=({x:C,y:g},B)=>({x:C*Math.cos(B)-g*Math.sin(B),y:C*Math.sin(B)+g*Math.cos(B)}),Ge=[[],[[1.5,0]],[[1.05,45]],[[.8,45]]],Je={name:"broken-grid",page:"A3 portrait",pens:[{...Pe,name:"Black 0.3",width:.3},{...Ke,name:"Red 0.3",width:.3}],params:{seed:{value:3,min:1,max:999,about:"Change this for a different quilt"},across:{value:9,min:5,max:12,about:"Blocks across the quilt"},radius:{value:84,min:20,max:110,about:"How far the damage reaches, in mm"},chaos:{value:1,min:0,max:2,step:.1,about:"How far the loose blocks are thrown. 0 is a finished quilt"},stitches:{value:!0,about:"Quilting stitches just inside the edge of each block"},thread:{value:!0,about:"The needle and red thread that will mend it"},margin:{value:17,min:12,max:50,about:"Margin in mm"}},draw:({seed:C,across:g,radius:B,chaos:R,stitches:Se,thread:Ue,margin:N},m)=>{const y=je(C),se=Qe(C),o=Math.min(m.width/297,m.height/420),ae=B*o,E=9*o,b=(m.width-(N+E)*2)/g,X=Math.max(1,Math.floor((m.height-(N+E)*2)/b)),oe=N+E,re=(m.height-X*b)/2,i={x:m.width*.535,y:m.height*.37},h=[],x=R?ae*.98:0;if(x){const e=t=>({x:i.x+t.x*x*2,y:i.y+t.y*x*2}),s=(t,l,a)=>h.push(...O(t,{gap:l,angle:a,layer:1}));h.push(q(i.x,i.y,x,{layer:1}),q(i.x,i.y,x*.975,{layer:1}));for(let t=0;t<36;t+=1){const l=t/36*H,a={x:i.x+Math.cos(l)*x*.975,y:i.y+Math.sin(l)*x*.975};for(const n of[.085,.055,.025])h.push(..._e([q(a.x,a.y,x*n,{layer:1})],q(i.x,i.y,x*.975).points))}ce(12,{radius:.435,width:.052,between:!1}).slice(2).forEach(({points:t},l)=>{const a=t.map(n=>e(K(n,H/24)));h.push(d(a,{layer:1,fill:!0})),s(a,1.5*o,l*30+15+90)}),ce(6,{radius:.435,width:.085,between:!1}).slice(2).forEach(({points:t},l)=>{const a=t.map(p=>e(K(p,-H/4)));h.push(d(a,{layer:1,fill:!0}));const n=Math.floor(t.length/2);s([...a.slice(0,n),a[0]],.62*o,l*60-90+32),s([a[0],...a.slice(n-1)],1.25*o,l*60-90-32),h.push(d([a[0],a[n-1]],{layer:1}))}),h.push(q(i.x,i.y,x*.09,{layer:1,fill:!0}),q(i.x,i.y,x*.06,{layer:1})),s(q(i.x,i.y,x*.06).points,.6*o,45)}const Y=({cx:e,cy:s,size:t,turn:l,red:a=!1,lift:n=0,fold:p=0,axis:w=0,kind:r})=>{const u=n*2.2*o,M=f=>{let c=K({x:f.x*t,y:f.y*t},l-w);const T=c.y*Math.sin(p);c={x:c.x*(1+T/t*.35),y:c.y*Math.cos(p)*(1+T/t*.35)},c=K(c,w);const[k,D]=[e+c.x,s+c.y];return{x:k+se(k/17,D/17+e)*u,y:D+se(k/17+40,D/17+s)*u}},te=f=>pe([d(f)],n||p?.05:.5)[0].points.map(M),le=te([{x:-.5,y:-.5},{x:.5,y:-.5},{x:.5,y:.5},{x:-.5,y:.5},{x:-.5,y:-.5}]),U=[];if(n){const f=le.map(({x:c,y:T})=>({x:c+n*5*o,y:T+n*7.5*o}));U.push(...O(f,{gap:.72*o,angle:118}))}U.push(d(le,{fill:!0}));const Ce=We(y,r),Ee=y()<.25;for(const{points:f,tone:c}of Ce){const T=te(f),[[k,D]=[]]=Ge[Ee&&c!==1?3-c:c];if(U.push(d(T,{fill:!0})),!k)continue;const Ae=f.map(V=>({x:V.x*t,y:V.y*t})),Oe=y()<.5?D:D+90;for(const V of O(Ae,{gap:k*o,angle:Oe}))U.push(d(te(V.points.map(ie=>({x:ie.x/t,y:ie.y/t}))),{layer:a&&k<1.2?1:0}))}if(Se&&r!=="plain")for(const f of[0,1,2,3])for(let c=0;c<9;c+=1){const T=[c/9+.03,c/9+.075].map(k=>K({x:-.47+k*.94,y:-.47},f*H/4));U.push(d(T.map(M)))}return U},I={x:oe,y:re,width:g*b,height:X*b},F=E*.78,De=(e,s,t,l)=>{const a=[e,s,t,e];h.push(d(a),...O(a,{gap:(l%2?.62:1.1)*o,angle:l%2?45:135}))},G=(e,s,t)=>{const l=Math.hypot(s.x-e.x,s.y-e.y),a=Math.round(l/(F*1.05)),n={x:(s.x-e.x)/a,y:(s.y-e.y)/a};for(let p=0;p<a;p+=1){const w={x:e.x+n.x*p,y:e.y+n.y*p};De(w,{x:w.x+n.x+t.x*0,y:w.y+n.y},{x:w.x+n.x/2+t.x*F,y:w.y+n.y/2+t.y*F},p)}},J=E*.12,[v,L,z,S]=[I.x-J,I.y-J,I.x+I.width+J,I.y+I.height+J];G({x:v,y:L},{x:z,y:L},{x:0,y:-1}),G({x:z,y:L},{x:z,y:S},{x:1,y:0}),G({x:z,y:S},{x:v,y:S},{x:0,y:1}),G({x:v,y:S},{x:v,y:L},{x:-1,y:0});for(const e of[0,F])h.push(d([{x:v-e,y:L-e},{x:z+e,y:L-e},{x:z+e,y:S+e},{x:v-e,y:S+e},{x:v-e,y:L-e}]));const Z=[],A=[];for(let e=0;e<X;e+=1)for(let s=0;s<g;s+=1){const[t,l]=[oe+(s+.5)*b,re+(e+.5)*b];let a;do a=he[Math.floor(y()*he.length)];while([A[e*g+s-1],A[(e-1)*g+s],A[(e-1)*g+s-1],A[(e-1)*g+s+1]].includes(a));A.push(a);const n=Math.hypot(t-i.x,l-i.y)/ae,p={cx:t,cy:l,size:b*.985,turn:0,kind:a};!R||n>1.02?h.push(...Y(p)):Z.push({...p,far:n})}const $=P([{x:.6,y:.36},{x:.39,y:.45},{x:.33,y:.58},{x:.55,y:.67},{x:.74,y:.76},{x:.6,y:.87},{x:.3,y:.9}].map(({x:e,y:s})=>({x:e*m.width,y:s*m.height})),{steps:20}),ee=Z.filter(({far:e})=>e<.72),He=Z.filter(({far:e})=>e>=.72);for(const e of He){const s=(1.1-e.far)*R,t=Math.atan2(e.cy-i.y,e.cx-i.x);h.push(...Y({...e,cx:e.cx+Math.cos(t)*s*9*o,cy:e.cy+Math.sin(t)*s*9*o+s*6*o,turn:(y()-.5)*s*1.6,lift:s*1.5,fold:s*.9,axis:t+Math.PI/2}))}const ne=ee.map((e,s)=>{const t=$[Math.min($.length-1,Math.floor((s+.6)/ee.length*$.length))],l=Math.min(1,R);return{...e,cx:e.cx+(t.x-e.cx)*l+(y()-.5)*34*o*R,cy:e.cy+(t.y-e.cy)*l+(y()-.5)*14*o*R,turn:y()*H,lift:.5+y()*.9,fold:.25+y()*.85,axis:y()*H,size:b*(.86+s/ee.length*.22)}});for(const e of ne)h.push(...Y({...e,red:!0}));if(Ue&&ne.length>1){const e=[{x:i.x,y:i.y}];for(const{cx:r,cy:u}of ne){const M=e.at(-1);e.push({x:(M.x+r)/2+(y()-.5)*26*o,y:(M.y+u)/2+(y()-.2)*12*o},{x:r,y:u})}const s=e.at(-1),t={x:Math.max(N+58*o,Math.min(m.width-N-20,s.x+34*o)),y:Math.min(m.height-N-40*o,s.y+6*o)};e.push({x:s.x+18*o,y:s.y-16*o},t);const l=P(e,{steps:14});for(const r of[0,Math.PI])h.push(d(pe([d(l)],.6)[0].points.map((u,M)=>({x:u.x+Math.sin(M*.8+r)*.35,y:u.y+Math.cos(M*.8+r)*.35})),{layer:1}));const a=2.62,n=(r,u)=>({x:t.x+Math.cos(a)*r*o-Math.sin(a)*u*o,y:t.y+Math.sin(a)*r*o+Math.cos(a)*u*o}),p=r=>P([n(-6-r,0),n(-4,1.5+r),n(6,1.9+r),n(40,1.2+r),n(82+r*2,0),n(40,-1.2-r),n(6,-1.9-r),n(-4,-1.5-r)],{closed:!0});h.push(...O(p(.6).map(({x:r,y:u})=>({x:r+3.5*o,y:u+6*o})),{gap:.5*o,angle:118})),h.push(d(p(1.3),{fill:!0,stroke:!1}),d(p(0),{fill:!0}));for(const r of[-1.1,-.75,-.4])h.push(d([n(9,r),n(62+r*14,r*.55)]));const w=P([n(-3,0),n(0,.7),n(6,0),n(0,-.7)],{closed:!0});h.push(d(w),d(P([n(-3.5,.2),n(1,0),n(3,-3),n(-2,-7),n(-9,-9)]),{layer:1}))}return h}},Ve=`import {
  BLACK, QUILT_KINDS, RED, circle, clipLines, createNoise, createRandom, curve, hatch, makeLine, quiltBlock, resample, rosette
} from '../lib/index.js'

const TURN = Math.PI * 2
const rotate = ({ x, y }, angle) => ({ x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) })

// How each tone of cloth is woven: nothing, a stripe, a close stripe, or a twill in both directions
const CLOTH = [[], [[1.5, 0]], [[1.05, 45]], [[0.8, 45]]]

export const design = {
  name: 'broken-grid',
  page: 'A3 portrait',
  pens: [{ ...BLACK, name: 'Black 0.3', width: 0.3 }, { ...RED, name: 'Red 0.3', width: 0.3 }],
  params: {
    seed: { value: 3, min: 1, max: 999, about: 'Change this for a different quilt' },
    across: { value: 9, min: 5, max: 12, about: 'Blocks across the quilt' },
    radius: { value: 84, min: 20, max: 110, about: 'How far the damage reaches, in mm' },
    chaos: { value: 1, min: 0, max: 2, step: 0.1, about: 'How far the loose blocks are thrown. 0 is a finished quilt' },
    stitches: { value: true, about: 'Quilting stitches just inside the edge of each block' },
    thread: { value: true, about: 'The needle and red thread that will mend it' },
    margin: { value: 17, min: 12, max: 50, about: 'Margin in mm' }
  },
  draw: ({ seed, across, radius: reach, chaos, stitches, thread, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const small = Math.min(page.width / 297, page.height / 420)
    const radius = reach * small
    const binding = 9 * small
    const pitch = (page.width - (margin + binding) * 2) / across
    const down = Math.max(1, Math.floor((page.height - (margin + binding) * 2) / pitch))
    const left = margin + binding
    const top = (page.height - down * pitch) / 2
    const sun = { x: page.width * 0.535, y: page.height * 0.37 }
    const lines = []

    // 1. The barn star under the quilt, in red
    const star = chaos ? radius * 0.98 : 0
    if (star) {
      const place = (p) => ({ x: sun.x + p.x * star * 2, y: sun.y + p.y * star * 2 })
      const red = (points, gap, angle) => lines.push(...hatch(points, { gap, angle, layer: 1 }))
      lines.push(circle(sun.x, sun.y, star, { layer: 1 }), circle(sun.x, sun.y, star * 0.975, { layer: 1 }))
      // A scalloped edge, then a ring of twelve petals, then the great six-petalled star
      for (let i = 0; i < 36; i += 1) {
        const angle = (i / 36) * TURN
        const middle = { x: sun.x + Math.cos(angle) * star * 0.975, y: sun.y + Math.sin(angle) * star * 0.975 }
        for (const size of [0.085, 0.055, 0.025]) lines.push(...clipLines([circle(middle.x, middle.y, star * size, { layer: 1 })], circle(sun.x, sun.y, star * 0.975).points))
      }
      rosette(12, { radius: 0.435, width: 0.052, between: false }).slice(2).forEach(({ points }, i) => {
        const shape = points.map((p) => place(rotate(p, TURN / 24)))
        lines.push(makeLine(shape, { layer: 1, fill: true }))
        red(shape, 1.5 * small, i * 30 + 15 + 90)
      })
      rosette(6, { radius: 0.435, width: 0.085, between: false }).slice(2).forEach(({ points }, i) => {
        const shape = points.map((p) => place(rotate(p, -TURN / 4)))
        lines.push(makeLine(shape, { layer: 1, fill: true }))
        // Each petal is folded down the middle: one half darker than the other
        const half = Math.floor(points.length / 2)
        red([...shape.slice(0, half), shape[0]], 0.62 * small, i * 60 - 90 + 32)
        red([shape[0], ...shape.slice(half - 1)], 1.25 * small, i * 60 - 90 - 32)
        lines.push(makeLine([shape[0], shape[half - 1]], { layer: 1 }))
      })
      lines.push(circle(sun.x, sun.y, star * 0.09, { layer: 1, fill: true }), circle(sun.x, sun.y, star * 0.06, { layer: 1 }))
      red(circle(sun.x, sun.y, star * 0.06).points, 0.6 * small, 45)
    }

    // 2. One block of cloth. \`lift\` is how far it is off the wall, \`fold\` tips it over
    const drawBlock = ({ cx, cy, size, turn, red = false, lift = 0, fold = 0, axis = 0, kind }) => {
      const warp = lift * 2.2 * small
      const place = (p) => {
        let q = rotate({ x: p.x * size, y: p.y * size }, turn - axis)
        // Tipping a square makes it narrower one way, and its near edge larger
        const z = q.y * Math.sin(fold)
        q = { x: q.x * (1 + (z / size) * 0.35), y: q.y * Math.cos(fold) * (1 + (z / size) * 0.35) }
        q = rotate(q, axis)
        const [x, y] = [cx + q.x, cy + q.y]
        return { x: x + noise(x / 17, y / 17 + cx) * warp, y: y + noise(x / 17 + 40, y / 17 + cy) * warp }
      }
      const cloth = (points) => resample([makeLine(points)], lift || fold ? 0.05 : 0.5)[0].points.map(place)
      const edge = cloth([{ x: -0.5, y: -0.5 }, { x: 0.5, y: -0.5 }, { x: 0.5, y: 0.5 }, { x: -0.5, y: 0.5 }, { x: -0.5, y: -0.5 }])
      const drawn = []
      if (lift) {
        // The shadow falls down and to the right, further away the higher the block floats
        const shadow = edge.map(({ x, y }) => ({ x: x + lift * 5 * small, y: y + lift * 7.5 * small }))
        drawn.push(...hatch(shadow, { gap: 0.72 * small, angle: 118 }))
      }
      drawn.push(makeLine(edge, { fill: true }))
      const rows = quiltBlock(random, kind)
      const swap = random() < 0.25
      for (const { points, tone } of rows) {
        const shape = cloth(points)
        const [[gap, angle] = []] = CLOTH[swap && tone !== 1 ? 3 - tone : tone]
        drawn.push(makeLine(shape, { fill: true }))
        // Loose blocks show red, so the eye can follow them down the page.
        // Shade on the block's own square, so that the weave bends with the cloth
        if (!gap) continue
        const flat = points.map((p) => ({ x: p.x * size, y: p.y * size }))
        const lean = random() < 0.5 ? angle : angle + 90
        for (const line of hatch(flat, { gap: gap * small, angle: lean })) {
          drawn.push(makeLine(cloth(line.points.map((p) => ({ x: p.x / size, y: p.y / size }))), { layer: red && gap < 1.2 ? 1 : 0 }))
        }
      }
      if (stitches && kind !== 'plain') {
        for (const corner of [0, 1, 2, 3]) {
          for (let i = 0; i < 9; i += 1) {
            const stitch = [i / 9 + 0.03, i / 9 + 0.075].map((t) => rotate({ x: -0.47 + t * 0.94, y: -0.47 }, (corner * TURN) / 4))
            drawn.push(makeLine(stitch.map(place)))
          }
        }
      }
      return drawn
    }

    // 3. The binding round the edge: a row of flying geese
    const frame = { x: left, y: top, width: across * pitch, height: down * pitch }
    const outer = binding * 0.78
    const goose = (a, b, c, i) => {
      const shape = [a, b, c, a]
      lines.push(makeLine(shape), ...hatch(shape, { gap: (i % 2 ? 0.62 : 1.1) * small, angle: i % 2 ? 45 : 135 }))
    }
    const geese = (from, to, away) => {
      const long = Math.hypot(to.x - from.x, to.y - from.y)
      const count = Math.round(long / (outer * 1.05))
      const step = { x: (to.x - from.x) / count, y: (to.y - from.y) / count }
      for (let i = 0; i < count; i += 1) {
        const a = { x: from.x + step.x * i, y: from.y + step.y * i }
        goose(a, { x: a.x + step.x + away.x * 0, y: a.y + step.y }, { x: a.x + step.x / 2 + away.x * outer, y: a.y + step.y / 2 + away.y * outer }, i)
      }
    }
    const gap = binding * 0.12
    const [l, t, r, b] = [frame.x - gap, frame.y - gap, frame.x + frame.width + gap, frame.y + frame.height + gap]
    geese({ x: l, y: t }, { x: r, y: t }, { x: 0, y: -1 })
    geese({ x: r, y: t }, { x: r, y: b }, { x: 1, y: 0 })
    geese({ x: r, y: b }, { x: l, y: b }, { x: 0, y: 1 })
    geese({ x: l, y: b }, { x: l, y: t }, { x: -1, y: 0 })
    for (const grow of [0, outer]) {
      lines.push(makeLine([{ x: l - grow, y: t - grow }, { x: r + grow, y: t - grow }, { x: r + grow, y: b + grow }, { x: l - grow, y: b + grow }, { x: l - grow, y: t - grow }]))
    }

    // 4. The quilt. Neighbours never share a pattern. Blocks near the star come away
    const loose = []
    const kinds = []
    for (let row = 0; row < down; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const [cx, cy] = [left + (column + 0.5) * pitch, top + (row + 0.5) * pitch]
        let kind
        do kind = QUILT_KINDS[Math.floor(random() * QUILT_KINDS.length)]
        while ([kinds[row * across + column - 1], kinds[(row - 1) * across + column], kinds[(row - 1) * across + column - 1], kinds[(row - 1) * across + column + 1]].includes(kind))
        kinds.push(kind)
        const far = Math.hypot(cx - sun.x, cy - sun.y) / radius
        const block = { cx, cy, size: pitch * 0.985, turn: 0, kind }
        if (!chaos || far > 1.02) lines.push(...drawBlock(block))
        else loose.push({ ...block, far })
      }
    }

    // 5. The loose ones: those at the edge hang on, those from the middle fall down the page
    const path = curve([
      { x: 0.6, y: 0.36 }, { x: 0.39, y: 0.45 }, { x: 0.33, y: 0.58 }, { x: 0.55, y: 0.67 }, { x: 0.74, y: 0.76 }, { x: 0.6, y: 0.87 }, { x: 0.3, y: 0.9 }
    ].map(({ x, y }) => ({ x: x * page.width, y: y * page.height })), { steps: 20 })
    const falling = loose.filter(({ far }) => far < 0.72)
    const hanging = loose.filter(({ far }) => far >= 0.72)
    for (const block of hanging) {
      const pull = (1.1 - block.far) * chaos
      const away = Math.atan2(block.cy - sun.y, block.cx - sun.x)
      lines.push(...drawBlock({
        ...block,
        cx: block.cx + Math.cos(away) * pull * 9 * small,
        cy: block.cy + Math.sin(away) * pull * 9 * small + pull * 6 * small,
        turn: (random() - 0.5) * pull * 1.6, lift: pull * 1.5, fold: pull * 0.9, axis: away + Math.PI / 2
      }))
    }
    const flying = falling.map((block, i) => {
      const along = path[Math.min(path.length - 1, Math.floor(((i + 0.6) / falling.length) * path.length))]
      const share = Math.min(1, chaos)
      return {
        ...block,
        cx: block.cx + (along.x - block.cx) * share + (random() - 0.5) * 34 * small * chaos,
        cy: block.cy + (along.y - block.cy) * share + (random() - 0.5) * 14 * small * chaos,
        turn: random() * TURN, lift: 0.5 + random() * 0.9, fold: 0.25 + random() * 0.85, axis: random() * TURN,
        size: pitch * (0.86 + (i / falling.length) * 0.22)
      }
    })
    for (const block of flying) lines.push(...drawBlock({ ...block, red: true }))

    // 6. Red thread runs through every fallen block and ends at a needle, ready to sew it back
    if (thread && flying.length > 1) {
      const stops = [{ x: sun.x, y: sun.y }]
      for (const { cx, cy } of flying) {
        const last = stops.at(-1)
        stops.push({ x: (last.x + cx) / 2 + (random() - 0.5) * 26 * small, y: (last.y + cy) / 2 + (random() - 0.2) * 12 * small }, { x: cx, y: cy })
      }
      const tail = stops.at(-1)
      const eye = { x: Math.max(margin + 58 * small, Math.min(page.width - margin - 20, tail.x + 34 * small)), y: Math.min(page.height - margin - 40 * small, tail.y + 6 * small) }
      stops.push({ x: tail.x + 18 * small, y: tail.y - 16 * small }, eye)
      const strand = curve(stops, { steps: 14 })
      // Two strands twisted together
      for (const phase of [0, Math.PI]) {
        lines.push(makeLine(resample([makeLine(strand)], 0.6)[0].points.map((p, i) => ({ x: p.x + Math.sin(i * 0.8 + phase) * 0.35, y: p.y + Math.cos(i * 0.8 + phase) * 0.35 })), { layer: 1 }))
      }
      const lean = 2.62
      const needle = (along, side) => ({ x: eye.x + Math.cos(lean) * along * small - Math.sin(lean) * side * small, y: eye.y + Math.sin(lean) * along * small + Math.cos(lean) * side * small })
      const outline = (grow) => curve([needle(-6 - grow, 0), needle(-4, 1.5 + grow), needle(6, 1.9 + grow), needle(40, 1.2 + grow), needle(82 + grow * 2, 0), needle(40, -1.2 - grow), needle(6, -1.9 - grow), needle(-4, -1.5 - grow)], { closed: true })
      // Bare paper round the needle makes it stand out from the pattern
      lines.push(...hatch(outline(0.6).map(({ x, y }) => ({ x: x + 3.5 * small, y: y + 6 * small })), { gap: 0.5 * small, angle: 118 }))
      lines.push(makeLine(outline(1.3), { fill: true, stroke: false }), makeLine(outline(0), { fill: true }))
      for (const side of [-1.1, -0.75, -0.4]) lines.push(makeLine([needle(9, side), needle(62 + side * 14, side * 0.55)]))
      const hole = curve([needle(-3, 0), needle(0, 0.7), needle(6, 0), needle(0, -0.7)], { closed: true })
      lines.push(makeLine(hole), makeLine(curve([needle(-3.5, 0.2), needle(1, 0), needle(3, -3), needle(-2, -7), needle(-9, -9)]), { layer: 1 }))
    }
    return lines
  }
}
`,$e={title:"Compositions/Broken grid",parameters:{designSource:Ve,docs:{description:{component:`A Pennsylvania Dutch quilt coming apart over a red barn star. One red thread still runs through the loose pieces, to a needle. Two pens on A3.\r

The grid of tumbling squares is a classic of computer art, first drawn by Georg Nees in 1968. Here the squares are quilt blocks, so there is something to lose when they fall.\r

**What to look for**\r

- The blocks are traditional patterns: stars, hearts, tulips, log cabins, pinwheels and more, each with its own stitching\r
- The blocks furthest out are only loose at the seams. Near the star they turn, lift and fall over each other\r
- The border is *flying geese*, all heading the same way round\r

**What it uses:** the controlled disorder of *Tumbling squares*, *Hatching* at different angles as the cloth, and *Overlapping* so each piece hides what is under it.\r

**Plotting:** black, then red, about three hours. The red fills must meet the black seams, so check your alignment with *Registration marks* first.`}}},...Fe(Je,{penTable:!0})},Q={},_={args:{chaos:0}},j={args:{chaos:.6,radius:45,seed:12}},W={args:{chaos:2,radius:110}};var de,ye,ue,xe,me;Q.parameters={...Q.parameters,docs:{...(de=Q.parameters)==null?void 0:de.docs,source:{originalSource:"{}",...(ue=(ye=Q.parameters)==null?void 0:ye.docs)==null?void 0:ue.source},description:{story:"The settings as designed.",...(me=(xe=Q.parameters)==null?void 0:xe.docs)==null?void 0:me.description}}};var fe,ge,we,ke,be;_.parameters={..._.parameters,docs:{...(fe=_.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    chaos: 0
  }
}`,...(we=(ge=_.parameters)==null?void 0:ge.docs)==null?void 0:we.source},description:{story:"The quilt before anything happened to it.",...(be=(ke=_.parameters)==null?void 0:ke.docs)==null?void 0:be.description}}};var Me,Te,ve,Le,qe;j.parameters={...j.parameters,docs:{...(Me=j.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: {
    chaos: 0.6,
    radius: 45,
    seed: 12
  }
}`,...(ve=(Te=j.parameters)==null?void 0:Te.docs)==null?void 0:ve.source},description:{story:"Only a few blocks have come loose.",...(qe=(Le=j.parameters)==null?void 0:Le.docs)==null?void 0:qe.description}}};var Be,Re,Ne,Ie,ze;W.parameters={...W.parameters,docs:{...(Be=W.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  args: {
    chaos: 2,
    radius: 110
  }
}`,...(Ne=(Re=W.parameters)==null?void 0:Re.docs)==null?void 0:Ne.source},description:{story:"Twice the disorder over a wider area.",...(ze=(Ie=W.parameters)==null?void 0:Ie.docs)==null?void 0:ze.description}}};const en=["Default","Whole","FirstTear","Storm"];export{Q as Default,j as FirstTear,W as Storm,_ as Whole,en as __namedExportsOrder,$e as default};
