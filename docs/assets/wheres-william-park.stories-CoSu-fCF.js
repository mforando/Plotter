import{t as Se,P as $,l as Ne,m as He,n as Ce,G as I,F as Ye,T as S,o as De,u as qe,v as H,w as Ue,x as Fe,S as ee,y as Ge,z as Xe,A as je,I as Be,C as Qe,D as Ze,E as se,j as Je,W as Ve,H as $e,d as es}from"./park-C7dsdaXF.js";import{c as K,S as ss,s as X,f as ns}from"./beach-dogs-ZBLXanQN.js";import{m as C,r as os,c as ts}from"./inks-H0oF3sUb.js";import"./engrave-Ba_E7tar.js";const j=new Map(K.dogs.map(L=>[L,Se(L)])),as=Se(K.william,"william"),rs={...Ve,poop:!0,ground:I},is={name:"wheres-william-park",page:"A3 landscape",paper:"#ffffff",pens:$,params:{seed:{value:9,min:1,max:999,about:"Change this for a new crowd, with William somewhere else"},answer:{value:!1,about:"Circle William, for when you give up"},dogs:{value:260,min:10,max:400,step:10,about:"Most dogs to let into the park"},dogSize:{value:33,min:20,max:50,about:"Height of the dogs at the front in mm, on A3"},props:{value:.1,min:0,max:.6,step:.05,about:"Share of places taken by bins, hydrants, flowers and so on"},dressUp:{value:!0,about:"Hats, shirts and sunglasses for some dogs"},stories:{value:!0,about:"Nine little surprises: a dog up a tree, a cat with manners, a beetle in luck and more"},title:{value:!0,about:"A plane towing a banner"},margin:{value:10,min:5,max:40,about:"Margin in mm"}},draw:({seed:L,answer:ze,dogs:Ee,dogSize:p,props:Te,dressUp:Re,stories:B,title:Ae,margin:O},P)=>{const c=Je(L),f=(e,n)=>e+c()*(n-e),s=Math.sqrt(P.width*P.height/(420*297)),o={x:O,y:O,width:P.width-O*2,height:P.height-O*2},x=o.x+o.width,g=o.y+o.height,i=e=>o.x+o.width*e,d=o.y+o.height*.27,u=e=>d+(Math.sin((e-o.x)/o.width*5.4+.6)*-3.6+Math.sin((e-o.x)/o.width*13)*1.1)*s,y=[],l=[],W=(e,n)=>l.push({...n,story:e});for(let e=o.y+.9*s,n=.9,r=0;e<d+3*s;e+=n*s,n*=1.045,r+=1){let t=[];const a=()=>{t.length>1&&y.push(C(t,{layer:se})),t=[]};for(let m=o.x;m<=x+.01;m+=1.5*s)e>u(m)-1*s||Math.sin(m/(23*s)+r*2.4)+Math.sin(m/(9*s)+r*5.1)*.5>1.3-r*.025?a():t.push({x:m,y:e});a()}for(const[e,n,r]of[[.345,.05,.85],[.6,.17,.8],[.77,.15,.95],[.865,.05,.7]])l.push({...ss.cloud(i(e),o.y+o.height*n,r*s),y:d-60*s});B&&W("pooCloud",{...Ne(i(.305),o.y+o.height*.175,.85*s),y:d-59*s});for(let e=0;e<6;e+=1)y.push(He(i(f(.5,.86)),o.y+f(.1,.2)*o.height,f(3,5)*s));Ae&&l.push({...Ce(i(.655),o.y+13*s,s,"WHERE'S WILLIAM?"),y:d-50*s});const ve=e=>Math.min(1,Math.max(0,(e-d)/(g-d))),Q=[];for(let e=o.x;e<=x+.1;e+=2*s)Q.push({x:e,y:u(e)});y.push(C(Q,{layer:I}));for(let e=1.4*s;d+e<g+6*s;){const n=ve(d+e),r=(.8+n*1.5)*s;for(let t=o.x+f(0,5)*s;t<x;){const a=f(7,20)*s*(.6+n),m=Math.floor(((t-i(.42))/(.35+n*1.25)+400*s)/(26*s))%2,T=[];for(let h=0,k=!1;h<a&&t+h<x;h+=f(.55,.95)*(.7+n*.6)*s,k=!k)T.push({x:t+h+(k?.25*s:0),y:u(t+h)*(1-n)+d*n+e-(k?r*f(.6,1.15):0)});T.length>2&&y.push(C(T,{layer:m&&c()<.6?I:Ye})),t+=a+f(.6,m?2:4)*s}e+=(1.05+n*1.35)*s}for(const[e,n]of[.02,.27,.31,.56,.6,.66,.7,.755,.8].entries())l.push(S.bush(i(n),u(i(n))+1.2*s,(.5+e%3*.14)*s,e+1));l.push(S.round(i(.735),u(i(.735))+2*s,.42*s,9));const b={x:i(.12),y:u(i(.12))+13*s};l.push(S.oak(b.x,b.y,1.08*s)),l.push(S.round(i(.47),u(i(.47))+7*s,.95*s,5)),l.push(S.round(i(.975),u(i(.975))+9*s,1.1*s,7)),l.push(S.round(i(.89),u(i(.89))+5*s,.8*s,8));const w=d+12*s,Y=e=>(.4+.6*Math.min(1,Math.max(0,(e-w)/(g-w))))*s,z=[];for(let e=w,n=0;e<g+2*s;n+=1){const r=Y(e),t=p*.92*r;for(let a=o.x+t*(n%2?.42:.9);a<x-t*.35;a+=t*f(.88,1.14))z.push({x:a,y:e+f(-2.5,2.5)*r,size:r});e+=p*.56*r}const D=(e,n,r)=>{for(let t=z.length-1;t>=0;t-=1){const a=z[t];Math.abs(a.x-e.x)<n+p*.3*a.size&&a.y>e.y-6*a.size&&a.y<e.y+r&&z.splice(t,1)}};D(b,5*s,8*s);const Me=(e,n,r,t,a)=>H(e,n,r,p*t,{seed:Math.floor(c()*1e6),...a});if(B){for(const[h,k,Pe,We,_e=1]of[["portaloo",.63,.1,13,1.1],["sign",.34,.3,22,1.05],["cat",.8,.42,15,.95],["picnic",.53,.55,20],["squirrel",.24,.62,8],["beetle",.72,.83,10]]){const N={x:i(k),y:w+(g-w)*Pe},G=Y(N.y)*_e;W(h,De[h](N.x,N.y,G*p/33)),D(N,We*G,p*.7*G)}const e={x:i(.12),y:w+(g-w)*.5},n=Y(e.y)*1.1*p/33,{back:r,front:t}=qe(e.x,e.y,n),a=j.get(K.dogs.find(({breed:h})=>h==="pug")),m=H(a,e.x,e.y-9*n,35*n,{pose:"sit",look:{eyes:"wide",gaze:0,brows:!0,ground:se}});l.push({...r,y:e.y-.02}),l.push({...m,y:e.y-.01}),W("throne",t),D(e,13*n,p*.7*n);const T=j.get(K.dogs.find(({breed:h})=>h==="dane/great"));W("climber",{...H(T,b.x+24*s,b.y-33.2*s,19*s,{pose:"squat",look:{poop:!0,eyes:"wide",gaze:-1.2,brows:!0,collar:$e,ground:I}}),y:b.y+.01})}const Z=["bin","hydrant","bench","bag","bag","pile","pile","flowers","flowers","flowers","tennis","stick","frisbee","roll"];let q=[];const Ie=()=>(q.length||(q=X(c,K.dogs)),q.pop()),_=[];for(const e of X(c,z)){if(c()<Te||_.length>=Ee){l.push(Ue[Z[Math.floor(c()*Z.length)]](e.x,e.y,e.size,c));continue}const n=j.get(Ie()),r={...Me(n,e.x,e.y,e.size,{...Fe(c,n,{dressUp:Re}),flip:c()<.5}),size:e.size};l.push(r),_.push(r);const t=p*.4*e.size;for(let a=0;a<5;a+=1){const m=t*Math.sqrt(1-((a-2)/3)**2);y.push(C([{x:e.x+t*.35-m,y:e.y+(a-1)*.62*s},{x:e.x+t*.35+m,y:e.y+(a-1)*.62*s}],{layer:I}))}}const Ke=ee[Math.floor(c()*ee.length)],Le=c()<.5,J=(e,n)=>H(as,e.x,e.y,p*e.size,{flip:Le,pose:Ke,look:rs,plain:n}),U=ns(X(c,_),l,{draw:e=>J(e,!0),inside:e=>e.x>o.x+25*s&&e.x<x-25*s&&e.y<g-8*s&&e.size>.55*s})??_[0],E=U&&J(U),V=E?[...l.filter(e=>e!==U),E]:l,Oe=Ge([{x:0,y:-1/0,lines:y,covers:[],box:Xe(y)},...V]),F=je(Oe,o.x,o.y,o.width,o.height);if(F.push(os(o.x,o.y,o.width,o.height,{layer:Be})),ze&&E){const{minX:e,maxX:n,minY:r,maxY:t}=E.box,a=Math.max(n-e,t-r)*.68;for(const m of[0,.5,1])F.push(ts((e+n)/2,(r+t)/2,a+m,{layer:Qe}))}return{lines:F.map(e=>({...e,layer:Ze(e.layer)})),pens:$,william:E,scene:V}}},ls=`import crowd from '../assets/beach-dogs.js'
import {
  BLUE_INK, FRESH, GREEN, INK, PARK_PENS, PARK_PROPS, PARK_STORIES, RED_INK, SKY, SKY_STORIES, SQUATS, TREES, WILLIAM_LOOK,
  banner, boxOf, circle, clipToRect, createRandom, createToon, findHidingPlace, gull, makeLine, parkLayer, pooCloud, rect, shuffle, squatToon, stackItems, throne, toonFrom
} from '../lib/index.js'

const toons = new Map(crowd.dogs.map((dog) => [dog, toonFrom(dog)]))
const williamToon = toonFrom(crowd.william, 'william')
const LOOK = { ...WILLIAM_LOOK, poop: true, ground: GREEN }

export const design = {
  name: 'wheres-william-park',
  page: 'A3 landscape',
  paper: '#ffffff',
  pens: PARK_PENS,
  params: {
    seed: { value: 9, min: 1, max: 999, about: 'Change this for a new crowd, with William somewhere else' },
    answer: { value: false, about: 'Circle William, for when you give up' },
    dogs: { value: 260, min: 10, max: 400, step: 10, about: 'Most dogs to let into the park' },
    dogSize: { value: 33, min: 20, max: 50, about: 'Height of the dogs at the front in mm, on A3' },
    props: { value: 0.1, min: 0, max: 0.6, step: 0.05, about: 'Share of places taken by bins, hydrants, flowers and so on' },
    dressUp: { value: true, about: 'Hats, shirts and sunglasses for some dogs' },
    stories: { value: true, about: 'Nine little surprises: a dog up a tree, a cat with manners, a beetle in luck and more' },
    title: { value: true, about: 'A plane towing a banner' },
    margin: { value: 10, min: 5, max: 40, about: 'Margin in mm' }
  },
  draw: ({ seed, answer, dogs, dogSize, props, dressUp, stories, title, margin }, page) => {
    const random = createRandom(seed)
    const between = (from, to) => from + random() * (to - from)
    // Everything is sized for an A3 sheet, and shrinks or grows with the paper
    const mm = Math.sqrt((page.width * page.height) / (420 * 297))
    const frame = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const right = frame.x + frame.width
    const bottom = frame.y + frame.height
    const across = (u) => frame.x + frame.width * u
    // Rolling ground, highest on the left
    const skyline = frame.y + frame.height * 0.27
    const hill = (x) => skyline + (Math.sin((x - frame.x) / frame.width * 5.4 + 0.6) * -3.6 + Math.sin((x - frame.x) / frame.width * 13) * 1.1) * mm

    const backdrop = []
    const items = []
    const story = (kind, item) => items.push({ ...item, story: kind })

    // 1. The sky: thin lines of blue that fade out lower down
    for (let y = frame.y + 0.9 * mm, gap = 0.9, n = 0; y < skyline + 3 * mm; y += gap * mm, gap *= 1.045, n += 1) {
      let run = []
      const finish = () => { if (run.length > 1) backdrop.push(makeLine(run, { layer: SKY })); run = [] }
      for (let x = frame.x; x <= right + 0.01; x += 1.5 * mm) {
        if (y > hill(x) - 1 * mm || Math.sin(x / (23 * mm) + n * 2.4) + Math.sin(x / (9 * mm) + n * 5.1) * 0.5 > 1.3 - n * 0.025) finish()
        else run.push({ x, y })
      }
      finish()
    }
    for (const [u, v, size] of [[0.345, 0.05, 0.85], [0.6, 0.17, 0.8], [0.77, 0.15, 0.95], [0.865, 0.05, 0.7]]) items.push({ ...SKY_STORIES.cloud(across(u), frame.y + frame.height * v, size * mm), y: skyline - 60 * mm })
    if (stories) story('pooCloud', { ...pooCloud(across(0.305), frame.y + frame.height * 0.175, 0.85 * mm), y: skyline - 59 * mm })
    for (let i = 0; i < 6; i += 1) backdrop.push(gull(across(between(0.5, 0.86)), frame.y + between(0.1, 0.2) * frame.height, between(3, 5) * mm))
    if (title) items.push({ ...banner(across(0.655), frame.y + 13 * mm, mm, "WHERE'S WILLIAM?"), y: skyline - 50 * mm })

    // 2. The lawn. Zigzags of grass in rows, in mown stripes of fresh and darker green
    const depth = (y) => Math.min(1, Math.max(0, (y - skyline) / (bottom - skyline)))
    const ridge = []
    for (let x = frame.x; x <= right + 0.1; x += 2 * mm) ridge.push({ x, y: hill(x) })
    backdrop.push(makeLine(ridge, { layer: GREEN }))
    for (let y = 1.4 * mm; skyline + y < bottom + 6 * mm;) {
      const near = depth(skyline + y)
      const tall = (0.8 + near * 1.5) * mm
      for (let x = frame.x + between(0, 5) * mm; x < right;) {
        const long = between(7, 20) * mm * (0.6 + near)
        // The stripes lean away to the left, and get wider towards the front
        const stripe = Math.floor(((x - across(0.42)) / (0.35 + near * 1.25) + 400 * mm) / (26 * mm)) % 2
        const blades = []
        for (let u = 0, up = false; u < long && x + u < right; u += between(0.55, 0.95) * (0.7 + near * 0.6) * mm, up = !up) {
          blades.push({ x: x + u + (up ? 0.25 * mm : 0), y: hill(x + u) * (1 - near) + skyline * near + y - (up ? tall * between(0.6, 1.15) : 0) })
        }
        if (blades.length > 2) backdrop.push(makeLine(blades, { layer: stripe && random() < 0.6 ? GREEN : FRESH }))
        x += long + between(0.6, stripe ? 2 : 4) * mm
      }
      y += (1.05 + near * 1.35) * mm
    }

    // 3. Trees. The far ones stand along the top of the hill
    for (const [i, u] of [0.02, 0.27, 0.31, 0.56, 0.6, 0.66, 0.7, 0.755, 0.8].entries()) items.push(TREES.bush(across(u), hill(across(u)) + 1.2 * mm, (0.5 + (i % 3) * 0.14) * mm, i + 1))
    items.push(TREES.round(across(0.735), hill(across(0.735)) + 2 * mm, 0.42 * mm, 9))
    const oak = { x: across(0.12), y: hill(across(0.12)) + 13 * mm }
    items.push(TREES.oak(oak.x, oak.y, 1.08 * mm))
    items.push(TREES.round(across(0.47), hill(across(0.47)) + 7 * mm, 0.95 * mm, 5))
    items.push(TREES.round(across(0.975), hill(across(0.975)) + 9 * mm, 1.1 * mm, 7))
    items.push(TREES.round(across(0.89), hill(across(0.89)) + 5 * mm, 0.8 * mm, 8))

    // 4. Places on the grass, in rows that get bigger towards the front
    const farthest = skyline + 12 * mm
    const sizeAt = (y) => (0.4 + 0.6 * Math.min(1, Math.max(0, (y - farthest) / (bottom - farthest)))) * mm
    const places = []
    for (let y = farthest, row = 0; y < bottom + 2 * mm; row += 1) {
      const size = sizeAt(y)
      const step = dogSize * 0.92 * size
      for (let x = frame.x + step * (row % 2 ? 0.42 : 0.9); x < right - step * 0.35; x += step * between(0.88, 1.14)) {
        places.push({ x, y: y + between(-2.5, 2.5) * size, size })
      }
      y += dogSize * 0.56 * size
    }

    // The stories take their places first, and nobody stands on them or right in front
    const clear = (spot, wide, front) => {
      for (let i = places.length - 1; i >= 0; i -= 1) {
        const place = places[i]
        if (Math.abs(place.x - spot.x) < wide + dogSize * 0.3 * place.size && place.y > spot.y - 6 * place.size && place.y < spot.y + front) places.splice(i, 1)
      }
    }
    clear(oak, 5 * mm, 8 * mm)
    const dogAt = (toon, x, y, size, options) => createToon(toon, x, y, dogSize * size, { seed: Math.floor(random() * 1e6), ...options })
    if (stories) {
      for (const [kind, u, v, wide, scale = 1] of [['portaloo', 0.63, 0.1, 13, 1.1], ['sign', 0.34, 0.3, 22, 1.05], ['cat', 0.8, 0.42, 15, 0.95], ['picnic', 0.53, 0.55, 20], ['squirrel', 0.24, 0.62, 8], ['beetle', 0.72, 0.83, 10]]) {
        const spot = { x: across(u), y: farthest + (bottom - farthest) * v }
        const size = sizeAt(spot.y) * scale
        story(kind, PARK_STORIES[kind](spot.x, spot.y, size * dogSize / 33))
        clear(spot, wide * size, dogSize * 0.7 * size)
      }
      // One of them is waiting for a little privacy
      const seat = { x: across(0.12), y: farthest + (bottom - farthest) * 0.5 }
      const size = sizeAt(seat.y) * 1.1 * dogSize / 33
      const { back, front } = throne(seat.x, seat.y, size)
      const pug = toons.get(crowd.dogs.find(({ breed }) => breed === 'pug'))
      const sitter = createToon(pug, seat.x, seat.y - 9 * size, 35 * size, { pose: 'sit', look: { eyes: 'wide', gaze: 0, brows: true, ground: SKY } })
      items.push({ ...back, y: seat.y - 0.02 })
      items.push({ ...sitter, y: seat.y - 0.01 })
      story('throne', front)
      clear(seat, 13 * size, dogSize * 0.7 * size)
      // How it got up there, nobody knows
      const climber = toons.get(crowd.dogs.find(({ breed }) => breed === 'dane/great'))
      story('climber', { ...createToon(climber, oak.x + 24 * mm, oak.y - 33.2 * mm, 19 * mm, { pose: 'squat', look: { poop: true, eyes: 'wide', gaze: -1.2, brows: true, collar: BLUE_INK, ground: GREEN } }), y: oak.y + 0.01 })
    }

    // 5. The crowd
    const small = ['bin', 'hydrant', 'bench', 'bag', 'bag', 'pile', 'pile', 'flowers', 'flowers', 'flowers', 'tennis', 'stick', 'frisbee', 'roll']
    let waiting = []
    const nextDog = () => {
      if (!waiting.length) waiting = shuffle(random, crowd.dogs)
      return waiting.pop()
    }
    const taken = []
    for (const place of shuffle(random, places)) {
      if (random() < props || taken.length >= dogs) {
        items.push(PARK_PROPS[small[Math.floor(random() * small.length)]](place.x, place.y, place.size, random))
        continue
      }
      const toon = toons.get(nextDog())
      const item = { ...dogAt(toon, place.x, place.y, place.size, { ...squatToon(random, toon, { dressUp }), flip: random() < 0.5 }), size: place.size }
      items.push(item)
      taken.push(item)
      // A shadow on the grass
      const wide = dogSize * 0.4 * place.size
      for (let k = 0; k < 5; k += 1) {
        const reach = wide * Math.sqrt(1 - ((k - 2) / 3) ** 2)
        backdrop.push(makeLine([{ x: place.x + wide * 0.35 - reach, y: place.y + (k - 1) * 0.62 * mm }, { x: place.x + wide * 0.35 + reach, y: place.y + (k - 1) * 0.62 * mm }], { layer: GREEN }))
      }
    }

    // 6. William takes the place of another dog. His face must show, but not all of him
    const pose = SQUATS[Math.floor(random() * SQUATS.length)]
    const flip = random() < 0.5
    const addWilliam = (spot, plain) => createToon(williamToon, spot.x, spot.y, dogSize * spot.size, { flip, pose, look: LOOK, plain })
    const swap = findHidingPlace(shuffle(random, taken), items, {
      draw: (spot) => addWilliam(spot, true),
      // Not in the smallest rows, where he would be hard to draw
      inside: (spot) => spot.x > frame.x + 25 * mm && spot.x < right - 25 * mm && spot.y < bottom - 8 * mm && spot.size > 0.55 * mm
    }) ?? taken[0]
    const william = swap && addWilliam(swap)
    const scene = william ? [...items.filter((item) => item !== swap), william] : items

    const lines = stackItems([{ x: 0, y: -Infinity, lines: backdrop, covers: [], box: boxOf(backdrop) }, ...scene])
    const framed = clipToRect(lines, frame.x, frame.y, frame.width, frame.height)
    framed.push(rect(frame.x, frame.y, frame.width, frame.height, { layer: INK }))
    if (answer && william) {
      const { minX, maxX, minY, maxY } = william.box
      const radius = Math.max(maxX - minX, maxY - minY) * 0.68
      for (const grow of [0, 0.5, 1]) framed.push(circle((minX + maxX) / 2, (minY + maxY) / 2, radius + grow, { layer: RED_INK }))
    }
    return { lines: framed.map((line) => ({ ...line, layer: parkLayer(line.layer) })), pens: PARK_PENS, william, scene }
  }
}
`,ps={title:"Compositions/Where’s William in the park",parameters:{designSource:ls,docs:{description:{component:`A lovely day in the park, and more than 250 dogs have all had the same idea at once. One of them is William. Can you find him?\r

**Who to look for:** a black and white dog with wavy black ears, a white stripe between his eyes, freckles on his nose and legs, his tongue out and a **red collar**. He never wears a hat, sunglasses or clothes. Plenty of black and white dogs are there to fool you, but none of them has a red collar. And yes, he is busy too.\r

Turn on \`answer\` to circle him. Change \`seed\` for a new crowd with William somewhere else. His face and collar are always in full view.\r

**When you have found him,** look for these:\r

- a dog who climbed a tree to do it\r
- one who brought a toilet and a newspaper, and one who found the portable kind\r
- a cat, the only one here with any manners\r
- a squirrel holding its nose, and a beetle having the best day of its life\r
- a picnic that is over, a sign that nobody has read, and a cloud worth a second look\r

**How it was made**\r

- *The dogs* are the cartoon dogs from the beach, with their breeds and colours from 120 photos from the [Dog CEO API](https://dog.ceo/dog-api/). They have three new poses, from the side, from the front and looking back, drawn by \`createToon\` in \`src/lib/cartoon.js\`.\r
- *The lawn* is rows of zigzags in two greens, in mown stripes that lean away from you. The rows and the dogs get smaller up the hill, for depth.\r
- *Trees and jokes* are in \`src/lib/park.js\`.\r
- *Stacking:* everything is placed back to front. Lines hidden behind something nearer are cut away, so the pen never draws one dog over another.\r
- *The lettering* is drawn with pen strokes, so the plotter writes it. There is no text to convert.\r

**Plotting it:** 11 pens on A3, from light to dark, with black last. Use 0.3 mm pens: thicker ones will fill in the smallest faces. The time is shown above the drawing.\r

**Before you share it:** many of the Dog CEO photos come from the Stanford Dogs collection, which is meant for research and not for commercial use. Check before selling prints.`}}},...es(is,{penTable:!0})},R={},A={args:{seed:16}},v={args:{seed:5,dogs:90,dogSize:46}},M={args:{answer:!0}};var ne,oe,te,ae,re;R.parameters={...R.parameters,docs:{...(ne=R.parameters)==null?void 0:ne.docs,source:{originalSource:"{}",...(te=(oe=R.parameters)==null?void 0:oe.docs)==null?void 0:te.source},description:{story:"He is in here somewhere.",...(re=(ae=R.parameters)==null?void 0:ae.docs)==null?void 0:re.description}}};var ie,le,me,ce,he;A.parameters={...A.parameters,docs:{...(ie=A.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    seed: 16
  }
}`,...(me=(le=A.parameters)==null?void 0:le.docs)==null?void 0:me.source},description:{story:"Another day, with William in a new place.",...(he=(ce=A.parameters)==null?void 0:ce.docs)==null?void 0:he.description}}};var de,pe,fe,ue,ge;v.parameters={...v.parameters,docs:{...(de=v.parameters)==null?void 0:de.docs,source:{originalSource:`{
  args: {
    seed: 5,
    dogs: 90,
    dogSize: 46
  }
}`,...(fe=(pe=v.parameters)==null?void 0:pe.docs)==null?void 0:fe.source},description:{story:"An easier one, with fewer and bigger dogs.",...(ge=(ue=v.parameters)==null?void 0:ue.docs)==null?void 0:ge.description}}};var ye,we,xe,be,ke;M.parameters={...M.parameters,docs:{...(ye=M.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  args: {
    answer: true
  }
}`,...(xe=(we=M.parameters)==null?void 0:we.docs)==null?void 0:xe.source},description:{story:"Spoiler! The first park again, with William circled.",...(ke=(be=M.parameters)==null?void 0:be.docs)==null?void 0:ke.description}}};const fs=["Default","AnotherDay","Easier","Answer"];export{A as AnotherDay,M as Answer,R as Default,v as Easier,fs as __namedExportsOrder,ps as default};
