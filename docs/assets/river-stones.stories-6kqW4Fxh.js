import{a as tt,p as G,a5 as kt,ac as At,B as St,R as Tt,e as It,A as Lt,j as Pt,d as Nt}from"./park-C7dsdaXF.js";import{m as A,c as z,b as ot,r as st}from"./inks-H0oF3sUb.js";import{c as j,t as U,a as nt}from"./engrave-Ba_E7tar.js";const F=Math.PI*2,at={x:-.62,y:-.78},et=(a,S=0,w=1)=>Math.max(S,Math.min(w,a)),vt=(a,S,w,y)=>{const u=(a()-.5)*1.6,d=.68+a()*.26,l=[2,3,4,5].map(x=>({n:x,size:a()*.11/(x-1)**.6,from:a()*F})),p=Math.max(24,Math.round(y*5));return{points:Array.from({length:p+1},(x,r)=>{const n=r%p/p*F,h=y*(1+l.reduce((T,{n:I,size:e,from:i})=>T+Math.sin(n*I+i)*e,0))*.94,[f,c]=[Math.cos(n)*h,Math.sin(n)*h*d];return{x:S+f*Math.cos(u)-c*Math.sin(u),y:w+f*Math.sin(u)+c*Math.cos(u)}}),x:S,y:w,radius:y,angle:u,squash:d}},Et=({x:a,y:S,radius:w,angle:y,squash:u})=>d=>{const[l,p]=[d.x-a,d.y-S],o=(l*Math.cos(y)+p*Math.sin(y))/w,x=(-l*Math.sin(y)+p*Math.cos(y))/(w*u),r=Math.sqrt(Math.max(0,1-Math.min(1,o*o+x*x)**1.3)),n=l/w*at.x+p/w*at.y+r*.75,h=o*o+x*x>.8?.12:0;return et(.86-n*.85-h)},rt=["granite","slate","agate","vein","pudding","plain","sandstone"],Rt=(a,S,w,y,{ink:u=2,warm:d=1,gap:l=.75,dark:p=1}={})=>{const{points:o,x,y:r,radius:n,angle:h}=w,f=Et(w),c=g=>f(g)*p,T=ot(o),I={x:T.minX,y:T.minY,width:T.maxX-T.minX,height:T.maxY-T.minY},e=g=>(k,v)=>G({x:k,y:v},o)?g(k,v):NaN,i=[A(o,{layer:u,fill:!0})],b=h*180/Math.PI,L=.02+1/n,E=(g,k)=>S(g*L*1.4+x,k*L*1.4+r),X=(g,k)=>(g*g-.4)*n*.32*Math.sign(k||1)*Math.min(1,Math.abs(k)/n),W=[{angle:52+b*.4,from:.24,to:.8},{angle:118+b*.4,from:.6,to:.96},{angle:8+b*.4,from:.8,to:1}];if(n<5||y==="plain")i.push(...U(o,c,{gap:l,layer:u,bend:X,passes:W}));else if(y==="granite"){i.push(...tt(o,a,{gap:.62,shade:g=>et(c(g)**1.5+.05+(E(g.x*2,g.y*2)>.28?.3:0)),layer:u,effort:7}));for(let g=0;g<n*1.6;g+=1){const k={x:T.minX+a()*I.width,y:T.minY+a()*I.height},v=.4+a()*.7,N=Array.from({length:5},(P,Y)=>({x:k.x+Math.cos(Y/4*F+v)*v,y:k.y+Math.sin(Y/4*F+v)*v*.6}));N.every(P=>G(P,o))&&i.push(A(N,{layer:d}))}}else if(y==="slate"||y==="sandstone"){const g=h+(a()-.5)*.7,k=(N,P)=>-(N-x)*Math.sin(g)+(P-r)*Math.cos(g)+E(N,P)*n*.22,v=[];for(let N=-n;N<n;N+=a()<.18?2.6:y==="slate"?.95:1.5)v.push(N);i.push(...nt(e(k),I,v,{cell:.8,layer:y==="slate"?u:d})),i.push(...U(o,c,{gap:l,layer:u,bend:X,passes:[{angle:g*180/Math.PI+68,from:.36,to:.85},{angle:g*180/Math.PI+112,from:.7,to:1}]}))}else if(y==="agate"){const[g,k]=[x+(a()-.5)*n*.6,r+(a()-.5)*n*.4],v=(P,Y)=>Math.hypot(P-g,(Y-k)*1.25)/n+E(P,Y)*.24,N=[];for(let P=.09;P<1.7;P+=[.035,.035,.05,.1][Math.floor(a()*4)]*Math.max(1,14/n))N.push(P);i.push(...nt(e(v),I,N,{cell:.7,layer:d})),i.push(...U(o,c,{gap:l*1.1,layer:u,bend:X,passes:[{angle:60,from:.48,to:.95}]}))}else if(y==="vein"){const g=Array.from({length:2+Math.floor(a()*3)},()=>({lean:a()*Math.PI,off:(a()-.5)*n,wide:.35+a()*n*.07})),k=v=>g.some(({lean:N,off:P,wide:Y})=>Math.abs((v.x-x)*Math.sin(N)-(v.y-r)*Math.cos(N)+P+E(v.x,v.y)*n*.16)<Y);i.push(...U(o,v=>k(v)?0:et(c(v)+.32),{gap:l*.95,layer:u,bend:X,step:.35,passes:W}))}else if(y==="pudding"){const g=[];for(let k=0;k<260;k+=1){const v={x:T.minX+a()*I.width,y:T.minY+a()*I.height},N=n*(.05+a()*.15);if(g.some($=>Math.hypot(v.x-$.x,v.y-$.y)<N+$.size+.5))continue;const P=vt(a,v.x,v.y,N);if(!P.points.every($=>G($,o)))continue;g.push({...v,size:N});const Y=a()<.4?d:u;i.push(A(P.points,{layer:Y})),a()<.6&&i.push(...U(P.points,$=>et(c($)+.25),{gap:.6,layer:Y,passes:[{angle:a()*180,from:.2,to:.7}]}))}i.push(...tt(o,a,{gap:.8,shade:k=>g.some(v=>Math.hypot(k.x-v.x,k.y-v.y)<v.size)?0:c(k),layer:u,effort:6}))}if(n>13)for(let g=0;g<1+Math.floor(a()*3);g+=1){const[k,v]=[x+(a()-.7)*n*.8,r+(a()-.7)*n*.6],N=n*(.09+a()*.1);for(const P of[1,.78,.5]){const Y=a()*F,$=Array.from({length:41},(q,H)=>{const t=H%40/40*F,s=N*P*(1+Math.sin(t*9+Y)*.09+Math.sin(t*4+Y)*.1);return{x:k+Math.cos(t)*s,y:v+Math.sin(t)*s}});$.every(q=>G(q,o))&&i.push(A($,{layer:d,fill:P===1}))}i.push(...tt(z(k,v,N*.45).points,a,{gap:.7,layer:d}).filter(P=>G(P.points[0],o)))}return i},Dt=(a,S,w,{layer:y=2}={})=>{const u=[],d=[];for(let p=0;p<=200;p+=1){const o=p/200*3.2*F,x=w*Math.exp((o-3.2*F)*.155),[r,n]=[Math.cos(o),Math.sin(o)];if(u.push({x:a+r*x,y:S+n*x}),p%4===0&&x>w*.12){const h=Math.exp(-F*.155)*1.05,f=.12;d.push(A(j([{x:a+r*x*.98,y:S+n*x*.98},{x:a+Math.cos(o+f)*x*(.5+h/2),y:S+Math.sin(o+f)*x*(.5+h/2)},{x:a+r*x*h,y:S+n*x*h}],{steps:4}),{layer:y}))}}return[A(z(a,S,w*1.12).points,{stroke:!1,fill:!0}),A(u,{layer:y}),...d]},Ot=(a,S,w,y,u,{ink:d=2,warm:l=1,red:p=3,sway:o=1}={})=>{const x=e=>({x:(e-.45)*y,y:Math.sin(e*5.2+.4)*y*.05*e*o*1.8}),r=[[0,0],[.01,.3],[.03,.47],[.07,.64],[.13,.82],[.22,.97],[.34,1],[.48,.9],[.62,.68],[.76,.43],[.86,.28],[.95,.3]],n=e=>{const i=Math.max(1,r.findIndex(([W])=>W>=e)),[[b,L],[E,X]]=[r[i-1],r[i]];return y*.082*(L+(X-L)*(e-b)/(E-b))},h=(e,i)=>{const[b,L]=[x(e),x(e+.01)],E=Math.atan2(L.y-b.y,L.x-b.x),X=i*n(Math.min(.88,e)),[W,g]=[b.x-Math.sin(E)*X,b.y+Math.cos(E)*X];return{x:S+W*Math.cos(u)-g*Math.sin(u),y:w+W*Math.sin(u)+g*Math.cos(u)}},f=[],c=(e,i,b=l)=>{const L=j(e.map(([E,X])=>h(E,X)),{steps:5});f.push(A([...L,L[0]],{layer:d,fill:!0}));for(const[E,X]of i)f.push(A([h(...E),h(...X)],{layer:b}))};for(const e of[-1,1])c([[.24,e*.8],[.33,e*2],[.41,e*2.2],[.36,e*.9]],[0,1,2,3,4].map(i=>[[.26+i*.022,e],[.335+i*.016,e*(1.75+i*.07)]])),c([[.56,e*.8],[.63,e*1.6],[.67,e*1.6],[.64,e*.9]],[0,1,2].map(i=>[[.58+i*.02,e],[.63+i*.012,e*1.45]]));c([[.9,-.5],[.98,-1.9],[1.03,-2.1],[1,0],[1.03,2.1],[.98,1.9],[.9,.5]],[-3,-2,-1,0,1,2,3].map(e=>[[.915,e*.14],[.985+Math.abs(e)*.007,e*.55]]));const T=Array.from({length:81},(e,i)=>(i/80)**1.6*.93),I=[...T.map(e=>h(e,1)),...[...T].reverse().map(e=>h(e,-1))];I.push(I[0]),f.push(A(I,{layer:d,fill:!0}));for(let e=0;e<90;e+=1){const i=.2+a()*.66,b=(a()-.5)*.95;f.push(A(j([h(i,b),h(i+.012,b+.16),h(i+.026,b-.06),h(i+.038,b+.1)],{steps:3}),{layer:d}))}for(const e of[-1,1]){for(let b=0;b<13;b+=1){const L=h(.24+b*.05,e*(.62+b%2*.16)),E=y*.0065;f.push(z(L.x,L.y,E*1.9,{layer:l,segment:.3,fill:!0})),b%2&&f.push(z(L.x,L.y,E*.9,{layer:p,segment:.2}),z(L.x,L.y,E*.4,{layer:p,segment:.2}))}f.push(A(j([h(.2,e*.95),h(.225,e*.6),h(.21,e*.25)]),{layer:d}));const i=h(.085,e*.72);f.push(z(i.x,i.y,y*.011,{layer:d,segment:.2,fill:!0}),z(i.x,i.y,y*.005,{layer:d,segment:.2}));for(let b=0;b<26;b+=1)f.push(A([h(.25+b*.025,e),h(.26+b*.025,e*.84)],{layer:d}))}f.push(A(j([h(.035,.98),h(.018,.4),h(.018,-.4),h(.035,-.98)]),{layer:d}));for(let e=0;e<70;e+=1){const[i,b]=[.035+a()*.16,(a()-.5)*1.1];f.push(A([h(i,b),h(i+.007,b)],{layer:d}))}return f.push(A(T.filter(e=>e>.16).map(e=>h(e,0)),{layer:d})),{lines:f,body:I}},Xt=(a,S,w,y,u,{layer:d=1,ink:l=2,kind:p="oak"}={})=>{const o=(f,c)=>({x:S+(f*Math.cos(u)-c*Math.sin(u))*y,y:w+(f*Math.sin(u)+c*Math.cos(u))*y}),x=p==="oak"?7:11,r=f=>Array.from({length:41},(c,T)=>{const I=T/40,e=p==="oak"?1+Math.sin(I*x*Math.PI-.6)*.34:1+I*x%1*.13;return o(I-.5,f*Math.sin(I**.85*Math.PI)**.75*.24*e)}),n=[...r(1),...r(-1).reverse()];n.push(n[0]);const h=[A(n,{layer:d,fill:!0})];h.push(A(j([o(-.72,.05),o(-.5,0),o(0,.015),o(.48,0)]),{layer:d}));for(let f=0;f<6;f+=1)for(const c of[-1,1])h.push(A(j([o(-.36+f*.13,0),o(-.29+f*.13,c*.09),o(-.25+f*.13,c*.17*Math.sin((.25+f*.13)*Math.PI))],{steps:4}),{layer:d}));return h.push(...U(n,f=>(f.x-S)*-Math.sin(u)+(f.y-w)*Math.cos(u)>0?.8:.2,{gap:.7,layer:a()<.5?d:l,passes:[{angle:u*180/Math.PI+58,from:.3,to:1}]})),{lines:h,edge:n}},Yt=(a,S,w,y,{ink:u=2,wing:d=0,red:l=3}={})=>{const p=(r,n)=>({x:a+(r*Math.cos(y)-n*Math.sin(y))*w,y:S+(r*Math.sin(y)+n*Math.cos(y))*w}),o=[];for(const r of[-1,1])for(const[n,h,f]of[[-.02,-.1,.075],[.06,.13,.095]]){const c=(e,i)=>p(n+(h-n)*e+i*f*Math.sin(Math.min(1,e*.8+.12)*Math.PI)**.6,r*(.04+e*.48)),T=Array.from({length:17},(e,i)=>i/16),I=[...T.map(e=>c(e,-.45)),...[...T].reverse().map(e=>c(e,.6))];o.push(A([...I,I[0]],{layer:u,fill:!0}));for(const e of[-.2,.1,.35])o.push(A(T.map(i=>c(i,e)),{layer:d}));for(let e=2;e<16;e+=1)o.push(A([c(e/16,-.45),c((e+.6)/16.6,.6)],{layer:d}));o.push(A([c(.8,-.45),c(.88,-.45),c(.88,-.25),c(.8,-.25),c(.8,-.45)],{layer:u}))}const x=j([p(-.13,0),p(-.06,.045),p(.08,.035),p(.16,.014),p(.55,.018),p(.6,0),p(.55,-.018),p(.16,-.014),p(.08,-.035),p(-.06,-.045)],{closed:!0});o.push(A(x,{layer:u,fill:!0}));for(let r=0;r<22;r+=1)o.push(A([p(.12+r*.021,-.014),p(.12+r*.021,.014)],{layer:r%3?l:u}));for(const r of[-1,1]){const n=p(-.14,r*.028);o.push(z(n.x,n.y,w*.032,{layer:u,fill:!0,segment:.3}),z(n.x,n.y,w*.016,{layer:l,segment:.3}))}return o},_t=a=>({...a,name:a.name.replace("0.4","0.3"),width:.3}),Bt={name:"river-stones",page:"A3 landscape",pens:[kt,At,St,Tt].map(_t),params:{seed:{value:4,min:1,max:999,about:"Change this for a different river"},stones:{value:7e3,min:500,max:12e3,step:500,about:"Attempts at placing a stone"},largest:{value:31,min:12,max:45,about:"Largest stone radius in mm"},ripple:{value:1.9,min:1.2,max:6,step:.1,about:"Gap between water lines in mm"},river:{value:.62,min:.3,max:1,step:.02,about:"Width of the river. The rest is gravel bank"},trout:{value:3,min:0,max:5,about:"Brook trout facing upstream"},margin:{value:18,min:10,max:60,about:"Margin in mm"}},draw:({seed:a,stones:S,largest:w,ripple:y,river:u,trout:d,margin:l},p)=>{const o=Pt(a),x=It(a),r=Math.min(p.width/420,p.height/297,p.width/297,p.height/210),n={x:l,y:l,width:p.width-l*2,height:p.height-l*2},[h,f]=[l+n.width,l+n.height],c=[],T=t=>{const s=(t-l)/n.width;return l+n.height*(.68-.36*s+.09*Math.sin(s*5.6))},I=n.height*u/2,e=(t,s)=>(s-T(t))/(I*(1+.16*x(t/60,3.3))),i=[];for(let t=0;t<d;t+=1){const s=l+n.width*[.43,.64,.27,.82,.12][t],m=T(s)+I*[.02,.3,-.3,-.25,.3][t],M=Math.atan2(T(s+5)-T(s-5),10);i.push({x:s,y:m,size:[98,62,50,44,40][t]*r,heading:M+Math.PI+[.12,-.2,.25,-.1,.1][t]})}const b=i.flatMap(({x:t,y:s,size:m,heading:M})=>[-.38,-.12,.14,.4].map(_=>({x:t+Math.cos(M)*_*m,y:s+Math.sin(M)*_*m,radius:m*.17}))),L=[];for(let t=0;t<S;t+=1){const s={x:l+o()*n.width,y:l+o()*n.height},M=Math.abs(e(s.x,s.y))<.93;if(M&&(L.filter(R=>R.wet).length>15||o()>.3))continue;let O=(t<S*.012?w:t<S*.06?w*.5:t<S*.3?w*.24:w*.11)*r*(M?.78:1)*(.7+o()*.3);for(const R of[...L,...b])if(O=Math.min(O,Math.hypot(s.x-R.x,s.y-R.y)-R.radius-(M?5*r:.35)),O<1.2)break;O<(M?5.5:1.2)*r||L.push({...s,radius:O,wet:M})}const E=L.filter(t=>t.wet),X=(t,s)=>{const m=e(t,s);if(Math.abs(m)>1.12)return NaN;let M=m*I;for(const{x:_,y:O,radius:R}of E){const[D,B]=[t-_,s-O],C=Math.max(R*R*.6,D*D+B*B);M-=(B+D*.32)*(R*1.12)**2/C}return M+x(t/34,s/15)*2.3*r+x(t/90,s/30+7)*4*r},W=[];for(let t=-I*1.3,s=0;t<I*1.3;s+=1)W.push(t),t+=y*r*(.62+.75*(.5+.5*Math.sin(s*.55))**2);for(const{points:t}of nt(X,n,W,{cell:1.1*r})){let s=[];for(const m of t){if(!(x(m.x/21+50,m.y/5)>.33)){s.push(m);continue}s.length>3&&c.push(A(s)),s=[]}s.length>3&&c.push(A(s))}for(const{x:t,y:s,size:m,heading:M}of i){const{lines:_,body:O}=Ot(o,t,s,m,M),R=O.map(B=>({x:B.x+m*.05,y:B.y+m*.13})),D=ot(R);for(let B=D.minY;B<D.maxY;B+=.85*r){let C=[];for(let K=D.minX;K<=D.maxX;K+=.8){const V={x:K,y:B+x(K/9,B/9)*.8};if(G(V,R)){C.push(V);continue}C.length>1&&c.push(A(C)),C=[]}C.length>1&&c.push(A(C))}c.push(..._)}const g=new Map,k=4*r;for(const t of L){const s=t.radius+3*r;for(let m=Math.floor((t.x-s)/k);m<=(t.x+s)/k;m+=1)for(let M=Math.floor((t.y-s)/k);M<=(t.y+s)/k;M+=1)g.set(`${m},${M}`,[...g.get(`${m},${M}`)??[],t])}const v=t=>{const s=Math.abs(e(t.x,t.y));if(s<1.1)return 0;let m=.12+Math.max(0,.5-(s-1.1)*3);for(const{x:M,y:_,radius:O}of g.get(`${Math.floor(t.x/k)},${Math.floor(t.y/k)}`)??[]){const R=Math.hypot(t.x-M-O*.1,t.y-_-O*.14)-O;R<1.8*r&&(m=Math.max(m,1-Math.max(0,R)/(2.4*r)))}return m},N=st(l,l,n.width,n.height).points;c.push(...tt(N,o,{gap:.72,shade:v,layer:2,effort:5}));const P=[...L].sort((t,s)=>t.radius-s.radius),$=P.filter(t=>t.radius>12*r).filter(({x:t,y:s,radius:m,wet:M})=>!M&&t-m>l&&t+m<h&&s-m>l&&s+m<f).at(-1);let q;for(const t of P){const s=vt(o,t.x,t.y,t.radius);let m;do m=rt[Math.floor(o()*rt.length)];while(m===q&&t.radius>6);if(q=m,t.wet){for(let M=1;M<=5;M+=1){const _=1+M*1.15*r/t.radius,O=Math.PI*.75+(o()-.5)*1.4,R=.95-M*.12;for(const D of[-1,1]){const B=[];for(let C=0;C<=16;C+=1){const K=O+D*(.12+C/16*R*1.5),V=s.points[Math.floor((K/(Math.PI*2)%1+1)%1*(s.points.length-1))];B.push({x:t.x+(V.x-t.x)*_,y:t.y+(V.y-t.y)*_})}c.push(A(j(B,{steps:2})))}}c.push(A(s.points.map(M=>({x:t.x+(M.x-t.x)*(1+1.1*r/t.radius),y:t.y+(M.y-t.y)*(1+1.1*r/t.radius)})),{fill:!0,stroke:!1}))}c.push(...Rt(o,x,s,t===$?"plain":m,{gap:.72})),t===$&&c.push(...Dt(t.x-t.radius*.12,t.y-t.radius*.1,t.radius*.46))}for(let t=0;t<9;t+=1){const s=l+n.width*(.06+o()*.88),m=T(s)+I*(o()-.5)*1.5,M=(11+o()*8)*r;if([...L,...b].some(D=>Math.hypot(s-D.x,m-D.y)<D.radius+M*.62))continue;const _=o()*Math.PI*2;for(const D of[.62,.74])c.push(A(z(s,m,M*D).points.slice(0,18)));const{lines:O,edge:R}=Xt(o,s,m,M,_,{kind:t%3?"oak":"beech"});c.push(A(R.map(D=>({x:s+(D.x-s)*1.14,y:m+(D.y-m)*1.14})),{fill:!0,stroke:!1}),...O)}const H=E.filter(({x:t,y:s})=>t>l+35*r&&t<h-35*r&&s>l+25*r&&s<f-25*r).reduce((t,s)=>s.radius>((t==null?void 0:t.radius)??0)?s:t,null);return H&&c.push(...Yt(H.x-H.radius*.1,H.y-H.radius*.1,Math.min(40*r,H.radius*2.1),-.6)),[...$t(c,n),st(l,l,n.width,n.height,{layer:2}),st(l-1.6,l-1.6,h-l+3.2,f-l+3.2,{layer:2})]}},$t=(a,{x:S,y:w,width:y,height:u})=>a.flatMap(d=>{const l=ot(d.points);if(l.minX>=S&&l.maxX<=S+y&&l.minY>=w&&l.maxY<=w+u)return[d];const p=d.stroke?Lt([d],S,w,y,u):[];return d.fill?[{...d,stroke:!1},...p]:p}),Ct=`import {
  BLACK, BLUE, OCHRE, RED, STONE_KINDS, boundsOf, circle, clipToRect, contours, createNoise, createRandom, curve, drawAmmonite, drawDragonfly, drawLeaf, drawStone, drawTrout, makeLine, pointInPolygon, rect, stipple, stoneShape
} from '../lib/index.js'

const fine = (pen) => ({ ...pen, name: pen.name.replace('0.4', '0.3'), width: 0.3 })

export const design = {
  name: 'river-stones',
  page: 'A3 landscape',
  pens: [BLUE, OCHRE, BLACK, RED].map(fine),
  params: {
    seed: { value: 4, min: 1, max: 999, about: 'Change this for a different river' },
    stones: { value: 7000, min: 500, max: 12000, step: 500, about: 'Attempts at placing a stone' },
    largest: { value: 31, min: 12, max: 45, about: 'Largest stone radius in mm' },
    ripple: { value: 1.9, min: 1.2, max: 6, step: 0.1, about: 'Gap between water lines in mm' },
    river: { value: 0.62, min: 0.3, max: 1, step: 0.02, about: 'Width of the river. The rest is gravel bank' },
    trout: { value: 3, min: 0, max: 5, about: 'Brook trout facing upstream' },
    margin: { value: 18, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, stones, largest, ripple, river, trout, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const small = Math.min(page.width / 420, page.height / 297, page.width / 297, page.height / 210)
    const area = { x: margin, y: margin, width: page.width - margin * 2, height: page.height - margin * 2 }
    const [right, bottom] = [margin + area.width, margin + area.height]
    const lines = []

    // The river runs from the lower left to the upper right, with a bend in it.
    // Across it, 0 is the middle and 1 is the water's edge.
    const middleAt = (x) => {
      const t = (x - margin) / area.width
      return margin + area.height * (0.68 - 0.36 * t + 0.09 * Math.sin(t * 5.6))
    }
    const half = (area.height * river) / 2
    const across = (x, y) => (y - middleAt(x)) / (half * (1 + 0.16 * noise(x / 60, 3.3)))

    // 1. The fish go in first, so that the stones keep out of their way
    const fish = []
    for (let i = 0; i < trout; i += 1) {
      const x = margin + area.width * [0.43, 0.64, 0.27, 0.82, 0.12][i]
      const y = middleAt(x) + half * [0.02, 0.3, -0.3, -0.25, 0.3][i]
      const slope = Math.atan2(middleAt(x + 5) - middleAt(x - 5), 10)
      // Trout hold still facing the current, which comes from the upper right
      fish.push({ x, y, size: [98, 62, 50, 44, 40][i] * small, heading: slope + Math.PI + [0.12, -0.2, 0.25, -0.1, 0.1][i] })
    }
    const clear = fish.flatMap(({ x, y, size, heading }) => [-0.38, -0.12, 0.14, 0.4].map((t) => ({ x: x + Math.cos(heading) * t * size, y: y + Math.sin(heading) * t * size, radius: size * 0.17 })))

    // 2. Stones: boulders first, some in the stream, then smaller and smaller ones on the banks
    const placed = []
    for (let i = 0; i < stones; i += 1) {
      const p = { x: margin + random() * area.width, y: margin + random() * area.height }
      const wet = Math.abs(across(p.x, p.y))
      const inStream = wet < 0.93
      // Few stones stand in the stream, and those are large. Gravel lies along the edge
      if (inStream && (placed.filter((stone) => stone.wet).length > 15 || random() > 0.3)) continue
      const limit = (i < stones * 0.012 ? largest : i < stones * 0.06 ? largest * 0.5 : i < stones * 0.3 ? largest * 0.24 : largest * 0.11) * small * (inStream ? 0.78 : 1)
      let radius = limit * (0.7 + random() * 0.3)
      for (const other of [...placed, ...clear]) {
        radius = Math.min(radius, Math.hypot(p.x - other.x, p.y - other.y) - other.radius - (inStream ? 5 * small : 0.35))
        if (radius < 1.2) break
      }
      if (radius < (inStream ? 5.5 : 1.2) * small) continue
      placed.push({ ...p, radius, wet: inStream })
    }

    // 3. Water: the paths of the current. Each stone in the way pushes them apart,
    // the way real water parts round a pier
    const inWater = placed.filter((stone) => stone.wet)
    const surface = (x, y) => {
      const edge = across(x, y)
      if (Math.abs(edge) > 1.12) return NaN
      let flow = edge * half
      for (const { x: sx, y: sy, radius } of inWater) {
        const [dx, dy] = [x - sx, y - sy]
        const near = Math.max(radius * radius * 0.6, dx * dx + dy * dy)
        flow -= ((dy + dx * 0.32) * (radius * 1.12) ** 2) / near
      }
      return flow + noise(x / 34, y / 15) * 2.3 * small + noise(x / 90, y / 30 + 7) * 4 * small
    }
    const levels = []
    for (let level = -half * 1.3, k = 0; level < half * 1.3; k += 1) {
      levels.push(level)
      // Lines bunch and spread, as light does on water
      level += ripple * small * (0.62 + 0.75 * (0.5 + 0.5 * Math.sin(k * 0.55)) ** 2)
    }
    // The current breaks up into glints: long strokes with gaps where the light catches
    for (const { points } of contours(surface, area, levels, { cell: 1.1 * small })) {
      let run = []
      for (const p of points) {
        const glint = noise(p.x / 21 + 50, p.y / 5) > 0.33
        if (!glint) { run.push(p); continue }
        if (run.length > 3) lines.push(makeLine(run))
        run = []
      }
      if (run.length > 3) lines.push(makeLine(run))
    }

    // 4. Fish, seen through the surface: a few lines of current run across them
    for (const { x, y, size, heading } of fish) {
      const { lines: drawn, body } = drawTrout(random, x, y, size, heading)
      // The shadow lies on the river bed, down and to the right of the fish
      const shadow = body.map((p) => ({ x: p.x + size * 0.05, y: p.y + size * 0.13 }))
      const box = boundsOf(shadow)
      for (let at = box.minY; at < box.maxY; at += 0.85 * small) {
        let run = []
        for (let sx = box.minX; sx <= box.maxX; sx += 0.8) {
          const p = { x: sx, y: at + noise(sx / 9, at / 9) * 0.8 }
          if (pointInPolygon(p, shadow)) { run.push(p); continue }
          if (run.length > 1) lines.push(makeLine(run))
          run = []
        }
        if (run.length > 1) lines.push(makeLine(run))
      }
      lines.push(...drawn)
    }

    // Sand between the stones: dots gather in the shade below each one, and at the water's edge
    const cells = new Map()
    const cell = 4 * small
    for (const stone of placed) {
      const reach = stone.radius + 3 * small
      for (let i = Math.floor((stone.x - reach) / cell); i <= (stone.x + reach) / cell; i += 1) {
        for (let j = Math.floor((stone.y - reach) / cell); j <= (stone.y + reach) / cell; j += 1) cells.set(\`\${i},\${j}\`, [...cells.get(\`\${i},\${j}\`) ?? [], stone])
      }
    }
    const sandTone = (p) => {
      const edge = Math.abs(across(p.x, p.y))
      if (edge < 1.1) return 0
      let tone = 0.12 + Math.max(0, 0.5 - (edge - 1.1) * 3)
      for (const { x, y, radius } of cells.get(\`\${Math.floor(p.x / cell)},\${Math.floor(p.y / cell)}\`) ?? []) {
        const away = Math.hypot(p.x - x - radius * 0.1, p.y - y - radius * 0.14) - radius
        if (away < 1.8 * small) tone = Math.max(tone, 1 - Math.max(0, away) / (2.4 * small))
      }
      return tone
    }
    const whole = rect(margin, margin, area.width, area.height).points
    lines.push(...stipple(whole, random, { gap: 0.72, shade: sandTone, layer: 2, effort: 5 }))

    // 5. Draw the stones, big ones last so they sit on top of the gravel
    const order = [...placed].sort((a, b) => a.radius - b.radius)
    const boulders = order.filter((stone) => stone.radius > 12 * small)
    const fossil = boulders.filter(({ x, y, radius, wet }) => !wet && x - radius > margin && x + radius < right && y - radius > margin && y + radius < bottom).at(-1)
    let last
    for (const stone of order) {
      const shape = stoneShape(random, stone.x, stone.y, stone.radius)
      let kind
      do kind = STONE_KINDS[Math.floor(random() * STONE_KINDS.length)]
      while (kind === last && stone.radius > 6)
      last = kind
      if (stone.wet) {
        // White water: broken rings round the stone, longer on the downstream side
        for (let ring = 1; ring <= 5; ring += 1) {
          const wide = 1 + (ring * 1.15 * small) / stone.radius
          const from = Math.PI * 0.75 + (random() - 0.5) * 1.4
          const reach = 0.95 - ring * 0.12
          for (const part of [-1, 1]) {
            const points = []
            for (let k = 0; k <= 16; k += 1) {
              const angle = from + part * (0.12 + (k / 16) * reach * 1.5)
              const at = shape.points[Math.floor((((angle / (Math.PI * 2)) % 1) + 1) % 1 * (shape.points.length - 1))]
              points.push({ x: stone.x + (at.x - stone.x) * wide, y: stone.y + (at.y - stone.y) * wide })
            }
            lines.push(makeLine(curve(points, { steps: 2 })))
          }
        }
        lines.push(makeLine(shape.points.map((p) => ({ x: stone.x + (p.x - stone.x) * (1 + (1.1 * small) / stone.radius), y: stone.y + (p.y - stone.y) * (1 + (1.1 * small) / stone.radius) })), { fill: true, stroke: false }))
      }
      lines.push(...drawStone(random, noise, shape, stone === fossil ? 'plain' : kind, { gap: 0.72 }))
      if (stone === fossil) lines.push(...drawAmmonite(stone.x - stone.radius * 0.12, stone.y - stone.radius * 0.1, stone.radius * 0.46))
    }

    // 6. Fallen leaves on the water, and one dragonfly on the biggest boulder in the stream
    for (let i = 0; i < 9; i += 1) {
      const x = margin + area.width * (0.06 + random() * 0.88)
      const y = middleAt(x) + half * (random() - 0.5) * 1.5
      const size = (11 + random() * 8) * small
      if ([...placed, ...clear].some((other) => Math.hypot(x - other.x, y - other.y) < other.radius + size * 0.62)) continue
      const heading = random() * Math.PI * 2
      for (const wide of [0.62, 0.74]) lines.push(makeLine(circle(x, y, size * wide).points.slice(0, 18)))
      const { lines: drawn, edge } = drawLeaf(random, x, y, size, heading, { kind: i % 3 ? 'oak' : 'beech' })
      lines.push(makeLine(edge.map((p) => ({ x: x + (p.x - x) * 1.14, y: y + (p.y - y) * 1.14 })), { fill: true, stroke: false }), ...drawn)
    }
    const perch = inWater.filter(({ x, y }) => x > margin + 35 * small && x < right - 35 * small && y > margin + 25 * small && y < bottom - 25 * small)
      .reduce((best, stone) => stone.radius > (best?.radius ?? 0) ? stone : best, null)
    if (perch) lines.push(...drawDragonfly(perch.x - perch.radius * 0.1, perch.y - perch.radius * 0.1, Math.min(40 * small, perch.radius * 2.1), -0.6))

    // 7. Trim to the picture. Whole shapes have to hide things before they are cut
    return [...clipFilled(lines, area), rect(margin, margin, area.width, area.height, { layer: 2 }), rect(margin - 1.6, margin - 1.6, right - margin + 3.2, bottom - margin + 3.2, { layer: 2 })]
  }
}

// Cut everything at the frame, keeping filled shapes closed so that they still hide what is behind
const clipFilled = (lines, { x, y, width, height }) => lines.flatMap((line) => {
  const box = boundsOf(line.points)
  if (box.minX >= x && box.maxX <= x + width && box.minY >= y && box.maxY <= y + height) return [line]
  const strokes = line.stroke ? clipToRect([line], x, y, width, height) : []
  return line.fill ? [{ ...line, stroke: false }, ...strokes] : strokes
})
`,Ft={title:"Compositions/River stones",parameters:{designSource:Ct,docs:{description:{component:`Looking straight down into a trout stream. Four pens on A3.\r

**What to look for**\r

- The water parts round each boulder and closes up behind it, because every line follows the same current\r
- There are seven kinds of stone: banded, layered, speckled, split by quartz, and more. All are lit from the same side\r
- Brook trout hold still, facing upstream, over their own shadows\r
- One stone has a fossil in it, and a dragonfly has landed on another\r

**What it uses**\r

- *Packed circles* to place the stones without touching\r
- A *flow field* for the water, bent by the stones\r
- *Contours* for the bands in the rock, *Hatching* for its shadow, and *Stippling* for the sand\r

**Plotting:** blue, ochre, black, then red, a little under three hours. The sand is thousands of dots, so expect plenty of pen lifts.`}}},...Nt(Bt,{penTable:!0})},J={},Q={args:{river:.9,largest:14,trout:5,seed:9}},Z={args:{river:.4,largest:45,trout:1,seed:2}};var it,lt,ht,ct,pt;J.parameters={...J.parameters,docs:{...(it=J.parameters)==null?void 0:it.docs,source:{originalSource:"{}",...(ht=(lt=J.parameters)==null?void 0:lt.docs)==null?void 0:ht.source},description:{story:"The settings as designed.",...(pt=(ct=J.parameters)==null?void 0:ct.docs)==null?void 0:pt.description}}};var ut,dt,ft,mt,yt;Q.parameters={...Q.parameters,docs:{...(ut=Q.parameters)==null?void 0:ut.docs,source:{originalSource:`{
  args: {
    river: 0.9,
    largest: 14,
    trout: 5,
    seed: 9
  }
}`,...(ft=(dt=Q.parameters)==null?void 0:dt.docs)==null?void 0:ft.source},description:{story:"A wide shallow river, full of small stones.",...(yt=(mt=Q.parameters)==null?void 0:mt.docs)==null?void 0:yt.description}}};var xt,gt,Mt,wt,bt;Z.parameters={...Z.parameters,docs:{...(xt=Z.parameters)==null?void 0:xt.docs,source:{originalSource:`{
  args: {
    river: 0.4,
    largest: 45,
    trout: 1,
    seed: 2
  }
}`,...(Mt=(gt=Z.parameters)==null?void 0:gt.docs)==null?void 0:Mt.source},description:{story:"A narrow stream between boulders.",...(bt=(wt=Z.parameters)==null?void 0:wt.docs)==null?void 0:bt.description}}};const Ht=["Default","Shallows","Boulders"];export{Z as Boulders,J as Default,Q as Shallows,Ht as __namedExportsOrder,Ft as default};
