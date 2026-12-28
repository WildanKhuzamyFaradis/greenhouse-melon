/* Simulator rakit. Barang, jumlah, dan harga mengikuti RAB IoT Greenhouse 5 x 8 m yang sudah fix. Pin ESP32 adalah contoh. */
const $=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)];
const C={ac:'#d5372c',v12:'#e08a00',v5:'#b7950b',sig:'#2a78d6',air:'#12a5b8',wifi:'#7d5bd0'};
/* id: [no RAB, nama, label 2 baris, jumlah, harga satuan, x, y, kegunaan, cara pasang[], kalau dilepas, 220V?] */
const P={
box:[16,'Box panel IP65',['Box panel','IP65'],1,80000,316,450,'Melindungi rangkaian dari air dan debu.',['Pasang di dinding, jauh dari semprotan kabut.','Kabel masuk dari bawah lewat kelenjar kabel.'],'Alat tetap jalan, tapi rangkaiannya bisa kena air.'],
mcb:[15,'MCB',['MCB'],1,75000,70,190,'Pengaman korsleting dan beban lebih.',['Fasa (L) dari PLN masuk ke MCB.','Keluarannya dibagi ke dua adaptor dan dua kontaktor.'],'Listrik tidak masuk ke panel sama sekali.',1],
a5:[13,'Adaptor 5 V 3 A',['Adaptor','5 V 3 A'],1,40000,195,190,'Daya untuk ESP32, sensor, dan relay.',['Input 220 V dari MCB.','Keluaran + dan − ke terminal 5V dan GND expansion board dan relay.'],'ESP32 mati, jadi semua otomatisasi berhenti.',1],
a12:[14,'Adaptor 12 V 5 A',['Adaptor','12 V 5 A'],1,70000,316,190,'Daya untuk pompa misting.',['Input 220 V dari MCB.','Kabel + lewat relay 3, lalu ke pompa. Kabel − langsung ke pompa.'],'Pompa kabut tidak bisa menyala.',1],
esp:[1,'ESP32 dan expansion board',['ESP32 dan','expansion'],1,125000,195,320,'Pusat kendali dan koneksi Wi-Fi.',['Tancapkan ESP32 ke expansion board, cek arah USB-nya.','Kabel 5 V dan GND dari adaptor masuk ke terminal sekrup.'],'Tidak ada yang mengatur jadwal, sensor, dan relay.'],
rtc:[6,'RTC DS3231',['Jam RTC','DS3231'],1,35000,70,320,'Menjaga jadwal saat internet mati.',['VCC ke 3V3, GND ke GND.','SDA ke GPIO21, SCL ke GPIO22.'],'Jadwal hanya bisa diandalkan kalau ada internet.'],
res:[4,'Resistor 10 kΩ dan 20 kΩ',['Resistor','10k dan 20k'],1,10000,316,320,'Menurunkan sinyal pH agar aman untuk ESP32.',['Keluaran pH (Po) ke resistor 10k, lalu ke GPIO34.','Dari GPIO34 pasang resistor 20k ke GND. Sinyal 5 V turun jadi sekitar 3,3 V.'],'Sinyal pH bisa sampai 5 V dan merusak pin ESP32.'],
relay:[7,'Modul relay 6 channel 5 V',['Relay','6 channel'],1,80000,170,450,'Saklar yang diperintah ESP32.',['VCC ke 5 V, GND ke GND.','IN1 ke GPIO18 untuk pompa, IN2 ke GPIO19 untuk kipas, IN3 ke GPIO23 untuk kabut.','Tiga channel sisanya cadangan.'],'ESP32 tidak bisa menyalakan alat apa pun.'],
kon1:[8,'Kontaktor pompa',['Kontaktor','pompa'],1,200000,70,570,'Menyalakan pompa siram 220 V.',['Koil A1 dari relay 1, A2 ke netral.','Kabel fasa pompa lewat kontak utama kontaktor.'],'Pompa siram tidak menyala.',1],
kon2:[8,'Kontaktor kipas',['Kontaktor','kipas'],1,200000,316,570,'Menyalakan dua kipas 220 V.',['Koil A1 dari relay 2, A2 ke netral.','Dua kipas disambung paralel di keluarannya.'],'Kipas tidak menyala.',1],
kabel:[17,'Kabel NYYHY 50 m',['Kabel listrik NYYHY'],1,250000,122,666,'Jalur listrik pompa dan kipas.',['Dari panel ke pompa siram, pompa kabut, dan kipas.','Masukkan ke pelindung supaya tidak digigit tikus.'],'Listrik berhenti di panel, tidak sampai ke pompa dan kipas.',1],
shield:[18,'Kabel shielded dan jumper',['Kabel sensor'],1,100000,308,666,'Jalur sinyal sensor.',['Dari panel ke sensor suhu, pH, dan pelampung.','Jangan disatukan dengan kabel 220 V. Pelindungnya ke GND di sisi panel saja.'],'Semua sensor di lapangan tidak terbaca.'],
kipas:[9,'Kipas exhaust 14 inci',['Kipas exhaust','2 buah'],2,300000,316,770,'Membuang udara panas.',['Pasang tinggi di dinding, menghadap keluar.','Beri kawat pelindung.'],'Udara panas tidak terbuang.',1],
pmist:[10,'Pompa diafragma 12 V',['Pompa kabut','12 V'],1,250000,195,770,'Memberi tekanan untuk pengabutan.',['Kabel + dari relay 3, kabel − dari adaptor 12 V.','Simpan di tempat kering, dekat sumber air bersih.'],'Tidak ada tekanan, jadi kabut tidak keluar.'],
selang:[12,'Selang, fitting, dan filter air',['Selang','dan filter'],1,100000,195,890,'Jalur kabut dan pencegah sumbatan.',['Filter dipasang sebelum air masuk ke pompa.','Pakai air bersih, jangan air pupuk.'],'Air tidak sampai ke nozzle.'],
nozzle:[11,'Nozzle misting',['Nozzle kabut','10 buah'],10,15000,195,1010,'Menyemprotkan kabut.',['Bagi rata di atas jalan tengah.','Bilas selang dulu sebelum nozzle dipasang.'],'Air tidak menjadi kabut.'],
sht:[2,'Sensor SHT30 berpelindung',['Sensor suhu','2 buah'],2,175000,316,890,'Mengukur suhu dan kelembapan udara.',['Sensor 1: SDA ke GPIO21, SCL ke GPIO22.','Sensor 2: SDA ke GPIO32, SCL ke GPIO33, supaya alamatnya tidak bentrok.','VCC ke 3V3. Pasang setinggi tanaman.'],'Kipas dan kabut tidak tahu kapan harus menyala.'],
ph:[3,'Modul pH-4502C dan probe',['Sensor pH','air tandon'],1,350000,316,1010,'Mengukur pH air tandon.',['VCC ke 5 V, GND ke GND, Po ke resistor.','Celupkan ujung probe saja, lalu kalibrasi.'],'pH air tidak terbaca di web.'],
float:[5,'Sensor pelampung',['Sensor','pelampung'],1,35000,70,1010,'Mencegah pompa jalan saat tandon kosong.',['Satu kabel ke GPIO27, satu ke GND.','Pasang sedikit di atas lubang hisap pompa.'],'Pompa bisa jalan tanpa air dan rusak.']};
const ADA={pln:['Listrik PLN',70,58],wifi:['Wi-Fi',195,58],hp:['Web di HP',316,58],pompa:['Pompa siram',70,770],tandon:['Tandon',70,890]};
const URUT=['box','mcb','a5','esp','rtc','relay','shield','sht','res','ph','float','kon1','kabel','kon2','kipas','a12','pmist','selang','nozzle'];
const NM=i=>P[i]?P[i][1]:ADA[i][0];
/* kabel: [id, jenis, titik, barang yang harus terpasang, sumber daya] */
const W=[
['pln','ac','70,100 70,148',['mcb'],'on'],
['ac5','ac','118,190 131,190 131,140 195,140 195,148',['mcb','a5'],'ac'],
['ac12','ac','118,190 131,190 131,140 316,140 316,148',['mcb','a12'],'ac'],
['ack1','ac','22,200 14,200 14,570 22,570',['mcb','kon1'],'ac'],
['ack2','ac','22,200 14,200 14,514 340,514 340,528',['mcb','kon2'],'ac'],
['v5e','v5','195,232 195,278',['a5','esp'],'v5'],
['v5r','v5','180,232 180,255 134,255 134,408',['a5','relay'],'v5'],
['v12r','v12','316,232 316,264 252,264 252,396 222,396 222,408',['a12','relay'],'v12'],
['wf1','wifi','268,58 243,58',[],'net'],
['wf2','wifi','195,100 195,112 257,112 257,300 243,300',['esp'],'netv5'],
['rtc','sig','118,320 147,320',['rtc','esp'],'v5'],
['er','sig','190,362 190,408',['esp','relay'],'v5'],
['rk1','ac','130,492 130,503 70,503 70,528',['relay','kon1'],'run:siram'],
['rk2','ac','212,492 212,503 300,503 300,528',['relay','kon2'],'run:kipas'],
['rm','v12','170,492 170,706 195,706 195,728',['relay','kabel','pmist','a12'],'run:kabut'],
['k1p','ac','70,612 70,728',['kon1','kabel'],'run:siram'],
['k2f','ac','316,612 316,630 205,630 205,700 316,700 316,728',['kon2','kabel','kipas'],'run:kipas'],
['sht','sig','364,890 378,890 378,396 262,396 262,340 243,340',['shield','sht','esp'],'v5'],
['float','sig','70,1052 70,1062 378,1062 378,396 262,396 262,340 243,340',['shield','float','esp'],'v5'],
['phs','sig','364,1010 372,1010 372,378 316,378 316,362',['shield','ph','res'],'v5'],
['res','sig','268,320 243,320',['res','esp'],'v5'],
['a1','air','70,848 70,812',[],'run:siram'],
['a2','air','22,770 12,770 12,1096 30,1096',[],'run:siram'],
['a3','air','195,812 195,848',['pmist','selang'],'run:kabut'],
['a4','air','195,932 195,968',['selang','nozzle'],'run:kabut'],
['a5w','air','195,1052 195,1082',['nozzle'],'run:kabut'],
['tp','air','118,900 131,900 131,948 316,948 316,968',['ph'],'celup'],
['tf','air','70,932 70,968',['float'],'celup']];
/* gambar kecil, pusat 0,0, kira-kira 60 x 42 */
const r=(x,y,w,h,f,q=2,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`,c=(x,y,q,f,e='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`,l=(d,s,w=2,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const reps=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const kon=t=>r(-19,-21,38,42,'#3d474d',3)+r(-15,-9,30,18,'#59666d')+r(-8,-5,16,10,'#e9eef0')+reps(3,i=>c(-11+i*11,-15,3,'#d6dde0')+c(-11+i*11,15,3,'#d6dde0'))+`<text y="3" font-size="7" font-weight="700" text-anchor="middle" style="fill:#222;font-size:7.5px">${t}</text>`;
const ada=v=>r(-24,-15,40,30,'#30383d',4)+r(16,-4,8,8,'#aab4b9',1)+l('M-24 0H-30','#30383d',3)+`<text x="-4" y="4" font-size="11" font-weight="700" text-anchor="middle" style="fill:#fff;font-size:11px">${v}</text>`+c(-18,-9,2,'#54d98c','class="led"');
const kab=(a,b)=>c(0,0,15,'none',`stroke="${a}" stroke-width="7"`)+c(0,0,15,'none',`stroke="${b}" stroke-width="1.5" stroke-dasharray="3 5"`)+l('M14 4L27 12',a,5);
const IC={
box:r(-22,-21,44,42,'#cfd8dc',4,'stroke="#7e8d94" stroke-width="1.5"')+r(-17,-16,34,32,'#eef2f3',2)+c(13,0,3,'#7e8d94')+l('M-10 21v2M0 21v2M10 21v2','#7e8d94',4),
mcb:r(-12,-21,24,42,'#f3f5f6',3,'stroke="#9aa7ad" stroke-width="1.5"')+r(-6,-9,12,18,'#39454b')+r(-4,-7,8,8,'#2f9e5b',1)+c(0,-16,2.5,'#9aa7ad')+c(0,16,2.5,'#9aa7ad'),
a5:ada('5 V'),a12:ada('12 V'),
esp:r(-29,-20,58,40,'#1f6e54',3)+r(-14,-15,28,30,'#1d2428')+r(-9,-11,18,14,'#c4ccd0',1)+l('M-6 9h3v-4h3v4h3v-4h3','#d8b64a',1.2)+reps(6,i=>r(-28,-17+i*6,7,4,'#57b98f',1)+r(21,-17+i*6,7,4,'#57b98f',1))+c(9,11,1.8,'#54a8ff','class="led"'),
rtc:r(-22,-14,44,28,'#2455a4',3)+c(-6,0,10,'#d5dcdf')+c(-6,0,7,'#b9c3c8')+l('M-6 -4V0l3 2','#444',1.5)+r(9,-8,8,14,'#20282c',1),
res:l('M-28 -8H28M-28 9H28','#98a4aa',2)+r(-13,-14,26,12,'#d9bd8b',5)+r(-13,3,26,12,'#d9bd8b',5)+[['#6b3f1d',-8,-14],['#222',-2,-14],['#e07a1f',4,-14],['#c0392b',-8,3],['#222',-2,3],['#e07a1f',4,3]].map(b=>r(b[1],b[2],3,12,b[0],0)).join(''),
relay:r(-46,-18,92,36,'#1f4f8f',3)+reps(6,i=>r(-43+i*14.6,-14,12,17,'#4aa3df',1)+r(-43+i*14.6,7,12,7,'#2f8f5a',1)),
kon1:kon('P'),kon2:kon('K'),
kabel:kab('#2b3236','#e0e6e8'),shield:kab('#8f9ba1','#fff'),
kipas:r(-21,-21,42,42,'#c9d2d6',4)+c(0,0,18,'#56636a')+`<g class="spin">${reps(4,i=>`<path d="M0 0C4 -6 10 -12 6 -16C0 -18 -4 -8 0 0" fill="#e8eef0" transform="rotate(${i*90})"/>`)}</g>`+c(0,0,3.5,'#2b3236'),
pmist:r(-26,-11,30,22,'#30383d',5)+r(4,-14,18,28,'#5c6a71',3)+l('M9 -14v-6M17 -14v-6','#c98a2b',4)+r(-20,-4,16,8,'#e0a326',1),
selang:l('M-28 10C-18 -16 -10 16 0 0','#1d8fa0',4)+r(2,-14,16,26,'#bfe3ea',4,'stroke="#1d8fa0" stroke-width="1.5"')+r(6,-7,8,16,'#fff',2)+l('M18 0H28','#1d8fa0',4),
nozzle:l('M-28 -12H28','#55636a',4)+[-18,0,18].map(x=>r(x-3,-10,6,9,'#c98a2b',1)+`<g class="spray">${l(`M${x} 2l-6 14M${x} 2v16M${x} 2l6 14`,C.air,1.6,'stroke-dasharray="1 4"')}</g>`).join(''),
sht:[-14,14].map(x=>reps(4,i=>`<ellipse cx="${x}" cy="${-13+i*7}" rx="11" ry="3.4" fill="#f4f7f8" stroke="#93a1a8"/>`)+l(`M${x} 11v8`,'#55636a',3)).join(''),
ph:r(-26,-17,28,24,'#2455a4',2)+c(-19,-10,3.5,'#d8b64a')+r(-14,-5,12,8,'#20282c',1)+l('M2 -6C14 -14 14 -10 14 -6','#30383d',2)+r(10,-6,8,18,'#30383d',2)+r(11,12,6,8,'#bfe3ea',3,'stroke="#1d8fa0"'),
float:l('M0 -20V18','#98a4aa',3)+r(-10,-3,20,13,'#d9dfe2',4,'stroke="#7e8d94"')+l('M-6 18H6M-6 -12H6','#7e8d94',2),
pln:l('M0 -20V20M-16 -12H16M-11 -4H11','#6d4c41',3)+l('M-16 -12v4M16 -12v4','#6d4c41',2)+`<path d="M22 -8l-7 11h6l-3 10 9-13h-6z" fill="#f2b705"/>`,
wifi:l('M-18 -6C-8 -17 8 -17 18 -6M-11 2C-5 -5 5 -5 11 2',C.wifi,3)+c(0,9,3.5,C.wifi),
hp:r(-12,-21,24,42,'#20282c',4)+r(-9,-16,18,30,'#e7f4ec',1)+r(-6,-11,12,6,'#ffd02e',2)+r(-6,-2,12,3,'#9cc7ad',1)+r(-6,4,8,3,'#9cc7ad',1),
pompa:r(-26,-9,30,22,'#2673b8',4)+c(10,2,14,'#3e8dd3')+c(10,2,5,'#1c4f80')+r(6,-20,8,10,'#55636a',1)+r(-24,13,40,4,'#55636a',1),
tandon:r(-22,-20,44,40,'#e07b28',6)+r(-10,-25,20,6,'#c0651a',2)+l('M-22 -8H22M-22 5H22','#c0651a',2)+r(-14,-16,8,32,'#ffffff55',2)+`<rect class="isi" x="-14" y="-10" width="8" height="26" fill="${C.air}"/>`};
/* keadaan */
let I=new Set(),S={on:false,net:true,kosong:false},R=new Set(),pilih=null,tab='barang',job=0,jalan=false;
try{const o=JSON.parse(localStorage.getItem('gh-rakit')||'[]');if(Array.isArray(o))I=new Set(o.filter(i=>P[i]))}catch(e){}
const has=(...a)=>a.every(i=>I.has(i)),rp=n=>'Rp'+n.toLocaleString('id-ID');
const dayaOf=k=>{const ac=S.on&&has('mcb'),v5=ac&&has('a5');return k==='on'?S.on:k==='ac'?ac:k==='v5'?v5:k==='v12'?ac&&has('a12'):k==='net'?S.net:k==='netv5'?S.net&&v5&&has('esp'):k==='celup'?false:R.has(k.slice(4))};
function gambar(){
 const hit=Object.entries(P).map(([i,p])=>{const w=i==='relay'?70:i==='kabel'?100:i==='shield'?56:48,h=i==='kabel'||i==='shield'?17:42,ch=h===17;return `<g class="part" id="p-${i}" data-p="${i}" tabindex="0" role="button" transform="translate(${p[5]},${p[6]})"><rect class="kartu" x="${-w}" y="${-h}" width="${2*w}" height="${2*h}" rx="${ch?9:12}"/>${ch?`<text y="4" x="12">${p[2][0]}</text><g transform="translate(${-w+17},0) scale(.5)">${IC[i]}</g>`:`<g class="ikon" transform="translate(0,-14)">${IC[i]}</g>${p[2].map((t,n)=>`<text y="${(p[2].length>1?21:27)+n*13}">${t}</text>`).join('')}`}<g class="plus"><circle cx="${w-6}" cy="${-h+6}" r="9"/><path d="M${w-10} ${-h+6}h8M${w-6} ${-h+2}v8"/></g></g>`}).join('');
 const tetap=Object.entries(ADA).map(([i,a])=>`<g class="ada" id="p-${i}" transform="translate(${a[1]},${a[2]})"><rect class="kartu" x="-48" y="-42" width="96" height="84" rx="12"/><g class="ikon" transform="translate(0,-10)">${IC[i]}</g><text y="30">${a[0]}</text></g>`).join('');
 const tan=reps(9,i=>`<g transform="translate(${50+i*37},1130)">${r(-9,2,18,16,'#8a5a3c',3)}${l('M0 2V-14','#3b8b4a',2.5)}<ellipse cx="-7" cy="-9" rx="8" ry="5" fill="#4ca65b" transform="rotate(20 -7 -9)"/><ellipse cx="7" cy="-14" rx="8" ry="5" fill="#5dbb6b" transform="rotate(-20 7 -14)"/><path class="tetes" d="M-12 -2v9" stroke="${C.air}" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/></g>`);
 $('papan').innerHTML=`<rect id="kotak" x="6" y="122" width="378" height="522" rx="16"/><text id="kotakT" x="22" y="640" text-anchor="start"></text><g id="kab">${W.map(w=>`<polyline class="kabel ${w[1]}" id="w-${w[0]}" points="${w[2]}" stroke="${C[w[1]]}"/>`).join('')}</g><g id="p-tanaman"><path d="M30 1096H360" stroke="#55636a" stroke-width="4" stroke-linecap="round"/>${tan}<text x="195" y="1166">Tanaman melon</text></g>${tetap}${hit}`}
function segar(){
 Object.keys(P).forEach(i=>{const e=$('p-'+i),n=I.has(i);e.classList.toggle('on',n);e.classList.toggle('pilih',pilih===i);e.setAttribute('aria-label',`${NM(i)}, ${n?'terpasang':'belum dipasang'}`)});
 W.forEach(w=>{const e=$('w-'+w[0]),ok=w[3].every(i=>I.has(i));e.classList.toggle('ok',ok);e.classList.toggle('arus',ok&&dayaOf(w[4]))});
 const b=$('papan');b.classList.toggle('kotakon',has('box'));for(const k of['siram','kipas','kabut'])b.classList.toggle('r-'+k,R.has(k));b.classList.toggle('kosong',S.kosong);b.classList.toggle('nyala5',dayaOf('v5'));b.classList.toggle('nonet',!S.net);
 $('daya').setAttribute('aria-checked',S.on);$('dayaT').textContent=S.on?'Listrik nyala':'Listrik mati';
 $('jml').textContent=`${I.size}/${URUT.length} terpasang`;$('bar').style.width=I.size/URUT.length*100+'%';
 $('lanjut').textContent=I.size===URUT.length?'Coba alurnya':'Pasang berikutnya';
 $$('#rak button').forEach(x=>{const n=I.has(x.dataset.p);x.classList.toggle('sudah',n);x.querySelector('em').textContent=n?'Terpasang':P[x.dataset.p][3]+' buah'});
 $$('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==='net'?!S.net:S.kosong));
 $$('#tabs button').forEach(x=>x.setAttribute('aria-selected',x.dataset.t===tab));$('rak').hidden=tab!=='barang';$('coba').hidden=tab!=='coba'}
function simpan(){try{localStorage.setItem('gh-rakit',JSON.stringify([...I]))}catch(e){}}
function pesan(h,k='',p=''){document.body.className=p;const m=$('msg');m.className=k;m.innerHTML=h;m.hidden=!h;m.scrollTop=0}
function lihat(i){const e=$('p-'+i);if(!e)return;const a=$('area'),q=e.getBoundingClientRect(),z=a.getBoundingClientRect();if(q.top<z.top+8||q.bottom>z.bottom-8)a.scrollBy({top:q.top-z.top-(z.height-q.height)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function henti(){job++;jalan=false;R.clear();$$('.sorot').forEach(e=>e.classList.remove('sorot'));segar()}
function info(i){pilih=i;const p=P[i],n=I.has(i);henti();pesan(`<div class="judul"><h2>${p[1]}</h2><button data-x aria-label="Tutup">✕</button></div><p>${p[7]}</p><p class="mut sm">Nomor ${p[0]} di RAB. ${p[3]} buah, ${rp(p[3]*p[4])}</p><h3>Cara pasang</h3><ul>${p[8].map(x=>`<li>${x}</li>`).join('')}</ul><h3>Kalau tidak dipasang</h3><p>${p[9]}</p>${p[10]?'<p class="awas">Bagian 220 V. Aslinya harus dipasang teknisi, dengan listrik mati.</p>':''}<div class="aksi"><button class="${n?'':'pri'}" data-${n?'lepas':'pasang'}="${i}">${n?'Lepas':'Pasang'}</button></div>`);lihat(i)}
function kunci(){if(!S.on)return false;henti();pesan('<h2>Matikan listrik dulu</h2><p>Barang tidak boleh dipasang atau dilepas saat listrik menyala.</p><div class="aksi"><button class="pri" data-off>Matikan listrik</button></div>','salah');return true}
function pasang(i){if(I.has(i))return info(i);if(kunci())return;henti();I.add(i);pilih=i;simpan();segar();lihat(i);const p=P[i],n=URUT.find(x=>!I.has(x));pesan(`<div class="judul"><h2>${p[1]} terpasang</h2><button data-x aria-label="Tutup">✕</button></div><ul>${p[8].map(x=>`<li>${x}</li>`).join('')}</ul>${i==='ph'&&!has('res')?'<p class="awas">Pasang resistor dulu sebelum listrik dinyalakan. Sinyal pH bisa merusak ESP32.</p>':''}<div class="aksi">${n?`<button class="pri" data-next>Berikutnya: ${NM(n)}</button>`:'<button class="pri" data-coba>Semua terpasang. Coba alurnya</button>'}<button data-lepas="${i}">Lepas lagi</button></div>`,'benar')}
function lepas(i){if(kunci())return;henti();I.delete(i);pilih=null;simpan();segar();pesan(`<div class="judul"><h2>${P[i][1]} dilepas</h2><button data-x aria-label="Tutup">✕</button></div><p>${P[i][9]}</p><div class="aksi"><button data-pasang="${i}">Pasang lagi</button><button data-coba>Lihat akibatnya</button></div>`)}
function daya(v){henti();S.on=v;segar();if(!v)return pesan('<h2>Listrik mati</h2><p>Sekarang barang aman dipasang atau dilepas.</p>');
 const w=[];if(!has('mcb'))w.push('MCB belum dipasang, jadi listrik berhenti di sumbernya.');else if(!has('a5'))w.push('Adaptor 5 V belum ada, jadi ESP32 tidak menyala.');else if(!has('esp'))w.push('ESP32 belum dipasang, jadi belum ada yang mengatur.');if(has('ph')&&!has('res'))w.push('Sensor pH terpasang tanpa resistor. Di alat asli, pin ESP32 bisa rusak.');if(!has('box'))w.push('Box panel belum ada. Rangkaian bisa kena air.');
 if(w.length)pesan(`<h2>Listrik nyala, tapi ada yang kurang</h2><ul>${w.map(x=>`<li>${x}</li>`).join('')}</ul>`,'salah');else{tab='coba';segar();pesan('<h2>Listrik nyala</h2><p>ESP32 sudah hidup. Pilih salah satu alur untuk dicoba.</p>','benar')}}
/* alur */
const DASAR=['mcb','a5','esp'];
const UJI={
web:{n:'Siram dari web',b:[...DASAR,'relay','kon1','kabel'],mulai:'web'},
jadwal:{n:'Siram sesuai jadwal',b:[...DASAR,'relay','kon1','kabel'],mulai:'jadwal'},
panas:{n:'Udara panas',b:[...DASAR,'shield','sht','relay']},
ph:{n:'Cek pH air',b:[...DASAR,'shield','ph','res']}};
const kurang=a=>a.filter(i=>!I.has(i));
function gagal(j,t,b=[]){segar();pesan(`<h2>${j}</h2><p>${t}</p>${b.length?`<ul>${b.map(i=>`<li><b>${NM(i)}</b>. ${P[i][9]}</li>`).join('')}</ul><div class="aksi"><button class="pri" data-pasangin="${b.join()}">Pasang yang kurang</button></div>`:''}`,'salah');if(b[0])lihat(b[0])}
function uji(k){henti();pilih=null;const u=UJI[k],ks=kurang(u.b);
 if(ks.length)return gagal(`${u.n} belum bisa`,'Alurnya putus karena barang ini belum dipasang:',ks);
 if(!S.on){segar();return pesan(`<h2>Listrik masih mati</h2><p>Nyalakan listrik dulu, lalu alurnya bisa jalan.</p><div class="aksi"><button class="pri" data-on="${k}">Nyalakan dan coba</button></div>`,'salah')}
 const L=[],s=(t,n,w=[],f)=>L.push([t,n,w,f]);let akhir='',buruk=false;
 if(k==='web'||k==='jadwal'){
  if(k==='web'){if(!S.net)return gagal('Perintah dari HP tidak sampai','Internet sedang mati, jadi tombol di web tidak bisa dipakai. Siraman sesuai jadwal tetap bisa jalan kalau jam RTC terpasang.');s('Tombol Siram ditekan di web.',['hp'],['wf1']);s('Perintah masuk ke ESP32 lewat Wi-Fi.',['wifi','esp'],['wf2'])}
  else{if(!S.net&&!has('rtc'))return gagal('Jadwal tidak jalan','Internet mati dan jam RTC belum dipasang. ESP32 bisa kehilangan jam yang benar.',['rtc']);if(has('rtc'))s('Jam RTC menunjukkan pukul 06.00, waktunya siram.',['rtc'],['rtc']);else s('ESP32 mengambil jam dari internet. Waktunya siram.',['wifi','esp'],['wf2']);s('ESP32 mencocokkan dengan jadwal dari web.',['esp'])}
  const fl=has('float','shield');
  if(fl)s(S.kosong?'Pelampung turun, artinya tandon kosong.':'Pelampung terangkat, artinya air tandon cukup.',['float','tandon'],['float']);
  if(fl&&S.kosong){s('ESP32 tidak menyalakan pompa dan mengirim peringatan ke web.',['esp']);akhir='Pompa aman. Sistem menolak menyiram karena tandon kosong.'}
  else{s('ESP32 menyuruh relay 1 menyala.',['relay'],['er']);s('Relay 1 mengaktifkan kontaktor pompa.',['kon1'],['rk1']);s('Kontaktor menyambung listrik 220 V ke pompa.',['pompa'],['ack1','k1p'],()=>R.add('siram'));
   if(S.kosong){buruk=true;akhir='Bahaya: pompa jalan tanpa air dan bisa rusak. '+(has('float')?'Pelampung ada, tapi kabel sensornya belum dipasang.':'Pasang sensor pelampung supaya pompa ditahan.')}else{s('Air dari tandon mengalir ke tetesan tiap tanaman.',['tanaman'],['a1','a2']);akhir='Siram berhasil.'+(fl?'':' Tapi tidak ada pelampung yang menjaga kalau tandon kosong.')}}}
 if(k==='panas'){
  s('Sensor membaca suhu 35°C dan kelembapan 55%.',['sht'],['sht']);s('ESP32 membandingkan dengan batas 32°C. Terlalu panas.',['esp']);
  const a=kurang(['kon2','kabel','kipas']),b=kurang(['kabel','a12','pmist','selang','nozzle']);
  if(a.length&&b.length)return gagal('Sensor membaca panas, tapi pendingin belum bisa jalan','Barang yang masih kurang:',[...new Set([...a,...b])]);
  if(!a.length){s('Relay 2 mengaktifkan kontaktor kipas.',['relay','kon2'],['er','rk2']);s('Dua kipas menyala dan membuang udara panas.',['kipas'],['ack2','k2f'],()=>R.add('kipas'))}
  if(!b.length){s('Relay 3 menyalakan pompa kabut 12 V.',['relay','pmist'],['v12r','rm'],()=>R.add('kabut'));s('Air lewat selang lalu keluar jadi kabut dari 10 nozzle.',['selang','nozzle'],['a3','a4','a5w'])}
  akhir=a.length?`Kabut jalan, tapi kipas belum. Kurang: ${a.map(NM).join(', ')}.`:b.length?`Kipas jalan, tapi kabut belum. Kurang: ${b.map(NM).join(', ')}.`:'Kipas dan kabut jalan. Keduanya berhenti sendiri saat suhu sudah turun atau udara terlalu lembap.';buruk=!!(a.length||b.length)}
 if(k==='ph'){s('Probe mengukur air di tandon.',['ph','tandon'],['tp']);s('Sinyal lewat kabel sensor menuju panel.',['shield'],['phs']);s('Resistor menurunkan sinyal dari 5 V ke sekitar 3,3 V.',['res'],['res']);s('ESP32 menghitung nilai pH: 6,4.',['esp']);if(S.net)s('Nilai pH tampil di web.',['wifi','hp'],['wf2','wf1']);akhir=S.net?'pH terbaca di web.':'pH terbaca, tapi belum tampil di web karena internet mati.'}
 const me=++job;jalan=true;let n=0;
 const tampil=(selesai)=>{pesan(`<h2>${u.n}</h2><ol class="alur">${L.map((x,i)=>`<li style="counter-set:a ${i+1}" class="${i<n?'sdh':i===n&&!selesai?'kini':''}">${x[0]}</li>`).join('')}</ol>${selesai?`<p class="${buruk?'awas':'oke'}">${akhir}</p>`:''}<div class="aksi">${selesai?`<button class="pri" data-uji="${k}">Ulangi</button>`:''}<button data-stop>${selesai?'Selesai':'Hentikan'}</button></div>`,selesai?(buruk?'salah':'benar'):'',selesai?'putar':'putar jalan');const q=$('msg').querySelector('.kini')||$('msg').querySelector('.aksi');q&&($('msg').scrollTop=Math.max(0,q.offsetTop-$('msg').clientHeight/2))};
 const maju=()=>{if(me!==job)return;$$('.sorot').forEach(e=>e.classList.remove('sorot'));if(n>=L.length){segar();return tampil(true)}const x=L[n];x[3]&&x[3]();segar();x[1].forEach(i=>$('p-'+i).classList.add('sorot'));x[2].forEach(i=>$('w-'+i).classList.add('sorot'));tampil();lihat(x[1][x[1].length-1]);setTimeout(()=>{if(me===job){n++;maju()}},2000)};maju()}
function bukaCoba(){tab='coba';pilih=null;segar();pesan('<h2>Coba alurnya</h2><p>Pilih alur di bawah. Kalau ada barang yang dilepas, kelihatan putusnya di mana.</p>')}
/* mulai */
gambar();
$('rak').innerHTML=URUT.map(i=>`<button data-p="${i}"><svg viewBox="-50 -28 100 56" aria-hidden="true">${IC[i]}</svg><b>${P[i][1]}</b><em></em></button>`).join('');
$('uji').innerHTML=Object.entries(UJI).map(([k,u])=>`<button class="pri" data-uji="${k}">${u.n}</button>`).join('');
const byNo={};Object.entries(P).forEach(([i,p])=>{const k=p[0];byNo[k]=byNo[k]?[p[0],'Kontaktor AC koil 220 V',2,p[4]]:[p[0],p[1],p[3],p[4]]});
const brg=Object.values(byNo).sort((a,b)=>a[0]-b[0]),jasa=[['','Perakitan, program ESP32, aplikasi',1,1500000],['','Instalasi listrik',1,500000],['','Kalibrasi dan uji coba',1,250000]];
const jum=a=>a.reduce((s,x)=>s+x[2]*x[3],0),sub=jum(brg)+jum(jasa);
$('rab').innerHTML=`<table>${[...brg,...jasa].map(x=>`<tr><td>${x[1]}${x[2]>1?` (${x[2]})`:''}</td><td>${rp(x[2]*x[3])}</td></tr>`).join('')}<tr class="tb"><td>Barang</td><td>${rp(jum(brg))}</td></tr><tr class="tb"><td>Jasa</td><td>${rp(jum(jasa))}</td></tr><tr class="tb"><td>Tak terduga 10%</td><td>${rp(sub*.1)}</td></tr><tr class="tb"><td>Total pengajuan</td><td>${rp(sub*1.1)}</td></tr></table>`;
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-p]');if(!t)return;const d=t.dataset;
 if(d.p)return t.closest('#rak')?(geser?0:I.has(d.p)?info(d.p):pasang(d.p)):info(d.p);
 if('x'in d||'stop'in d){henti();pilih=null;segar();return pesan('')}
 if(d.pasang)pasang(d.pasang);else if(d.lepas)lepas(d.lepas);else if('next'in d)pasang(URUT.find(i=>!I.has(i)));else if('coba'in d)bukaCoba();else if('off'in d)daya(false);else if(d.on){S.on=true;uji(d.on)}else if(d.uji)uji(d.uji);
 else if(d.pasangin){const nyala=S.on;henti();S.on=false;d.pasangin.split(',').forEach(i=>I.add(i));simpan();segar();pesan(`<h2>Sudah dipasang</h2><p>${nyala?'Listrik gue matikan dulu saat memasang. ':''}Coba alurnya lagi.</p>`.replace('gue matikan','dimatikan'),'benar')}
 else if(d.t){tab=d.t;segar()}
 else if(d.k){henti();if(d.k==='net')S.net=!S.net;else S.kosong=!S.kosong;segar();pesan(d.k==='net'?(S.net?'<h2>Internet nyala lagi</h2>':'<h2>Internet mati</h2><p>Coba Siram dari web, lalu Siram sesuai jadwal. Lihat bedanya.</p>'):(S.kosong?'<h2>Tandon kosong</h2><p>Coba siram dengan pelampung terpasang, lalu lepas pelampungnya dan coba lagi.</p>':'<h2>Tandon terisi lagi</h2>'))}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('part')){e.preventDefault();info(e.target.dataset.p)}});
$('daya').onclick=()=>daya(!S.on);
$('lanjut').onclick=()=>{const i=URUT.find(x=>!I.has(x));i?pasang(i):bukaCoba()};
$('semua').onclick=()=>{if(kunci())return;henti();URUT.forEach(i=>I.add(i));simpan();pilih=null;bukaCoba()};
$('bersih').onclick=()=>{if(kunci())return;henti();I.clear();pilih=null;tab='barang';simpan();segar();pesan('<h2>Semua dilepas</h2><p>Mulai dari box panel, atau ketuk barang mana saja.</p>')};
/* seret dari rak ke papan, atau dari papan keluar (mouse) */
let geser=false;const hantu=$('hantu');
document.addEventListener('pointerdown',e=>{geser=false;const t=e.target.closest('#rak button,.part');if(!t||e.button)return;const rak=!!t.closest('#rak'),i=t.dataset.p;if(rak===I.has(i)||(!rak&&e.pointerType==='touch'))return;const x0=e.clientX,y0=e.clientY;let aktif=false;
 const mv=v=>{const dx=v.clientX-x0,dy=v.clientY-y0;if(!aktif){if(Math.hypot(dx,dy)<9)return;if(v.pointerType==='touch'&&Math.abs(dx)>Math.abs(dy))return up(v);aktif=geser=true;hantu.innerHTML=`<svg viewBox="-50 -28 100 56">${IC[i]}</svg>`;hantu.hidden=false;if(rak){$('p-'+i).classList.add('tuju');lihat(i)}}v.preventDefault();hantu.style.transform=`translate(${v.clientX-55}px,${v.clientY-45}px)`};
 const up=v=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);hantu.hidden=true;$('p-'+i).classList.remove('tuju');if(aktif&&v.type==='pointerup'){const q=$('p-'+i).getBoundingClientRect(),d=Math.hypot(v.clientX-q.x-q.width/2,v.clientY-q.y-q.height/2);if(rak)d<110?pasang(i):pesan(`<h2>Tempatnya belum pas</h2><p>Taruh ${NM(i)} di kotak yang menyala kuning.</p>`,'salah');else if(d>90)lepas(i)}setTimeout(()=>geser=false,0)};
 addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)});
segar();
pesan(I.size?`<h2>Lanjut merakit</h2><p>${I.size} dari ${URUT.length} bagian sudah terpasang.</p>`:'<h2>Mulai merakit</h2><p>Ketuk barang untuk memasangnya, atau seret ke papan. Ketuk barang di papan untuk melihat cara pasang dan melepasnya.</p>');
