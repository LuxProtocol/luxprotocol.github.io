/* =========================================================
   Home page: intro splash, team, sponsors, demo video, 3D drone
   ========================================================= */
/* ---------------- intro splash (once per browser session) ---------------- */
try{if(sessionStorage.getItem('lp-intro'))$('#intro').remove();else{setTimeout(()=>{$('#intro').classList.add('hide');setTimeout(()=>$('#intro')?.remove(),900)},2700);sessionStorage.setItem('lp-intro',1)}}catch(e){setTimeout(()=>$('#intro')?.remove(),2700)}
/* ---------------- demo video (click-to-load YouTube embed) ---------------- */
const yb=$('#yt');yb.querySelector('img').src=`https://i.ytimg.com/vi/${SITE.youtube}/hqdefault.jpg`;
yb.onclick=()=>{if(location.protocol==='file:'){open('https://www.youtube.com/shorts/'+SITE.youtube,'_blank');return}yb.outerHTML=`<iframe src="https://www.youtube.com/embed/${SITE.youtube}?autoplay=1&rel=0&playsinline=1" title="Aerial Matrix demo video" allow="accelerometer;autoplay;clipboard-write;encrypted-media;gyroscope;picture-in-picture;web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`};
$('#ytlink').href=`https://www.youtube.com/shorts/${SITE.youtube}`;
/* ---------------- team + sponsors ---------------- */
const person=(n,r,f,e)=>`<div class="card person">${img(IMG+'team/'+f+'.jpg',n)}<div><h4>${n}</h4><p>${r}</p>${e?`<a href="mailto:${e}">${e}</a>`:''}</div></div>`;
$('#students').innerHTML=SITE.students.map(s=>person(...s)).join('');$('#advisors').innerHTML=SITE.advisors.map(s=>person(...s)).join('');
const sp=SITE.sponsors.map(f=>`<img src="assets/logos/${f}" alt="${f.split('-')[0]} logo">`).join('');$('#spons').innerHTML=sp.repeat(8);
/* drone motors/props (generated) */
const arm=(a,c,t,k)=>{let z='';for(let x=236;x<330;x+=26)z+=`M${x} 213L${x+13} 187L${x+26} 213`;return`<g transform="rotate(${a} 200 200)"><rect x="196" y="187" width="160" height="26" rx="5" fill="${c}" stroke="${t}" stroke-width="2"/><path d="${z}" fill="none" stroke="${t}" stroke-width="3"/>${k?'<rect x="226" y="182" width="12" height="36" rx="3" fill="#15131f"/>':''}</g>`},leg=x=>`<path d="M${x-13} 254L${x} 214L${x+13} 254Z" fill="none" stroke="#f0f0fa" stroke-width="3" stroke-linejoin="round"/>`;
$('#arms').innerHTML=arm(90,'#e8607f','#a63048')+arm(270,'#e8607f','#a63048')+arm(0,'#f6f6fb','#b9b8d0',1)+arm(180,'#f6f6fb','#b9b8d0',1)+leg(50)+leg(350);
$('#motors').innerHTML=[[350,200,'',-6],[200,350,'r',8],[50,200,'r',4],[200,50,'',-10]].map(([x,y,r,a])=>`<circle cx="${x}" cy="${y}" r="58" fill="url(#g)"/><g class="prop ${r}"><ellipse cx="${x}" cy="${y}" rx="62" ry="5.5" fill="#cfd2de" opacity=".88" transform="rotate(${a} ${x} ${y})"/></g><circle cx="${x}" cy="${y}" r="15" fill="#d6405e" stroke="#7d1f33" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="#2a1d2e"/>`).join('');
/*D3S*/
function buildDrone(T){
 const M=(c,r=.5,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,envMapIntensity:.4}),G=new T.Group(),props=[],
 red=M(0xa8283f,.3,.2),wht=M(0x6f6e84,.55,.12),blk=M(0x14121c,.55,.25),gry=M(0x626779,.45,.45),
 add=(g,m,x,y,z,p=G)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o},
 flat=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),
 tri=(pts)=>{const h=new T.Path();pts.forEach((q,i)=>i?h.lineTo(q[0],q[1]):h.moveTo(q[0],q[1]));h.closePath();return h};
 const armG=(L,W)=>{const s=new T.Shape(),n=7,sg=L/n,m=W*.13;s.moveTo(0,-W/2);s.lineTo(L,-W/2);s.lineTo(L,W/2);s.lineTo(0,W/2);s.closePath();
  for(let i=0;i<n;i++){const x=i*sg;s.holes.push(i%2?tri([[x+m,W/2-m],[x+sg-m,W/2-m],[x+sg/2,-W/2+m]]):tri([[x+m,-W/2+m],[x+sg-m,-W/2+m],[x+sg/2,W/2-m]]))}
  return flat(s,.05).rotateX(-Math.PI/2)};
 const bs=new T.Shape();bs.absellipse(0,0,.8,.065,0,Math.PI*2);const blade=flat(bs,.012).rotateX(-Math.PI/2),disc=new T.CircleGeometry(.82,48).rotateX(-Math.PI/2),
 legS=new T.Shape([new T.Vector2(-.22,0),new T.Vector2(.22,0),new T.Vector2(.12,-.45),new T.Vector2(-.12,-.45)]);legS.holes.push(tri([[-.12,-.07],[.12,-.07],[0,-.36]]));const leg=flat(legS,.035);
 [[0,wht],[Math.PI,wht],[Math.PI/2,red],[-Math.PI/2,red]].forEach(([a,mt],i)=>{const g=new T.Group();g.rotation.y=a;G.add(g);
  add(armG(1.5,.24),mt,.15,-.025,0,g);add(new T.CylinderGeometry(.12,.12,.1,24),blk,1.5,.02,0,g);add(new T.CylinderGeometry(.17,.17,.17,40),red,1.5,.14,0,g);add(new T.CylinderGeometry(.05,.05,.05,16),blk,1.5,.24,0,g);
  const p=new T.Group();p.position.set(1.5,.27,0);g.add(p);const b=add(blade,gry,0,0,0,p);b.rotation.x=.1;add(disc,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.02,depthWrite:false,side:T.DoubleSide}),0,.005,0,p);props.push({g:p,d:i%2?-1:1});
  add(new T.BoxGeometry(.2,.05,.11),blk,.42,.055,0,g);add(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.5,.03,.07),new T.Vector3(1,.03,.08),new T.Vector3(1.42,.06,.03)]),12,.01,5),blk,0,0,0,g);add(new T.CylinderGeometry(.18,.18,.03,40),M(0x2a1620,.5,.5),1.5,.075,0,g);add(new T.ConeGeometry(.05,.07,16),red,1.5,.3,0,g);
  if(mt===wht){add(new T.BoxGeometry(.12,.1,.32),blk,.6,.03,0,g);add(leg,wht,1.4,-.03,-.018,g)}});
 add(new T.BoxGeometry(.92,.2,.52),blk,0,-.17,0);add(new T.CylinderGeometry(.5,.5,.03,48),blk,0,.04,0);add(new T.CylinderGeometry(.58,.58,.045,64),M(0x6c6698,.38,.3),0,.09,0);
 const gold=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(.96,.1,.62)),new T.LineBasicMaterial({color:0xd9a441}));gold.position.y=-.03;G.add(gold);
 add(new T.BoxGeometry(.42,.02,.24),wht,-.1,.125,-.12);add(new T.BoxGeometry(.1,.016,.1),blk,-.2,.14,-.12);
 add(new T.BoxGeometry(.4,.02,.3),M(0x1b4aa0,.45,.1),.58,.0,.22).rotation.y=.35;add(new T.BoxGeometry(.1,.04,.08),M(0xdfe6f7,.5),.62,.03,.2);
 add(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.1,.135,-.12),new T.Vector3(.4,.2,-.1),new T.Vector3(.5,.1,.1),new T.Vector3(.5,.02,.2)]),24,.012,6),blk,0,0,0);
 const gm=M(0x9a98b0,.4,.5);[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]].forEach(([x,z])=>add(new T.BoxGeometry(.03,.3,.03),gm,x,-.4,z));add(new T.BoxGeometry(.42,.03,.42),gm,0,-.56,0);
 add(new T.SphereGeometry(.025,12,8),new T.MeshBasicMaterial({color:0xff3b6b}),-.3,.16,.2);
 const brass=M(0xc9a24a,.35,.8),scr=M(0x3a3848,.4,.7);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(([x,z])=>add(new T.CylinderGeometry(.02,.02,.16,10),brass,x,.03,z));
 for(let i=0;i<8;i++){const a=i*Math.PI/4+.4;add(new T.CylinderGeometry(.018,.018,.012,10),scr,Math.cos(a)*.52,.12,Math.sin(a)*.52)}
 add(new T.BoxGeometry(.96,.215,.07),M(0x2b2838,.7),0,-.17,0);
 return{G,props}}
