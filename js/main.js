const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

// EDIT: fill in your two ITS certificates. Put images in Images/.
const certs=[
 {title:'HTML & CSS',org:'Certiport',date:'5/18/2026',img:'Images/html&css.png'},
 {title:'DATABASES',org:'Certiport',date:'5/22/2026',img:'Images/database.png'},
 {title:'Introduction to Python',img:'Images/python.png'},  
 {title:'SQL Intermediate',img:'Images/sql.png'},
 {title:'C# Intermediate',img:'Images/csharp.png'}
];
// Add github:'url', demo:'url' or img:'path' when you have them.
const projects=[
 {img:'Images/anime.jpg',demo:'https://animeblog-cyc8.onrender.com/',t:'Anime Chronicle CMS',c:'Web Development',s:'Academic project',d:'Content management system for organizing anime-related content through a web interface.',k:'Laravel, PHP, Tailwind CSS, MySQL'},
 {img:'Images/iot.jpg',t:'Temperature-Controlled Roof Sprinkler System with Web-Based Monitoring',c:'IoT',s:'Academic project',d:'Uses an ESP32, temperature sensors, soil moisture monitoring, a servo-controlled roof and a water pump to automate a roof sprinkler based on environmental conditions.',k:'ESP32, Arduino IDE, C++, DHT22, DS18B20, Servo Motor, Soil Moisture Sensor'},
 {t:'NCGC Panabo LAN Performance Case Study',c:'Networking',s:'Academic project',d:'Analyzes an existing LAN and proposes an extended star topology design, with network planning, device configuration and Packet Tracer simulation.',img:'Images/networking.png',k:'Cisco Packet Tracer, Networking, LAN Design, IP Addressing, Network Topology'},
 {t:'PanTech POS System',c:'Desktop Applications',s:'Academic project',d:'Point-of-sale application for computer parts inventory and transactions, with separate administrator and employee roles.',k:'Python, PyQt6, MySQL, PyMySQL',img:'Images/pantech.png',github:'https://github.com/Reziakku/IT5-FINAL-PROJECT-PanTech-POS---COMPUTER-PARTS-'},
 {t:'Academic and Financial Risk Profiling Using Fuzzy C-Means Clustering',c:'Research',s:'Research project',d:'Explores clustering to identify patterns associated with academic and financial challenges among higher education students.',img:'Images/research.png',k:'Fuzzy C-Means, Unsupervised Machine Learning, Data Analysis'}
];

const pic=(src,alt)=>`<div class="aspect-video mb-4 rounded-lg bg-indigo-950 grid place-items-center overflow-hidden text-sm text-slate-400"><span class="col-start-1 row-start-1 p-3 text-center">✧ ${src?'Missing: '+src:'Screenshot coming soon'}</span>${src?`<img class="col-start-1 row-start-1 w-full h-full object-contain bg-indigo-950" src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()">`:''}</div>`;
const tags=k=>k.split(', ').map(x=>`<span class="tag">${x}</span>`).join('');
const meta=c=>c.org?`<p class="text-sm text-slate-300">${c.org}${c.date?'<br>Earned: '+c.date:''}${c.id?'<br>Credential ID: '+c.id:''}</p>`:'<p class="text-sm text-slate-300">Additional certification</p>';

const face=c=>`<div class="frame"><div class="inner"><span class="seal">✦</span><b>${c.title}</b><small>Image not added yet</small></div><img src="${c.img}" alt="${c.title} certificate" loading="lazy" onerror="this.remove()"></div>`;
$('#certs').innerHTML=certs.map((c,i)=>`<article class="card cert"><button class="peek" data-c="${i}" aria-label="View ${c.title} certificate">${face(c)}</button><span class="ribbon">${c.org?'IT Specialist · '+c.org:'Additional certificate'}</span><h3 class="text-2xl font-bold my-2">${c.title}</h3>${c.org?meta(c):''}<button class="btn gold mt-4" data-c="${i}">View Certificate</button></article>`).join('');
$('#grid').innerHTML=projects.map((p,i)=>{const u=p.demo||p.github;return `<article class="card flex flex-col" ${i>2?'hidden':''}>${pic(p.img,p.t+' screenshot')}<p class="text-sm text-cyan-200">${p.s}</p><h3 class="text-2xl font-bold leading-tight my-2">${p.t}</h3><div class="mb-3">${tags(p.k)}</div>${u?`<a class="btn mt-auto text-center" href="${u}" target="_blank" rel="noopener">View Details</a>`:`<button class="btn mt-auto" data-p="${i}">View Details</button>`}</article>`}).join('');
$('#all').onclick=e=>{const o=e.target.getAttribute('aria-expanded')!=='true';e.target.setAttribute('aria-expanded',o);e.target.textContent=o?'Show fewer':'View all projects';$$('#grid article').forEach((a,i)=>a.hidden=!o&&i>2)};

const menu=$('#menu'),toggle=$('#toggle');
const setMenu=o=>{menu.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o);toggle.textContent=o?'✕':'☰'};
toggle.onclick=()=>setMenu(!menu.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);toggle.focus()}});

const modal=$('#modal'),show=h=>{$('#body').innerHTML=h;modal.showModal()};
addEventListener('click',e=>{
 if(!e.target.closest('#toggle')&&(!e.target.closest('#menu')||e.target.closest('a')))setMenu(false);
 if(e.target===modal)modal.close();
 const b=e.target.closest('button');if(!b)return;
 const {c,p}=b.dataset;
 if(c){const x=certs[c];show(`<h3 id="mt" class="text-3xl font-bold my-3 text-center">${x.title}</h3>${face(x)}${x.org?meta(x):''}`)}
 if(p){const x=projects[p];
  show(`<h3 id="mt" class="text-3xl font-bold my-3">${x.t}</h3>${pic(x.img,x.t+' screenshot')}<p class="text-cyan-200">${x.s}</p><p class="my-3">${x.d}</p>${tags(x.k)}<p class="mt-3 text-slate-400">Project link coming soon.</p>`)}
});

function onScroll(){
 let id='home';$$('main section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)id=s.id});
 if(innerHeight+scrollY>=document.body.scrollHeight-2)id='contact';
 $$('.nl').forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
 $('#top').hidden=scrollY<600;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
$$('.rv').forEach(n=>io.observe(n));

$('#stars').innerHTML=Array.from({length:60},()=>`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s"></i>`).join('');

$('#form').onsubmit=e=>{
 e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 if(Object.values(d).some(v=>!v.trim())){$('#note').textContent='Fill in every field before sending.';return}
 location.href=`mailto:kaiseralzate10@email.com?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+'\n\nFrom: '+d.name+' ('+d.email+')')}`;
 $('#note').textContent='Your email app should open. The message is not sent until you press send there.';
};
