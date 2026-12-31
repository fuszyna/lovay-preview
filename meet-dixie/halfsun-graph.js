/* created 2026-12-30, author claude. Halfsun-tudásháló: a csomópontok és élek a dixie-demo vault valódi jegyzeteiből jönnek. */
(()=>{'use strict';
const G={"nodes":[["Halfsun","halfsun",1],["Audience","audience",1],["Voice","voice",1],["Look","look",1],["Product","product",1],["Campaigns","campaigns",1],["Seasons","seasons",1],["Formats","formats",1],["Learnings","learnings",1],["Instagram","formats",0],["Poster","formats",0],["Feed post","formats",0],["Facebook","formats",0],["Carousel","formats",0],["Story","formats",0],["Reel","formats",0],["13 July: Spot the sun","campaigns",0],["15 July: A slice of sunshine, to go","campaigns",0],["1 July: Open a little sunshine","campaigns",0],["22 July: Rooftop o'clock","campaigns",0],["A Slice of Sunshine","campaigns",0],["29 July: One last slice of July","campaigns",0],["6 July: One sun, two fruits","campaigns",0],["8 July: It's Thursday. Make a plan","campaigns",0],["27 July: Golden hour, canned","campaigns",0],["330 ml","product",0],["Fridge door","product",0],["Orange","product",0],["Serving moments","product",0],["Shelf display","product",0],["Passion fruit","product",0],["The can","product",0],["How to pour","product",0],["Four-pack","product",0],["Sparkling","product",0],["Short sentences","voice",0],["Lines","voice",0],["Hashtags","voice",0],["Replies to comments","voice",0],["Captions that worked","voice",0],["Never sugary","voice",0],["Open a little sunshine","voice",0],["Words we use","voice",0],["Summer just got juicier","voice",0],["Emoji rule","voice",0],["Words we avoid","voice",0],["One joke per post","voice",0],["Taste the brighter side","voice",0],["Spring","seasons",0],["Summer","seasons",0],["Autumn","seasons",0],["Winter","seasons",0],["Late summer","seasons",0],["The first warm day","seasons",0],["Long weekends","seasons",0],["Sunny side of the street","campaigns",0],["First Light","campaigns",0],["Four friends, four cans","campaigns",0],["Posts worth saving","campaigns",0],["Meet the can","campaigns",0],["Good morning, half of you","campaigns",0],["Playlist first","campaigns",0],["First terrace of the year","campaigns",0],["Balcony, population two","campaigns",0],["Six o'clock sun","campaigns",0],["Ice, ice, maybe","campaigns",0],["Window seat","campaigns",0],["Last day of May","campaigns",0],["Lunch outside","campaigns",0],["Park people","audience",0],["Commuters","audience",0],["Why they save","audience",0],["Why they share","audience",0],["Weekend cyclists","audience",0],["City summer","audience",0],["Playlist moments","audience",0],["When they scroll","audience",0],["Festival friends","audience",0],["Thursday planners","audience",0],["Rooftop hosts","audience",0],["Questions they ask","audience",0],["Photo angles","look",0],["Sky blue","look",0],["Coral wall","look",0],["Cream","look",0],["Red-orange","look",0],["Logo on the can","look",0],["The half orange sun","look",0],["What we do not show","look",0],["Type rules","look",0],["Yellow","look",0],["Water drops","look",0],["Long shadows","look",0],["Noon light","look",0]],"edges":[[20,17],[20,5],[20,83],[20,24],[20,87],[20,23],[20,21],[20,22],[20,18],[20,19],[20,16],[20,49],[17,5],[17,25],[17,31],[1,74],[1,70],[1,77],[1,0],[1,69],[1,75],[1,80],[1,79],[1,78],[1,73],[1,76],[1,71],[1,72],[50,87],[50,52],[50,6],[50,51],[5,56],[5,60],[5,66],[5,62],[5,63],[5,55],[5,64],[5,59],[5,65],[5,57],[5,68],[5,61],[5,67],[5,24],[5,0],[5,23],[5,8],[5,21],[5,22],[5,18],[5,19],[5,58],[5,16],[25,4],[25,31],[39,56],[39,46],[39,58],[39,35],[39,2],[13,11],[13,7],[13,9],[74,79],[74,49],[84,3],[84,89],[85,3],[85,31],[82,3],[82,49],[90,3],[90,31],[70,66],[70,26],[70,10],[83,92],[83,3],[44,87],[44,2],[12,11],[12,7],[11,7],[11,9],[11,81],[77,16],[77,49],[56,60],[56,66],[56,62],[56,63],[56,55],[56,64],[56,59],[56,65],[56,57],[56,68],[56,61],[56,67],[56,87],[56,8],[56,48],[60,87],[62,53],[63,48],[55,92],[64,71],[59,31],[65,32],[57,33],[68,48],[61,75],[67,54],[53,6],[53,48],[53,78],[7,0],[7,9],[7,10],[7,15],[7,14],[33,69],[33,4],[26,24],[26,21],[26,4],[24,52],[24,92],[87,3],[87,27],[87,31],[0,8],[0,3],[0,4],[0,6],[0,2],[93,92],[93,3],[37,9],[37,2],[32,4],[32,28],[9,15],[9,14],[9,76],[23,75],[23,78],[52,92],[52,6],[52,49],[8,58],[86,3],[86,29],[86,31],[92,3],[54,6],[54,48],[54,78],[54,73],[3,81],[3,89],[3,91],[3,88],[40,2],[40,88],[40,45],[46,2],[22,27],[22,30],[41,18],[41,36],[41,31],[41,2],[27,4],[27,47],[69,28],[69,48],[30,4],[30,47],[10,89],[4,80],[4,28],[4,29],[4,34],[4,31],[80,38],[15,34],[38,2],[79,19],[79,28],[58,71],[6,48],[6,49],[6,51],[35,2],[34,91],[48,51],[14,72],[49,43],[43,36],[43,2],[36,47],[36,2],[36,42],[47,2],[78,76],[2,45],[2,42]]};
const HUB={halfsun:0,audience:1,voice:2,look:3,product:4,campaigns:5,seasons:6,formats:7,learnings:8},TAU=Math.PI*2;
const wideA=[[.49,.45],[.13,.2],[.745,.2],[.1,.7],[.76,.62],[.43,.84],[.4,.13],[.59,.14],[.6,.66]];
const tallA=[[.52,.42],[.1,.075],[.42,.215],[.1,.6],[.42,.735],[.1,.885],[.86,.09],[.1,.33],[.86,.52]];
const learnA=[[.5,.58],[.17,.45],[.83,.42],[.17,.8],[.83,.76],[.5,.86],[.32,.33],[.68,.32],[.13,.13]];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),ease=t=>1-Math.pow(1-clamp(t,0,1),3);
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function sprite(stops,size=128){const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d'),g=x.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);for(const [o,col] of stops)g.addColorStop(o,col);x.fillStyle=g;x.fillRect(0,0,size,size);return c}
const glowGold=sprite([[0,'rgba(255,226,160,.95)'],[.18,'rgba(232,195,131,.42)'],[.5,'rgba(232,195,131,.1)'],[1,'rgba(232,195,131,0)']]);
const glowJade=sprite([[0,'rgba(140,240,195,.9)'],[.18,'rgba(63,169,127,.42)'],[.5,'rgba(63,169,127,.1)'],[1,'rgba(63,169,127,0)']]);
const shade=sprite([[0,'rgba(1,36,29,.86)'],[.45,'rgba(1,36,29,.72)'],[.75,'rgba(1,36,29,.28)'],[1,'rgba(1,36,29,0)']]);
const pearl=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(46,40,4,64,64,62);g.addColorStop(0,'#FFFAEC');g.addColorStop(.28,'#F8DFAE');g.addColorStop(.68,'#DDB26C');g.addColorStop(1,'#8F6228');x.fillStyle=g;x.beginPath();x.arc(64,64,62,0,TAU);x.fill();return c})();
const logo=new Image();logo.src='img/halfsun_logo.jpg';