/*D3E*/

function init3d(){const st=$('#stage'),T=THREE,R=new T.WebGLRenderer({antialias:true,alpha:true}),sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,60),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=SITE.droneExposure;
 const cv=R.domElement;cv.id='d3';st.append(cv);cam.position.set(5.4,3.8,6);cam.lookAt(0,-.1,0);
 const es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(12,32,16),new T.MeshBasicMaterial({color:0x1e1840,side:T.BackSide})));
 [[0,9,0,7,.3,7,2.2],[9,3,3,.3,5,6,1.2],[-8,3,-4,.3,4,6,.8],[0,-6,0,8,.3,8,.3]].forEach(([x,y,z,w,h,l,k])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,l),new T.MeshBasicMaterial({color:new T.Color(1,1,1).multiplyScalar(k)}));m.position.set(x,y,z);es.add(m)});
 sc.environment=new T.PMREMGenerator(R).fromScene(es,.03).texture;
 const dl=new T.DirectionalLight(0xffffff,.55);dl.position.set(4,8,5);sc.add(dl);const pl=new T.PointLight(0x8b5cf6,.9);pl.position.set(-5,2,-4);sc.add(pl);
 const D=buildDrone(T);D.G.rotation.y=-.6;sc.add(D.G);
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(124,58,237,.55)');g.addColorStop(1,'rgba(124,58,237,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 const bl=new T.Mesh(new T.PlaneGeometry(5,5).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));bl.position.y=-1.5;sc.add(bl);
 const rs=()=>R.setSize(st.clientWidth,st.clientWidth,false);rs();addEventListener('resize',rs);
 let tx=0,ty=0,vis=true,last=performance.now()/1e3;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(st);
 $('#top').addEventListener('pointermove',e=>{const b=st.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5});
 $('#svgDrone').style.display='none';
 (function f(){if(window.__stop3d)return;requestAnimationFrame(f);if(!vis)return;const t=performance.now()/1e3,dt=Math.min(.05,t-last);last=t;
  D.G.rotation.y+=(rm?0:dt*.22);D.G.rotation.x+=((ty*.3+.04)-D.G.rotation.x)*.06;D.G.rotation.z+=((-tx*.2)-D.G.rotation.z)*.06;D.G.position.y=rm?0:Math.sin(t*1.6)*.07;
  D.props.forEach(q=>q.g.rotation.y+=q.d*dt*(rm?0:34));bl.scale.setScalar(1-D.G.position.y*.6);R.render(sc,cam)})()}
