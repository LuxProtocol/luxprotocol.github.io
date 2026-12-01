/* =========================================================
   Lux Protocol — shared config + helpers (loaded on every page)
   EDIT ME — all site content lives in the SITE object below.
   Images:  assets/images/...   (missing files show a placeholder)
   ========================================================= */
const SITE={
 org:'LuxProtocol',repo:'luxprotocol.github.io',youtube:'C1cL28oo-XE',model:'assets/models/fc450.glb',droneExposure:.5,
 motto:'Illuminating the Future',
 archImages:[['System architecture','system-architecture.png','ESP32-S3 runs flight control (core 1) plus web app, CLI and monitoring (core 0) under an RTOS, drives four ESCs over PWM, reads the BNO085 gyroscope and serves the phone UI over WiFi. A XIAO ESP32-C3 with Grove Vision AI V2 (Ethos-U55 NPU) runs inference and sends results over HTTP.'],['Process diagram','ProDia.png','Process diagram'],['System diagram','SysDia.png','System diagram']],
 flow:[['Frame & Power','FC450 airframe, propulsion and power distribution carry every payload.'],['Flight Control','PID-tuned controller reads sensors and keeps the platform stable.'],['Attachments','Quick-swap mounts for lights, cameras and sensors.'],['Drone Network','Wireless mesh links drones into a scalable swarm.'],['Object Detection','On-board AI/ML finds and classifies people and hazards.']],
 subsystems:[
  {id:'construction',name:'Drone Construction',tags:['Propulsion','Power','Circuitry'],summary:'The skeletal system of the project: stability, support and structural integrity for all power and electrical components.',images:['droneConstruction/drone1.webp','droneConstruction/drone2.webp','droneConstruction/drone_render.jpg']},
  {id:'control',name:'Drone Control',tags:['PID Design','Sensors','Flight'],summary:'Handles drone flight and major operations — sensor fusion, PID control loops and flight-mode logic.',images:['droneControl/flightVisualization.gif','droneControl/placeholder2.jpg']},
  {id:'attachments',name:'Attachments',tags:['3D Design','Modularity','Interfacing'],summary:'A modular attachment system that allows fast, easy swaps of cameras, lights, sensors and other hardware.',images:['attachments/attachments_preview.png','attachments/attachments_printed.png']},
  {id:'network',name:'Drone Network',tags:['Wireless','Meshing','Scalable'],summary:'A wireless mesh that lets drones share position and detections, scaling from one unit to a full swarm.',images:['droneNetwork/placeholder1.jpg','droneNetwork/placeholder2.jpg']},
  {id:'detection',name:'Object Detection',tags:['AI / ML','Self-Orchestrating','Intelligent System'],summary:'Uses LLM and vision models to identify and classify multiple entities in a short span of time.',images:['objectDetection/ai_device.png','objectDetection/screenshot_one.png','objectDetection/screenshot_two.png']}],
 /* Aerial Matrix page: "What is it" cards (icon keys: search, moon, bulb) */
 uses:[['search','Search and rescue','Lights up and scans disaster areas and low-light terrain so responders can find people faster and with less risk.'],['moon','After-dark operations','Gives crews light and situational awareness for work that has to continue after the sun goes down.'],['bulb','Convenient lighting','Puts light exactly where it is needed with no poles, cords or setup, and moves it when the job changes.']],
 /* Aerial Matrix page: "How to use" — DRAFT steps, edit to match the real procedure */
 steps:[['Choose a module','Pick the module for the job (light or AI vision) and snap it onto the quick-swap attachment mount.'],['Power up','Connect the battery. The flight controller boots and starts serving the control app over WiFi.'],['Connect your phone','Join the drone’s WiFi and open the web app to check sensors, battery and module status.'],['Launch','Arm and take off from the app. The controller holds a stable hover with its gyroscope and PID loops.'],['Monitor and scale up','Watch lighting and detections in the app, and add more drones to the network to cover a larger area.']],
 /* Aerial Matrix page: Supported Modules — DRAFT list; status is 'ok' (supported) or 'dev' (in development) */
 modules:[
  {icon:'bulb',name:'Light Module',status:'ok',desc:'LED light that illuminates a search area or work site from the air.',note:'Mounts on the quick-swap attachment'},
  {icon:'eye',name:'Grove AI V2 Module',status:'ok',desc:'Seeed Grove Vision AI V2 with Ethos-U55 NPU on a XIAO ESP32-C3. Detects people and hazards on-board and reports results to the flight controller.',note:'Reports over HTTP'},
  {icon:'chip',name:'Portenta AI Module',status:'ok',desc:'Portenta-based AI vision module for more demanding on-board detection.',note:'On-board AI detection'},
  {icon:'thermo',name:'Environmental Module',status:'dev',desc:'Senses conditions around the drone to give operators more context about a scene.',note:'Coming soon'}],
 students:[['Robert Draper','Project Manager & Drone Construction Lead','Draper','rsd156@msstate.edu'],['Oliver Higginbotham','Chief Scientist & Drone Control Lead','Higginbotham','odh49@msstate.edu'],['Caden Carter','Attachments Lead','Carter','cmc1490@msstate.edu'],['Joshua Evans','Drone Network Lead','Evans','jme435@msstate.edu'],['Antonio Gray','Object Detection Lead','Gray','ajg656@msstate.edu']],
 advisors:[['Dr. Aly Abdalla','Faculty Advisor','Dr_Abdalla'],['Dr. Dimitrios Manias','Faculty Advisor','Dr_Manias'],['Curt Dennis','External Advisor','Dennis']],
 sponsors:['MSU-BCE-white.svg','MSU-ECE-white.svg','Microsoft-black.svg'],
 docDirs:[['documents','Specifications & Reports'],['presentations','Design Reviews']],blogDir:'blogs',
 docMeta:{'Executive_Summary.pdf':['Executive Summary','Project overview, goals and outcomes.'],'Problem_Statement.pdf':['Problem Statement','Operational need, scope and stakeholders.'],'Design_Approach.pdf':['Design Approach','Concept selection and system architecture.'],'Design_Requirement_Specifications.pdf':['Design Requirement Specifications','Functional and performance requirements.'],'Preliminary_Design_Review.pptx':['Preliminary Design Review','PDR briefing deck.'],'Mid-Semester_Design_Review.pptx':['Mid-Semester Design Review','Mid-semester progress briefing.'],'Final_Design_Review.pptx':['Final Design Review','Final design briefing deck.']},
 fallbackDocs:['Executive_Summary.pdf','Problem_Statement.pdf','Design_Approach.pdf','Design_Requirement_Specifications.pdf'].map(n=>({name:n,path:'documents/'+n,cat:'Specifications & Reports'})),
 fallbackBlogs:['getting-started-with-rust.md','kubernetes-practical-guide.md','scalable-apis-with-go.md'].map(n=>({name:n,path:'blogs/'+n}))
};

