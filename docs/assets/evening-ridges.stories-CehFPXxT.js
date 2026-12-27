import{i as Fs,ac as Bs,R as Us,a5 as _s,e as Qs,A as Ws,j as ds,d as qs}from"./park-C7dsdaXF.js";import{m as u,c as Z,r as gs}from"./inks-H0oF3sUb.js";import{t as P,c as Y,a as ws}from"./engrave-Ba_E7tar.js";const fs=Math.PI*2,es=f=>[...f,f[0]],ts=(f,k)=>u(es(f),{fill:!0,...k}),Ms=(f,k,x,r,{layer:i=2,light:S=1,detail:e=1}={})=>{const g=[],o=r*.045;g.push(ts([{x:k-o,y:x},{x:k-o*.7,y:x-r*.4},{x:k+o*.7,y:x-r*.4},{x:k+o,y:x}],{layer:i}));const t=r*(.3+f()*.09),[c,l]=[k,x-r*.62],h=Math.max(9,Math.round(r*.75)),M=f()*fs,s=[];for(let p=0;p<h;p+=1){const L=p/h*fs,E=1+Math.sin(L*3+M)*.08+(f()-.5)*.1;for(let I=0;I<6;I+=1){const z=L+I/6*(fs/h),F=E+Math.sin(I/6*Math.PI)*.1;s.push({x:c+Math.cos(z)*t*F,y:l+Math.sin(z)*r*.38*F})}}const w=es(s);g.push(u(w,{layer:i,fill:!0}));const A=p=>.5-S*(p.x-c)/t*.42+(p.y-l)/(r*.38)*.32;if(r>9){const p=Math.round(r*r*.42*e);for(let L=0;L<p;L+=1){const E={x:c+(f()*2-1)*t,y:l+(f()*2-1)*r*.38};if(((E.x-c)/t)**2+((E.y-l)/(r*.38))**2>.88||f()>A(E)**1.4*1.25)continue;const z=.5+f()*.55;g.push(u([0,1,2,3,4].map(F=>({x:E.x+(F/4-.5)*z*2,y:E.y-Math.sin(F/4*Math.PI)*z})),{layer:i}))}}else g.push(...P(w,A,{gap:.55,layer:i,passes:[{angle:60,from:.2,to:.75}],shortest:.4}));return g},xs=(f,k,x,r,{layer:i=2,light:S=1}={})=>{const e=[],g=r*(.17+f()*.05),o=Math.max(4,Math.round(r/2.4)),t=[{x:k,y:x-r}];for(let h=1;h<=o;h+=1){const M=h/o;t.push({x:k+g*M,y:x-r*(1-M)*.97-r*.05},{x:k+g*M*.62,y:x-r*(1-M)*.97-r*.075})}const c=t.slice(1).reverse().map(h=>({x:2*k-h.x,y:h.y}));e.push(u([{x:k,y:x-r*.08},{x:k,y:x}],{layer:i}));const l=[...t,...c];return e.push(ts(l,{layer:i})),e.push(...P(es(l),h=>.55-S*(h.x-k)/g*.55,{gap:.5,layer:i,passes:[{angle:80,from:.15,to:.8}],shortest:.3})),e},Js=(f,k,x,r,{layer:i=2,lean:S=0,forks:e=8}={})=>{const g=[],o=[],t=(c,l,h,M,s,w)=>{const A=(f()-.5)*.5,p=Y([{x:c,y:l},{x:c+Math.cos(h+A)*M*.5,y:l+Math.sin(h+A)*M*.5},{x:c+Math.cos(h)*M,y:l+Math.sin(h)*M}],{steps:5}),L=p.at(-1);if(s<.45)o.push(u(p,{layer:i}));else{const I=$=>p.map((ss,as)=>{const Q=s*(1-as/(p.length-1)*.32)*.5;return{x:ss.x-Math.sin(h)*Q*$,y:ss.y+Math.cos(h)*Q*$}}),[z,F]=[I(1),I(-1)];g.push(u([...z,...[...F].reverse(),z[0]],{layer:i,fill:!0,stroke:!1}),u(z,{layer:i}),u(F,{layer:i}));const os=Math.floor(s/.55);for(let $=1;$<os;$+=1){const ss=($/os)**1.5,as=z.map((N,hs)=>({x:N.x+(F[hs].x-N.x)*ss+(f()-.5)*.25,y:N.y+(F[hs].y-N.y)*ss})),Q=Math.floor(f()*4);g.push(u(as.slice(Q,Q+5+Math.floor(f()*5)),{layer:i}))}}if(w===0||M<1.4)return;const E=w>5||f()<.72?2:3;for(let I=0;I<E;I+=1){const z=(I/(E-1)-.5)*(.85+f()*.55);t(L.x,L.y,h+z+(-Math.PI/2-h)*.06,M*(.68+f()*.2),s*(E===3?.55:.68),w-1)}if(w<6&&f()<.6){const I=p[4];t(I.x,I.y,h+(f()<.5?-1:1)*(.7+f()*.4),M*.5,s*.35,Math.max(0,w-3))}};t(k,x,-Math.PI/2+S,r*.25,r*.075,e);for(const c of[-1,1])for(const l of[.05,.085,.12])o.push(u(Y([{x:k+c*r*.03,y:x-r*.05},{x:k+c*r*.045,y:x-r*.01},{x:k+c*r*l,y:x+r*.012}]),{layer:i}));return[...g,...o]},Vs=(f,k,x,{ink:r=2,warm:i=1,glow:S=0}={})=>{const e=(s,w)=>({x:f+s*x,y:k-w*x}),g=(s,w)=>ts(s.map(([A,p])=>e(A,p)),{layer:r,...w}),o=[];o.push(g([[.62,0],[.62,.62],[.66,.72],[.73,.76],[.8,.72],[.84,.62],[.84,0]]));for(let s=1;s<12;s+=1)o.push(u([e(.62,s*.055),e(.73,s*.055-.012),e(.84,s*.055)],{layer:r}));const t=[[-.1,0],[-.1,.36],[.6,.36],[.6,0]];o.push(g(t));const c=Math.max(8,Math.round(x*.9));for(let s=1;s<c;s+=1)o.push(u([e(-.1+s/c*.7,0),e(-.1+s/c*.7,.36)],{layer:i}));o.push(g([[.16,0],[.16,.25],[.36,.25],[.36,0]]),u([e(.26,0),e(.26,.25)],{layer:r}));for(const[s,w]of[[.16,.26],[.26,.36]])o.push(u([e(s,0),e(w,.25)],{layer:r}),u([e(w,0),e(s,.25)],{layer:r}));const l=[[-.14,.34],[-.3,.68],[.44,.68],[.64,.34]];o.push(g(l));for(let s=1;s<9;s+=1){const w=s/9;o.push(u([e(-.14-.16*w,.34+.34*w),e(.64-.2*w,.34+.34*w)],{layer:r}))}const h=[[-.5,0],[-.5,.33],[-.3,.68],[-.1,.33],[-.1,0]];o.push(g(h),u([e(-.52,.31),e(-.3,.7),e(-.08,.31)],{layer:r})),o.push(...P(es(h.map(([s,w])=>e(s,w))),()=>.5,{gap:Math.max(.6,x*.022),layer:i,passes:[{angle:90,from:0,to:.4}]}));const M=e(-.3,.42);o.push(Z(M.x,M.y,x*.085,{layer:r,fill:!0}));for(let s=0;s<6;s+=1){const w=s/6*fs,A={x:M.x+Math.cos(w)*x*.08,y:M.y+Math.sin(w)*x*.08},p=L=>({x:M.x+Math.cos(w+L)*x*.045,y:M.y+Math.sin(w+L)*x*.045});o.push(ts([M,p(.4),A,p(-.4)],{layer:i}))}for(const s of[-.42,-.25])o.push(g([[s,.08],[s,.2],[s+.07,.2],[s+.07,.08]])),o.push(...Fs(es([e(s,.08),e(s,.2),e(s+.07,.2),e(s+.07,.08)]),{gap:.5,angle:0,layer:S}));return o.push(u([e(.07,.68),e(.07,.8)],{layer:r}),u([e(.02,.77),e(.12,.77),e(.1,.79)],{layer:r})),o},Zs=(f,k,x,{ink:r=2,warm:i=1,glow:S=0}={})=>{const e=(t,c)=>({x:f+t*x,y:k-c*x}),g=(t,c)=>ts(t.map(([l,h])=>e(l,h)),{layer:r,...c}),o=[g([[.3,.8],[.3,1.08],[.4,1.08],[.4,.8]])];for(const t of[0,.05])o.push(u(Y([[.33,1.1],[.28,1.28],[.42,1.44],[.32,1.66],[.52,1.86],[.44,2.1]].map(([c,l])=>e(c+t+(l-1.1)*t*1.6,l))),{layer:r}));o.push(g([[-.5,0],[-.5,.58],[.5,.58],[.5,0]]),g([[-.58,.55],[-.4,.92],[.4,.92],[.58,.55]]));for(let t=1;t<7;t+=1)o.push(u([e(-.58+t*.026,.55+t*.053),e(.58-t*.026,.55+t*.053)],{layer:r}));for(let t=1;t<7;t+=1)for(let c=0;c<9;c+=1)o.push(u([e(-.48+c*.11+t%2*.03,t*.085),e(-.42+c*.11+t%2*.03,t*.085)],{layer:i}));for(const[t,c,l,h]of[[-.38,.36,.14,.15],[-.07,.36,.14,.15],[.24,.36,.14,.15],[-.38,.09,.14,.17],[.24,.09,.14,.17],[-.07,0,.14,.27]])o.push(g([[t,c],[t,c+h],[t+l,c+h],[t+l,c]])),o.push(...Fs(es([e(t,c),e(t,c+h),e(t+l,c+h),e(t+l,c)]),{gap:.45,angle:0,layer:S})),o.push(u([e(t+l/2,c),e(t+l/2,c+h)],{layer:r}));return o},$s=(f,k,x,r,i,{layer:S=2,spread:e=.42}={})=>{const g=[];for(let o=0;o<r;o+=1){const t=o%2?1:-1,c=Math.ceil(o/2),l={x:k+c*i*2.1+f()*i*.5,y:x+t*c*i*2.1*e+(f()-.5)*i*.5},h=.25+f()*.6,M=A=>Y([{x:l.x,y:l.y},{x:l.x+A*i*.45+i*.1,y:l.y-i*h*.8},{x:l.x+A*i+i*.3,y:l.y-i*h*.45}],{steps:5}),s=M(-1),w=M(1);for(const A of[0,.16,.3])for(const p of[s,w])g.push(u(p.map((L,E)=>({x:L.x,y:L.y+i*A*(1-E/p.length)*.7})),{layer:S}));g.push(ts(Y([{x:l.x-i*.95,y:l.y+i*.02},{x:l.x-i*.3,y:l.y+i*.02},{x:l.x,y:l.y-i*.05},{x:l.x+i*.5,y:l.y+i*.12},{x:l.x,y:l.y+i*.24},{x:l.x-i*.35,y:l.y+i*.1}],{closed:!0,steps:4}),{layer:S,fill:!1}))}return g},sn=(f,k,x,r,{layer:i=2,seed:S=i}={})=>{const e=(f()-.35)*r*.55,g=Y([{x:k,y:x},{x:k+e*.25,y:x-r*.55},{x:k+e,y:x-r}],{steps:6}),o=[u(g,{layer:i})];if(f()<.35)for(let t=0;t<6;t+=1){const c=g[g.length-1-t];for(const l of[-1,1])o.push(u([c,{x:c.x+l*r*.045,y:c.y-r*.05}],{layer:S}))}return o},nn=(f,k,x,{layer:r=2}={})=>{const i=([s,w])=>({x:f+s*x,y:k-w*x}),S=Y([[-.3,0],[-.33,.16],[-.27,.34],[-.17,.5],[-.12,.62],[-.135,.76],[-.11,.9],[-.01,.99],[.1,.975],[.15,.915],[.21,.885],[.28,.88],[.325,.85],[.32,.79],[.275,.75],[.2,.735],[.145,.69],[.13,.6],[.17,.46],[.2,.3],[.21,.13],[.27,.03],[.24,0],[.05,-.01]].map(i),{closed:!0,steps:6}),e=Y([[-.02,.88],[-.09,.8],[-.13,.64],[-.08,.56],[0,.58],[.04,.7],[.04,.84]].map(i),{closed:!0,steps:6}),g=Y([[-.24,.04],[-.4,.05],[-.52,.13],[-.58,.25],[-.52,.22],[-.42,.13],[-.3,.13]].map(i),{closed:!0,steps:5}),o=Y([[.11,.64],[.16,.48],[.19,.3],[.205,.12],[.11,.12],[.08,.32],[.05,.5]].map(i),{closed:!0,steps:5}),t=[u(g,{layer:r,fill:!0}),...P(g,()=>.8,{gap:.45,layer:r,passes:[{angle:25,from:0,to:.7}],shortest:.3})];t.push(u(S,{layer:r,fill:!0}));const c=s=>(s.x-f)/x,l=s=>c(s)>.13&&(k-s.y)/x>.68;t.push(...P(S,s=>l(s)?0:.95-Math.max(0,c(s)+.12)*1.7,{gap:.42,layer:r,step:.3,shortest:.4,passes:[{angle:97,from:0,to:.6},{angle:72,from:.25,to:1}]})),t.push(u(o,{layer:r,fill:!0,stroke:!1}),u(o.slice(0,16),{layer:r}));for(let s=0;s<7;s+=1)t.push(u(Y([[.13+s%2*.02,.56-s*.065],[.12,.52-s*.065],[.14+s%3*.015,.47-s*.065]].map(i),{steps:4}),{layer:r}));t.push(u(e,{layer:r,fill:!0}),...P(e,()=>.9,{gap:.4,layer:r,step:.3,passes:[{angle:100,from:0,to:.6},{angle:70,from:.3,to:1}],shortest:.3}));const[h,M]=[i([.312,.852]),i([.135,.885])];t.push(u(Y([[.31,.8],[.255,.785],[.2,.8]].map(i),{steps:4}),{layer:r}));for(const[s,w]of[[h,.026],[h,.012],[M,.016]])t.push(Z(s.x,s.y,w*x,{layer:r,segment:.2}));return t},en=(f,k,x,r,{layer:i=2,seed:S=0}={})=>{const e=(f()-.5)*r*.22,g={x:k+e,y:x-r},o=[u(Y([{x:k,y:x},{x:k+e*.3,y:x-r*.5},g],{steps:8}),{layer:i})],t=r*(.13+f()*.06),c=Y([[-1,0],[-.75,-.36],[0,-.52],[.75,-.36],[1,0],[.5,.18],[0,.22],[-.5,.18]].map(([l,h])=>({x:g.x+l*t,y:g.y-t*.42+h*t})),{closed:!0,steps:5});o.push(u(c,{stroke:!1,fill:!0}));for(let l=-4;l<=4;l+=1){const h={x:g.x+l/4*t*.86,y:g.y-t*(.62-(l/4)**2*.3)};o.push(u(Y([g,{x:(g.x+h.x)/2+l*t*.03,y:(g.y+h.y)/2+t*.05},h],{steps:4}),{layer:i}));for(let M=0;M<5;M+=1){const s={x:h.x+(f()-.5)*t*.3,y:h.y+(f()-.6)*t*.22};o.push(Z(s.x,s.y,t*(.035+f()*.02),{layer:M===0?S:i,segment:.25,fill:!0}))}}return o},tn=f=>({...f,name:f.name.replace("0.4","0.3"),width:.3}),on={name:"Indigo 0.3",color:"#1d2850",width:.3},[C,V,J,O]=[0,1,2,3],ns=(f,k=0,x=1)=>Math.max(k,Math.min(x,f)),an={name:"evening-ridges",page:"A3 portrait",pens:[Bs,Us,_s].map(tn).concat(on),params:{seed:{value:7,min:1,max:999,about:"Change this for a different valley"},sunSize:{value:23,min:10,max:45,about:"Radius of the sun in mm"},ranges:{value:5,min:2,max:8,about:"Number of mountain ridges"},height:{value:30,min:10,max:60,about:"Height of the ridges in mm"},fields:{value:5,min:2,max:7,about:"Folds of farmland in the valley"},dog:{value:!0,about:"Someone to share the view with"},margin:{value:20,min:10,max:60,about:"Margin in mm"}},draw:({seed:f,sunSize:k,ranges:x,height:r,fields:i,dog:S,margin:e},g)=>{const o=ds(f),t=Qs(f),c=g.width-e*2,l=g.height-e*2,h=e+c,M=e+l,s=Math.min(c/257,l/380),w=n=>e+c*n,A=n=>e+l*n,p=[],L={x:w(.63),y:A(.375)},E=k*s,I=(n,a)=>t(n/(82*s)+3,a/(13*s))+t(n/(30*s),a/(6*s)+20)*.42-.24+Math.max(0,(A(.06)-a)/l),z=(n,a)=>Math.hypot(n-L.x,(a-L.y)*1.06)+t(n/(40*s),a/(24*s)+9)*6*s,F=[];for(let n=E+1.4*s,a=.95;n<l;n+=a*s)F.push(n),a=Math.min(2.5,a*1.013);const os={x:e,y:e,width:c,height:l*.52};for(const{points:n}of ws(z,os,F,{cell:1.6*s})){const y=Math.hypot(n[0].x-L.x,n[0].y-L.y)/s+(o()-.5)*34,m=y<62?C:y<122?V:J;let v=[];const T=()=>{v.length>2&&p.push(u(v,{layer:m})),v=[]};for(const H of n)I(H.x,H.y)<0?v.push(H):T();T()}[0,.07,.16,.27,.4].forEach((n,a)=>{for(const{points:y}of ws(I,os,[n],{cell:1.6*s})){let m=[];for(const T of y){const H=I(T.x,T.y-1.5*s)<I(T.x,T.y+1.5*s);if(a===0||H){m.push(T);continue}m.length>3&&p.push(u(m,{layer:a<2?V:J})),m=[]}const v=Math.hypot(y[0].x-L.x,y[0].y-L.y)<80*s;m.length>3&&p.push(u(m,{layer:a===0?v?C:V:J}))}}),p.push(Z(L.x,L.y,E,{layer:C,fill:!0}),Z(L.x,L.y,E-.5,{layer:C})),p.push(...P(Z(L.x,L.y,E).points,n=>ns((n.y-L.y)/E*.8+.15),{gap:.8*s,layer:C,passes:[{angle:0,from:.1,to:.9}]}));for(let n=0;n<60;n+=1){const a={x:w(o()),y:A(o()*.2)};if(I(a.x,a.y)>-.12)continue;const y=(.5+o()*1.1)*s;p.push(Z(a.x,a.y,y*1.7,{stroke:!1,fill:!0}));for(const m of[0,Math.PI/2])p.push(u([{x:a.x-Math.cos(m)*y,y:a.y-Math.sin(m)*y},{x:a.x+Math.cos(m)*y,y:a.y+Math.sin(m)*y}],{layer:C}))}const ss=(n,a)=>y=>{const m=(y-e)/s;return A(.385+.125*a)-(t(m/75,n*9.1)*.95+t(m/24,n*9.1+50)*.28+t(m/7,n*9.1+90)*.07)*r*s*(1-a*.35)};for(let n=0;n<x;n+=1){const a=n/Math.max(1,x-1),y=ss(n,a),m=[];for(let d=e;d<=h+.01;d+=.8*s)m.push({x:d,y:y(d)});const v=[...m,{x:h,y:A(.72)},{x:e,y:A(.72)},m[0]],T=a<.4?V:J;p.push(u(v,{stroke:!1,fill:!0}),u(m,{layer:T}));const H=(d,K)=>{const X=(d-L.x)*(1-K/(260*s));return t(X/(17*s),n*5.3+K/(60*s))+t(X/(6.5*s)+K/(30*s),n*5.3+30)*.42},_=[...m,...[...m].reverse().map(d=>({x:d.x,y:d.y+(34+a*12)*s})),m[0]],b=d=>{const K=d.y-y(ns(d.x,e,h)),X=(H(d.x+s,K)-H(d.x-s,K))*(d.x<L.x?-1:1),B=ns((K/s-13)/24);return ns(.5+X*2.1+a*.12)*(1-B)};if(p.push(...P(_,b,{gap:(.95-a*.12)*s,layer:T,step:.8,shortest:1,passes:[{angle:63,from:.18,to:.72},{angle:112,from:.5,to:.98}]})),a>=.4&&a<.7&&p.push(...P(_,d=>.75-b(d),{gap:1.5*s,layer:V,passes:[{angle:118,from:.35,to:.75}]}).filter(({points:d})=>d[0].y-y(ns(d[0].x,e,h))<14*s)),a>.45)for(let d=e+1;d<h-1;d+=(1.4+o()*1.7)*s){if(t(d/(20*s),n*3+70)<-.12)continue;const K=(2.2+a*3.2+o()*2.2)*s;p.push(...xs(o,d,y(d)+.8,K,{layer:T,light:d<L.x?1:-1}))}}p.push(...$s(o,L.x-30*s,L.y-52*s,15,4.3*s,{layer:O}));const as=n=>a=>{const y=(a-e)/c;return A(.5+.31*((n+.35)/i)**1.18)+(Math.sin(y*(3.2+n*.7)+n*2.3)*5.5+t(y*3,n*7+30)*6)*s*(1+n*.28)},Q=n=>{const a=ns((n-A(.52))/(l*.36));return{x:w(.5-.02*a+Math.sin(a*9.5)*.085*(.35+a)),half:(.7+a*a*13)*s}};for(let n=0;n<i;n+=1){const a=as(n),y=n/Math.max(1,i-1),m=[];for(let b=e;b<=h+.01;b+=1.2*s)m.push({x:b,y:a(b)});p.push(u([...m,{x:h,y:M},{x:e,y:M},m[0]],{stroke:!1,fill:!0}),u(m,{layer:O}));const v=(.75+y*1.05)*s,T=(22+y*34)*s;let H=v;for(let b=0;H<T;b+=1){const d=4+Math.floor(o()*4),K=(b+n)%4,X=H,B=(G,D)=>({x:G,y:a(G)+D*(1+.24*Math.sin((G-e)/c*4+n*1.7))}),U=(G,D,R)=>{let j=[];for(let q=e;q<=h+.01;q+=1.2*s){if(R!=null&&R(q)){j.length>1&&p.push(u(j,{layer:D})),j=[];continue}j.push(B(q,G))}j.length>1&&p.push(u(j,{layer:D}))};U(X,O);for(let G=1;G<d;G+=1){const D=X+G*v;if(K===0&&U(D,C),K===1)for(let R=e+G%2*v;R<h;R+=v*1.25){const j=B(R,D),q=v*.95;p.push(u([{x:j.x-q*.4,y:j.y-q},{x:j.x,y:j.y},{x:j.x+q*.4,y:j.y-q}],{layer:J}))}K===2&&U(D,G%2?C:J,R=>(R*.37+G*5.1)%3.1>1.3),K===3&&U(D,V,R=>t(R/(9*s),D*3)>.25)}if(K===2&&y>.2)for(let G=e+(9+o()*12)*s;G<h;G+=(16+o()*22)*s){const D=B(G,X+d*v*.7),R=(1.3+y*2.4)*s;p.push(u([{x:D.x-R,y:D.y},{x:D.x-R*.95,y:D.y-R},{x:D.x-R*.5,y:D.y-R*1.45},{x:D.x+R*.9,y:D.y-R*1.45},{x:D.x+R*1.35,y:D.y-R},{x:D.x+R*1.35,y:D.y},{x:D.x-R,y:D.y}],{layer:O,fill:!0}));for(const j of[1,.66,.32])p.push(Z(D.x,D.y-R*.72,R*.72*j,{layer:j===1?O:C,segment:.3}))}H=X+d*v}const _=[];for(let b=e+2;b<h-2;b+=(2.6+y*3.4)*s*(.6+o())){const d=t(b/(26*s),n*11+5),K=Q(a(b));d<.02||Math.abs(b-K.x)<K.half+3*s||n===Math.min(i-1,2)+1&&b>w(.62)&&b<w(.9)||_.push({x:b,size:(3.2+y*7.5)*s*(.75+o()*.6+d*.4)})}for(const{x:b,size:d}of _){const K=o()<.24?xs:Ms;p.push(...K(o,b,a(b)+d*.06,K===xs?d*1.35:d,{layer:y<.3?J:O,light:b<L.x?1:-1}));const X=(b-L.x)/c;for(let B=0;B<5;B+=1){const U=(B+.6)*d*.13;p.push(u([{x:b+X*U*3-d*.2,y:a(b)+U},{x:b+X*U*3+d*.24,y:a(b)+U}],{layer:O}))}}if(n===Math.min(i-1,2)){const b={x:w(.74),y:a(w(.74))+7*s};for(const[d,K]of[[-24,13],[-19,16],[39,17],[46,13]])p.push(...Ms(o,b.x+d*s,b.y-1.5*s,K*s,{layer:O}));p.push(...Zs(b.x+27*s,b.y+1*s,12*s,{ink:O,warm:J,glow:C})),p.push(...Vs(b.x-3*s,b.y+2*s,27*s,{ink:O,warm:V,glow:C}));for(const d of[0,2.2])p.push(u(Y([[27,1.5],[22,8],[-10,11],[-42,17]].map(([K,X])=>({x:b.x+(K+d)*s,y:b.y+(X+d*.25)*s}))),{layer:O}));for(const[d,K,X]of[[38,13,1],[45,17,-1],[30,18,1],[52,13,1],[12,17,-1]]){const[B,U,G]=[b.x+d*s,b.y+K*s,2.3*s],D=[[-1,-.9],[.9,-.95],[1.15,-1.3],[1.6,-1.15],[1.65,-.8],[1.15,-.65],[.95,-.4],[.9,0],[.7,0],[.65,-.35],[-.6,-.35],[-.65,0],[-.85,0],[-1,-.45],[-1,-.9]].map(([R,j])=>({x:B+R*G*X,y:U+j*G}));D.every(R=>R.x>e)&&p.push(u(D,{layer:O,fill:!0}),...P(D,R=>t(R.x/1.6,R.y/1.6+d)>0?1:0,{gap:.45,layer:O,passes:[{angle:0,from:0,to:.5}],shortest:.3}))}}}const N=[[],[]];for(let n=A(.53);n<=A(.9);n+=1.2*s){const{x:a,half:y}=Q(n);N[0].push({x:a-y,y:n}),N[1].push({x:a+y,y:n})}const hs=[...N[0],...N[1].reverse(),N[0][0]];p.push(u(hs,{stroke:!1,fill:!0}),u(N[0],{layer:O}),u(N[1],{layer:O}));for(let n=A(.535),a=0;n<A(.89);n+=(.55+a*.0035)*s,a+=1){const{x:y,half:m}=Q(n),v=1+Math.floor(m/(3.5*s));for(let T=0;T<v;T+=1){const H=y-m+(T+o()*.55)/v*m*2,_=Math.min(y+m*.96,H+m*2/v*(.35+o()*.6)),b=Math.abs((H+_)/2-y)<m*.42;_>H+.4&&p.push(u([{x:H,y:n},{x:(H+_)/2,y:n+.25*s},{x:_,y:n}],{layer:b?o()<.75?C:V:J}))}}const W=n=>{const a=(n-e)/c;return A(.845)+(24*(a-.24)**2*2.6-5+t(a*5,77)*2)*s},ps=[];for(let n=e;n<=h+.01;n+=s)ps.push({x:n,y:Math.min(M-4,W(n))});const ys=[...ps,{x:h,y:M},{x:e,y:M},ps[0]];p.push(u(ys,{stroke:!1,fill:!0}),u(ps,{layer:O}));const Ns=n=>ns(.5-(n.y-W(n.x))/(75*s)+t(n.x/(14*s),n.y/(5*s))*.4);p.push(...P(ys,Ns,{gap:.85*s,layer:O,passes:[{angle:8,from:.2,to:.75},{angle:158,from:.45,to:1}]}));const us=[];for(let n=w(.45);n<h+20*s;n+=17*s)us.push({x:n+o()*2*s,y:Math.min(M,W(n)+5*s),lean:(o()-.5)*1.6*s});us.slice(1).forEach((n,a)=>{const y=us[a];for(const m of[4.2,8.6]){const v=[[y,m+.75],[n,m+.75+(o()-.5)*1.4],[n,m-.75],[y,m-.75]].map(([T,H])=>({x:T.x,y:T.y-H*s}));p.push(u([...v,v[0]],{layer:O,fill:!0}));for(const T of[.35,.62])p.push(u([{x:v[0].x+2,y:v[0].y+(v[3].y-v[0].y)*T},{x:v[1].x-3*o()*s,y:v[1].y+(v[2].y-v[1].y)*T}],{layer:O}))}});for(const{x:n,y:a,lean:y}of us){const m=[{x:n-1.1*s,y:a},{x:n-1*s+y,y:a-12*s},{x:n+y,y:a-12.8*s},{x:n+1.1*s+y,y:a-11.7*s},{x:n+1.1*s,y:a}];p.push(u([...m,m[0]],{layer:O,fill:!0}),...P([...m,m[0]],()=>.6,{gap:.5*s,layer:O,passes:[{angle:92,from:0,to:.8}]}))}const ms={x:w(.1),y:W(w(.1))+6*s};if(p.push(...Js(ds(f*31+5),ms.x,ms.y,178*s,{layer:O,lean:-.05,forks:9})),S){const n=w(.315);p.push(...nn(n,W(n)+3*s,27*s,{layer:O}))}for(let n=0;n<760;n+=1){const a=w(o()),y=W(a)+o()**.7*(M-W(a)),m=(y-W(a))/(M-W(a));p.push(...sn(o,a,Math.min(y,M),(4+m*13)*s*(.6+o()*.7),{layer:O,seed:o()<.5?C:O}))}const Ps=Array.from({length:19},()=>({x:w(.02+o()*.96),y:M+6*s,height:(24+o()*26)*s})).sort((n,a)=>a.height-n.height);for(const{x:n,y:a,height:y}of Ps)p.push(...en(o,n,a,y,{layer:O,seed:C}));return[...p.flatMap(n=>{const a=n.stroke?Ws([n],e,e,c,l):[];return n.fill?[{...n,stroke:!1},...a]:a}),gs(e,e,c,l,{layer:O}),gs(e-1.8,e-1.8,c+3.6,l+3.6,{layer:O})]}},rn=`import {
  BLUE, OCHRE, RED, barn, circle, clipToRect, contours, createNoise, createRandom, curve, farmhouse, geese, grass, laceFlower, makeLine, oldTree, rect, roundTree, sittingDog, spruce, toneHatch
} from '../lib/index.js'

const fine = (pen) => ({ ...pen, name: pen.name.replace('0.4', '0.3'), width: 0.3 })
const INDIGO = { name: 'Indigo 0.3', color: '#1d2850', width: 0.3 }
const [GOLD, ROSE, HILL, DARK] = [0, 1, 2, 3]
const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value))

export const design = {
  name: 'evening-ridges',
  page: 'A3 portrait',
  pens: [OCHRE, RED, BLUE].map(fine).concat(INDIGO),
  params: {
    seed: { value: 7, min: 1, max: 999, about: 'Change this for a different valley' },
    sunSize: { value: 23, min: 10, max: 45, about: 'Radius of the sun in mm' },
    ranges: { value: 5, min: 2, max: 8, about: 'Number of mountain ridges' },
    height: { value: 30, min: 10, max: 60, about: 'Height of the ridges in mm' },
    fields: { value: 5, min: 2, max: 7, about: 'Folds of farmland in the valley' },
    dog: { value: true, about: 'Someone to share the view with' },
    margin: { value: 20, min: 10, max: 60, about: 'Margin in mm' }
  },
  draw: ({ seed, sunSize, ranges, height, fields, dog, margin }, page) => {
    const random = createRandom(seed)
    const noise = createNoise(seed)
    const width = page.width - margin * 2
    const tall = page.height - margin * 2
    const right = margin + width
    const bottom = margin + tall
    const small = Math.min(width / 257, tall / 380)
    const X = (t) => margin + width * t
    const Y = (t) => margin + tall * t
    const lines = []
    const sun = { x: X(0.63), y: Y(0.375) }
    const radius = sunSize * small

    // 1. The sky: rings of light round the sun, broken by long clouds.
    // Gold near the sun, then rose, then the blue of the coming night
    const cloud = (x, y) => {
      const long = noise(x / (82 * small) + 3, y / (13 * small)) + noise(x / (30 * small), y / (6 * small) + 20) * 0.42
      return long - 0.24 + Math.max(0, (Y(0.06) - y) / tall)
    }
    const light = (x, y) => Math.hypot(x - sun.x, (y - sun.y) * 1.06) + noise(x / (40 * small), y / (24 * small) + 9) * 6 * small
    const levels = []
    for (let level = radius + 1.4 * small, gap = 0.95; level < tall; level += gap * small) {
      levels.push(level)
      gap = Math.min(2.5, gap * 1.013)
    }
    const sky = { x: margin, y: margin, width, height: tall * 0.52 }
    for (const { points } of contours(light, sky, levels, { cell: 1.6 * small })) {
      const far = Math.hypot(points[0].x - sun.x, points[0].y - sun.y) / small
      // The colours change over a few rings, not all at once
      const mix = far + (random() - 0.5) * 34
      const layer = mix < 62 ? GOLD : mix < 122 ? ROSE : HILL
      let run = []
      const finish = () => { if (run.length > 2) lines.push(makeLine(run, { layer })); run = [] }
      for (const p of points) cloud(p.x, p.y) < 0 ? run.push(p) : finish()
      finish()
    }
    // Clouds: lit from below, so their shading hangs from the top edge
    const cloudLevels = [0, 0.07, 0.16, 0.27, 0.4]
    cloudLevels.forEach((level, i) => {
      for (const { points } of contours(cloud, sky, [level], { cell: 1.6 * small })) {
        let run = []
        for (const p of points) {
          // Inner lines appear only on the side away from the sun
          const shaded = cloud(p.x, p.y - 1.5 * small) < cloud(p.x, p.y + 1.5 * small)
          if (i === 0 || shaded) { run.push(p); continue }
          if (run.length > 3) lines.push(makeLine(run, { layer: i < 2 ? ROSE : HILL }))
          run = []
        }
        const near = Math.hypot(points[0].x - sun.x, points[0].y - sun.y) < 80 * small
        if (run.length > 3) lines.push(makeLine(run, { layer: i === 0 ? (near ? GOLD : ROSE) : HILL }))
      }
    })
    lines.push(circle(sun.x, sun.y, radius, { layer: GOLD, fill: true }), circle(sun.x, sun.y, radius - 0.5, { layer: GOLD }))
    lines.push(...toneHatch(circle(sun.x, sun.y, radius).points, (p) => clamp((p.y - sun.y) / radius * 0.8 + 0.15), { gap: 0.8 * small, layer: GOLD, passes: [{ angle: 0, from: 0.1, to: 0.9 }] }))
    // The first stars, up in the dark
    for (let i = 0; i < 60; i += 1) {
      const p = { x: X(random()), y: Y(random() * 0.2) }
      if (cloud(p.x, p.y) > -0.12) continue
      const size = (0.5 + random() * 1.1) * small
      lines.push(circle(p.x, p.y, size * 1.7, { stroke: false, fill: true }))
      for (const turn of [0, Math.PI / 2]) lines.push(makeLine([{ x: p.x - Math.cos(turn) * size, y: p.y - Math.sin(turn) * size }, { x: p.x + Math.cos(turn) * size, y: p.y + Math.sin(turn) * size }], { layer: GOLD }))
    }

    // 2. The ridges, far to near. Strokes run down the slopes, and spurs catch the light
    const ridgeAt = (i, near) => (x) => {
      const u = (x - margin) / small
      const base = Y(0.385 + 0.125 * near)
      return base - (noise(u / 75, i * 9.1) * 0.95 + noise(u / 24, i * 9.1 + 50) * 0.28 + noise(u / 7, i * 9.1 + 90) * 0.07) * height * small * (1 - near * 0.35)
    }
    for (let i = 0; i < ranges; i += 1) {
      const near = i / Math.max(1, ranges - 1)
      const ridge = ridgeAt(i, near)
      const edge = []
      for (let x = margin; x <= right + 0.01; x += 0.8 * small) edge.push({ x, y: ridge(x) })
      const shape = [...edge, { x: right, y: Y(0.72) }, { x: margin, y: Y(0.72) }, edge[0]]
      const layer = near < 0.4 ? ROSE : HILL
      lines.push(makeLine(shape, { stroke: false, fill: true }), makeLine(edge, { layer }))
      // The slopes are folded into spurs, which run down and spread as they fall
      const relief = (x, drop) => {
        const u = (x - sun.x) * (1 - drop / (260 * small))
        return noise(u / (17 * small), i * 5.3 + drop / (60 * small)) + noise(u / (6.5 * small) + drop / (30 * small), i * 5.3 + 30) * 0.42
      }
      const slope = [...edge, ...[...edge].reverse().map((p) => ({ x: p.x, y: p.y + (34 + near * 12) * small })), edge[0]]
      const tone = (p) => {
        const drop = p.y - ridge(clamp(p.x, margin, right))
        const turn = (relief(p.x + small, drop) - relief(p.x - small, drop)) * (p.x < sun.x ? -1 : 1)
        // Mist fills the foot of each range
        const mist = clamp((drop / small - 13) / 24)
        return clamp(0.5 + turn * 2.1 + near * 0.12) * (1 - mist)
      }
      lines.push(...toneHatch(slope, tone, { gap: (0.95 - near * 0.12) * small, layer, step: 0.8, shortest: 1, passes: [{ angle: 63, from: 0.18, to: 0.72 }, { angle: 112, from: 0.5, to: 0.98 }] }))
      // Rose light lingers on the first blue ridge
      if (near >= 0.4 && near < 0.7) lines.push(...toneHatch(slope, (p) => 0.75 - tone(p), { gap: 1.5 * small, layer: ROSE, passes: [{ angle: 118, from: 0.35, to: 0.75 }] }).filter(({ points }) => points[0].y - ridge(clamp(points[0].x, margin, right)) < 14 * small))
      // On the nearer ridges you can make out the trees
      if (near > 0.45) {
        for (let x = margin + 1; x < right - 1; x += (1.4 + random() * 1.7) * small) {
          if (noise(x / (20 * small), i * 3 + 70) < -0.12) continue
          const tree = (2.2 + near * 3.2 + random() * 2.2) * small
          lines.push(...spruce(random, x, ridge(x) + 0.8, tree, { layer, light: x < sun.x ? 1 : -1 }))
        }
      }
    }
    // A skein of geese going home, right across the light
    lines.push(...geese(random, sun.x - 30 * small, sun.y - 52 * small, 15, 4.3 * small, { layer: DARK }))

    // 3. Farmland: rolling folds, ploughed along the contour in strips as they are in Berks County
    const foldAt = (j) => (x) => {
      const t = (x - margin) / width
      return Y(0.5 + 0.31 * ((j + 0.35) / fields) ** 1.18) + (Math.sin(t * (3.2 + j * 0.7) + j * 2.3) * 5.5 + noise(t * 3, j * 7 + 30) * 6) * small * (1 + j * 0.28)
    }
    // The creek comes down through the fields and widens towards us, carrying the sun with it
    const creek = (y) => {
      const t = clamp((y - Y(0.52)) / (tall * 0.36))
      return { x: X(0.5 - 0.02 * t + Math.sin(t * 9.5) * 0.085 * (0.35 + t)), half: (0.7 + t * t * 13) * small }
    }
    for (let j = 0; j < fields; j += 1) {
      const top = foldAt(j)
      const near = j / Math.max(1, fields - 1)
      const edge = []
      for (let x = margin; x <= right + 0.01; x += 1.2 * small) edge.push({ x, y: top(x) })
      lines.push(makeLine([...edge, { x: right, y: bottom }, { x: margin, y: bottom }, edge[0]], { stroke: false, fill: true }), makeLine(edge, { layer: DARK }))
      const row = (0.75 + near * 1.05) * small
      const deep = (22 + near * 34) * small
      let drop = row
      for (let strip = 0; drop < deep; strip += 1) {
        const rows = 4 + Math.floor(random() * 4)
        const crop = (strip + j) % 4
        const from = drop
        // Strips bend with the hill, and close up where it turns away from us
        const place = (x, d) => ({ x, y: top(x) + d * (1 + 0.24 * Math.sin((x - margin) / width * 4 + j * 1.7)) })
        const along = (d, layer, skip) => {
          let run = []
          for (let x = margin; x <= right + 0.01; x += 1.2 * small) {
            if (skip?.(x)) { if (run.length > 1) lines.push(makeLine(run, { layer })); run = []; continue }
            run.push(place(x, d))
          }
          if (run.length > 1) lines.push(makeLine(run, { layer }))
        }
        along(from, DARK)
        for (let r = 1; r < rows; r += 1) {
          const d = from + r * row
          if (crop === 0) along(d, GOLD)
          // Standing corn, as rows of small tufts
          if (crop === 1) {
            for (let x = margin + (r % 2) * row; x < right; x += row * 1.25) {
              const p = place(x, d)
              const h = row * 0.95
              lines.push(makeLine([{ x: p.x - h * 0.4, y: p.y - h }, { x: p.x, y: p.y }, { x: p.x + h * 0.4, y: p.y - h }], { layer: HILL }))
            }
          }
          // Mown hay, dotted with what is left
          if (crop === 2) along(d, r % 2 ? GOLD : HILL, (x) => ((x * 0.37 + r * 5.1) % 3.1) > 1.3)
          if (crop === 3) along(d, ROSE, (x) => noise(x / (9 * small), d * 3) > 0.25)
        }
        // Shocks of corn or round bales stand on the mown strips
        if (crop === 2 && near > 0.2) {
          for (let x = margin + (9 + random() * 12) * small; x < right; x += (16 + random() * 22) * small) {
            const p = place(x, from + rows * row * 0.7)
            const size = (1.3 + near * 2.4) * small
            lines.push(makeLine([{ x: p.x - size, y: p.y }, { x: p.x - size * 0.95, y: p.y - size }, { x: p.x - size * 0.5, y: p.y - size * 1.45 }, { x: p.x + size * 0.9, y: p.y - size * 1.45 }, { x: p.x + size * 1.35, y: p.y - size }, { x: p.x + size * 1.35, y: p.y }, { x: p.x - size, y: p.y }], { layer: DARK, fill: true }))
            for (const wide of [1, 0.66, 0.32]) lines.push(circle(p.x, p.y - size * 0.72, size * 0.72 * wide, { layer: wide === 1 ? DARK : GOLD, segment: 0.3 }))
          }
        }
        drop = from + rows * row
      }
      // Hedgerows and copses along the brow, thinning out round the creek
      const brow = []
      for (let x = margin + 2; x < right - 2; x += (2.6 + near * 3.4) * small * (0.6 + random())) {
        const cluster = noise(x / (26 * small), j * 11 + 5)
        const water = creek(top(x))
        if (cluster < 0.02 || Math.abs(x - water.x) < water.half + 3 * small) continue
        // Keep the view of the farm open
        if (j === Math.min(fields - 1, 2) + 1 && x > X(0.62) && x < X(0.9)) continue
        brow.push({ x, size: (3.2 + near * 7.5) * small * (0.75 + random() * 0.6 + cluster * 0.4) })
      }
      for (const { x, size } of brow) {
        const tree = random() < 0.24 ? spruce : roundTree
        lines.push(...tree(random, x, top(x) + size * 0.06, tree === spruce ? size * 1.35 : size, { layer: near < 0.3 ? HILL : DARK, light: x < sun.x ? 1 : -1 }))
        // Long evening shadows, thrown towards us and away from the sun
        const lean = (x - sun.x) / width
        for (let k = 0; k < 5; k += 1) {
          const drop = (k + 0.6) * size * 0.13
          lines.push(makeLine([{ x: x + lean * drop * 3 - size * 0.2, y: top(x) + drop }, { x: x + lean * drop * 3 + size * 0.24, y: top(x) + drop }], { layer: DARK }))
        }
      }
      // The farm, on the fold where the eye lands
      if (j === Math.min(fields - 1, 2)) {
        const at = { x: X(0.74), y: top(X(0.74)) + 7 * small }
        for (const [dx, size] of [[-24, 13], [-19, 16], [39, 17], [46, 13]]) lines.push(...roundTree(random, at.x + dx * small, at.y - 1.5 * small, size * small, { layer: DARK }))
        lines.push(...farmhouse(at.x + 27 * small, at.y + 1 * small, 12 * small, { ink: DARK, warm: HILL, glow: GOLD }))
        lines.push(...barn(at.x - 3 * small, at.y + 2 * small, 27 * small, { ink: DARK, warm: ROSE, glow: GOLD }))
        // The lane down to the creek
        for (const side of [0, 2.2]) lines.push(makeLine(curve([[27, 1.5], [22, 8], [-10, 11], [-42, 17]].map(([dx, dy]) => ({ x: at.x + (dx + side) * small, y: at.y + (dy + side * 0.25) * small }))), { layer: DARK }))
        // Cows
        for (const [dx, dy, face] of [[38, 13, 1], [45, 17, -1], [30, 18, 1], [52, 13, 1], [12, 17, -1]]) {
          const [cx, cy, s] = [at.x + dx * small, at.y + dy * small, 2.3 * small]
          const cow = [[-1, -0.9], [0.9, -0.95], [1.15, -1.3], [1.6, -1.15], [1.65, -0.8], [1.15, -0.65], [0.95, -0.4], [0.9, 0], [0.7, 0], [0.65, -0.35], [-0.6, -0.35], [-0.65, 0], [-0.85, 0], [-1, -0.45], [-1, -0.9]].map(([u, v]) => ({ x: cx + u * s * face, y: cy + v * s }))
          if (cow.every((p) => p.x > margin)) lines.push(makeLine(cow, { layer: DARK, fill: true }), ...toneHatch(cow, (p) => noise(p.x / 1.6, p.y / 1.6 + dx) > 0 ? 1 : 0, { gap: 0.45, layer: DARK, passes: [{ angle: 0, from: 0, to: 0.5 }], shortest: 0.3 }))
        }
      }
    }
    const banks = [[], []]
    for (let y = Y(0.53); y <= Y(0.9); y += 1.2 * small) {
      const { x, half } = creek(y)
      banks[0].push({ x: x - half, y }); banks[1].push({ x: x + half, y })
    }
    const water = [...banks[0], ...banks[1].reverse(), banks[0][0]]
    lines.push(makeLine(water, { stroke: false, fill: true }), makeLine(banks[0], { layer: DARK }), makeLine(banks[1], { layer: DARK }))
    for (let y = Y(0.535), n = 0; y < Y(0.89); y += (0.55 + n * 0.0035) * small, n += 1) {
      const { x, half } = creek(y)
      const pieces = 1 + Math.floor(half / (3.5 * small))
      for (let k = 0; k < pieces; k += 1) {
        const from = x - half + ((k + random() * 0.55) / pieces) * half * 2
        const to = Math.min(x + half * 0.96, from + (half * 2 / pieces) * (0.35 + random() * 0.6))
        const glow = Math.abs((from + to) / 2 - x) < half * 0.42
        if (to > from + 0.4) lines.push(makeLine([{ x: from, y }, { x: (from + to) / 2, y: y + 0.25 * small }, { x: to, y }], { layer: glow ? (random() < 0.75 ? GOLD : ROSE) : HILL }))
      }
    }

    // 4. The hill we are standing on
    const hill = (x) => {
      const t = (x - margin) / width
      return Y(0.845) + (24 * (t - 0.24) ** 2 * 2.6 - 5 + noise(t * 5, 77) * 2) * small
    }
    const crest = []
    for (let x = margin; x <= right + 0.01; x += small) crest.push({ x, y: Math.min(bottom - 4, hill(x)) })
    const ground = [...crest, { x: right, y: bottom }, { x: margin, y: bottom }, crest[0]]
    lines.push(makeLine(ground, { stroke: false, fill: true }), makeLine(crest, { layer: DARK }))
    const shade = (p) => clamp(0.5 - (p.y - hill(p.x)) / (75 * small) + noise(p.x / (14 * small), p.y / (5 * small)) * 0.4)
    lines.push(...toneHatch(ground, shade, { gap: 0.85 * small, layer: DARK, passes: [{ angle: 8, from: 0.2, to: 0.75 }, { angle: 158, from: 0.45, to: 1 }] }))

    // A split-rail fence runs along the brow
    const posts = []
    for (let x = X(0.45); x < right + 20 * small; x += 17 * small) posts.push({ x: x + random() * 2 * small, y: Math.min(bottom, hill(x) + 5 * small), lean: (random() - 0.5) * 1.6 * small })
    posts.slice(1).forEach((post, i) => {
      const last = posts[i]
      for (const up of [4.2, 8.6]) {
        const rail = [[last, up + 0.75], [post, up + 0.75 + (random() - 0.5) * 1.4], [post, up - 0.75], [last, up - 0.75]].map(([p, v]) => ({ x: p.x, y: p.y - v * small }))
        lines.push(makeLine([...rail, rail[0]], { layer: DARK, fill: true }))
        for (const t of [0.35, 0.62]) lines.push(makeLine([{ x: rail[0].x + 2, y: rail[0].y + (rail[3].y - rail[0].y) * t }, { x: rail[1].x - 3 * random() * small, y: rail[1].y + (rail[2].y - rail[1].y) * t }], { layer: DARK }))
      }
    })
    for (const { x, y, lean } of posts) {
      const post = [{ x: x - 1.1 * small, y }, { x: x - 1 * small + lean, y: y - 12 * small }, { x: x + lean, y: y - 12.8 * small }, { x: x + 1.1 * small + lean, y: y - 11.7 * small }, { x: x + 1.1 * small, y }]
      lines.push(makeLine([...post, post[0]], { layer: DARK, fill: true }), ...toneHatch([...post, post[0]], () => 0.6, { gap: 0.5 * small, layer: DARK, passes: [{ angle: 92, from: 0, to: 0.8 }] }))
    }

    // The old oak that has seen it all before
    const oak = { x: X(0.1), y: hill(X(0.1)) + 6 * small }
    lines.push(...oldTree(createRandom(seed * 31 + 5), oak.x, oak.y, 178 * small, { layer: DARK, lean: -0.05, forks: 9 }))

    // And a spaniel, watching the sun go down
    if (dog) {
      const x = X(0.315)
      lines.push(...sittingDog(x, hill(x) + 3 * small, 27 * small, { layer: DARK }))
    }
    for (let i = 0; i < 760; i += 1) {
      const x = X(random())
      const y = hill(x) + random() ** 0.7 * (bottom - hill(x))
      const near = (y - hill(x)) / (bottom - hill(x))
      lines.push(...grass(random, x, Math.min(y, bottom), (4 + near * 13) * small * (0.6 + random() * 0.7), { layer: DARK, seed: random() < 0.5 ? GOLD : DARK }))
    }

    // Queen Anne's lace, close enough to touch
    const heads = Array.from({ length: 19 }, () => ({ x: X(0.02 + random() * 0.96), y: bottom + 6 * small, height: (24 + random() * 26) * small })).sort((a, b) => b.height - a.height)
    for (const { x, y, height: stem } of heads) lines.push(...laceFlower(random, x, y, stem, { layer: DARK, seed: GOLD }))

    // 5. Trim to the picture. Filled shapes hide things first, and are cut afterwards
    const picture = lines.flatMap((line) => {
      const strokes = line.stroke ? clipToRect([line], margin, margin, width, tall) : []
      return line.fill ? [{ ...line, stroke: false }, ...strokes] : strokes
    })
    return [...picture, rect(margin, margin, width, tall, { layer: DARK }), rect(margin - 1.8, margin - 1.8, width + 3.6, tall + 3.6, { layer: DARK })]
  }
}
`,un={title:"Compositions/Evening ridges",parameters:{designSource:rn,docs:{description:{component:`A farm valley in Berks County at dusk, drawn like an engraving, with a spaniel watching the sun go down. Four pens on A3.\r

**What to look for**\r

- The sky is one set of rings around the sun. They change from gold to rose to blue as they spread\r
- Geese fly south, the first stars are out, and there is smoke from the farmhouse chimney\r
- The barn has a hex star. The fields are ploughed in strips along the hills, as they are there\r
- Queen Anne's lace and seed heads stand in the grass at the front\r

**What it uses**\r

- *Contours* of a noise field for the sky and clouds\r
- *Hatching* that follows a tone, so ridges have a lit side and a dark side\r
- *Overlapping*, from the furthest ridge to the nearest blade of grass\r

**Plotting:** ochre, red, blue, then indigo, about two and a half hours. The frame is on the last pen, so it covers any small error at the edges.`}}},...qs(an,{penTable:!0})},rs={},ls={args:{sunSize:42,height:18,seed:21}},is={args:{ranges:8,height:42,seed:5}},cs={args:{dog:!1,seed:14}};var ks,bs,Ls,vs,Rs;rs.parameters={...rs.parameters,docs:{...(ks=rs.parameters)==null?void 0:ks.docs,source:{originalSource:"{}",...(Ls=(bs=rs.parameters)==null?void 0:bs.docs)==null?void 0:Ls.source},description:{story:"The settings as designed.",...(Rs=(vs=rs.parameters)==null?void 0:vs.docs)==null?void 0:Rs.description}}};var Ds,As,Os,Ks,Ts;ls.parameters={...ls.parameters,docs:{...(Ds=ls.parameters)==null?void 0:Ds.docs,source:{originalSource:`{
  args: {
    sunSize: 42,
    height: 18,
    seed: 21
  }
}`,...(Os=(As=ls.parameters)==null?void 0:As.docs)==null?void 0:Os.source},description:{story:"A larger sun, over lower hills.",...(Ts=(Ks=ls.parameters)==null?void 0:Ks.docs)==null?void 0:Ts.description}}};var Ss,Is,Hs,Es,Gs;is.parameters={...is.parameters,docs:{...(Ss=is.parameters)==null?void 0:Ss.docs,source:{originalSource:`{
  args: {
    ranges: 8,
    height: 42,
    seed: 5
  }
}`,...(Hs=(Is=is.parameters)==null?void 0:Is.docs)==null?void 0:Hs.source},description:{story:"More ridges, one behind another.",...(Gs=(Es=is.parameters)==null?void 0:Es.docs)==null?void 0:Gs.description}}};var js,Xs,Ys,zs,Cs;cs.parameters={...cs.parameters,docs:{...(js=cs.parameters)==null?void 0:js.docs,source:{originalSource:`{
  args: {
    dog: false,
    seed: 14
  }
}`,...(Ys=(Xs=cs.parameters)==null?void 0:Xs.docs)==null?void 0:Ys.source},description:{story:"The valley with nobody there to see it.",...(Cs=(zs=cs.parameters)==null?void 0:zs.docs)==null?void 0:Cs.description}}};const fn=["Default","LowSun","ManyRanges","Alone"];export{cs as Alone,rs as Default,ls as LowSun,is as ManyRanges,fn as __namedExportsOrder,un as default};
