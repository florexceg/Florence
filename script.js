(()=>{
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#yr').textContent=new Date().getFullYear();

/* ---- Stars + sparks ---- */
const sc=$('#stars'),fc=$('#fx'),sx=sc.getContext('2d'),fx=fc.getContext('2d'),GC=['#8B7BFF','#38D9FF','#FFC76B','#FF7AD9','#fff'],parts=[];
let W,H,mx=0,my=0;
const stars=Array.from({length:220},()=>({x:Math.random(),y:Math.random(),z:Math.random()*.9+.1,p:Math.random()*6}));
const fit=()=>{W=innerWidth;H=innerHeight;sc.width=fc.width=W;sc.height=fc.height=H};addEventListener('resize',fit);fit();
addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5});
const spark=(x,y,n=16,c)=>{if(RM)return;for(let i=0,m=Math.ceil(n*.35);i<m;i++){const a=Math.random()*6.28,v=.4+Math.random()*1.8;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:c||GC[Math.random()*5|0]})}};
addEventListener('pointerdown',e=>spark(e.clientX,e.clientY));
(function loop(t){
 sx.clearRect(0,0,W,H);
 stars.forEach(s=>{const x=((s.x*W-mx*60*s.z)%W+W)%W,y=((s.y*H-my*60*s.z)%H+H)%H;sx.globalAlpha=.35+.65*Math.abs(Math.sin(t*.001*s.z+s.p));sx.fillStyle=s.z>.8?'#BFD4FF':'#fff';sx.fillRect(x,y,s.z*2,s.z*2)});
 fx.clearRect(0,0,W,H);fx.globalCompositeOperation='lighter';
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.x+=q.vx;q.y+=q.vy;if(!q.f){q.vy+=.08;q.vx*=.98}q.l-=q.f?.02:.03;if(q.l<=0){parts.splice(i,1);continue}
  fx.globalAlpha=Math.min(.75,q.l*.75);fx.fillStyle=q.c;fx.beginPath();fx.arc(q.x,q.y,1.6*Math.min(1,q.l)+.4,0,6.3);fx.fill()}
 requestAnimationFrame(loop)})(0);

/* ---- Projects ---- */
const state=(v,w,e)=>v>=e?['EMERGENCY','#FF4FA3']:v>=w?['WARNING','#8B7BFF']:['SAFE','#38D9FF'];
const P=[
{n:'SmartRoom',s:'IoT monitoring and security',t:'ESP32 prototype',d:'An ESP32 room monitor that combines environmental sensing, cloud messaging and a live web dashboard.',
 f:['MQ-2 smoke monitoring','IR intrusion detection','LDR light monitoring','Normal, Meeting and Vacation modes','Time-dependent automation','Remote mode control','Real-time MQTT telemetry','Visual and audible browser alerts','Sensor activity visualisation','Device connectivity monitoring'],
 k:['ESP32','MQTT','EMQX Cloud','HTML','CSS','JavaScript','MQTT.js'],g:'https://github.com/florexceg/SmartRoom'},
{n:'ZoneGuard',s:'BLE zone monitoring',t:'ESP32 prototype',d:'A multi-zone monitoring prototype that uses Bluetooth Low Energy and MQTT to report zone events and occupancy status.',
 f:['ESP32 monitoring nodes','BLE communication','MQTT event transmission','Node-RED event processing','SAFE, WARNING and EMERGENCY states'],
 k:['ESP32','BLE','MQTT','Node-RED'],g:'https://github.com/florexceg/ZoneGuard-Iot',
 demo:{h:'Try the rule-based classifier',c:[['Zone event level',0,100,10]],fn:v=>state(v[0],40,75)}},
{n:'Transformer Monitor',s:'Fire hazard detection',t:'Educational prototype',d:'An embedded prototype that looks for early signs of abnormal electrical and environmental conditions relevant to transformer safety.',
 f:['INA219 current monitoring','MQ-2 smoke detection','10K NTC temperature sensing','Multi-sensor data acquisition','Rule-based hazard identification','Low-voltage experimental load'],
 k:['ESP32','Embedded C','INA219','MQ-2','NTC','I2C'],g:'https://github.com/florexceg/Transformer-Monitoring-IoT',
 demo:{h:'Try a multi-sensor rule',c:[['Temperature',20,120,35,'°C'],['Smoke level',0,100,5,'%']],fn:v=>state(Math.max((v[0]-20)/1,v[1]),55,80)}},
{n:'Azure VM and NSG',s:'Cloud infrastructure',t:'Cloud project',d:'Deploying virtual machines on Microsoft Azure and controlling who can reach them with network security rules.',
 f:['Azure virtual machine deployment','Network Security Group configuration','Inbound and outbound traffic management','Cloud infrastructure management'],
 k:['Microsoft Azure','Virtual Machines','NSG','Cloud networking']},
{n:'Digital Nose',s:'Scent classification',t:'Planned',plan:1,d:'Electronic sensing plus machine learning to recognise and classify scent patterns. Under development.',
 f:['Air quality monitoring','Food aroma classification','Scent matching','Digital scent library','Data collection mode','ML-based classification','App-based interaction'],
 k:['ESP32','BME688','SGP41','ENS160','SHT45','Python','Machine learning']}];
