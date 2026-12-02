// ===== Lightbox galeri: klik foto untuk memperbesar, panah kiri/kanan untuk berpindah =====
let li=0;const imgs=()=>[...document.querySelectorAll('#gal img')];
function showLb(i){const a=imgs();if(!a.length)return;li=(i+a.length)%a.length;$('#lbImg').src=a[li].src;$('#lbImg').alt=a[li].alt;$('#lbCap').textContent=a[li].alt;if(!$('#lb').open)$('#lb').showModal()}
$('#gal').onclick=e=>{const a=imgs(),i=a.indexOf(e.target);if(i>=0)showLb(i)};
$('#lbPrev').onclick=()=>showLb(li-1);$('#lbNext').onclick=()=>showLb(li+1);$('#lbX').onclick=()=>$('#lb').close();
addEventListener('keydown',e=>{if(!$('#lb').open)return;if(e.key==='ArrowLeft')showLb(li-1);if(e.key==='ArrowRight')showLb(li+1)});