function graph(el){
const learning=el.dataset.graph==='learning',canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),tip=document.createElement('div'),labels=[...el.querySelectorAll('[data-hub]')];
canvas.setAttribute('aria-hidden','true');tip.className='graph-tip';tip.hidden=true;el.prepend(canvas);el.append(tip);el.classList.add('on');
let W=0,H=0,small=false,nodes=[],by=[],edges=[],dust=[],rects=[],seen=false,inView=false,born=0,raf=0,last=0,hot=-1,pulse=null,nextPulse=0;
const near=new Map();
function layout(){
 const r=el.getBoundingClientRect();if(!r.width)return;W=el.clientWidth;H=el.clientHeight;small=W<560;
 const d=Math.min(devicePixelRatio||1,2);canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 const A=learning?learnA:small?tallA:wideA,rand=rng(learning?77:11),cap=learning?10:small?11:99,count={},total={};
 for(const n of G.nodes)if(!n[2])total[n[1]]=Math.min(cap,(total[n[1]]||0)+1);
 const cr=learning?25:small?27:38;nodes=[];by=[];
 G.nodes.forEach((n,i)=>{const h=HUB[n[1]],ax=A[h][0]*W,ay=A[h][1]*H;let x=ax,y=ay,rad;
  if(n[2]){rad=i===0?cr:i===8?(learning?15:6):i>5?(small?4.5:6):(learning?6.5:small?8:10.5)}
  else{const k=count[n[1]]=(count[n[1]]||0)+1;if(k>cap)return;const a=k*2.39996+h*1.3,q=Math.sqrt((k+.35)/(total[n[1]]+.35)),R=(small||learning?Math.min(W*.25,105):Math.min(W*.125,H*.235))*(.62+.5*Math.min(1,total[n[1]]/14));x=ax+Math.cos(a)*q*R*1.25;y=ay+Math.sin(a)*q*R;rad=1.7+rand()*2.3}
  const o={i,t:n[0],h,hub:!!n[2],x,y,r:rad,jade:!n[2]&&rand()<.34,a:.6+rand()*.4,p:rand()*TAU,q:rand()*TAU,w:TAU/(8+rand()*8),amp:n[2]?(i===0?1.5:2.2):2.5+rand()*2.5};by[i]=o;nodes.push(o)});
 /* feliratok helye: a gyöngy mellett jobbra, vagy a névnél alatta */
 rects=labels.map(l=>{const n=by[+l.dataset.hub],below='below' in l.dataset;l.style.maxWidth=below?'':Math.min(small?W-n.x-n.r-26:225,W-n.x-n.r-26)+'px';const w=l.offsetWidth,h=l.offsetHeight,first=l.firstElementChild.offsetHeight;const dx=below?-w/2:n.r+12,dy=below?n.r+5:-first/2;return{l,n,dx,dy,w,h}});
 const pad=14,mind=small||learning?17:27;
 for(let s=0;s<140;s++){
  for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r+mind-6;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const q=Math.hypot(dx,dy)||.1;if(q>=m)continue;const f=(m-q)/q*.5;dx*=f;dy*=f;if(a.hub&&b.hub)continue;if(a.hub){b.x+=dx*2;b.y+=dy*2}else if(b.hub){a.x-=dx*2;a.y-=dy*2}else{a.x-=dx;a.y-=dy;b.x+=dx;b.y+=dy}}
  for(const n of nodes){if(n.hub)continue;n.x=clamp(n.x,pad,W-pad);n.y=clamp(n.y,pad,H-pad);
   for(const k of rects){const x0=k.n.x+k.dx-9,x1=k.n.x+k.dx+k.w+9,y0=k.n.y+k.dy-9,y1=k.n.y+k.dy+k.h+9;if(n.x>x0&&n.x<x1&&n.y>y0&&n.y<y1){const o=[[n.x-x0,-1,0],[x1-n.x,1,0],[n.y-y0,0,-1],[y1-n.y,0,1]].filter(c=>c[1]?(c[1]<0?x0>pad:x1<W-pad):(c[2]<0?y0>pad:y1<H-pad)).sort((a,b)=>a[0]-b[0])[0];if(o){n.x+=o[1]*(o[0]+1);n.y+=o[2]*(o[0]+1)}}}}}
 edges=G.edges.filter(e=>by[e[0]]&&by[e[1]]).map(([a,b])=>({a:by[a],b:by[b],core:a===0||b===0,own:by[a].h===by[b].h,fire:learning&&(a===8||b===8)}));
 if(learning)for(const k of [0,1,2,3,5])if(!edges.some(e=>e.fire&&(e.a.i===k||e.b.i===k)))edges.push({a:by[8],b:by[k],fire:true});
 near.clear();for(const e of edges){for(const [p,q] of [[e.a.i,e.b.i],[e.b.i,e.a.i]]){if(!near.has(p))near.set(p,new Set());near.get(p).add(q)}}
 const cx=by[0].x,cy=by[0].y,far=Math.max(...nodes.map(n=>Math.hypot(n.x-cx,n.y-cy)));for(const n of nodes)n.d=Math.hypot(n.x-cx,n.y-cy)/far;
 dust=Array.from({length:small?22:38},()=>({x:rand()*W,y:rand()*H,s:14+rand()*46,a:.05+rand()*.13,j:rand()<.4,p:rand()*TAU}));
 hot=-1;tip.hidden=true;if(!raf)draw(performance.now(),true)}
