// ===== Inti situs: tema, bahasa, navigasi, dan konten dari folder data/ =====
const $=s=>document.querySelector(s);
let LANG='en',CFG={},QS=[];const tr=(e,i)=>LANG==='id'?i:e;
const getJSON=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()});
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function applyLang(){document.documentElement.lang=LANG;
 document.querySelectorAll('[data-id]').forEach(e=>{if(e.dataset.en===undefined)e.dataset.en=e.textContent;e.textContent=LANG==='id'?e.dataset.id:e.dataset.en});
 $('#lang').textContent=LANG==='id'?'EN':'ID';$('#glq').placeholder=tr('Search terms...','Cari istilah...');
 if(QS.length){renderAspects();renderSurvey();if(window.onLang)onLang()}}
$('#lang').onclick=()=>{LANG=LANG==='id'?'en':'id';applyLang()};
$('#theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark'};
if(matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.dataset.theme='dark';
$('#burger').onclick=()=>$('#menu').classList.toggle('show');
$('#menu').onclick=()=>$('#menu').classList.remove('show');
$('#copy').onclick=()=>navigator.clipboard.writeText(location.href).then(()=>$('#copy').textContent='Link copied');

addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight);$('#progress').style.width=p*100+'%';const b=Math.max(1,Math.round(100-p*99));$('#batt').textContent='🔋 '+b+'%';$('#batt').classList.toggle('low',b<20)},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');
 const l=$('#menu a[href="#'+e.target.id+'"]');if(l){document.querySelectorAll('#menu a').forEach(a=>a.classList.remove('on'));l.classList.add('on')}}}),{threshold:.03});
document.querySelectorAll('section').forEach(s=>{s.classList.add('rv');io.observe(s)});

const ICONS={1:'⏱️',2:'📱',3:'🌙',4:'🧠'};
function renderAspects(){const secs={};QS.forEach(q=>(secs[q.section]??=[]).push(q));
 $('#aspects').innerHTML=Object.entries(secs).map(([k,a])=>`<button class="card click" aria-expanded="false"><div class="ic">${ICONS[k]}</div><h3>${esc(LANG==='id'?a[0].sectionId:a[0].sectionEn)}</h3><ul class="more">${a.map(q=>`<li>${esc(LANG==='id'?q.idn:q.en)}</li>`).join('')}</ul></button>`).join('');
 document.querySelectorAll('#aspects .card').forEach(c=>c.onclick=()=>{c.classList.toggle('open');c.setAttribute('aria-expanded',c.classList.contains('open'))})}
function renderSurvey(){$('#qa').innerHTML=QS.map(q=>`<details><summary>${q.id}. ${esc(LANG==='id'?q.idn:q.en)}</summary>${q.open?'<p class="muted">Open-ended question</p>':`<ul>${(LANG==='id'?q.optionsId:q.optionsEn).map(o=>`<li>${esc(o)}</li>`).join('')}</ul>`}</details>`).join('')}

function renderTeam(t){$('#team').innerHTML=t.map(m=>`<article class="card member"><img src="${esc(m.photo)}" alt="Photo of ${esc(m.name)}" loading="lazy" onerror="this.outerHTML='<div class=avatar aria-hidden=true>${esc(m.name[0])}</div>'"><h3>${esc(m.name)}</h3>${m.badge?`<span class="badge">${esc(m.badge)}</span>`:''}<p><b>${esc(m.role)}</b><br><span class="muted">NIM: ${esc(m.nim)}</span></p><ul>${m.tasks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}

function renderVideo(v){const b=$('#videoBox');let u=v.url||'';
 const yt=u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/),dr=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
 if(yt)b.innerHTML=`<iframe src="https://www.youtube.com/embed/${yt[1]}" title="Video presentasi" allowfullscreen loading="lazy"></iframe>`;
 else if(dr)b.innerHTML=`<iframe src="https://drive.google.com/file/d/${dr[1]}/preview" title="Video presentasi" allowfullscreen loading="lazy"></iframe>`;
 else if(v.type==='file')b.innerHTML=`<video controls preload="metadata" poster="${esc(v.poster)}" src="${esc(v.file)}"></video>`;
 else b.innerHTML='<div style="padding:24px"><h3>Video coming soon</h3><ol style="text-align:left"><li>Upload the video to YouTube (Unlisted).</li><li>Open data/config.json.</li><li>Paste the link into "video.url" and commit.</li></ol></div>'}

Promise.all([getJSON('data/config.json'),getJSON('data/team.json'),getJSON('data/survey-questions.json'),getJSON('data/gallery.json'),getJSON('data/documents.json'),getJSON('data/references.json')])
.then(([c,t,q,g,d,r])=>{CFG=c;QS=q;
 $('#formBtn').href=c.formUrl;$('#repo').href=c.repoUrl;
 $('#foot').textContent=`${c.group} · ${c.course} · ${c.lecturer} · ${c.university} · ${c.year}`;
 renderTeam(t);renderVideo(c.video);applyLang();
 $('#gal').innerHTML=g.length?g.map(x=>`<figure class="card" style="margin:0;padding:8px"><img src="${esc(x.src)}" alt="${esc(x.caption)}" loading="lazy"><figcaption class="muted">${esc(x.caption)}</figcaption></figure>`).join(''):'<p class="muted">No photos yet. Put photos in assets/images/gallery/ and list them in data/gallery.json.</p>';
 $('#docs').innerHTML=d.map(x=>`<div class="card"><div>📄 <b>${esc(x.title)}</b> <span class="muted">(${esc(x.type)}, ${esc(x.date)})</span></div><div><a class="btn small" href="${esc(x.file)}" target="_blank" rel="noopener noreferrer">Open</a> <a class="btn small primary" href="${esc(x.file)}" download>Download ${esc(String(x.type).toUpperCase())}</a> ${x.drive?`<a class="btn small" target="_blank" rel="noopener noreferrer" href="${esc(x.drive)}">Google Drive</a>`:''}</div></div>`).join('');
 $('#refs').innerHTML=r.map(x=>`<li>${esc(x.cite)}</li>`).join('');
 initAnalysis(c,q);makeQR(c.formUrl);
}).catch(e=>{document.body.insertAdjacentHTML('afterbegin',`<p class="warn" style="margin:0;padding:14px">Data failed to load (${esc(e.message)}). Run a local server: <code>python -m http.server</code> lalu buka http://localhost:8000</p>`)});

// Efek mengetik pada subjudul hero (dilewati jika pengguna memilih mengurangi animasi)
(function(){const el=$('#typed'),txt=el.textContent;if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let i=0;el.textContent='';(function f(){el.textContent=txt.slice(0,++i);if(i<txt.length)setTimeout(f,55)})()}})();
applyLang();
