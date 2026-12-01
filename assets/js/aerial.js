/* =========================================================
   Aerial Matrix page: what it is, how it works, subsystems, how to use
   ========================================================= */
const ICONS={
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z"/>',
 camera:'<path d="M4 8h3l1.6-2.5h6.8L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 thermo:'<path d="M14 14.8V5a2 2 0 10-4 0v9.8a4 4 0 104 0z"/>',
 radio:'<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 000 8.4M16.2 7.8a6 6 0 010 8.4M4.9 4.9a10 10 0 000 14.2M19.1 4.9a10 10 0 010 14.2"/>'};
const ico=k=>`<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[k]||ICONS.chip}</svg></span>`;

/* ---------------- what it is ---------------- */
$('#uses').innerHTML=SITE.uses.map(([i,t,d])=>`<div class="card">${ico(i)}<h3>${t}</h3><p>${d}</p></div>`).join('');

/* ---------------- how it works: layers + diagrams ---------------- */
$('#flow').innerHTML=SITE.flow.map(([t,d],i)=>`<a class="card" href="#subsystems" data-sub="${i}"><h3>${t}</h3><p>${d}</p><small>Subsystem details ↓</small></a>`).join('');
let ai_=0;const at=$('#atabs');at.innerHTML=SITE.archImages.map((a,i)=>`<button data-i="${i}">${a[0]}</button>`).join('');
const adraw=()=>{[...at.children].forEach((b,i)=>b.classList.toggle('on',i===ai_));const a=SITE.archImages[ai_],m=$('#archImg');m.onerror=()=>{m.onerror=null;m.src=ph(a[1])};m.src=IMG+a[1];m.alt=a[0];$('#archCap').textContent=a[2]};
at.onclick=e=>{if(e.target.dataset.i){ai_=+e.target.dataset.i;adraw()}};adraw();
document.addEventListener('click',e=>{const i=e.target.closest('.arch img');if(i){$('#lb img').src=i.src;$('#lb').hidden=false}else if(e.target.closest('#lb'))$('#lb').hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#lb').hidden=true});

/* ---------------- subsystems ---------------- */
let cur=0,gi=0;
const tabs=$('#tabs');tabs.innerHTML=SITE.subsystems.map((s,i)=>`<button data-i="${i}">${s.name}</button>`).join('');
tabs.onclick=e=>{if(e.target.dataset.i){cur=+e.target.dataset.i;gi=0;draw()}};
$('#flow').addEventListener('click',e=>{const c=e.target.closest('[data-sub]');if(c){cur=+c.dataset.sub;gi=0;draw()}});
function draw(){const s=SITE.subsystems[cur],im=s.images.map(p=>IMG+'subsystems/'+p);
 [...tabs.children].forEach((b,i)=>b.classList.toggle('on',i===cur));
 $('#sub').innerHTML=`<div class="gal"><div class="main">${img(im[gi],s.name)}<button class="prev" aria-label="Previous image">‹</button><button class="next" aria-label="Next image">›</button></div><div class="thumbs">${im.map((p,i)=>img(p).replace('<img','<img data-g="'+i+'"'+(i===gi?' class="on"':'')) ).join('')}</div></div>
 <div><span class="eyebrow">Subsystem 0${cur+1}</span><h3>${s.name}</h3><p class="lead">${s.summary}</p><div class="tags">${s.tags.map(t=>`<span class="pill">${t}</span>`).join('')}</div></div>`;
 const go=n=>{gi=(n+im.length)%im.length;draw()};
 $('.prev').onclick=()=>go(gi-1);$('.next').onclick=()=>go(gi+1);$('.thumbs').onclick=e=>{if(e.target.dataset.g)go(+e.target.dataset.g)}}
draw();

/* ---------------- how to use + supported modules ---------------- */
$('#steps').innerHTML=SITE.steps.map(([t,d])=>`<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join('');
$('#modules').innerHTML=SITE.modules.map(m=>`<div class="card mod"><div class="top">${ico(m.icon)}<span class="st ${m.status}">${m.status==='ok'?'Supported':'In development'}</span></div><h4>${m.name}</h4><p>${m.desc}</p><small>${m.note}</small></div>`).join('');
