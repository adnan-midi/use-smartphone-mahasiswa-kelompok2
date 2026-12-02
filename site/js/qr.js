// ===== QR code survei (pustaka qrcode-generator dari cdnjs) =====
function makeQR(url){if(typeof qrcode==='undefined'){$('#qr').textContent='QR tidak tersedia (pustaka gagal dimuat).';return}
 const q=qrcode(0,'M');q.addData(url);q.make();$('#qr').innerHTML=q.createSvgTag(4)}
