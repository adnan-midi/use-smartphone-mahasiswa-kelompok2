// ===== Wawasan lanjutan: tabulasi silang, skor ketergantungan, jawaban terbuka =====
// Tema jawaban terbuka berdasarkan kata kunci (EN + ID). Ubah/tambah sesuai jawaban asli.
const THEMES={8:[['Productive / helpful','Produktif / membantu',/product|help|useful|quick|produktif|membantu|berguna|cepat/i],['Distraction','Distraksi / mengganggu',/distract|notification|waste|scroll|social|distraksi|ganggu|notifikasi|buang|medsos|sosmed/i],['Focus Mode','Mode Fokus',/focus|fokus/i]],
9:[['Screen Time / app timer','Screen Time / timer aplikasi',/screen time|timer|limit|batas|pembatas/i],['Do Not Disturb','Jangan Ganggu',/do not disturb|dnd|jangan ganggu/i],['Focus Mode / phone in bag','Mode Fokus / simpan HP',/focus|fokus|bag|tas/i],['Never tried','Belum pernah',/not really|never|no\b|belum|tidak pernah|tidak/i]]};
const STOP=new Set('yang dan di ke dari untuk saya aku ini itu juga the a an and or but to of in on for with is it my i me so at as be are was this that when yes not really'.split(' '));
const XS=[['0,6','Screen time vs staying up late','Screen time vs begadang'],['5,6','Phone in bed vs staying up late','HP di tempat tidur vs begadang'],['3,0','App category vs screen time','Kategori aplikasi vs screen time'],['2,8','Checking phone in class vs perceived productivity','Cek HP saat kuliah vs persepsi produktivitas']];
function dim(qi){const q=QS[qi];
 if(!q.open){const o=LANG==='id'?q.optionsId:q.optionsEn;return{labels:o.map(x=>x.length>30?x.slice(0,28)+'…':x),idx:r=>q.optionsEn.map((x,i)=>(r[qi]||'').includes(x)?i:-1).filter(i=>i>=0)}}
 const t=THEMES[qi];return{labels:t.map(x=>tr(x[0],x[1])),idx:r=>t.map((x,i)=>x[2].test(r[qi]||'')?i:-1).filter(i=>i>=0)}}
function crosstab(a,b){const A=dim(a),B=dim(b),m=A.labels.map(()=>B.labels.map(()=>0));
 ROWS.forEach(r=>A.idx(r).forEach(i=>B.idx(r).forEach(j=>m[i][j]++)));const mx=Math.max(1,...m.flat());
 $('#xtab').className='heat';$('#xtab').innerHTML='<thead><tr><th></th>'+B.labels.map(l=>`<th>${esc(l)}</th>`).join('')+'</tr></thead><tbody>'+m.map((row,i)=>`<tr><th>${esc(A.labels[i])}</th>`+row.map(n=>`<td style="background:rgba(13,148,136,${(n/mx*.75).toFixed(2)});color:${n/mx>.5?'#fff':'inherit'}">${n}</td>`).join('')+'</tr>').join('')+'</tbody>'}
function scores(){return ROWS.map(r=>[1,2,5,6,7].reduce((s,qi)=>{const i=dim(qi).idx(r)[0];return s+(i===undefined?0:3-i)},0))}
function drawScore(){const s=scores(),avg=s.reduce((a,b)=>a+b,0)/Math.max(1,s.length),ang=Math.PI*(1-avg/15),x=100+70*Math.cos(ang),y=100-70*Math.sin(ang);
 $('#gauge').innerHTML=`<path d="M20 100A80 80 0 0 1 100 20" stroke="#0d9488" stroke-width="14" fill="none"/><path d="M100 20A80 80 0 0 1 164 52" stroke="#f59e0b" stroke-width="14" fill="none"/><path d="M164 52A80 80 0 0 1 180 100" stroke="#e8630a" stroke-width="14" fill="none"/><line class="needle" x1="100" y1="100" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="currentColor"/>`;
 $('#gtxt').textContent=tr(`Average ${avg.toFixed(1)} of 15`,`Rata-rata ${avg.toFixed(1)} dari 15`);
 const g=[[tr('Low','Rendah'),s.filter(v=>v<=5).length],[tr('Medium','Sedang'),s.filter(v=>v>5&&v<=10).length],[tr('High','Tinggi'),s.filter(v=>v>10).length]];
 $('#dist').innerHTML=g.map(([l,n])=>`<div class="drow"><span>${l}</span><div class="bar" style="width:${pct(n,s.length)}%"></div><b>${pct(n,s.length)}%</b></div>`).join('')}
let OT=null;
function drawOpen(){const qi=+$('#oSel').value,t=THEMES[qi],d=dim(qi);
 $('#chips').innerHTML=[tr('All','Semua'),...t.map(x=>tr(x[0],x[1]))].map((l,i)=>`<button class="chip ${(OT===null&&i===0)||OT===i-1?'on':''}" data-i="${i-1}">${esc(l)} ${i?'('+ROWS.filter(r=>d.idx(r).includes(i-1)).length+')':''}</button>`).join('');
 document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{OT=+c.dataset.i<0?null:+c.dataset.i;drawOpen()});
 const sel=ROWS.filter(r=>r[qi]&&(OT===null||d.idx(r).includes(OT)));
 const w={};ROWS.forEach(r=>(r[qi]||'').toLowerCase().match(/[a-z]{3,}/g)?.forEach(x=>{if(!STOP.has(x))w[x]=(w[x]||0)+1}));
 const tp=Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,18),mx=tp[0]?.[1]||1;
 $('#cloud').innerHTML=tp.map(([k,n])=>`<span style="font-size:${(.9+n/mx*1.5).toFixed(2)}rem">${esc(k)}</span>`).join('');
 $('#quotes').innerHTML=sel.slice(0,12).map(r=>`<li>“${esc(r[qi])}”</li>`).join('')||`<li class="muted">${tr('No answers for this theme yet.','Belum ada jawaban untuk tema ini.')}</li>`}
function fillSel(){const x=$('#xSel').value||XS[0][0],o=$('#oSel').value||'8';
 $('#xSel').innerHTML=XS.map(v=>`<option value="${v[0]}">${tr(v[1],v[2])}</option>`).join('');$('#xSel').value=x;
 $('#oSel').innerHTML=`<option value="8">${tr('Q9: effect on academic productivity','No. 9: pengaruh pada produktivitas akademik')}</option><option value="9">${tr('Q10: ways to limit screen time','No. 10: cara membatasi screen time')}</option>`;$('#oSel').value=o}
function drawExtra(){fillSel();const [a,b]=$('#xSel').value.split(',').map(Number);crosstab(a,b);drawScore();drawOpen()}
$('#xSel').onchange=drawExtra;$('#oSel').onchange=()=>{OT=null;drawOpen()};
