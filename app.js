(() => {
'use strict';
const {modules, questions} = window.TRAMA_DATA;
const KEY = 'trama-interviews-demo-v3';
const root = document.querySelector('#contenido');
const modal = document.querySelector('#modal');
const icons = {
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 user:'M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 layers:'m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5',
 clock:'M12 8v4l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 phone:'M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 19a19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-2.91-8.67A2 2 0 0 1 4.26 2.1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.79a2 2 0 0 1-.45 2.11L8.23 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.57 2.79.69A2 2 0 0 1 22 16.92Z',
 heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
 medical:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
 pulse:'M2 12h5l3-9 4 18 3-9h5',
 chart:'M4 3v18h17M9 16v-5M14 16V6M19 16v-8',
 calendar:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2',
 check:'m5 12 4 4L19 6',
 shield:'M12 3 3 7v5c0 5 9 9 9 9s9-4 9-9V7Zm-4 9 3 3 5-6',
 help:'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 settings:'M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 menu:'M4 6h16M4 12h16M4 18h16',
 search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
 pause:'M8 4v16M16 4v16',
 play:'m8 4 12 8-12 8Z',
 close:'m6 6 12 12M6 18 18 6',
 refresh:'M20 11a8 8 0 1 0-2 7M20 3v8h-8',
 file:'M14 2H5v20h14V7Zm0 0v6h5M8 12h8M8 16h6',
 alert:'m12 3 10 18H2Zm0 6v5M12 18h.01',
 edit:'m16 3 5 5-12 12-6 1 1-6ZM14 5l5 5',
 chevron:'m9 5 7 7-7 7',
 spark:'m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z'
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name] || icons.file}"/></svg>`;
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const roster = [
 ['Alma Rivera','AR','Mañana'],['Mateo Silva','MS','Tarde'],['Elena Cruz','EC','Mañana'],['Daniel Mora','DM','Tarde'],
 ['Lucía Torres','LT','Mediodía'],['Gabriel Vega','GV','Mañana'],['Sofía Luna','SL','Tarde'],['Nicolás Ríos','NR','Mediodía'],
 ['Valeria Soto','VS','Mañana'],['Tomás Vidal','TV','Tarde'],['Clara Montes','CM','Mediodía'],['Adrián Sol','AS','Mañana']
].map((r,i) => ({id:`DEMO-${String(i+1).padStart(3,'0')}`,name:r[0],initials:r[1],window:r[2],phone:`+52 55 XXXX ${String(101+i).padStart(4,'0')}`,color:i%4}));
const person = id => roster.find(p => p.id === id);
const time = () => new Date().toISOString();
const answersFor = n => Object.fromEntries(questions.slice(0,n).map((q,i) => [q.id,q.type === 'multi' ? [q.options[i%Math.min(3,q.options.length-2)]] : q.options[i%Math.min(3,q.options.length-2)]]));
function seed() {
 const records = Object.fromEntries(roster.map(p => [p.id,{answers:{},startedAt:null,updatedAt:null,submitted:false,paused:false,current:0,contact:'none',attempts:0,slot:''}]));
 [[1,90],[2,37],[4,90],[5,61],[8,90],[9,18]].forEach(([i,n]) => Object.assign(records[roster[i].id],{answers:answersFor(n),startedAt:time(),submitted:n===90,paused:n!==90,current:n===90?89:n,contact:'reached',attempts:1}));
 records['DEMO-004'].contact='scheduled'; records['DEMO-004'].slot='Próximo día · Tarde'; records['DEMO-004'].attempts=1;
 records['DEMO-007'].contact='unanswered'; records['DEMO-007'].attempts=2;
 return {version:3,records,events:[
 {id:'seed-1',person:'DEMO-003',text:'Entrevista de ejemplo con 53 preguntas pendientes.',at:time(),seed:true},
 {id:'seed-2',person:'DEMO-002',text:'Entrevista de ejemplo finalizada: 90 de 90 respuestas.',at:time(),seed:true},
 {id:'seed-3',person:'DEMO-004',text:'Contacto de ejemplo reprogramado para el próximo día.',at:time(),seed:true}
 ]};
}
let storageOK = true;
function storageWarning(message) {storageOK=false; const el=document.querySelector('#storage-warning'); el.hidden=false; el.textContent=message; document.querySelector('#save-indicator').textContent='Sólo en memoria';}
function validate(data) {
 if(data?.version!==3 || !data.records || !Array.isArray(data.events)) throw new Error('Formato incompatible');
 const clean = {version:3,records:{},events:[]};
 for(const p of roster) {
   const r=data.records[p.id]; if(!r || typeof r.answers!=='object' || !r.answers) throw new Error('Registro incompleto');
   const answers={};
   for(const q of questions) {
     const a=r.answers[q.id];
     if(q.type==='multi' && Array.isArray(a) && a.length && a.length<=q.max && a.every(v=>q.options.includes(v)) && new Set(a).size===a.length && !(a.length>1 && a.some(exclusive))) answers[q.id]=a;
     if(q.type!=='multi' && typeof a==='string' && q.options.includes(a)) answers[q.id]=a;
   }
   clean.records[p.id]={answers,startedAt:validTime(r.startedAt),updatedAt:validTime(r.updatedAt),submitted:r.submitted===true&&Object.keys(answers).length===90,paused:r.paused===true,current:Number.isInteger(r.current)&&r.current>=0&&r.current<90?r.current:0,contact:['none','reached','unanswered','scheduled','busy'].includes(r.contact)?r.contact:'none',attempts:Number.isInteger(r.attempts)?Math.max(0,Math.min(999,r.attempts)):0,slot:typeof r.slot==='string'?r.slot.slice(0,80):''};
 }
 clean.events=data.events.slice(0,150).filter(e=>person(e.person)&&typeof e.text==='string').map(e=>({id:String(e.id).slice(0,80),person:e.person,text:e.text.slice(0,240),at:validTime(e.at)||time(),seed:!!e.seed}));
 return clean;
}
function validTime(s) {return typeof s==='string'&&Number.isFinite(Date.parse(s))?s:null;}
function exclusive(v) {return ['Ninguno','Ninguna','Nadie','No sabe','Prefiere no responder'].includes(v);}
let db;
try {const raw=localStorage.getItem(KEY); db=raw?validate(JSON.parse(raw)):seed();} catch {db=seed(); storageWarning('No fue posible recuperar el guardado local. Esta sesión funciona en memoria; puedes restablecer la demo para volver a intentar guardar.');}
function save() {try {localStorage.setItem(KEY,JSON.stringify(db)); storageOK=true;document.querySelector('#storage-warning').hidden=true;document.querySelector('#save-indicator').textContent='Guardado local';} catch {storageWarning('El navegador no permite guardar el avance. Los cambios de esta sesión se perderán al cerrar o recargar.');}}
if(storageOK) save();
const count = r => Object.keys(r.answers).length;
const moduleCount = (r,m) => m.questions.filter(q=>r.answers[q.id]!==undefined).length;
function status(r) {
 const n=count(r);
 if(r.submitted&&n===90) return {key:'complete',label:'Completa',tone:'green'};
 if(n===90) return {key:'ready',label:'Por finalizar',tone:'blue'};
 if(r.paused) return {key:'partial',label:'Incompleta',tone:'amber'};
 if(r.startedAt||n) return {key:'active',label:'En curso',tone:'blue'};
 if(r.contact==='scheduled') return {key:'scheduled',label:'Reprogramada',tone:'purple'};
 if(r.contact==='unanswered'||r.contact==='busy') return {key:'unanswered',label:'Sin contacto',tone:'gray'};
 return {key:'pending',label:'Por iniciar',tone:'gray'};
}
const pill = r => {const s=status(r);return `<span class="status-pill ${s.tone}"><span></span>${s.label}</span>`;};
function addEvent(id,text) {db.events.unshift({id:`${Date.now()}-${Math.random().toString(16).slice(2,8)}`,person:id,text,at:time(),seed:false});db.events=db.events.slice(0,150);}
function change(id,fn) {
 try {const raw=localStorage.getItem(KEY);if(raw) db=validate(JSON.parse(raw));}catch {/* Keep this session usable if storage is unavailable. */}
 fn(db.records[id]);db.records[id].updatedAt=time();save();
}
let filters={search:'',status:'all'}, reviewOnlyMissing=false, toastTimer, dialogReturn;
function toast(message) {clearTimeout(toastTimer);const el=document.querySelector('#toast');el.textContent=message;el.hidden=false;toastTimer=setTimeout(()=>el.hidden=true,4200);}
const go = route => {if(location.hash===`#${route}`)render(true);else location.hash=route;};
function route() {
 const parts=location.hash.slice(1).split('/');
 if(['entrevista','revision'].includes(parts[0])&&person(parts[1]))return {page:parts[0],id:parts[1],index:Math.max(0,Math.min(89,Math.trunc(Number(parts[2])||1)-1))};
 return {page:['inicio','participantes','cuestionario','actividad'].includes(parts[0])?parts[0]:'inicio'};
}
function heading(kicker,title,description,action='') {return `<div class="page-heading"><div><p class="eyebrow">${kicker}</p><h1 tabindex="-1">${title}</h1>${description?`<p class="page-description">${description}</p>`:''}</div>${action}</div>`;}
function progress(n,total=90,cls='') {return `<progress class="${cls}" value="${n}" max="${total}" aria-label="${n} de ${total} respuestas">${n}/${total}</progress>`;}
function stats() {
 const records=Object.values(db.records);return {complete:records.filter(r=>status(r).key==='complete').length,partial:records.filter(r=>['partial','active','ready'].includes(status(r).key)).length,pending:records.filter(r=>['pending','scheduled','unanswered'].includes(status(r).key)).length,answers:records.reduce((s,r)=>s+count(r),0)};
}
function metric(label,value,sub,name,tone) {return `<article class="metric"><div><span class="metric-label">${label}</span><span class="metric-icon ${tone}">${icon(name)}</span></div><strong>${value}</strong><p>${sub}</p></article>`;}
function table(list,compact=false) {
 if(!list.length)return `<div class="empty">${icon('search')}<h3>No encontramos coincidencias</h3><p>Prueba otro nombre, identificador o estado.</p><button class="button secondary" data-action="clear-filters">Limpiar filtros</button></div>`;
 return `<div class="table-scroll"><table><caption class="sr-only">Participantes ficticios y avance de entrevistas</caption><thead><tr><th scope="col">Participante</th><th scope="col">Teléfono ficticio</th><th scope="col">Estado</th><th scope="col">Avance</th>${!compact?'<th scope="col">Contacto</th>':''}<th scope="col"><span class="sr-only">Acciones</span></th></tr></thead><tbody>${list.map(p=>{
 const r=db.records[p.id],n=count(r),s=status(r); const label=s.key==='complete'?'Revisar':r.startedAt||n?'Continuar':'Aplicar';
 return `<tr data-person="${p.id}"><td><div class="person-cell"><span class="avatar color-${p.color}">${p.initials}</span><span><strong>${p.name}</strong><small>${p.id} · Caso ficticio</small></span></div></td><td><span class="phone-number">${p.phone}</span><small>${p.window} · No marcable</small></td><td>${pill(r)}${r.slot?`<small>${esc(r.slot)}</small>`:''}</td><td><div class="table-progress"><span><strong>${n}</strong> / 90</span>${progress(n)}<small>${n===90?'Sin pendientes':`${90-n} pendientes`}</small></div></td>${!compact?`<td><button class="contact-button" data-action="contact" data-id="${p.id}" aria-label="Registrar contacto de ${p.name}">${icon('phone')}<span>${r.attempts} ${r.attempts===1?'intento':'intentos'}</span></button></td>`:''}<td><button class="button ${label==='Aplicar'?'primary':'secondary'} small" data-action="open-person" data-id="${p.id}" aria-label="${label} entrevista de ${p.name}">${label==='Aplicar'?icon('play'):label==='Revisar'?icon('file'):icon('edit')}${label}</button></td></tr>`;
 }).join('')}</tbody></table></div>`;
}
function home() {
 const s=stats(); const queue=roster.filter(p=>status(db.records[p.id]).key!=='complete').slice(0,4);
 return `${heading('TU CENTRO DE OPERACIONES','Cada conversación cuenta.','Organiza el contacto. Acompaña la entrevista. Da continuidad a cada caso.',`<a class="button secondary" href="#cuestionario">${icon('layers')}Ver los 9 módulos</a>`)}
 <section class="home-hero"><div class="hero-copy"><span class="eyebrow hero-eyebrow"><span class="live-dot"></span>ENTREVISTAS TELEFÓNICAS · DEMO</span><h2>La escucha humana.<br>La precisión de una<br><em>entrevista bien guiada.</em></h2><p>Un espacio de trabajo para aplicar cuestionarios, retomar conversaciones y saber exactamente qué falta.</p><div class="hero-actions"><a class="button primary" href="#participantes">${icon('users')}Abrir directorio</a><button class="button hero-secondary" data-action="next-interview">${icon('play')}Iniciar una entrevista</button></div><div class="hero-tags"><span>${icon('check')}90 preguntas ficticias</span><span>${icon('check')}9 módulos</span><span>${icon('check')}Guardado local</span></div></div><div class="hero-visual" aria-label="Flujo de trabajo: contacto, entrevista y seguimiento"><div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div><span class="floating-cross cross-one">+</span><span class="floating-cross cross-two">+</span><div class="visual-card"><div class="visual-card-top"><span class="visual-brand">${icon('pulse')}TRAMA / WORKSPACE</span><span class="visual-badge">VISTA DE EJEMPLO</span></div><div class="visual-person"><span class="avatar">EC</span><div><strong>Elena Cruz</strong><small>DEMO-003 · Caso ficticio</small></div><span class="visual-phone">${icon('phone')}</span></div><div class="visual-wave" aria-hidden="true">${Array.from({length:28},(_,i)=>`<i class="wave-${i%7}"></i>`).join('')}</div><div class="visual-progress"><span>Una conversación, paso a paso</span><strong>9 módulos</strong></div><div class="visual-steps"><span>${icon('check')}Contactar</span><span>${icon('layers')}Entrevistar</span><span>${icon('chart')}Dar seguimiento</span></div></div><div class="visual-caption">DISEÑADO ALREDEDOR DE LAS PERSONAS</div></div></section>
 <section class="metrics" aria-label="Resumen del directorio">${metric('Participantes ficticios',12,'Directorio de demostración','users','mint')}${metric('Entrevistas completas',s.complete,'90 respuestas y cierre registrado','check','mint')}${metric('En seguimiento',s.partial,'En curso o con cierre pendiente','clock','amber')}${metric('Por contactar o iniciar',s.pending,'Tu siguiente conversación','phone','purple')}</section>
 <div class="dashboard-grid"><section class="panel queue-panel"><div class="panel-heading"><div><h2>Tu lista de trabajo</h2><p>Continúa donde se quedó cada conversación.</p></div><a class="text-link" href="#participantes">Ver directorio</a></div>${table(queue,true)}</section><section class="panel overview-panel"><div class="panel-heading"><div><p class="eyebrow">AVANCE DEL DIRECTORIO</p><h2>Cada respuesta suma</h2></div>${icon('chart')}</div><div class="completion-number"><strong>${Math.round(s.answers/1080*100)}<span>%</span></strong><span>${s.answers.toLocaleString('es-MX')} de 1,080<br>respuestas de ejemplo</span></div>${progress(s.answers,1080)}<div class="overview-legend"><p><span class="legend-dot green"></span>Completas<strong>${s.complete}</strong></p><p><span class="legend-dot amber"></span>En seguimiento<strong>${s.partial}</strong></p><p><span class="legend-dot gray"></span>Por iniciar / contactar<strong>${s.pending}</strong></p></div><div class="subtle-note">${icon('shield')}Los indicadores se calculan con los casos ficticios de este navegador.</div></section></div>
 <section class="workflow-strip"><div><span class="workflow-icon">${icon('phone')}</span><h3>01. Prepara el contacto</h3><p>Consulta el caso y registra el resultado de la llamada simulada.</p></div><div><span class="workflow-icon">${icon('layers')}</span><h3>02. Guía la entrevista</h3><p>Nueve módulos con opciones claras y navegación por pregunta.</p></div><div><span class="workflow-icon">${icon('check')}</span><h3>03. Cierra con claridad</h3><p>Revisa respuestas y distingue entrevistas completas e incompletas.</p></div></section>
 <section class="association-info panel" aria-labelledby="association-heading">
   <div>
     <h2 id="association-heading">Sobre la Asociación</h2>
     <p>La Asociación Mexicana de Medicina Cannabinoide A.C. (AMMCann) es una organización sin fines de lucro. Promueve la formación de profesionales y la investigación sobre los usos médicos del cannabis. También difunde información científica para pacientes, familias y personal de salud.</p>
   </div>
   <a class="button secondary" href="https://ammcann.org/" target="_blank" rel="noopener noreferrer">Visitar ammcann.org<span class="sr-only"> (abre en otra pestaña)</span></a>
 </section>`;
}
function directory() {
 return `${heading('DIRECTORIO DE DEMOSTRACIÓN','Las personas, al centro.','12 casos ficticios para practicar el flujo completo de una entrevista.',`<button class="button secondary" data-action="reset">${icon('refresh')}Restablecer demo</button>`)}<section class="panel directory-panel"><div class="directory-toolbar"><label class="search-field">${icon('search')}<input id="participant-search" type="search" maxlength="60" placeholder="Buscar nombre o ID ficticio…" aria-label="Buscar participante ficticio" autocomplete="off" value="${esc(filters.search)}"></label><div class="filter-wrap"><label for="status-filter">Estado</label><select id="status-filter"><option value="all">Todos los estados</option><option value="pending">Por iniciar</option><option value="active">En curso</option><option value="partial">Incompletas</option><option value="complete">Completas</option><option value="ready">Por finalizar</option><option value="scheduled">Reprogramadas</option><option value="unanswered">Sin contacto</option></select></div></div><div id="directory-results"></div><div class="table-footer"><span id="directory-count"></span><span>${icon('shield')}Nombres inventados · Teléfonos no marcables</span></div></section><div class="info-banner">${icon('help')}<p><strong>Seguimiento sin perder el punto.</strong> «Continuar» abre la primera pregunta pendiente. Las respuestas «No sabe» y «Prefiere no responder» se registran como opciones; una pregunta omitida sigue pendiente.</p></div>`;
}
function filteredPeople() {const term=filters.search.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return roster.filter(p=>(`${p.name} ${p.id}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(term))&&(filters.status==='all'||status(db.records[p.id]).key===filters.status));}
function refreshDirectory() {const list=filteredPeople();document.querySelector('#directory-results').innerHTML=table(list);document.querySelector('#directory-count').textContent=`${list.length} de ${roster.length} participantes ficticios`;document.querySelector('#status-filter').value=filters.status;}
function catalog() {
 return `${heading('INSTRUMENTO DE DEMOSTRACIÓN','Una entrevista. Nueve perspectivas.','90 preguntas originales e inventadas para explorar una plataforma de encuestas.',`<a class="button primary" href="#participantes">${icon('users')}Elegir participante</a>`)}<div class="instrument-banner"><span class="instrument-symbol">${icon('layers')}</span><div><strong>Cuestionario ficticio · Versión 3.0</strong><p>Selección única, selección múltiple, listas y escalas descriptivas. Sin puntuación ni validación clínica.</p></div><span class="badge">9 MÓDULOS × 10 PREGUNTAS</span></div><section class="module-catalog">${modules.map((m,i)=>`<article class="panel module-card"><div class="module-card-top"><span class="module-icon tone-${i%3}">${icon(m.icon)}</span><span class="eyebrow">MÓDULO ${String(i+1).padStart(2,'0')}</span></div><h2>${m.name}</h2><p>${m.description}</p><div class="module-card-footer"><span>10 preguntas · P${String(i*10+1).padStart(2,'0')}–P${(i+1)*10}</span><button class="text-button" data-action="preview-module" data-module="${i}" aria-label="Ver preguntas de ${m.name}">Explorar ${icon('chevron')}</button></div></article>`).join('')}</section><div class="info-banner">${icon('medical')}<p><strong>Un ensayo de interfaz, sin uso clínico.</strong> El contenido no reproduce instrumentos del estudio ni permite evaluar salud, establecer diagnósticos o recomendar tratamientos.</p></div>`;
}
function activity() {
 return `${heading('TRAZABILIDAD DE LA DEMO','El recorrido, en un solo lugar.','Contactos, pausas y cierres de los casos ficticios de este navegador.')}<section class="panel activity-panel"><div class="panel-heading"><div><h2>Actividad reciente</h2><p>Hasta 150 eventos locales. No es una bitácora clínica ni un registro de auditoría.</p></div><span class="badge">SÓLO ESTE NAVEGADOR</span></div><ol class="activity-list">${db.events.map(e=>`<li><span class="activity-icon">${icon('clock')}</span><div><a href="#revision/${e.person}">${person(e.person).name}<span>${e.person}</span></a><p>${esc(e.text)}</p></div><time datetime="${esc(e.at)}">${e.seed?'Ejemplo precargado':new Intl.DateTimeFormat('es-MX',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(e.at))}</time></li>`).join('')||'<li>Sin eventos todavía. Abre una entrevista para comenzar.</li>'}</ol></section>`;
}
function patientBar(p,r) {return `<div class="patient-bar"><div class="person-cell"><span class="avatar color-${p.color}">${p.initials}</span><div><strong>${p.name}<span class="inline-demo">CASO FICTICIO</span></strong><small>${p.id} <span>·</span> ${p.phone}</small></div></div><div class="patient-actions">${pill(r)}<button class="button secondary small" data-action="contact" data-id="${p.id}">${icon('phone')}Contacto</button></div></div>`;}
function questionOptions(q,answer) {
 if(q.type==='select')return `<label class="sr-only" for="answer-select">${q.text}</label><select id="answer-select" class="answer-select" data-question="${q.id}"><option value="">Selecciona una opción ficticia</option>${q.options.map(v=>`<option value="${esc(v)}" ${answer===v?'selected':''}>${v}</option>`).join('')}</select>`;
 return `<div class="answer-options ${q.type==='scale'?'scale-options':''}">${q.options.map((v,i)=>{const checked=q.type==='multi'?Array.isArray(answer)&&answer.includes(v):answer===v;return `<label class="answer-option ${checked?'selected':''}" for="option-${i}"><input id="option-${i}" type="${q.type==='multi'?'checkbox':'radio'}" name="${q.id}" value="${esc(v)}" data-question="${q.id}" ${checked?'checked':''}><span>${esc(v)}</span>${checked?icon('check'):''}</label>`;}).join('')}</div>`;
}
function interview(id,index) {
 const p=person(id),r=db.records[id],q=questions[index],m=modules[q.module],n=count(r),answer=r.answers[q.id];
 return `<div class="interview-title"><a class="text-link" href="#participantes">${icon('users')}Volver al directorio</a><div><button class="text-button" data-action="fill-example" data-id="${id}">${icon('spark')}Completar con ejemplo</button><button class="button secondary small" data-action="pause" data-id="${id}">${icon('pause')}Guardar y pausar</button></div></div>${patientBar(p,r)}
 <div class="interview-layout"><aside class="module-sidebar" aria-label="Módulos de la entrevista"><div class="module-sidebar-heading"><strong>Tu recorrido</strong><span>${n} / 90</span></div>${progress(n)}<nav aria-label="Navegar por módulos">${modules.map((mod,i)=>{const c=moduleCount(r,mod);return `<a href="#entrevista/${id}/${i*10+1}" class="module-nav-item ${i===q.module?'current':''} ${c===10?'finished':''}" ${i===q.module?'aria-current="step"':''}><span class="module-number">${c===10?icon('check'):String(i+1).padStart(2,'0')}</span><span>${mod.short}<small>${c} de 10 respuestas</small></span>${i===q.module?icon('chevron'):''}</a>`;}).join('')}</nav><a class="review-link" href="#revision/${id}">${icon('file')}Revisar entrevista</a></aside>
 <section class="question-panel panel"><div class="question-top"><span class="eyebrow">MÓDULO ${String(q.module+1).padStart(2,'0')} · ${m.short.toUpperCase()}</span><span class="question-number">${index+1}<span> / 90</span></span></div><div class="module-question-map" aria-label="Preguntas de ${m.name}">${m.questions.map(item=>`<a href="#entrevista/${id}/${item.number}" class="${r.answers[item.id]!==undefined?'answered':''} ${item.id===q.id?'current':''}" aria-label="Pregunta ${item.number}${r.answers[item.id]!==undefined?', respondida':', pendiente'}" ${item.id===q.id?'aria-current="step"':''}>${item.number}</a>`).join('')}</div><div class="question-body"><span class="question-type">${q.type==='multi'?'SELECCIÓN MÚLTIPLE · HASTA 3 OPCIONES':q.type==='select'?'LISTA DE OPCIONES':q.type==='scale'?'ESCALA DESCRIPTIVA FICTICIA':'SELECCIÓN ÚNICA'}</span><fieldset><legend><h1 id="question-title" tabindex="-1">${q.text}</h1></legend><p class="question-instruction">${q.type==='multi'?'Lee las opciones y marca hasta tres. «Ninguna», «No sabe» y similares son excluyentes.':'Lee la pregunta en voz alta y registra una opción para el personaje ficticio.'}</p>${questionOptions(q,answer)}</fieldset><div id="question-message" role="status" class="question-message">${answer!==undefined?`${icon('check')}Respuesta registrada ${storageOK?'en este navegador':'sólo en memoria'}.`:'Esta pregunta está pendiente. Puedes retomarla después.'}</div></div><div class="question-footer"><button class="button secondary" data-action="previous" ${index===0?'disabled':''}>Anterior</button><button class="text-button skip-question" data-action="skip">Dejar pendiente</button><button class="button primary" data-action="next">${index===89?'Revisar y cerrar':q.position===9?'Siguiente módulo':'Siguiente pregunta'}</button></div></section>
 <aside class="operator-panel"><div class="operator-call"><span class="operator-call-icon">${icon('phone')}</span><span class="eyebrow">MODO ENTREVISTADOR</span><h2>Una voz cercana.<br>Un registro preciso.</h2><p>Practica con este caso inventado. No se realiza ni graba ninguna llamada.</p><div><span>Contacto</span><strong>${r.contact==='reached'?'Simulado · Atendido':'Sin llamada real'}</strong></div></div><div class="operator-guide"><h3>${icon('file')}Guía del módulo</h3><p>${m.script}</p></div><div class="operator-guide"><h3>${icon('shield')}Cada respuesta cuenta</h3><p>«Prefiere no responder» es una respuesta explícita. «Dejar pendiente» conserva la pregunta sin responder.</p></div><div class="local-save">${icon(storageOK?'check':'alert')}<span>${storageOK?'Guardado automático local':'Guardado no disponible'}<small>${storageOK?'Puedes cerrar y retomar aquí.':'Mantén esta pestaña abierta.'}</small></span></div></aside></div>`;
}
function review(id) {
 const p=person(id),r=db.records[id],n=count(r),missing=90-n;
 return `${heading('REVISIÓN Y CIERRE','Una última mirada.','Revisa lo registrado y recupera cualquier pregunta pendiente.',`<a class="button secondary" href="#participantes">${icon('users')}Volver al directorio</a>`)}${patientBar(p,r)}<section class="review-summary panel"><div class="review-score ${missing?'':'complete'}">${icon(missing?'file':'check')}<strong>${n}<span>/ 90</span></strong><span>respuestas registradas</span></div><div class="review-summary-copy"><h2>${r.submitted?'Entrevista completa':missing?`${missing} preguntas por responder`:'Todo listo para el cierre'}</h2><p>${r.submitted?'El cierre quedó registrado en la base ficticia de este navegador. Puedes revisar o corregir las respuestas.':missing?'Puedes retomar las pendientes o guardar la entrevista como incompleta. Ninguna omisión se convierte en una respuesta negativa.':'Las 90 preguntas tienen una opción registrada. Finaliza para actualizar el estado del participante.'}</p><div class="review-actions">${missing?`<button class="button primary" data-action="resume-missing" data-id="${id}">Retomar pendientes</button>`:''}<button class="button ${missing?'secondary':'primary'}" data-action="finish" data-id="${id}" ${r.submitted?'disabled':''}>${r.submitted?'Cierre registrado':missing?'Guardar como incompleta':'Finalizar entrevista'}</button></div></div></section><div class="review-tools"><h2>Respuestas por módulo</h2><label class="toggle-label"><input type="checkbox" id="only-missing" ${reviewOnlyMissing?'checked':''}>Mostrar sólo pendientes</label></div><div class="review-modules">${modules.map(m=>{const qs=m.questions.filter(q=>!reviewOnlyMissing||r.answers[q.id]===undefined);if(!qs.length&&reviewOnlyMissing)return '';return `<details class="review-module panel" ${reviewOnlyMissing?'open':''}><summary><span class="module-number">${String(m.id+1).padStart(2,'0')}</span><span>${m.name}<small>${moduleCount(r,m)} de 10 respuestas</small></span><span class="review-module-state">${moduleCount(r,m)===10?icon('check'):`${10-moduleCount(r,m)} pendientes`}</span>${icon('chevron')}</summary><div class="review-answers">${qs.map(q=>{const a=r.answers[q.id];return `<div class="review-answer ${a===undefined?'unanswered':''}"><span class="question-code">P${String(q.number).padStart(2,'0')}</span><div><h3>${q.text}</h3><p>${a===undefined?'Sin responder':esc(Array.isArray(a)?a.join(' · '):a)}</p></div><a class="icon-button" href="#entrevista/${id}/${q.number}" aria-label="Editar pregunta ${q.number}">${icon('edit')}</a></div>`;}).join('')}</div></details>`;}).join('')}${reviewOnlyMissing&&!missing?'<div class="empty panel"><h3>No hay preguntas pendientes</h3><p>Las 90 preguntas tienen una respuesta registrada.</p></div>':''}</div>`;
}
function render(focus=false) {
 const rt=route();const names={inicio:'Inicio',participantes:'Participantes',cuestionario:'Cuestionario',actividad:'Actividad',entrevista:'Entrevista',revision:'Revisión'};
 document.querySelector('#page-label').textContent=names[rt.page];document.title=`${names[rt.page]} — TRAMA`;
 document.querySelectorAll('[data-nav]').forEach(a=>{const active=a.dataset.nav===rt.page||a.dataset.nav==='participantes'&&['entrevista','revision'].includes(rt.page);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 root.className=['entrevista','revision'].includes(rt.page)?'workspace-content':'main-content';
 root.innerHTML=rt.page==='inicio'?home():rt.page==='participantes'?directory():rt.page==='cuestionario'?catalog():rt.page==='actividad'?activity():rt.page==='entrevista'?interview(rt.id,rt.index):review(rt.id);
 if(rt.page==='participantes')refreshDirectory();
 document.querySelector('#sidebar').classList.remove('mobile-open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false');
 if(focus){window.scrollTo({top:0,behavior:'instant'});root.querySelector('h1')?.focus({preventScroll:true});if(rt.page==='entrevista'&&window.innerWidth<=600)root.querySelector('.question-panel')?.scrollIntoView({block:'start',behavior:'instant'});}
}
function openDialog(title,body,actions='') {
 dialogReturn=document.activeElement;
 document.querySelector('#modal-content').innerHTML=`<div class="modal-heading"><span class="eyebrow">TRAMA / DEMOSTRACIÓN</span><button class="icon-button" data-action="close-modal" aria-label="Cerrar ventana">${icon('close')}</button></div><h2 id="modal-title">${title}</h2>${body}<div class="modal-actions">${actions||'<button class="button primary" data-action="close-modal">Entendido</button>'}</div>`;
 modal.showModal();
}
function closeDialog(){modal.close();dialogReturn?.focus({preventScroll:true});}
function begin(id) {
 const r=db.records[id];
 if(r.submitted){go(`revision/${id}`);return;}
 if(r.startedAt||count(r)){change(id,r=>{r.paused=false;if(!r.startedAt)r.startedAt=time();addEvent(id,'Entrevista retomada.');});go(`entrevista/${id}/${Math.max(0,questions.findIndex(q=>r.answers[q.id]===undefined))+1}`);return;}
 const p=person(id);
 openDialog('Prepara la conversación.',`<div class="modal-person"><span class="avatar color-${p.color}">${p.initials}</span><div><strong>${p.name}</strong><p>${p.id} · ${p.phone}</p></div></div><p>Vas a ensayar una entrevista telefónica con un <strong>caso completamente ficticio</strong>. No se iniciará una llamada real.</p><ul class="preflight"><li>${icon('check')}90 preguntas inventadas, organizadas en 9 módulos.</li><li>${icon('check')}Puedes pausar, omitir y revisar cualquier respuesta.</li><li>${icon('check')}El avance se guarda en este navegador.</li></ul><div class="subtle-note">Este botón inicia una práctica de interfaz. No constituye consentimiento ni inscripción en una investigación.</div>`,`<button class="button secondary" data-action="close-modal">Volver</button><button class="button primary" data-action="start-confirm" data-id="${id}">${icon('play')}Iniciar simulación</button>`);
}
function contactDialog(id) {
 const p=person(id),r=db.records[id];
 openDialog('Registra el contacto simulado.',`<div class="modal-person"><span class="avatar color-${p.color}">${p.initials}</span><div><strong>${p.name}</strong><p>${p.phone} · No marcable</p></div></div><p>Este registro sólo actualiza el caso ficticio; no llama, envía mensajes ni crea citas reales.</p><label class="field-label" for="contact-result">Resultado del intento</label><select id="contact-result"><option value="reached">Contacto atendido</option><option value="unanswered">No contesta</option><option value="busy">Línea ocupada</option><option value="scheduled">Reprogramar contacto</option></select><div id="schedule-fields" hidden><label class="field-label" for="contact-slot">Franja ficticia de recontacto</label><select id="contact-slot"><option>Próximo día · Mañana</option><option>Próximo día · Mediodía</option><option>Próximo día · Tarde</option><option>Próxima semana · Mañana</option></select></div><p class="muted small-copy">${r.attempts} intentos registrados en esta demo.</p>`,`<button class="button secondary" data-action="close-modal">Cancelar</button><button class="button primary" data-action="save-contact" data-id="${id}">Guardar contacto</button>`);
}
function onAnswer(target) {
 const rt=route();if(rt.page!=='entrevista')return;
 const q=questions[rt.index];if(target.dataset.question!==q.id)return;
 const old=db.records[rt.id].answers[q.id];let next=target.value;
 if(q.type==='multi'){
  const current=Array.isArray(old)?old:[];
  next=target.checked?(exclusive(target.value)?[target.value]:[...current.filter(v=>!exclusive(v)),target.value]):current.filter(v=>v!==target.value);
  if(next.length>q.max){target.checked=false;document.querySelector('#question-message').textContent='Puedes seleccionar hasta tres opciones. Desmarca una para elegir otra.';toast('Máximo tres opciones por pregunta.');return;}
 }
 const editedComplete=db.records[rt.id].submitted;
 change(rt.id,r=>{if(next===''||Array.isArray(next)&&!next.length)delete r.answers[q.id];else r.answers[q.id]=next;r.submitted=false;r.paused=false;r.startedAt||=time();r.current=rt.index;if(editedComplete)addEvent(rt.id,'Entrevista reabierta al modificar una respuesta. Requiere nuevo cierre.');});
 const focusId=target.id;render();document.getElementById(focusId)?.focus({preventScroll:true});
}
root.addEventListener('change',e=>{
 if(e.target.dataset.question)onAnswer(e.target);
 if(e.target.id==='status-filter'){filters.status=e.target.value;refreshDirectory();}
 if(e.target.id==='only-missing'){reviewOnlyMissing=e.target.checked;render();document.querySelector('#only-missing')?.focus({preventScroll:true});}
});
root.addEventListener('input',e=>{if(e.target.id==='participant-search'){filters.search=e.target.value;refreshDirectory();}});
modal.addEventListener('change',e=>{if(e.target.id==='contact-result')document.querySelector('#schedule-fields').hidden=e.target.value!=='scheduled';});
document.addEventListener('submit',e=>e.preventDefault());
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action]');if(!button)return;
 const action=button.dataset.action,id=button.dataset.id,rt=route();
 if(action==='close-modal')return closeDialog();
 if(action==='open-person')return begin(id);
 if(action==='next-interview')return begin(roster.find(p=>status(db.records[p.id]).key!=='complete')?.id||roster[0].id);
 if(action==='start-confirm'){
  change(id,r=>{r.startedAt=time();r.paused=false;r.contact='reached';r.slot='';r.attempts++;addEvent(id,'Contacto atendido e inicio de entrevista simulada.');});closeDialog();go(`entrevista/${id}/1`);toast('Simulación iniciada. Usa sólo respuestas inventadas.');return;
 }
 if(action==='contact')return contactDialog(id);
 if(action==='save-contact'){
  const result=document.querySelector('#contact-result').value,slot=result==='scheduled'?document.querySelector('#contact-slot').value:'';
  const labels={reached:'Contacto atendido',unanswered:'No contesta',busy:'Línea ocupada',scheduled:'Contacto reprogramado'};
  change(id,r=>{r.contact=result;r.slot=slot;r.attempts++;addEvent(id,`${labels[result]} (simulado).${slot?' '+slot+'.':''}`);});closeDialog();render();toast('Resultado del contacto guardado localmente.');return;
 }
 if(action==='clear-filters'){filters={search:'',status:'all'};render();document.querySelector('#participant-search').focus();return;}
 if(action==='previous'&&rt.index>0)return go(`entrevista/${rt.id}/${rt.index}`);
 if(action==='next'){
  if(db.records[rt.id].answers[questions[rt.index].id]===undefined){document.querySelector('#question-message').textContent='Elige una opción o usa «Dejar pendiente» para continuar sin responder.';toast('Selecciona una respuesta o deja la pregunta pendiente.');return;}
  return go(rt.index===89?`revision/${rt.id}`:`entrevista/${rt.id}/${rt.index+2}`);
 }
 if(action==='skip'){
  if(db.records[rt.id].answers[questions[rt.index].id]!==undefined){
   return openDialog('¿Dejar esta pregunta pendiente?',`<p>Se quitará la opción registrada en la pregunta ${rt.index+1}. Podrás responderla después.</p>`,`<button class="button secondary" data-action="close-modal">Conservar respuesta</button><button class="button primary" data-action="skip-confirm">Quitar y continuar</button>`);
  }
  return skipCurrent();
 }
 if(action==='skip-confirm'){closeDialog();return skipCurrent();}
 if(action==='pause'){
  change(id,r=>{r.paused=true;r.current=rt.index;addEvent(id,`Entrevista pausada: ${count(r)} respuestas y ${90-count(r)} pendientes.`);});go('participantes');toast(storageOK?'Avance guardado. Puedes retomar desde el directorio.':'Entrevista pausada sólo en memoria. No cierres esta pestaña.');return;
 }
 if(action==='resume-missing'){const index=questions.findIndex(q=>db.records[id].answers[q.id]===undefined);change(id,r=>{r.paused=false;r.startedAt||=time();addEvent(id,'Se retomaron las preguntas pendientes.');});return go(`entrevista/${id}/${Math.max(0,index)+1}`);}
 if(action==='finish'){
  const missing=90-count(db.records[id]);
  return openDialog(missing?'Guardar para continuar después.':'Finalizar esta entrevista ficticia.',`<p>${missing?`Quedan <strong>${missing} preguntas pendientes</strong>. El caso aparecerá como «Incompleta» en el directorio.`:'Las <strong>90 preguntas</strong> tienen una opción registrada. El caso aparecerá como «Completa».'}</p><p>Este cierre sólo se registra en el navegador. No se transmite información ni se genera un resultado clínico.</p>`,`<button class="button secondary" data-action="close-modal">Seguir revisando</button><button class="button primary" data-action="finish-confirm" data-id="${id}">${missing?'Confirmar entrevista incompleta':'Confirmar cierre'}</button>`);
 }
 if(action==='finish-confirm'){
  let completed=false;change(id,r=>{completed=count(r)===90;r.submitted=completed;r.paused=!completed;addEvent(id,completed?'Entrevista finalizada: 90 de 90 respuestas.':`Entrevista guardada como incompleta: ${90-count(r)} preguntas pendientes.`);});closeDialog();go('participantes');toast(completed?'Entrevista completa. Directorio actualizado.':'Entrevista incompleta guardada para seguimiento.');return;
 }
 if(action==='fill-example')return openDialog('Completar con respuestas inventadas.',`<p>Se completarán las preguntas pendientes de <strong>${person(id).name}</strong> con opciones de ejemplo. Las respuestas que ya elegiste se conservarán.</p><p>Después podrás revisar las 90 respuestas y practicar el cierre. El contenido no describe a ninguna persona real.</p>`,`<button class="button secondary" data-action="close-modal">Cancelar</button><button class="button primary" data-action="fill-confirm" data-id="${id}">Completar pendientes</button>`);
 if(action==='fill-confirm'){
  change(id,r=>{r.answers={...answersFor(90),...r.answers};r.startedAt||=time();r.submitted=false;r.paused=false;addEvent(id,'Preguntas pendientes completadas con opciones ficticias de ejemplo.');});closeDialog();go(`revision/${id}`);toast('90 respuestas de ejemplo listas para revisar.');return;
 }
 if(action==='preview-module'){
  const m=modules[Number(button.dataset.module)];return openDialog(m.name,`<p>${m.description} Todo el contenido es ficticio.</p><ol class="preview-questions" start="${m.id*10+1}">${m.questions.map(q=>`<li>${q.text}<small>${q.type==='multi'?'Selección múltiple':q.type==='scale'?'Escala descriptiva':q.type==='select'?'Lista de opciones':'Selección única'} · ${q.options.length} opciones</small></li>`).join('')}</ol>`);
 }
 if(action==='reset')return openDialog('¿Restablecer la demostración?',`<p>Se borrarán las respuestas y contactos que hayas practicado en <strong>los 12 casos</strong>. Se restaurarán los ejemplos iniciales, incluyendo tres entrevistas completas.</p><p>Esta acción sólo afecta a esta demo en tu navegador.</p>`,`<button class="button secondary" data-action="close-modal">Conservar mi avance</button><button class="button danger" data-action="reset-confirm">Restablecer los 12 casos</button>`);
 if(action==='reset-confirm'){db=seed();save();filters={search:'',status:'all'};closeDialog();go('participantes');toast('Demo restablecida con los ejemplos iniciales.');return;}
 if(action==='about')return openDialog('Tecnología para ensayar la escucha.',`<p>TRAMA es una <strong>demostración de plataforma para personal entrevistador</strong>. Incluye 12 casos inventados y un cuestionario ficticio de 90 preguntas en 9 módulos.</p><div class="about-grid"><div><h3>Datos de prueba</h3><p>Los nombres son inventados y los teléfonos están enmascarados. No hay llamadas, grabaciones ni cuentas reales.</p></div><div><h3>Guardado en este equipo</h3><p>Las respuestas y el seguimiento se conservan en el navegador. No se sincronizan con otros equipos ni operadores. Si borras los datos del navegador, pierdes el avance.</p></div><div><h3>Sin uso clínico</h3><p>Las preguntas no son un instrumento validado, no reproducen documentos del estudio y no generan puntuaciones ni recomendaciones médicas.</p></div><div><h3>Alojamiento</h3><p>GitHub Pages entrega la web y puede procesar datos técnicos de conexión. Las respuestas de la demo no se envían a ningún servidor.</p></div></div>`);
});
function skipCurrent(){const rt=route();change(rt.id,r=>{const wasComplete=r.submitted;delete r.answers[questions[rt.index].id];r.submitted=false;r.paused=false;r.startedAt||=time();r.current=Math.min(89,rt.index+1);if(wasComplete)addEvent(rt.id,'Entrevista reabierta al dejar una pregunta pendiente.');});go(rt.index===89?`revision/${rt.id}`:`entrevista/${rt.id}/${rt.index+2}`);}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();root.focus();root.scrollIntoView({block:'start'});});
document.querySelector('#menu-toggle').addEventListener('click',()=>{const open=document.querySelector('#sidebar').classList.toggle('mobile-open');document.querySelector('#menu-toggle').setAttribute('aria-expanded',String(open));});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('#sidebar').classList.remove('mobile-open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false');}});
window.addEventListener('hashchange',()=>render(true));
window.addEventListener('storage',e=>{if(e.key===KEY){try{db=e.newValue?validate(JSON.parse(e.newValue)):seed();render();toast('La demo se actualizó desde otra pestaña de este navegador.');}catch{toast('No se pudo leer el cambio de otra pestaña. Conservamos esta sesión.');}}});
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
render();
})();
