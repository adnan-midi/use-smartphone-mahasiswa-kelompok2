// ===== Glosarium dua bahasa: tambah baris baru di array G =====
const G=[['nomophobia','nomofobia (takut tanpa ponsel)','Nomophobia is the fear of being without your phone.','Nomofobia adalah rasa takut tidak memegang ponsel.'],
['phubbing','mengabaikan lawan bicara demi ponsel','Phubbing hurts face-to-face conversations.','Phubbing merusak percakapan tatap muka.'],
['smartphone detox','detoks smartphone','A smartphone detox can improve your sleep.','Detoks smartphone dapat memperbaiki tidur Anda.'],
['doomscrolling','menggulir berita buruk tanpa henti','Doomscrolling kept me up until 2 a.m.','Doomscrolling membuat saya terjaga sampai jam 2 pagi.'],
['signposting','penanda alur presentasi','Use signposting such as "Moving on to the next point".','Gunakan penanda alur seperti "Moving on to the next point".'],
['data commentary','komentar data','Data commentary: "The majority of students..."','Komentar data: "The majority of students..."'],
['screen time','waktu layar','I check my screen time every night.','Saya mengecek waktu layar setiap malam.'],
['Do Not Disturb','Jangan Ganggu','Turn on Do Not Disturb in class.','Nyalakan Jangan Ganggu saat kuliah.'],
['sleep deprivation','kurang tidur','Sleep deprivation hurts concentration.','Kurang tidur mengganggu konsentrasi.'],
['productivity','produktivitas','Phones can raise or lower productivity.','Ponsel bisa menaikkan atau menurunkan produktivitas.'],
['notification','notifikasi','A notification pulled my attention away.','Sebuah notifikasi mengalihkan perhatian saya.'],
['digital wellbeing','kesejahteraan digital','Digital wellbeing means healthy phone habits.','Kesejahteraan digital berarti kebiasaan ponsel yang sehat.'],
['focus mode','mode fokus','Focus mode blocks distracting apps.','Mode fokus memblokir aplikasi pengganggu.'],
['respondent','responden','Forty respondents filled in the survey.','Empat puluh responden mengisi survei.'],
['questionnaire','kuesioner','The questionnaire has ten questions.','Kuesioner ini punya sepuluh pertanyaan.'],
['stay up late','begadang','I stayed up late scrolling.','Saya begadang sambil menggulir layar.'],
['distraction','distraksi / gangguan','Social media is a common distraction.','Media sosial adalah distraksi yang umum.'],
['self-reflection','refleksi diri','Self-reflection helps us change habits.','Refleksi diri membantu kita mengubah kebiasaan.'],
['nomophobia','nomofobia (takut tanpa ponsel)','Nomophobia is the fear of being without your phone.','Nomofobia adalah rasa takut tidak membawa ponsel.'],
['phubbing','mengabaikan lawan bicara demi ponsel','Phubbing hurts face-to-face conversation.','Phubbing merusak percakapan tatap muka.'],
['smartphone detox','detoks smartphone','A smartphone detox gives your mind a rest.','Detoks smartphone memberi pikiran waktu istirahat.'],
['doomscrolling','menggulir berita buruk tanpa henti','Doomscrolling kept me awake last night.','Doomscrolling membuat saya terjaga semalam.'],
['signposting','penanda alur penyampaian','Say "Moving on to the next point" as signposting.','Ucapkan "Moving on to the next point" sebagai penanda alur.'],
['the majority of','sebagian besar','The majority of students check their phones daily.','Sebagian besar mahasiswa mengecek ponsel setiap hari.'],
['addiction','kecanduan','Smartphone addiction can affect sleep.','Kecanduan smartphone dapat memengaruhi tidur.']];
function drawGl(){const q=($('#glq').value||'').toLowerCase();
 $('#gl').innerHTML=G.filter(r=>r.join(' ').toLowerCase().includes(q)).map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}<br><span class="muted">${esc(r[3])}</span></td></tr>`).join('')||'<tr><td colspan="3" class="muted">Term not found.</td></tr>'}
$('#glq').oninput=drawGl;drawGl();
