(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const layer=document.getElementById('stars'),cv=document.createElement('canvas'),x=cv.getContext('2d');
layer.innerHTML='';layer.appendChild(cv);
let w,h,stars=[],shot=null,mx=-999,my=-999;
function size(){
 const r=devicePixelRatio||1;w=innerWidth;h=innerHeight;
 cv.width=w*r;cv.height=h*r;cv.style.width=w+'px';cv.style.height=h+'px';x.setTransform(r,0,0,r,0,0);
 stars=Array.from({length:w<700?60:140},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,vx:(Math.random()-.5)*.35,vy:-Math.random()*.3-.05,p:Math.random()*6,c:Math.random()<.2?'#f6d98b':Math.random()<.2?'#67e8f9':'#fff'}));
}
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
addEventListener('pointerdown',e=>{for(let i=0;i<10;i++){const s=document.createElement('b');s.className='spark';s.textContent='✦';s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(i*.63)*50}px;--y:${Math.sin(i*.63)*50}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),700)}});
function draw(t){
 x.clearRect(0,0,w,h);
 for(const s of stars){
  s.x=(s.x+s.vx+w)%w;s.y=(s.y+s.vy+h)%h;
  x.globalAlpha=.55+.45*Math.sin(t/600+s.p);x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill();
  const d=Math.hypot(s.x-mx,s.y-my);
  if(d<150){x.globalAlpha=1-d/150;x.strokeStyle='#e6c67a';x.beginPath();x.moveTo(s.x,s.y);x.lineTo(mx,my);x.stroke()}
 }
 if(!shot&&Math.random()<.008)shot={x:Math.random()*w,y:Math.random()*h*.4,l:1};
 if(shot){x.globalAlpha=shot.l;x.strokeStyle='#cffafe';x.lineWidth=2;x.beginPath();x.moveTo(shot.x,shot.y);x.lineTo(shot.x-90,shot.y-40);x.stroke();x.lineWidth=1;shot.x+=11;shot.y+=5;shot.l-=.018;if(shot.l<=0)shot=null}
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

// Cards tilt and light up under the cursor
let last;
const reset=()=>{if(last){last.style.transform='';last=null}};
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return;
 const c=e.target.closest('.card');if(c!==last)reset();if(!c)return;
 const b=c.getBoundingClientRect(),px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height;
 c.style.transform=`perspective(800px) rotateX(${(.5-py)*7}deg) rotateY(${(px-.5)*7}deg) translateY(-5px)`;
 c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%');last=c;
});

// Rotating title in the hero
const h1=document.querySelector('#home h1'),el=document.createElement('p');
el.className='text-xl text-cyan-200 min-h-[2rem] mb-2';el.setAttribute('aria-hidden','true');h1.after(el);
const words=['I build web projects.','I explore networking.','I tinker with IoT.','I keep learning.'];
let n=0,i=0,dir=1;
(function type(){
 const s=words[n];i+=dir;el.textContent=s.slice(0,i)+'▏';
 let wait=dir>0?70:35;
 if(i===s.length){dir=-1;wait=1600}else if(i===0){dir=1;n=(n+1)%words.length}
 setTimeout(type,wait);
})();

// Scroll progress bar
const bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);
addEventListener('scroll',()=>bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%',{passive:true});
})();
// Typed name in the hero
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const el=document.querySelector('#home h1');
const names=['Kaiser','Ulysses','Reziak'];
let n=0,i=0,d=1;
(function t(){
  const s=names[n];
  i+=d;
  el.textContent=s.slice(0,i)+'▏';
  let wait=d>0?160:80;
  if(i===s.length){d=-1;wait=2000}
  else if(i===0){d=1;wait=400;n=(n+1)%names.length}
  setTimeout(t,wait);
})();
})();