const demoH=p=>p.demo?`<div class="demo"><h4>${p.demo.h} (illustrative)</h4>${p.demo.c.map((c,k)=>`<label>${c[0]}<span class="vv"></span></label><input type="range" min="${c[1]}" max="${c[2]}" value="${c[3]}" aria-label="${c[0]}">`).join('')}<span class="state"></span></div>`:'';
function render(p,root){
 root.innerHTML=`<span class="tag ${p.plan?'plan':''}">${p.t}</span><h3>${p.n}</h3><p>${p.d}</p><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><div class="chips">${p.k.map(x=>`<span>${x}</span>`).join('')}</div>`+(p.g?`<a class="link" href="${p.g}" target="_blank" rel="noopener">View on GitHub</a>`:'')+demoH(p);
 if(p.demo){const ins=[...root.querySelectorAll('input')],vv=root.querySelectorAll('.vv'),e=root.querySelector('.state');
  const up=()=>{const[s,c]=p.demo.fn(ins.map(x=>+x.value));ins.forEach((x,k)=>vv[k].textContent=x.value+(p.demo.c[k][4]||''));e.textContent=s;e.style.background=c;if(s==='EMERGENCY'){const r=e.getBoundingClientRect();spark(r.left+30,r.top+10,10,'#FF4FA3')}};
  ins.forEach(x=>x.oninput=up);up()}}
const tabs=$('#tabs'),panel=$('#panel');
P.forEach((p,i)=>{const b=document.createElement('button');b.className='tab';b.role='tab';b.innerHTML=`${p.n}<small>${p.s}</small>`;b.onclick=()=>{document.querySelectorAll('.tab').forEach((x,j)=>x.setAttribute('aria-selected',j===i));panel.style.animation='none';panel.offsetWidth;panel.style.animation='';render(p,panel)};tabs.append(b)});
tabs.firstChild.click();

/* ---- Orbit hero + draggable windows ---- */
const sp=$('#space'),core=$('#core');let z=10;const wins={};
const front=d=>d.style.zIndex=++z;
function openWin(key,title,fill,x,y){
 if(wins[key]){front(wins[key]);return}
 const d=document.createElement('div');d.className='win';d.innerHTML=`<div class="bar"><b></b><span>UPLINK · ${title}</span><button aria-label="Close ${title}">Close</button></div><div class="body"></div>`;
 sp.append(d);fill(d.querySelector('.body'));
 d.style.left=Math.max(8,Math.min(x,sp.clientWidth-d.offsetWidth-8))+'px';d.style.top=Math.max(8,Math.min(y,sp.clientHeight-d.offsetHeight-8))+'px';
 front(d);wins[key]=d;
 d.querySelector('button').onclick=e=>{e.stopPropagation();const r=d.getBoundingClientRect();spark(r.left+r.width/2,r.top+20,24);d.remove();delete wins[key]};
 const bar=d.querySelector('.bar');
 bar.onpointerdown=e=>{front(d);if(e.target.closest('button'))return;const r=d.getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top,s=sp.getBoundingClientRect();bar.setPointerCapture(e.pointerId);
  bar.onpointermove=m=>{d.style.left=Math.max(0,Math.min(m.clientX-s.left-ox,s.width-d.offsetWidth))+'px';d.style.top=Math.max(0,Math.min(m.clientY-s.top-oy,s.height-d.offsetHeight))+'px';spark(m.clientX,m.clientY,1,'#8B7BFF')};
  bar.onpointerup=()=>bar.onpointermove=null}}