function draw(now,still){
 const t=now/1000,age=reduced.matches?99:seen?(now-born)/1000:0,done=age>1.5,fire=learning?ease((age-2)/.7):1;
 ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
 for(const d of dust){ctx.globalAlpha=d.a*(reduced.matches?1:.7+.3*Math.sin(t*.4+d.p))*Math.min(1,age);ctx.drawImage(d.j?glowJade:glowGold,d.x-d.s/2,d.y-d.s/2,d.s,d.s)}
 ctx.globalCompositeOperation='source-over';
 const mv=reduced.matches?0:1,dim=learning?.62:1;
 for(const n of nodes){n.X=n.x+mv*n.amp*Math.sin(t*n.w+n.p);n.Y=n.y+mv*n.amp*Math.cos(t*n.w*.83+n.q);n.s=ease((age-n.d*.95)/.5);if(learning&&n.i===8)n.s=fire;n.k=(learning&&n.i===8)||hot<0||hot===n.i||near.get(hot)?.has(n.i)?1:.25}
 for(const e of edges){if(e.fire)continue;const on=hot<0?0:(e.a.i===hot||e.b.i===hot)?1:-1,v=Math.min(e.a.s,e.b.s);if(!v)continue;ctx.globalAlpha=v*(on>0?.95:on<0?.07:(e.core?.7:e.own?.46:.15)*dim);ctx.strokeStyle=e.a.jade&&!e.b.hub||e.b.jade&&!e.a.hub?'#57BF96':'#E8C383';ctx.lineWidth=on>0||e.core?1.1:.75;ctx.beginPath();ctx.moveTo(e.a.X,e.a.Y);ctx.lineTo(e.b.X,e.b.Y);ctx.stroke()}
 if(learning&&fire>0){const L=by[8];for(const e of edges){if(!e.fire)continue;const o=e.a===L?e.b:e.a,p=ease((age-2.4)/.9);if(p<=0)continue;ctx.globalAlpha=.8;ctx.strokeStyle='#F6D592';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(L.X,L.Y);ctx.lineTo(L.X+(o.X-L.X)*p,L.Y+(o.Y-L.Y)*p);ctx.stroke()}}
 /* sötétítés a feliratok mögött */
 for(const k of rects){const big=k.n.i===8,v=big?fire:clamp((age-1.1)/.5,0,1);if(!v)continue;ctx.globalAlpha=v*(('below' in k.l.dataset)?.75:1);const mx=k.w*.2+10,my=k.h*.38+8;ctx.drawImage(shade,k.n.X+k.dx-mx,k.n.Y+k.dy-my,k.w+mx*2,k.h+my*2)}
 if(pulse&&!reduced.matches){const p=(now-pulse.t)/1500;if(p>=1)pulse=null;else{const seg=p<.5?[pulse.a,pulse.b,p*2]:[pulse.b,by[0],p*2-1],q=seg[2],x=seg[0].X+(seg[1].X-seg[0].X)*q,y=seg[0].Y+(seg[1].Y-seg[0].Y)*q;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.sin(p*Math.PI);ctx.drawImage(glowGold,x-13,y-13,26,26);ctx.globalCompositeOperation='source-over'}}
 for(const n of nodes){if(!n.s||n.i===0)continue;const big=learning&&n.i===8,r=n.r*n.s,g=big?r*10:n.hub?r*9:r*10.5;
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=n.k*(big?1:n.hub?dim:.85*n.a*dim);ctx.drawImage(n.jade?glowJade:glowGold,n.X-g/2,n.Y-g/2,g,g);ctx.globalCompositeOperation='source-over';
  ctx.globalAlpha=n.k*(big?1:n.hub?Math.min(1,dim+.2):n.a*dim);if(n.hub)ctx.drawImage(pearl,n.X-r,n.Y-r,r*2,r*2);else{ctx.fillStyle=n.jade?'#5CC79C':'#F0D09A';ctx.beginPath();ctx.arc(n.X,n.Y,r,0,TAU);ctx.fill()}
  if(big&&!reduced.matches&&age>2.2){const c=((age-2.2)%5)/1.8;if(c<1){ctx.globalAlpha=(1-c)*.7;ctx.strokeStyle='#F6D592';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(n.X,n.Y,n.r+c*62,0,TAU);ctx.stroke()}}}
 const c=by[0],r=c.r*c.s;if(r>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.75*(learning?.6:1);ctx.drawImage(glowGold,c.X-r*2.3,c.Y-r*2.3,r*4.6,r*4.6);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.save();ctx.beginPath();ctx.arc(c.X,c.Y,r,0,TAU);ctx.fillStyle='#fff';ctx.fill();ctx.clip();if(logo.complete&&logo.naturalWidth)ctx.drawImage(logo,c.X-r,c.Y-r,r*2,r*2);ctx.restore();ctx.strokeStyle='#E8C383';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(c.X,c.Y,r+1,0,TAU);ctx.stroke()}
 ctx.globalAlpha=1;
 for(const k of rects){const big=k.n.i===8;k.l.style.transform=`translate(${(k.n.X+k.dx).toFixed(2)}px,${(k.n.Y+k.dy).toFixed(2)}px)`;const o=big?clamp((age-2.7)/.7,0,1):clamp((age-1.2)/.6,0,1);k.l.style.opacity=o*(hot<0||k.n.k===1||big?1:.35)}
 if(hot>=0&&by[hot]){const n=by[hot],w=tip.offsetWidth;tip.style.transform=`translate(${clamp(n.X-w/2,8,W-w-8)}px,${n.Y>52?n.Y-n.r-42:n.Y+n.r+12}px)`}
 if(!still&&done&&!pulse&&now>nextPulse){const s=nodes.filter(n=>!n.hub);const a=s[Math.random()*s.length|0];pulse={a,b:by[a.h],t:now};nextPulse=now+2600}}
