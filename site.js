document.querySelectorAll('.lite').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';f.title='LAST LIGHT trailer';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;const d=document.createElement('div');d.className='video';d.appendChild(f);b.replaceWith(d)}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.sec-head,.card,.gallery figure,.about>*,.stats>*,.worlds>*,.strip .wrap>div,.video').forEach(el=>{el.classList.add('rv');io.observe(el)});
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);lb.onclick=()=>lb.classList.remove('on');
document.querySelectorAll('.gallery img').forEach(i=>{i.style.cursor='zoom-in';i.onclick=()=>{lb.firstChild.src=i.src;lb.classList.add('on')}});
addEventListener('scroll',()=>document.querySelector('.nav').classList.toggle('solid',scrollY>40),{passive:true});
document.querySelectorAll('.guards').forEach(g=>{const sl=[...g.querySelectorAll('.gs')],th=[...g.querySelectorAll('.gt')];let i=0,t;
const go=n=>{i=(n+sl.length)%sl.length;sl.forEach((x,k)=>x.classList.toggle('on',k==i));th.forEach((x,k)=>x.classList.toggle('on',k==i))};
const auto=()=>{clearInterval(t);t=setInterval(()=>go(i+1),6000)};
g.querySelector('.prev').onclick=()=>{go(i-1);auto()};g.querySelector('.next').onclick=()=>{go(i+1);auto()};
th.forEach((b,k)=>b.onclick=()=>{go(k);auto()});auto();});
document.querySelectorAll('.gslides').forEach(s=>{let x0=null;s.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});s.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){s.closest('.guards').querySelector(dx<0?'.next':'.prev').click()}},{passive:true})});
document.querySelectorAll('.cd').forEach(c=>{const to=new Date(c.dataset.to).getTime(),b=c.querySelectorAll('b');const tick=()=>{let d=Math.max(0,to-Date.now())/1000;const v=[d/86400,d%86400/3600,d%3600/60,d%60].map(x=>String(Math.floor(x)).padStart(2,'0'));b.forEach((e,i)=>e.textContent=v[i]);if(d<=0){c.outerHTML='<small class="out">OUT NOW!</small>'}};tick();setInterval(tick,1000)});
document.querySelectorAll('.bgvid').forEach(v=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.remove()}});
document.querySelectorAll('canvas.snow').forEach(cv=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=cv.getContext('2d');let W,H,D=Math.min(devicePixelRatio||1,2),run=true,fl=[],st=[],sk=[];
const R=(a,b)=>a+Math.random()*(b-a);
function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);const n=Math.round(W*H/9000);fl=Array.from({length:Math.min(n,220)},()=>mk(true));st=Array.from({length:Math.round(W/28)},()=>({x:R(0,W),y:R(0,H*.42),r:R(.5,1.6),p:R(0,6.3),s:R(.6,2)}));sk=Array.from({length:Math.max(6,Math.round(W/110))},()=>mks(true))}
function mk(any){const z=R(.3,1);return{x:R(-50,W),y:any?R(0,H):-10,r:z*2.6,vy:z*R(.5,1.3),vx:R(-.15,.35)*z,w:R(0,6.3),z}}
function mks(any){return{x:any?R(-W*.2,W):R(-W*.4,-60),y:R(0,H*.85),l:R(40,110),v:R(2.5,5),a:R(.15,.45)}}
let t=0;function frame(){if(!run)return;t+=.016;ctx.clearRect(0,0,W,H);
for(const s of st){const a=.35+.45*Math.sin(t*s.s+s.p);ctx.globalAlpha=Math.max(0,a);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.3);ctx.fill();if(s.r>1.3&&a>.6){ctx.globalAlpha=a*.5;ctx.fillRect(s.x-5,s.y-.4,10,.8);ctx.fillRect(s.x-.4,s.y-5,.8,10)}}
ctx.lineCap='round';for(const k of sk){k.x+=k.v;k.y+=k.v*.06;if(k.x>W+120){Object.assign(k,mks(false))}const g=ctx.createLinearGradient(k.x-k.l,k.y-k.l*.06,k.x,k.y);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,'+k.a+')');ctx.globalAlpha=1;ctx.strokeStyle=g;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(k.x-k.l,k.y-k.l*.06);ctx.lineTo(k.x,k.y);ctx.stroke()}
ctx.fillStyle='#fff';for(const f of fl){f.w+=.02;f.x+=f.vx+Math.sin(f.w)*.3*f.z;f.y+=f.vy;if(f.y>H+10||f.x>W+20){Object.assign(f,mk(false))}ctx.globalAlpha=.35+.55*f.z;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.3);ctx.fill()}
ctx.globalAlpha=1;requestAnimationFrame(frame)}
size();addEventListener('resize',size);new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!run){run=true;requestAnimationFrame(frame)}else if(!v)run=false}).observe(cv);requestAnimationFrame(frame)});