if(window.THREE)try{init3d()}catch(e){$('#d3')?.remove();$('#svgDrone').style.display=''}
/* optional real 3D model (Blender .glb) */
/* real 3D model (assets/models/fc450.glb). The animated stand-in stays on screen until the model has loaded. */
(()=>{
 const cap=$('.tag3d');
 if(location.protocol==='file:'){console.warn('3D model needs a web server: browsers block loading .glb files from file://. Run "python -m http.server" in this folder, or deploy to GitHub Pages.');if(cap)cap.textContent='Preview the 3D model through a local web server (see README)';return}
 import('./vendor/model-viewer.min.js').then(()=>{
  const mv=document.createElement('model-viewer');
  mv.setAttribute('src',SITE.model);mv.setAttribute('alt','Aerial Matrix drone, 3D model');
  mv.setAttribute('auto-rotate','');mv.setAttribute('camera-controls','');mv.setAttribute('disable-zoom','');mv.setAttribute('touch-action','pan-y');
  mv.setAttribute('camera-orbit','35deg 68deg 100%');mv.setAttribute('shadow-intensity','1');mv.setAttribute('exposure','1.1');mv.setAttribute('interaction-prompt','none');
  mv.style.opacity=0;mv.style.transition='opacity .8s';mv.style.position='absolute';mv.style.inset=0;
  mv.addEventListener('load',()=>{window.__stop3d=1;$('#d3')?.remove();$('#svgDrone')?.remove();mv.classList.add('ready');mv.style.opacity=1});
  mv.addEventListener('error',e=>{console.error('3D model failed to load',e.detail||e);mv.remove()});
  $('#stage').append(mv)}).catch(e=>console.error('model-viewer failed to load',e));
})();
$('#top').addEventListener('pointermove',e=>{const b=$('#stage').getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5,d=$('.drone');if(d){d.style.setProperty('--rx',58-y*14+'deg');d.style.setProperty('--rz',-22+x*24+'deg')}});