function loop(now){raf=0;if(!inView||document.hidden||reduced.matches)return;if(now-last>31){last=now;draw(now)}raf=requestAnimationFrame(loop)}
function start(){if(reduced.matches){cancelAnimationFrame(raf);raf=0;draw(performance.now(),true)}else if(!raf&&inView&&!document.hidden)raf=requestAnimationFrame(loop)}
function pick(x,y,max){let b=-1,m=max;for(const n of nodes){const d=Math.max(0,Math.hypot(n.X-x,n.Y-y)-(n.i?0:n.r));if(d<m&&n.s){m=d;b=n.i}}if(b!==hot){hot=b;tip.hidden=b<=0||rects.some(k=>k.n.i===b);if(b>=0)tip.textContent=by[b].t;if(!raf)draw(performance.now(),true)}}
const at=(e,m)=>{const r=canvas.getBoundingClientRect();pick(e.clientX-r.left,e.clientY-r.top,m)};
el.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')at(e,22)});el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')pick(-999,-999,1)});
el.addEventListener('click',e=>at(e,28));document.addEventListener('click',e=>{if(!el.contains(e.target))pick(-999,-999,1)});
new IntersectionObserver(es=>{for(const e of es){inView=e.isIntersecting;if(e.intersectionRatio>=.3&&!seen){seen=true;born=performance.now()}if(inView)start()}},{threshold:[0,.3]}).observe(el);
document.addEventListener('visibilitychange',start);reduced.addEventListener('change',start);logo.addEventListener('load',()=>{if(!raf&&by[0])draw(performance.now(),true)});
new ResizeObserver(layout).observe(el);if(document.fonts)document.fonts.ready.then(layout)}
document.querySelectorAll('[data-graph]').forEach(graph);
/* 03: a két jelzés egymás után érkezik */
const sig=document.querySelector('.signals');if(sig&&!reduced.matches){sig.classList.add('wait');new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){sig.classList.remove('wait');o.disconnect()}},{threshold:.35}).observe(sig)}
})();