/* ---------------- helpers ---------------- */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ph=t=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><defs><linearGradient id="g"><stop offset="0" stop-color="#4c1d95"/><stop offset="1" stop-color="#0f0a1f"/></linearGradient></defs><rect width="640" height="400" fill="url(#g)"/><path d="M0 200h640M320 0v400" stroke="#a78bfa" stroke-opacity=".15"/><text x="320" y="205" fill="#c4b5fd" font-family="monospace" font-size="18" text-anchor="middle">${esc(t)}</text></svg>`);
const IMG='assets/images/';
const img=(p,alt='')=>`<img src="${p}" alt="${esc(alt)}" loading="lazy" onerror="this.onerror=null;this.src='${ph(p.replace(IMG,''))}'">`;
const ago=d=>{const s=(Date.now()-new Date(d))/1e3;return s<3600?Math.max(1,s/60|0)+'m ago':s<86400?(s/3600|0)+'h ago':(s/86400|0)+'d ago'};
const api=u=>fetch('https://api.github.com/'+u).then(r=>{if(!r.ok)throw 0;return r.json()});
const ls=async d=>(await api(`repos/${SITE.org}/${SITE.repo}/contents/${d}`)).filter(f=>f.type==='file'&&!/^[._]|index\.json$/.test(f.name)).map(f=>({name:f.name,path:f.path,size:f.size}));
const pretty=n=>n.replace(/\.[^.]+$/,'').replace(/^\d{4}-\d{2}-\d{2}-?/,'').replace(/[_-]+/g,' ');

/* ---------------- shared behaviour: theme, menu, footer, reveal ---------------- */
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('lp-theme',t)}catch(e){}};
$('#menu').onclick=()=>{const l=$('#links');$('#menu').setAttribute('aria-expanded',l.classList.toggle('open'))};
$('#links').onclick=()=>{$('#links').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
$('#yr').textContent=new Date().getFullYear();
document.querySelectorAll('.orgLink').forEach(a=>a.href='https://github.com/'+SITE.org);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.08});
document.querySelectorAll('.rv').forEach(s=>io.observe(s));