const me=r=>{r.innerHTML=`<span class="tag">ECE undergrad · Chennai</span><h3>Florence Bridget George</h3><p>Hardware, software and intelligence.</p><dl class="facts"><div><dt>Studying</dt><dd>B.E. ECE, S.A. Engineering College</dd></div><div><dt>Graduating</dt><dd>2028 · CGPA 8.31</dd></div><div><dt>Open to</dt><dd>IoT, ML and data internships</dd></div></dl><a class="link" href="https://github.com/florexceg" target="_blank" rel="noopener">GitHub</a> · <a class="link" href="https://www.linkedin.com/in/florence-george-223737333/" target="_blank" rel="noopener">LinkedIn</a>`};
const PL=[[0,'MQ-2','#8B7BFF',.55,.4,.004],[1,'BLE','#38D9FF',.7,2.2,.003],[2,'NTC','#FFC76B',.85,4.1,.0026],[3,'NSG','#4C8DFF',1,5.4,.002],[4,'BME','#FF7AD9',.62,3.3,.0034]].map(([i,l,c,f,a,s])=>{
 const e=document.createElement('button');e.className='planet';e.style.setProperty('--c',c);e.innerHTML=`<svg viewBox="0 0 72 44" width="72" height="44" aria-hidden="true"><rect x="29" y="12" width="14" height="22" rx="3" fill="currentColor"/><rect x="2" y="14" width="23" height="18" fill="none" stroke="currentColor" stroke-width="2"/><rect x="47" y="14" width="23" height="18" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 14v18M18 14v18M55 14v18M62 14v18M25 23h4M43 23h4M36 12V5" stroke="currentColor" stroke-width="1.5"/><circle cx="36" cy="4" r="3" fill="currentColor"/></svg><span>${P[i].n}<em>${l}</em></span>`;e.setAttribute('aria-label',`Open ${P[i].n}`);sp.append(e);
 const o={i,e,f,a,s,x:0,y:0,h:0};e.onpointerenter=()=>o.h=1;e.onpointerleave=()=>o.h=0;
 e.onclick=()=>{const r=e.getBoundingClientRect();spark(r.left+36,r.top+22,30,c);openWin('p'+i,P[i].n,b=>render(P[i],b),o.x-130,o.y+70)};return o});
const rings=[...new Set(PL.map(p=>p.f))].map(f=>{const d=document.createElement('div');d.className='ring';d.dataset.f=f;sp.prepend(d);return d});
core.onclick=()=>{const r=core.getBoundingClientRect();spark(r.left+46,r.top+46,40);openWin('me','PROFILE',me,16,16)};
addEventListener('keydown',e=>{if(e.key==='Escape'){const k=Object.keys(wins).sort((a,b)=>wins[b].style.zIndex-wins[a].style.zIndex)[0];if(k)wins[k].querySelector('button').click()}});
let last=0;
(function orbit(t){
 const w=sp.clientWidth,h=sp.clientHeight;
 rings.forEach(r=>{r.style.width=w*.9*r.dataset.f+'px';r.style.height=h*.8*r.dataset.f+'px'});
 PL.forEach(o=>{if(!o.h&&!RM)o.a+=o.s*.25;o.x=w/2+Math.cos(o.a)*w*.45*o.f-36;o.y=h/2+Math.sin(o.a)*h*.4*o.f-22;o.e.style.transform=`translate(${o.x}px,${o.y}px)`});
 if(t-last>1300&&!RM&&!document.hidden){last=t;const o=PL[Math.random()*5|0],r=sp.getBoundingClientRect(),x=r.left+o.x+36,y=r.top+o.y+22,cx=r.left+w/2,cy=r.top+h/2;
  for(let i=0;i<4;i++)parts.push({x:x+Math.random()*8,y:y+Math.random()*8,vx:(cx-x)/55,vy:(cy-y)/55,l:1.3-i*.12,f:1,c:o.e.style.getPropertyValue('--c')})}
 requestAnimationFrame(orbit)})(0);
})();
