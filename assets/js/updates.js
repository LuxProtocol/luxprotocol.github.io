/* =========================================================
   Updates page: GitHub metrics + progress blog
   ========================================================= */
/* ---------------- progress blog (Markdown + front-matter, with thumbnails) ---------------- */
const fm=t=>{const m=t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/),o={};if(m)m[1].split('\n').forEach(l=>{const i=l.indexOf(':');if(i>0)o[l.slice(0,i).trim().toLowerCase()]=l.slice(i+1).trim().replace(/^["']|["']$/g,'')});return[o,m?t.slice(m[0].length):t]};
(async()=>{let f;try{f=(await ls(SITE.blogDir)).filter(x=>/\.md$/i.test(x.name))}catch(e){f=SITE.fallbackBlogs}
 const P=(await Promise.all(f.map(async b=>{try{const[m,body]=fm(await(await fetch(b.path)).text()),h=body.match(/^#\s+(.+)$/m),p=body.replace(/^#.*$/gm,'').trim().split(/\n\s*\n/)[0].replace(/[#*`>_\[\]]/g,'');
  return{body,title:m.title||(h&&h[1])||pretty(b.name),date:m.date||(b.name.match(/^\d{4}-\d{2}-\d{2}/)||[''])[0],author:m.author||'',tag:m.subsystem||m.tag||'Progress Update',img:m.image||`assets/images/blog/${b.name.replace(/\.md$/i,'')}.jpg`,sum:m.summary||p.slice(0,150)+'…'}}catch(e){return null}}))).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date));
 $('#blogList').innerHTML=P.map((b,i)=>`<article class="card post" data-i="${i}" tabindex="0" role="button"><div class="th">${img(b.img,b.title)}<span class="pill">${esc(b.tag)}</span></div><div class="bd"><small>${esc([b.date,b.author].filter(Boolean).join(' · '))}</small><h3>${esc(b.title)}</h3><p>${esc(b.sum)}</p><b>Read update →</b></div></article>`).join('');
 $('#blogList').onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.i)e.target.click()};
 $('#blogList').onclick=e=>{const c=e.target.closest('[data-i]');if(!c)return;const b=P[c.dataset.i];
  $('#post').innerHTML=`<button class="btn" id="back">← All updates</button><div class="cover">${img(b.img,b.title)}</div><span class="pill">${esc(b.tag)}</span> <small>${esc([b.date,b.author].filter(Boolean).join(' · '))}</small>`+(window.marked?marked.parse(b.body):'<pre>'+esc(b.body)+'</pre>');
  $('#post').hidden=false;$('#blogList').hidden=true;$('#blog').scrollIntoView({behavior:'smooth'});
  $('#back').onclick=()=>{$('#post').hidden=true;$('#blogList').hidden=false;$('#blog').scrollIntoView()}}})();
/* ---------------- GitHub org live feed: stats, contributors, latest commits ---------------- */
const cache=async(k,f)=>{try{const c=JSON.parse(sessionStorage.getItem(k));if(c&&Date.now()-c.t<3e5)return c.d}catch(e){}const d=await f();try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),d}))}catch(e){}return d};
async function gh(){try{
 const[org,repos]=await Promise.all([cache('lp-org',()=>api('orgs/'+SITE.org)),cache('lp-repos',()=>api(`orgs/${SITE.org}/repos?sort=pushed&per_page=8`))]),top=repos.slice(0,6);
 const[cons,coms]=await Promise.all([cache('lp-cons',()=>Promise.all(top.map(r=>api(`repos/${r.full_name}/contributors?per_page=30`).catch(()=>[])))),
  cache('lp-coms',()=>Promise.all(top.map(r=>api(`repos/${r.full_name}/commits?per_page=5`).then(c=>c.map(x=>({m:x.commit.message.split('\n')[0],r:r.name,u:x.author?.login||x.commit.author.name,a:x.author?.avatar_url||'',t:x.commit.author.date,h:x.html_url,s:x.sha.slice(0,7)}))).catch(()=>[]))))]);
 const C={};cons.flat().forEach(c=>{if(!c.login||/\[bot\]/.test(c.login))return;(C[c.login]=C[c.login]||{...c,n:0}).n+=c.contributions});
 const ppl=Object.values(C).sort((a,b)=>b.n-a.n),tot=ppl.reduce((s,p)=>s+p.n,0),cm=coms.flat().sort((a,b)=>b.t.localeCompare(a.t)).slice(0,5);
 $('#stats').innerHTML=[[org.public_repos,'Repositories'],[ppl.length,'Contributors'],[tot,'Total commits'],[repos[0]?ago(repos[0].pushed_at):'—','Last push']].map(([n,l])=>`<div class="card stat"><b>${n}</b><span>${l}</span></div>`).join('');
 $('#commits').innerHTML=cm.map(x=>`<div class="row cm"><img class="av" src="${x.a}" alt="" onerror="this.style.visibility='hidden'"><div><a href="${x.h}" target="_blank" rel="noopener"><b>${esc(x.m)}</b></a><small><code>${x.s}</code> · ${esc(x.r)} · ${esc(x.u)} · ${ago(x.t)}</small></div></div>`).join('')||'No commits yet.';
 $('#cons').innerHTML=ppl.map(p=>`<a class="con" href="${p.html_url}" target="_blank" rel="noopener"><img src="${p.avatar_url}" alt="${p.login}"><b>${p.login}</b><small>${p.n} commits</small></a>`).join('');
 $('#repos').innerHTML=top.map(x=>`<div class="row"><a href="${x.html_url}" target="_blank" rel="noopener"><b>${x.name}</b></a><small>${esc(x.description||'No description')} · ${x.language||'—'} · updated ${ago(x.pushed_at)}</small></div>`).join('');
}catch(e){['#commits','#cons','#repos'].forEach(q=>$(q).innerHTML=`<a href="https://github.com/${SITE.org}">GitHub is rate-limiting requests — view activity on GitHub →</a>`)}}
gh();setInterval(gh,3e5+500);
