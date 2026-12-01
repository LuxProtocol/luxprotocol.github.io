/* =========================================================
   Documentation page: downloadable files, auto-listed from the GitHub repo
   (drop a file in /documents or /presentations and it appears here)
   ========================================================= */
const kb=b=>b?(b>1e6?(b/1e6).toFixed(1)+' MB':Math.round(b/1e3)+' KB'):'—';
let DOCS=[],dcat='All';
function drawDocs(){const q=$('#dq').value.toLowerCase();
 $('#dfl').innerHTML=['All',...new Set(DOCS.map(d=>d.cat))].map(c=>`<button class="${c===dcat?'on':''}">${c}</button>`).join('');
 const r=DOCS.filter(d=>(dcat==='All'||d.cat===dcat)&&(d.title+d.desc).toLowerCase().includes(q));
 $('#docList').innerHTML=`<div class="dr dh"><span>Doc ID</span><span>Title</span><span class="x c">Category</span><span class="x">Format</span><span class="x z">Size</span><span></span></div>`+(r.map(d=>`<div class="dr"><span class="id">${d.id}</span><span class="tt"><b>${esc(d.title)}</b><small class="d">${esc(d.desc)}</small><small class="mm">${d.cat} · ${kb(d.size)}</small></span><span class="x c">${d.cat}</span><span class="x"><i class="fmt">${d.ext}</i></span><span class="x z">${kb(d.size)}</span><a class="btn dl" href="${d.path}" download>↓ Download ${d.ext}</a></div>`).join('')||'<div class="empty">No documents match your search.</div>')}
$('#dq').oninput=drawDocs;$('#dfl').onclick=e=>{if(e.target.tagName==='BUTTON'){dcat=e.target.textContent;drawDocs()}};
(async()=>{let f=[];try{f=(await Promise.all(SITE.docDirs.map(async([d,c])=>(await ls(d).catch(()=>[])).map(x=>({...x,cat:c}))))).flat()}catch(e){}
 if(!f.length)f=SITE.fallbackDocs;
 DOCS=f.map((d,i)=>{const m=SITE.docMeta[d.name]||[];return{...d,id:'LP-'+String(i+1).padStart(3,'0'),title:m[0]||pretty(d.name),desc:m[1]||'Project document',ext:d.name.split('.').pop().toUpperCase()}});drawDocs()})();
