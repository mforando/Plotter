import{t as Fe,J as de,K as Z,L as P,m as on,H as N,G as sn,C as Y,E as _,M as B,N as an,O as pe,U as fe,V as rn,y as ln,z as hn,A as mn,I as cn,j as ue,X as ge,Y as dn,Z as pn,v as ye,W as fn,d as un}from"./park-C7dsdaXF.js";import{c as X,S as gn,a as yn,s as Q,b as wn,f as xn}from"./beach-dogs-ZBLXanQN.js";import{m as g,b as bn,r as kn,c as Mn}from"./inks-H0oF3sUb.js";import"./engrave-Ba_E7tar.js";const we=new Map(X.dogs.map(z=>[z,Fe(z)])),Sn=Fe(X.william,"william"),xe=["sit","side","stand","run","bow","upright"],In={name:"wheres-william",page:"A3 landscape",paper:"#ffffff",pens:de,params:{seed:{value:7,min:1,max:999,about:"Change this for a new crowd, with William somewhere else"},answer:{value:!1,about:"Circle William, for when you give up"},style:{value:"cartoon",options:["cartoon","traced"],about:"Cartoon dogs in flat colour, or dogs traced from their photos with hatching"},dogs:{value:330,min:10,max:500,step:10,about:"Most dogs to put on the beach. Dogs are used again, turned round, if there are not enough"},props:{value:.14,min:0,max:.8,step:.05,about:"Share of places taken by towels, buckets, balls and so on"},dogSize:{value:25,min:18,max:50,about:"Height of the dogs at the front in mm, on A3"},dressUp:{value:!0,about:"Hats and sunglasses for some dogs"},stories:{value:!0,about:"Seventeen little surprises: a cat in disguise, a kind shark, buried treasure and more"},title:{value:!0,about:"A plane towing a banner, as real text"},margin:{value:10,min:5,max:40,about:"Margin in mm"}},draw:({seed:z,answer:je,style:Ge,dogs:$,props:qe,dogSize:w,dressUp:ee,stories:v,title:Je,margin:U},C)=>{const h=ue(z),l=(e,t)=>e+h()*(t-e),n=Math.sqrt(C.width*C.height/(420*297)),a={x:U,y:U,width:C.width-U*2,height:C.height-U*2},f=a.x+a.width,y=a.y+a.height,m=a.y+a.height*.15,x=e=>a.y+a.height*.335+Math.sin(e/(34*n))*3*n+Math.sin(e/(13*n))*1.1*n,c=[],d=[],ne=Z(a.x+30*n,a.y+17*n,n).round(0,0,8,8,{ink:P,gap:.55});for(let e=0;e<16;e+=1){const[t,o]=[Math.cos(e/16*Math.PI*2),Math.sin(e/16*Math.PI*2)];ne.line([[t*10,o*10],[t*(e%2?13:15.5),o*(e%2?13:15.5)]],P)}c.push(...ne.done().lines);const te=[["dogCloud",.225,.075,1],["cloud",.415,.05,.8],["boneCloud",.94,.055,.95],["cloud",.535,.12,.62],["cloud",.75,.115,.7],["cloud",.035,.12,.8]];v&&te.push(["balloon",.462,.128,.82],["kite",.832,.05,.7]);const Ve=te.map(([e,t,o,s])=>({...gn[v?e:"cloud"](a.x+a.width*t,a.y+a.height*o,s*n),story:v&&e!=="cloud"?e:void 0})).map((e,t)=>({...e,y:m-30+t*.01}));d.push(...Ve);const F={x:a.x+30*n,y:a.y+17*n};for(let e=a.y+.9*n,t=.8,o=0;e<m-3*n;e+=t*n,t*=1.045,o+=1){let s=[];const r=()=>{s.length>1&&c.push(g(s,{layer:_})),s=[]};for(let i=a.x;i<=f+.01;i+=1.5*n)Math.hypot(i-F.x,e-F.y)<(14.5+o*.618%1*9)*n||Math.sin(i/(23*n)+o*2.4)+Math.sin(i/(9*n)+o*5.1)*.5>1.32-o*.02?r():s.push({x:i,y:e});r()}for(let e=0;e<9;e+=1)c.push(on(l(a.x+60*n,f-10*n),l(a.y+6*n,m-5*n),l(3,6)*n));c.push(g([{x:a.x,y:m},{x:f,y:m}],{layer:N}));const A=Z(f,m,n);A.shape([[0,0],[0,-11],[-14,-13],[-30,-8],[-46,-7],[-62,-2],[-70,0]],{ink:sn,gap:.9,angle:20}),A.shape([[-50,-5],[-48.8,-22],[-45.2,-22],[-44,-5]]);for(const e of[8,14])A.shape([[-49.8+e*.07,-e],[-49.6+e*.07,-e-3],[-44.4-e*.07,-e-3],[-44.2-e*.07,-e]],{ink:Y,gap:.45,angle:0});A.shape([[-48.5,-22],[-48.5,-25],[-45.5,-25],[-45.5,-22]],{ink:P,gap:.4}).shape([[-49.3,-25],[-47,-27.5],[-44.7,-25]],{ink:Y,gap:.4}),d.push({...A.done(),y:m-1});const b=x(a.x+a.width/2)-m;for(let e=m+1.6*n;e<m+b+6*n;){const t=(e-m)/b;for(let o=a.x+l(0,14)*n;o<f;o+=l(9,26)*n*(.5+t)){const s=l(3,9)*n*(.6+t);if(e>x(o+s/2)-5*n)continue;const r=Array.from({length:11},(p,u)=>({x:o+s*u/10,y:e-Math.abs(Math.sin(u/10*Math.PI*2))*(.5+t)*n})),i=Math.abs(o+s/2-F.x)<(5+t*15)*n&&h()<.72;c.push(g(r,{layer:i?_:h()<.4?N:_})),h()<.75-t*.5&&c.push(g([{x:o+s*.15,y:e+.6*n},{x:o+s*(.5+h()*.5),y:e+.6*n}],{layer:i?_:N}))}e+=(1.35+t*1.55)*n}for(const[e,t,o]of[[-3.4,N,.9],[-1.7,_,1.3],[0,N,.4]]){const s=[];for(let r=a.x;r<=f+.1;r+=1.2*n)s.push({x:r,y:x(r)+e*n+Math.abs(Math.sin(r/(4.5*n)))*o*n});c.push(g(s,{layer:t}))}const E=ue(z+5e3),j=a.y+a.height*.335;for(let e=1.3*n;j+e<y+5*n;){const t=Math.min(1,e/(y-j));for(let o=a.x+E()*4*n;o<f;){const s=(10+E()*18)*n*(.7+t*.6),[r,i,p]=[(3.4+t*2.6)*n,(.28+t*.3)*n,E()*6],u=[];for(let I=0;I<=s&&o+I<=f;I+=r/7)u.push({x:o+I,y:x(o+I)*(1-t)+j*t+e+Math.sin(I/r*Math.PI*2+p)*i});const M=Math.sin(o/(31*n)+e/(9*n))+Math.sin(o/(13*n)-e/(17*n))*.6,tn=e>5*n&&E()<.5+M*.32;u.length>2&&c.push(g(u,{layer:tn?P:B})),o+=s+(.5+E()*1.6)*n}e+=(.72+t*.5)*n}for(let e=0;e<1500;e+=1){const t={x:l(a.x,f),y:l(x(a.x)+4*n,y)};t.y>x(t.x)+3*n&&c.push(g([t,{x:t.x+l(.3,1.1)*n,y:t.y}],{layer:B}))}for(let e=0;e<5;e+=1){let t={x:l(a.x,f),y:l(m+b*1.3,y)};const o=l(-.5,.5);for(let s=0;s<12;s+=1)t={x:t.x+Math.cos(o)*7*n,y:t.y+Math.sin(o)*7*n+(s%2?2:-2)*n},t.y>x(t.x)+6*n&&c.push(...an(t.x,t.y,.9*n))}const k=m+b+15*n,T=e=>(.64+.36*Math.min(1,Math.max(0,(e-k)/(y-k))))*n,L=[];for(let e=k,t=0;e<y+6*n;t+=1){const o=T(e),s=w*.8*o;for(let r=a.x+s*(t%2?.4:.85);r<f-s*.3;r+=s*l(.88,1.12))L.push({x:r,y:e+l(-2.5,2.5)*o,size:o});e+=w*.5*o}for(let e=0;e<90;e+=1){const t={x:l(a.x,f-14*n),y:l(x(a.x)+5*n,y)};if(t.y<x(t.x)+5*n)continue;const o=l(6,15)*n;for(const r of[0,1.1])c.push(g(Array.from({length:9},(i,p)=>({x:t.x+o*p/8+r*n,y:t.y+r*n+Math.sin(p/8*Math.PI*2)*.55*n})),{layer:B}));if(e%3)continue;const s={x:t.x-2*n,y:t.y};for(let r=0;r<=4;r+=1){const i=Math.PI*(1.12+r*.19);c.push(g([s,{x:s.x+Math.cos(i)*1.5*n,y:s.y+Math.sin(i)*1.5*n}],{layer:pe}))}c.push(g(Array.from({length:9},(r,i)=>({x:s.x+Math.cos(Math.PI*(1.08+i*.105))*1.6*n,y:s.y+Math.sin(Math.PI*(1.08+i*.105))*1.6*n})),{layer:pe}))}const Ze=[["lifeguard",.17,.1],["palm",.05,.42],["umbrella",.36,.2],["icecream",.72,.14],["umbrella",.88,.34],["windbreak",.52,.36],["umbrella",.23,.6],["umbrella",.67,.62],["palm",.965,.72]];for(const[e,t,o]of Ze){const s=k+(y-k)*o;d.push(fe[e](a.x+a.width*t+l(-5,5)*n,s,T(s)*.95,h))}if(v)for(const[e,t,o]of[["hotdogs",.42,.06],["net",.6,.2],["cat",.8,.44],["treasure",.13,.62],["digger",.41,.46],["easel",.83,.68],["radio",.34,.8],["kennel",.57,.86]]){const s={x:a.x+a.width*t,y:k+(y-k)*o},r=T(s.y);d.push({...yn[e](s.x,s.y,r*(e==="cat"?.86:1)),story:e});const i=(e==="net"?25:9+w*.3)*r,p=w*.72*r;for(let u=L.length-1;u>=0;u-=1){const M=L[u];Math.abs(M.x-s.x)<i&&M.y>s.y-7*r&&M.y<s.y+p&&L.splice(u,1)}}const oe=["towel","towel","castle","bucket","bucket","ball","ball","chair","chair","board","cooler","crab","starfish","bone"];let G=[];const se=()=>(G.length||(G=Q(h,X.dogs)),G.pop()),ae=Ge==="cartoon",re=(e,t,o,s,{swims:r=!1}={})=>{const i=h()<.5;if(!ae)return ge(e,t,o,w*1.2*s*(e.size??1),{flip:i,waterline:r?.45:0,wears:ee?dn(h,e):void 0,angle:l(40,70)});const p=pn(h,we.get(e),{dressUp:ee,swims:r});return ye(we.get(e),t,o,w*s,{...p,flip:i,seed:Math.floor(h()*1e6)})},q=[];let ie=0;for(const e of Q(h,L)){if(h()<qe||ie>=$){const s=oe[Math.floor(h()*oe.length)],r=fe[s](e.x,e.y,e.size,h);d.push(r.flat?{...r,y:r.y-9*e.size}:r);continue}const t=re(se(),e.x,e.y,e.size);d.push(t),q.push(t);const o=w*.42*e.size;for(let s=0;s<5;s+=1){const r=o*Math.sqrt(1-((s-2)/3)**2);c.push(g([{x:e.x+o*.5-r,y:e.y+(s-1)*.62*n},{x:e.x+o*.5+r,y:e.y+(s-1)*.62*n}],{layer:B}))}ie+=1}const Qe=d.length;for(const[e,t,o]of[[.12,.22,"sailboat"],[.55,.12,"sailboat"],[.32,.4,"buoy"],[.8,.45,"duck"],[.68,.24,"sailboat"]])d.push(rn[o](a.x+a.width*e,m+b*t,(.4+t*.6)*n,h));if(v)for(const[e,t,o,s]of[["pirates",.33,.07,.62],["whale",.74,.3,.62],["octopus",.215,.4,.7],["shark",.615,.6,.72],["bottle",.96,.8,.62]])d.push({...wn[e](a.x+a.width*t,m+b*o,s*n),story:e});const $e=d.slice(Qe).map(e=>bn(e.lines.flatMap(({points:t})=>t))),le=Math.min(15,$);for(let e=0;e<le;e+=1){const t=e%2,o={x:a.x+a.width*(e+.5)/le+l(-4,4)*n,y:m+b*(t?l(.38,.5):l(.66,.78))},s=re(se(),o.x,o.y,(t?.52:.62)*n,{swims:!0});$e.some(({minX:i,maxX:p,minY:u,maxY:M})=>o.x>i-7*n&&o.x<p+7*n&&o.y>u-1*n&&o.y<M+13*n)||d.push(s)}let S;const he=h()<.5,en=xe[Math.floor(h()*xe.length)],me=(e,t)=>ae?ye(Sn,e.x,e.y,w*T(e.y),{flip:he,pose:en,look:fn,plain:t}):ge(X.william,e.x,e.y,w*1.2*T(e.y),{flip:he,plain:t});let H=xn(Q(h,q),d,{draw:e=>me(e,!0),inside:e=>e.x>a.x+25*n&&e.x<f-25*n&&e.y<y-12*n});H??(H=q[0]),H&&(S=me(H));const J=S?[...d.filter(e=>e!==H),S]:d,ce=[];if(Je){const[e,t]=[a.x+a.width*.62,a.y+13*n],o=Z(e,t,n);o.shape([[-46,-4.5],[36,-4.5],[36,4.5],[-46,4.5],[-43,0]]).line([[36,-4.5],[41,0],[36,4.5]]).line([[41,0],[47,0]]),o.shape([[47,-1],[47,-5],[50,-5],[52,-1.6],[62,-2],[65,0],[62,2.4],[50,1.4]],{ink:Y,gap:.5,angle:0}),o.shape([[54,.4],[51,4],[53.6,4],[58,.4]],{ink:P,gap:.45}).line([[65.6,-3],[65.6,3]]);const s=o.done();J.push({...s,y:m-2}),ce.push({x:e-4.5*n,y:t,text:"WHERE’S WILLIAM?",size:7*n,color:"#1b1b1f",angle:0})}const nn=ln([{x:0,y:-1/0,lines:c,covers:[],box:hn(c)},...J]),V=mn(nn,a.x,a.y,a.width,a.height);if(V.push(kn(a.x,a.y,a.width,a.height,{layer:cn})),je&&S){const{minX:e,maxX:t,minY:o,maxY:s}=S.box,r={x:(e+t)/2,y:(o+s)/2},i=Math.max(t-e,s-o)*.68;for(const p of[0,.5,1])V.push(Mn(r.x,r.y,i+p,{layer:Y}))}return{lines:V,labels:ce,pens:de,william:S,scene:J}}},zn=`import crowd from '../assets/beach-dogs.js'
import {
  BEACH_PENS, BLUE_INK, FLOATS, GREEN, INK, PROPS, RED_INK, RUST, SAND, SEA_STORIES, SKY, SKY_STORIES, STORIES, SUN, WILLIAM_LOOK, boundsOf, boxOf, circle, clipToRect, createDog, createRandom,
  createSketch, createToon, dressToon, findHidingPlace, gull, makeLine, pawPrint, pickHat, rect, shuffle, stackItems, toonFrom
} from '../lib/index.js'

const toons = new Map(crowd.dogs.map((dog) => [dog, toonFrom(dog)]))
const williamToon = toonFrom(crowd.william, 'william')
const WILLIAM_POSES = ['sit', 'side', 'stand', 'run', 'bow', 'upright']

export const design = {
  name: 'wheres-william',
  page: 'A3 landscape',
  paper: '#ffffff',
  pens: BEACH_PENS,
  params: {
    seed: { value: 7, min: 1, max: 999, about: 'Change this for a new crowd, with William somewhere else' },
    answer: { value: false, about: 'Circle William, for when you give up' },
    style: { value: 'cartoon', options: ['cartoon', 'traced'], about: 'Cartoon dogs in flat colour, or dogs traced from their photos with hatching' },
    dogs: { value: 330, min: 10, max: 500, step: 10, about: 'Most dogs to put on the beach. Dogs are used again, turned round, if there are not enough' },
    props: { value: 0.14, min: 0, max: 0.8, step: 0.05, about: 'Share of places taken by towels, buckets, balls and so on' },
    dogSize: { value: 25, min: 18, max: 50, about: 'Height of the dogs at the front in mm, on A3' },
    dressUp: { value: true, about: 'Hats and sunglasses for some dogs' },
    stories: { value: true, about: 'Seventeen little surprises: a cat in disguise, a kind shark, buried treasure and more' },
    title: { value: true, about: 'A plane towing a banner, as real text' },
    margin: { value: 10, min: 5, max: 40, about: 'Margin in mm' }
  },
  draw: ({ seed, answer, style, dogs, props, dogSize, dressUp, stories, title, margin }, page) => {
    const random = createRandom(seed)
    const between = (from, to) => from + random() * (to - from)
    // Everything is sized for an A3 sheet, and shrinks or grows with the paper
    const mm = Math.sqrt((page.width * page.height) / (420 * 297))
    const frame = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const right = frame.x + frame.width
    const bottom = frame.y + frame.height
    const horizon = frame.y + frame.height * 0.15
    const shore = (x) => frame.y + frame.height * 0.335 + Math.sin(x / (34 * mm)) * 3 * mm + Math.sin(x / (13 * mm)) * 1.1 * mm

    const backdrop = []
    const items = []

    // 1. The sky
    const sunny = createSketch(frame.x + 30 * mm, frame.y + 17 * mm, mm).round(0, 0, 8, 8, { ink: SUN, gap: 0.55 })
    for (let i = 0; i < 16; i += 1) {
      const [c, s] = [Math.cos((i / 16) * Math.PI * 2), Math.sin((i / 16) * Math.PI * 2)]
      sunny.line([[c * 10, s * 10], [c * (i % 2 ? 13 : 15.5), s * (i % 2 ? 13 : 15.5)]], SUN)
    }
    backdrop.push(...sunny.done().lines)
    // Clouds and flyers. They come before the sea, so they never cover it
    const aloft = [['dogCloud', 0.225, 0.075, 1], ['cloud', 0.415, 0.05, 0.8], ['boneCloud', 0.94, 0.055, 0.95], ['cloud', 0.535, 0.12, 0.62], ['cloud', 0.75, 0.115, 0.7], ['cloud', 0.035, 0.12, 0.8]]
    if (stories) aloft.push(['balloon', 0.462, 0.128, 0.82], ['kite', 0.832, 0.05, 0.7])
    const sky = aloft.map(([kind, u, v, size]) => ({ ...SKY_STORIES[stories ? kind : 'cloud'](frame.x + frame.width * u, frame.y + frame.height * v, size * mm), story: stories && kind !== 'cloud' ? kind : undefined })).map((item, i) => ({ ...item, y: horizon - 30 + i * 0.01 }))
    items.push(...sky)
    // Thin lines of blue, close together at the top of the sky and fading out below
    const sunAt = { x: frame.x + 30 * mm, y: frame.y + 17 * mm }
    for (let y = frame.y + 0.9 * mm, gap = 0.8, n = 0; y < horizon - 3 * mm; y += gap * mm, gap *= 1.045, n += 1) {
      let run = []
      const finish = () => { if (run.length > 1) backdrop.push(makeLine(run, { layer: SKY })); run = [] }
      for (let x = frame.x; x <= right + 0.01; x += 1.5 * mm) {
        // The glow round the sun is left bare, and the lines are broken here and there
        const bright = Math.hypot(x - sunAt.x, y - sunAt.y) < (14.5 + ((n * 0.618) % 1) * 9) * mm
        if (bright || Math.sin(x / (23 * mm) + n * 2.4) + Math.sin(x / (9 * mm) + n * 5.1) * 0.5 > 1.32 - n * 0.02) finish()
        else run.push({ x, y })
      }
      finish()
    }
    for (let i = 0; i < 9; i += 1) backdrop.push(gull(between(frame.x + 60 * mm, right - 10 * mm), between(frame.y + 6 * mm, horizon - 5 * mm), between(3, 6) * mm))

    // 2. The sea, with a headland and a lighthouse
    backdrop.push(makeLine([{ x: frame.x, y: horizon }, { x: right, y: horizon }], { layer: BLUE_INK }))
    const land = createSketch(right, horizon, mm)
    land.shape([[0, 0], [0, -11], [-14, -13], [-30, -8], [-46, -7], [-62, -2], [-70, 0]], { ink: GREEN, gap: 0.9, angle: 20 })
    land.shape([[-50, -5], [-48.8, -22], [-45.2, -22], [-44, -5]])
    for (const h of [8, 14]) land.shape([[-49.8 + h * 0.07, -h], [-49.6 + h * 0.07, -h - 3], [-44.4 - h * 0.07, -h - 3], [-44.2 - h * 0.07, -h]], { ink: RED_INK, gap: 0.45, angle: 0 })
    land.shape([[-48.5, -22], [-48.5, -25], [-45.5, -25], [-45.5, -22]], { ink: SUN, gap: 0.4 }).shape([[-49.3, -25], [-47, -27.5], [-44.7, -25]], { ink: RED_INK, gap: 0.4 })
    items.push({ ...land.done(), y: horizon - 1 })
    const deep = shore(frame.x + frame.width / 2) - horizon
    for (let y = horizon + 1.6 * mm; y < horizon + deep + 6 * mm;) {
      const near = (y - horizon) / deep
      for (let x = frame.x + between(0, 14) * mm; x < right; x += between(9, 26) * mm * (0.5 + near)) {
        const width = between(3, 9) * mm * (0.6 + near)
        if (y > shore(x + width / 2) - 5 * mm) continue
        const crests = Array.from({ length: 11 }, (_, i) => ({ x: x + (width * i) / 10, y: y - Math.abs(Math.sin((i / 10) * Math.PI * 2)) * (0.5 + near) * mm }))
        // The sun lays a path of paler blue on the water
        const glitter = Math.abs(x + width / 2 - sunAt.x) < (5 + near * 15) * mm && random() < 0.72
        backdrop.push(makeLine(crests, { layer: glitter ? SKY : random() < 0.4 ? BLUE_INK : SKY }))
        // Deeper water further out: a flat stroke in the trough of some waves
        if (random() < 0.75 - near * 0.5) backdrop.push(makeLine([{ x: x + width * 0.15, y: y + 0.6 * mm }, { x: x + width * (0.5 + random() * 0.5), y: y + 0.6 * mm }], { layer: glitter ? SKY : BLUE_INK }))
      }
      y += (1.35 + near * 1.55) * mm
    }
    // Foam where the waves run out
    for (const [drop, layer, wild] of [[-3.4, BLUE_INK, 0.9], [-1.7, SKY, 1.3], [0, BLUE_INK, 0.4]]) {
      const points = []
      for (let x = frame.x; x <= right + 0.1; x += 1.2 * mm) points.push({ x, y: shore(x) + drop * mm + Math.abs(Math.sin(x / (4.5 * mm))) * wild * mm })
      backdrop.push(makeLine(points, { layer }))
    }

    // 3. The sand: rows of ripples in yellow and orange, close enough to read as colour. They follow
    // the water's edge at the back and flatten out towards the front. Their own random numbers keep
    // the crowd where it is
    const drift = createRandom(seed + 5000)
    const shoreline = frame.y + frame.height * 0.335
    for (let drop = 1.3 * mm; shoreline + drop < bottom + 5 * mm;) {
      const near = Math.min(1, drop / (bottom - shoreline))
      for (let x = frame.x + drift() * 4 * mm; x < right;) {
        const long = (10 + drift() * 18) * mm * (0.7 + near * 0.6)
        const [wave, tall, start] = [(3.4 + near * 2.6) * mm, (0.28 + near * 0.3) * mm, drift() * 6]
        const ripple = []
        for (let u = 0; u <= long && x + u <= right; u += wave / 7) {
          ripple.push({ x: x + u, y: shore(x + u) * (1 - near) + shoreline * near + drop + Math.sin((u / wave) * Math.PI * 2 + start) * tall })
        }
        // Wet sand by the water is all orange. Further up, soft bands of yellow run through it
        const band = Math.sin(x / (31 * mm) + drop / (9 * mm)) + Math.sin(x / (13 * mm) - drop / (17 * mm)) * 0.6
        const dry = drop > 5 * mm && drift() < 0.5 + band * 0.32
        if (ripple.length > 2) backdrop.push(makeLine(ripple, { layer: dry ? SUN : SAND }))
        x += long + (0.5 + drift() * 1.6) * mm
      }
      drop += (0.72 + near * 0.5) * mm
    }
    // Specks and paw prints
    for (let i = 0; i < 1500; i += 1) {
      const p = { x: between(frame.x, right), y: between(shore(frame.x) + 4 * mm, bottom) }
      if (p.y > shore(p.x) + 3 * mm) backdrop.push(makeLine([p, { x: p.x + between(0.3, 1.1) * mm, y: p.y }], { layer: SAND }))
    }
    for (let trail = 0; trail < 5; trail += 1) {
      let p = { x: between(frame.x, right), y: between(horizon + deep * 1.3, bottom) }
      const way = between(-0.5, 0.5)
      for (let i = 0; i < 12; i += 1) {
        p = { x: p.x + Math.cos(way) * 7 * mm, y: p.y + Math.sin(way) * 7 * mm + (i % 2 ? 2 : -2) * mm }
        if (p.y > shore(p.x) + 6 * mm) backdrop.push(...pawPrint(p.x, p.y, 0.9 * mm))
      }
    }

    // 4. Places on the beach, in rows that get bigger towards the front
    const farthest = horizon + deep + 15 * mm
    const sizeAt = (y) => (0.64 + 0.36 * Math.min(1, Math.max(0, (y - farthest) / (bottom - farthest)))) * mm
    const places = []
    for (let y = farthest, row = 0; y < bottom + 6 * mm; row += 1) {
      const size = sizeAt(y)
      const step = dogSize * 0.8 * size
      for (let x = frame.x + step * (row % 2 ? 0.4 : 0.85); x < right - step * 0.3; x += step * between(0.88, 1.12)) {
        places.push({ x, y: y + between(-2.5, 2.5) * size, size })
      }
      y += dogSize * 0.5 * size
    }

    // Wind-blown ripples and shells
    for (let i = 0; i < 90; i += 1) {
      const p = { x: between(frame.x, right - 14 * mm), y: between(shore(frame.x) + 5 * mm, bottom) }
      if (p.y < shore(p.x) + 5 * mm) continue
      const long = between(6, 15) * mm
      for (const drop of [0, 1.1]) backdrop.push(makeLine(Array.from({ length: 9 }, (_, k) => ({ x: p.x + (long * k) / 8 + drop * mm, y: p.y + drop * mm + Math.sin((k / 8) * Math.PI * 2) * 0.55 * mm })), { layer: SAND }))
      if (i % 3) continue
      const shell = { x: p.x - 2 * mm, y: p.y }
      for (let k = 0; k <= 4; k += 1) {
        const angle = Math.PI * (1.12 + k * 0.19)
        backdrop.push(makeLine([shell, { x: shell.x + Math.cos(angle) * 1.5 * mm, y: shell.y + Math.sin(angle) * 1.5 * mm }], { layer: RUST }))
      }
      backdrop.push(makeLine(Array.from({ length: 9 }, (_, k) => ({ x: shell.x + Math.cos(Math.PI * (1.08 + k * 0.105)) * 1.6 * mm, y: shell.y + Math.sin(Math.PI * (1.08 + k * 0.105)) * 1.6 * mm })), { layer: RUST }))
    }

    // Big things first, spread out along the back so they hide little
    const big = [['lifeguard', 0.17, 0.1], ['palm', 0.05, 0.42], ['umbrella', 0.36, 0.2], ['icecream', 0.72, 0.14], ['umbrella', 0.88, 0.34], ['windbreak', 0.52, 0.36], ['umbrella', 0.23, 0.6], ['umbrella', 0.67, 0.62], ['palm', 0.965, 0.72]]
    for (const [kind, u, v] of big) {
      const y = farthest + (bottom - farthest) * v
      items.push(PROPS[kind](frame.x + frame.width * u + between(-5, 5) * mm, y, sizeAt(y) * 0.95, random))
    }

    // The stories come next, and each takes the nearest place to where it should be
    if (stories) {
      for (const [kind, u, v] of [['hotdogs', 0.42, 0.06], ['net', 0.6, 0.2], ['cat', 0.8, 0.44], ['treasure', 0.13, 0.62], ['digger', 0.41, 0.46], ['easel', 0.83, 0.68], ['radio', 0.34, 0.8], ['kennel', 0.57, 0.86]]) {
        const spot = { x: frame.x + frame.width * u, y: farthest + (bottom - farthest) * v }
        const size = sizeAt(spot.y)
        items.push({ ...STORIES[kind](spot.x, spot.y, size * (kind === 'cat' ? 0.86 : 1)), story: kind })
        // Nobody stands on top of it, or so close in front that it is hidden
        const wide = (kind === 'net' ? 25 : 9 + dogSize * 0.3) * size
        const front = dogSize * 0.72 * size
        for (let i = places.length - 1; i >= 0; i -= 1) {
          const place = places[i]
          if (Math.abs(place.x - spot.x) < wide && place.y > spot.y - 7 * size && place.y < spot.y + front) places.splice(i, 1)
        }
      }
    }

    const small = ['towel', 'towel', 'castle', 'bucket', 'bucket', 'ball', 'ball', 'chair', 'chair', 'board', 'cooler', 'crab', 'starfish', 'bone']
    let waiting = []
    const nextDog = () => {
      if (!waiting.length) waiting = shuffle(random, crowd.dogs)
      return waiting.pop()
    }
    // Put a dog on the sand, or in the sea. \`doing\` is what dressToon() chose for it.
    const cartoon = style === 'cartoon'
    const addDog = (dog, x, y, size, { swims = false } = {}) => {
      const flip = random() < 0.5
      if (!cartoon) {
        return createDog(dog, x, y, dogSize * 1.2 * size * (dog.size ?? 1), {
          flip, waterline: swims ? 0.45 : 0, wears: dressUp ? pickHat(random, dog) : undefined, angle: between(40, 70)
        })
      }
      const doing = dressToon(random, toons.get(dog), { dressUp, swims })
      return createToon(toons.get(dog), x, y, dogSize * size, { ...doing, flip, seed: Math.floor(random() * 1e6) })
    }
    const taken = []
    let count = 0
    for (const place of shuffle(random, places)) {
      if (random() < props || count >= dogs) {
        const kind = small[Math.floor(random() * small.length)]
        const item = PROPS[kind](place.x, place.y, place.size, random)
        items.push(item.flat ? { ...item, y: item.y - 9 * place.size } : item)
        continue
      }
      const item = addDog(nextDog(), place.x, place.y, place.size)
      items.push(item)
      taken.push(item)
      // A shadow on the sand, away from the sun
      const wide = dogSize * 0.42 * place.size
      for (let k = 0; k < 5; k += 1) {
        const reach = wide * Math.sqrt(1 - ((k - 2) / 3) ** 2)
        backdrop.push(makeLine([{ x: place.x + wide * 0.5 - reach, y: place.y + (k - 1) * 0.62 * mm }, { x: place.x + wide * 0.5 + reach, y: place.y + (k - 1) * 0.62 * mm }], { layer: SAND }))
      }
      count += 1
    }

    // 5. Swimmers and boats
    const afloat = items.length
    for (const [u, v, kind] of [[0.12, 0.22, 'sailboat'], [0.55, 0.12, 'sailboat'], [0.32, 0.4, 'buoy'], [0.8, 0.45, 'duck'], [0.68, 0.24, 'sailboat']]) {
      items.push(FLOATS[kind](frame.x + frame.width * u, horizon + deep * v, (0.4 + v * 0.6) * mm, random))
    }
    if (stories) {
      for (const [kind, u, v, size] of [['pirates', 0.33, 0.07, 0.62], ['whale', 0.74, 0.3, 0.62], ['octopus', 0.215, 0.4, 0.7], ['shark', 0.615, 0.6, 0.72], ['bottle', 0.96, 0.8, 0.62]]) {
        items.push({ ...SEA_STORIES[kind](frame.x + frame.width * u, horizon + deep * v, size * mm), story: kind })
      }
    }
    const floating = items.slice(afloat).map((item) => boundsOf(item.lines.flatMap(({ points }) => points)))
    const swimmers = Math.min(15, dogs)
    for (let i = 0; i < swimmers; i += 1) {
      const far = i % 2
      const p = { x: frame.x + frame.width * (i + 0.5) / swimmers + between(-4, 4) * mm, y: horizon + deep * (far ? between(0.38, 0.5) : between(0.66, 0.78)) }
      const swimmer = addDog(nextDog(), p.x, p.y, (far ? 0.52 : 0.62) * mm, { swims: true })
      // Give the boats and creatures some room
      const crowded = floating.some(({ minX, maxX, minY, maxY }) => p.x > minX - 7 * mm && p.x < maxX + 7 * mm && p.y > minY - 1 * mm && p.y < maxY + 13 * mm)
      if (!crowded) items.push(swimmer)
    }

    // 6. William takes the place of another dog. His face must show, but not all of him.
    let william
    const flip = random() < 0.5
    const pose = WILLIAM_POSES[Math.floor(random() * WILLIAM_POSES.length)]
    const addWilliam = (spot, plain) => cartoon
      ? createToon(williamToon, spot.x, spot.y, dogSize * sizeAt(spot.y), { flip, pose, look: WILLIAM_LOOK, plain })
      : createDog(crowd.william, spot.x, spot.y, dogSize * 1.2 * sizeAt(spot.y), { flip, plain })
    let swap = findHidingPlace(shuffle(random, taken), items, {
      draw: (spot) => addWilliam(spot, true),
      inside: (spot) => spot.x > frame.x + 25 * mm && spot.x < right - 25 * mm && spot.y < bottom - 12 * mm
    })
    // A beach too small to be fussy takes the first
    swap ??= taken[0]
    if (swap) william = addWilliam(swap)
    const scene = william ? [...items.filter((item) => item !== swap), william] : items

    // 7. The plane goes in front of the sky
    const labels = []
    if (title) {
      const [x, y] = [frame.x + frame.width * 0.62, frame.y + 13 * mm]
      const plane = createSketch(x, y, mm)
      plane.shape([[-46, -4.5], [36, -4.5], [36, 4.5], [-46, 4.5], [-43, 0]]).line([[36, -4.5], [41, 0], [36, 4.5]]).line([[41, 0], [47, 0]])
      plane.shape([[47, -1], [47, -5], [50, -5], [52, -1.6], [62, -2], [65, 0], [62, 2.4], [50, 1.4]], { ink: RED_INK, gap: 0.5, angle: 0 })
      plane.shape([[54, 0.4], [51, 4], [53.6, 4], [58, 0.4]], { ink: SUN, gap: 0.45 }).line([[65.6, -3], [65.6, 3]])
      const item = plane.done()
      scene.push({ ...item, y: horizon - 2 })
      labels.push({ x: x - 4.5 * mm, y, text: 'WHERE’S WILLIAM?', size: 7 * mm, color: '#1b1b1f', angle: 0 })
    }

    const lines = stackItems([{ x: 0, y: -Infinity, lines: backdrop, covers: [], box: boxOf(backdrop) }, ...scene])
    const framed = clipToRect(lines, frame.x, frame.y, frame.width, frame.height)
    framed.push(rect(frame.x, frame.y, frame.width, frame.height, { layer: INK }))
    if (answer && william) {
      const { minX, maxX, minY, maxY } = william.box
      const middle = { x: (minX + maxX) / 2, y: (minY + maxY) / 2 }
      const radius = Math.max(maxX - minX, maxY - minY) * 0.68
      for (const grow of [0, 0.5, 1]) framed.push(circle(middle.x, middle.y, radius + grow, { layer: RED_INK }))
    }
    return { lines: framed, labels, pens: BEACH_PENS, william, scene }
  }
}
`,Ln={title:"Compositions/Where’s William",parameters:{designSource:zn,docs:{description:{component:`A crowded beach, with more than 300 cartoon dogs. One of them is William. Can you find him?\r

**Who to look for:** a black and white dog with wavy black ears, a white stripe between his eyes, freckles on his nose and legs, his tongue out and a **red collar**. He never wears a hat, sunglasses or clothes. Plenty of black and white dogs are there to fool you, but none of them has a red collar.\r

Turn on \`answer\` to circle him. Change \`seed\` for a new crowd with William somewhere else, doing something else. His face and collar are always in full view.\r

**When you have found him,** look for these:\r

- a cat, in a very poor disguise\r
- an octopus who has borrowed four things, and a shark who has come to the party\r
- a whale, a message in a bottle, and pirates under a skull and bones\r
- two passengers in a balloon, a kite, and two clouds worth a second look\r
- a chest of treasure that any dog would want\r
- a volleyball net, a radio, a hot dog cart, and a kennel made of sand\r
- a dog who has dug too deep, and an artist's portrait of somebody you know\r

**How it was made**\r

- *Breeds and colours* come from 120 photos from the [Dog CEO API](https://dog.ceo/dog-api/). Each photo's breed sets the ears, coat, tail and size of a cartoon dog, and the photo itself sets the colours. William is drawn from his own photos, which never left this computer.\r
- *Cartoon dogs* are built from smooth shapes in nine poses, with a few expressions, hats, shirts and things to hold. \`createToon\` in \`src/lib/cartoon.js\` draws them.\r
- *Flat colour* is rows of strokes packed so close that they read as solid, joined back and forth so the pen seldom lifts. There is no crosshatching.\r
- *Sand* is rows of small ripples in yellow and orange, close enough to read as colour. The wet sand by the water is all orange, so the beach stands out from the sea.\r
- *Stacking:* everything is placed back to front. Lines hidden behind something nearer are cut away, so the pen never draws one dog over another.\r

Set \`style\` to \`traced\` for the earlier version, with hatched dogs traced straight from their photos.\r

**Plotting it:** 10 pens and about six hours on A3. The layers go from light to dark, with black last. Use 0.3 mm pens: thicker ones will fill in the smallest faces. The banner's words are real text, so convert them to single lines first, for example with Hershey Text in Inkscape.\r

**Before you share it:** many of the Dog CEO photos come from the Stanford Dogs collection, which is meant for research and not for commercial use. Check before selling prints. The traced version of William is part of this studio, so sharing the site shares it too.\r

**New dogs:** run \`npm run dogs:photos\`, \`npm run dogs:cut\`, then \`npm run dogs:trace\`. The dogs to use are listed in \`tools/portraits/beach-dogs.json\`. A breed that is new to the beach also needs a line in \`src/lib/cartoon.js\`.`}}},...un(In,{penTable:!0})},O={},R={args:{seed:3}},D={args:{seed:5,dogs:100,dogSize:40}},W={args:{answer:!0}},K={args:{style:"traced",dogs:130,props:.22}};var be,ke,Me,Se,Ie;O.parameters={...O.parameters,docs:{...(be=O.parameters)==null?void 0:be.docs,source:{originalSource:"{}",...(Me=(ke=O.parameters)==null?void 0:ke.docs)==null?void 0:Me.source},description:{story:"He is in here somewhere.",...(Ie=(Se=O.parameters)==null?void 0:Se.docs)==null?void 0:Ie.description}}};var ze,ve,Ae,Ee,Te;R.parameters={...R.parameters,docs:{...(ze=R.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    seed: 3
  }
}`,...(Ae=(ve=R.parameters)==null?void 0:ve.docs)==null?void 0:Ae.source},description:{story:"Another day at the beach, with William in a new place.",...(Te=(Ee=R.parameters)==null?void 0:Ee.docs)==null?void 0:Te.description}}};var Le,Pe,Ne,_e,Oe;D.parameters={...D.parameters,docs:{...(Le=D.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  args: {
    seed: 5,
    dogs: 100,
    dogSize: 40
  }
}`,...(Ne=(Pe=D.parameters)==null?void 0:Pe.docs)==null?void 0:Ne.source},description:{story:"An easier one, with fewer and bigger dogs.",...(Oe=(_e=D.parameters)==null?void 0:_e.docs)==null?void 0:Oe.description}}};var Re,De,We,Ke,Ue;W.parameters={...W.parameters,docs:{...(Re=W.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  args: {
    answer: true
  }
}`,...(We=(De=W.parameters)==null?void 0:De.docs)==null?void 0:We.source},description:{story:"Spoiler! The first beach again, with William circled.",...(Ue=(Ke=W.parameters)==null?void 0:Ke.docs)==null?void 0:Ue.description}}};var Ce,He,Ye,Be,Xe;K.parameters={...K.parameters,docs:{...(Ce=K.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  args: {
    style: 'traced',
    dogs: 130,
    props: 0.22
  }
}`,...(Ye=(He=K.parameters)==null?void 0:He.docs)==null?void 0:Ye.source},description:{story:"The earlier style: dogs traced from their photos, with hatched fur.",...(Xe=(Be=K.parameters)==null?void 0:Be.docs)==null?void 0:Xe.description}}};const Pn=["Default","AnotherDay","Easier","Answer","Traced"];export{R as AnotherDay,W as Answer,O as Default,D as Easier,K as Traced,Pn as __namedExportsOrder,Ln as default};
