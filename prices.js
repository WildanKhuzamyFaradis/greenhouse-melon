/* Barang: [nama, jumlah, min, max, cek, kata pencarian, id alat]. Harga ribuan rupiah per satuan.
   cek 1 = dilihat di marketplace 28 Des 2026, 0 = perkiraan. Total selalu dihitung dari sini. */
const HARGA_TGL='28 Desember 2026';
const B={
esp:['ESP32 WROOM dan papan terminal',1,80,150,0,'ESP32 WROOM 38 pin expansion board'],
relay:['Modul relay 8 kanal',1,60,150,0,'relay 8 channel optocoupler'],
mod:['Modul jam DS3231 dan modul RS485',1,80,150,0,'modul RTC DS3231'],
s4:['Papan ESP32-S3 4 relay',1,450,450,1,'ESP32-S3 4 channel relay RS485 RTC DS3231'],
s6:['Papan ESP32-S3 6 relay',1,996,996,1,'ESP32-S3 relay 6CH waveshare'],
rtc:['Modul jam DS3231',1,30,60,0,'modul RTC DS3231','jam'],
kon:n=>['Kontaktor 9 A coil 220 V',n,210,386,1,'kontaktor LC1D09M7'],
elcb:['ELCB 30 mA 2 kutub',1,403,589,1,'ELCB 2P 30mA'],
mcb:['MCB',1,50,150,0,'MCB schneider 1P'],
spd:['MCB dan penahan petir (SPD)',1,300,700,0,'SPD surge arrester 2P'],
box:['Kotak panel IP65 kecil',1,210,400,0,'box panel IP65'],
box2:['Kotak panel IP65 40 x 60 cm',1,400,1200,0,'box panel IP65 40x60'],
psu:['Catu daya 24 V dan 5 V',1,100,250,0,'power supply 24V 5A'],
psu2:['Catu daya 24 V dan 5 V rel DIN',1,200,500,0,'power supply din rail 24V 5A'],
pel:['Katup pelampung mekanik 1 inci',1,325,449,1,'pelampung kuningan 1 inch','float'],
sak:['Saklar pelampung stainless',2,55,106,1,'float switch stainless','float'],
mbv:['Katup bola bermotor 1 inci 24 V',1,235,425,1,'motorized ball valve 1 inch 24V','fill'],
lev:['Sensor level celup 4-20 mA, 0-2 m',1,945,1750,1,'submersible level transmitter 4-20mA','level'],
ads:['Modul pembaca ADS1115',1,30,70,0,'ADS1115'],
sol:['Katup solenoid kuningan 1 inci 24 V DC',2,416,595,1,'solenoid valve 1 inch 24V DC normally closed','valve'],
sos:['Katup solenoid stainless 1 inci 24 V DC',2,575,750,1,'solenoid valve stainless 1 inch 24V DC','valve'],
disc:['Filter disc 1 inci, minimal 120 mesh',1,90,203,1,'disc filter 1 inch 120 mesh','disc'],
slim:['Tabung filter 20 inci ramping',1,235,322,1,'housing filter 20 inch slim'],
jum:['Filter 20 inci jumbo dan isinya',2,599,666,1,'housing filter 20 inch jumbo set','filt'],
man:['Manometer 0-6 bar',2,40,120,0,'manometer 6 bar'],
flo:['Flow sensor kuningan 1 inci (YF-B10)',1,220,325,1,'water flow sensor 1 inch kuningan','flow'],
flos:['Flow sensor stainless 1 inci',1,590,590,1,'water flow sensor stainless 1 inch','flow'],
sht:['Sensor SHT20 RS485 (XY-MD02)',1,105,105,1,'XY-MD02 SHT20 RS485','temp'],
thm:['Sensor suhu dan kelembapan RS485 industri',2,225,347,1,'sensor suhu kelembaban RS485 modbus','temp'],
sh:n=>['Pelindung matahari dan hujan rakitan',n,100,350,0,'radiation shield sensor suhu'],
dc:['Pompa kabut DC dan selang nozzle',1,540,540,1,'pompa misting DC 12V nozzle selang','mpump'],
mis:['Paket mesin kabut 10 titik',1,1300,1780,1,'paket misting nozzle 10 titik','mpump'],
fan:['Kipas exhaust 24 inci 220 V',1,2462,3533,1,'exhaust fan 24 inch 220V','fan'],
ups:['UPS mini DC untuk ESP32 dan router',1,150,400,0,'UPS mini router DC'],
inv:['Inverter gelombang murni 1.000 W',1,2106,3500,1,'inverter pure sine wave 1000W suoer','aki'],
vr:['Aki VRLA 12 V 100 Ah',1,2200,4250,1,'aki VRLA 12V 100Ah'],
li:['Aki LiFePO4 12 V 100 Ah',1,4640,4640,1,'LiFePO4 12V 100Ah'],
chg:['Pengisi aki dan pemindah otomatis',1,250,600,0,'charger aki 12V ATS'],
strip:['Strip tes air',1,87,187,1,'test strip air 7in1 GH KH pH'],
api:['Test kit cair GH dan KH',1,422,422,1,'API GH KH test kit'],
pha:['Sensor pH analog',1,700,1140,1,'sensor pH analog DFRobot','qual'],
tda:['Sensor TDS analog',1,233,339,1,'sensor TDS analog'],
phr:['Sensor pH air RS485',1,2099,3060,1,'sensor pH air RS485','qual'],
tdr:['Sensor TDS air RS485',1,1970,2498,1,'sensor TDS air RS485'],
kab:['Kabel, kelenjar, dan kawat ram',1,300,800,0,'kabel kontrol cable gland'],
kab2:['Kabel, conduit penuh, dan kawat ram',1,500,1500,0,'conduit kabel listrik'],
pip:['Pipa PVC dan sambungan',1,200,500,0,'fitting pipa pvc 1 inch'],
pip2:['Pipa PVC, sambungan, dan penetes cadangan',1,350,950,0,'fitting pipa pvc 1 inch']};
/* o: [nama pilihan, penjelasan, kelebihan, kekurangan, barang] */
const BELANJA=[
{id:'otak',im:'panel',n:'Otak sistem',d:'Menjalankan jadwal siram dan menyalakan alat.',o:[
['Rakitan ESP32','Modul terpisah yang disambung sendiri dengan kabel.','Paling murah. Modul yang rusak bisa diganti satu-satu.','Kabelnya banyak, jadi lebih mudah salah sambung.',[B.esp,B.relay,B.mod]],
['Papan jadi 4 relay','ESP32, relay, RS485, dan jam sudah menyatu di satu papan.','Lebih rapi dan cepat dipasang.','Hanya 4 alat. Kurang kalau nanti ditambah kabut atau kipas.',[B.s4]],
['Papan jadi 6 relay','Papan kelas industri dengan RS485 terisolasi.','Cukup untuk semua alat dan lebih tahan gangguan listrik.','Paling mahal, dan modul jam dibeli terpisah.',[B.s6,B.rtc]]]},
{id:'aman',im:'panel',n:'Panel dan pengaman listrik',d:'Melindungi orang dari setrum. Wajib ada, dan dipasang teknisi.',o:[
['Panel dasar','Cukup untuk mengendalikan pompa siram.','Sudah ada pemutus arus bocor (ELCB).','Hanya untuk satu alat 220 V, tanpa penahan petir.',[B.kon(1),B.elcb,B.mcb,B.box,B.psu]],
['Panel lengkap','Untuk pompa, mesin kabut, dan kipas.','Ada penahan petir dan ruang untuk tambah alat.','Lebih mahal dan kotaknya lebih besar.',[B.kon(3),B.elcb,B.spd,B.box2,B.psu2]]]},
{id:'tandon',im:'float',n:'Isi tandon otomatis',d:'Menutup air sendiri saat tandon penuh.',o:[
['Pelampung saja','Pelampung mekanik menutup air. Dua saklar memberi tahu web saat kosong atau penuh.','Murah, awet, dan tetap jalan saat listrik mati.','Web tidak tahu isinya berapa persen.',[B.pel,B.sak]],
['Pelampung dan katup bermotor','Pengisian juga bisa dibuka dan ditutup dari web.','Bisa diatur jam isinya dan ada dua lapis pengaman.','Pastikan katupnya tipe yang menutup sendiri saat listrik mati. Tipe itu bisa lebih mahal.',[B.pel,B.sak,B.mbv]],
['Ditambah sensor level celup','Sensor stainless di dasar tandon, pengganti ultrasonik.','Web menampilkan isi tandon dalam persen dan tidak terganggu uap.','Sensornya mahal dan ujungnya perlu dibersihkan.',[B.pel,B.sak,B.mbv,B.lev,B.ads]]]},
{id:'siram',im:'valve',n:'Katup siram per blok',d:'Membuka air ke blok kiri dan kanan.',o:[
['Tanpa katup','Pompa menyiram kedua blok bersamaan.','Tidak ada biaya.','Jadwal dua blok harus sama, dan pompa harus kuat sampai ujung selang.',[]],
['Solenoid kuningan','Dua katup listrik, satu untuk tiap blok.','Jadwal tiap blok bisa berbeda dan barangnya mudah dicari.','Bisa macet kalau airnya kotor, jadi harus ada filter.',[B.sol]],
['Solenoid stainless','Fungsinya sama, bodinya stainless.','Lebih tahan karat, terutama kalau air dicampur pupuk.','Lebih mahal, tapi cara kerjanya sama.',[B.sos]]]},
{id:'filter',im:'filt',n:'Saringan air',d:'Mencegah penetes dan katup mampet.',o:[
['Filter disc','Satu saringan setelah pompa yang bisa dicuci.','Murah dan tidak perlu beli isi ulang.','Harus sering dicuci kalau airnya keruh.',[B.disc]],
['Disc dan satu tabung 20 inci','Tabung ramping menahan pasir sebelum masuk tandon.','Tandon lebih bersih.','Aliran lebih kecil dan isi filternya perlu diganti.',[B.disc,B.slim]],
['Disc dan dua tabung jumbo','Saringan 50 lalu 10 mikron, dengan pengukur tekanan.','Paling bersih, dan kelihatan kapan harus diganti.','Mahal dan makan tempat.',[B.disc,B.jum,B.man]]]},
{id:'aliran',im:'flow',n:'Pengukur aliran',d:'Memastikan air benar-benar mengalir saat jadwal jalan.',o:[
['Tanpa pengukur','Siram hanya dihitung dari lama menyala.','Tidak ada biaya.','Web tidak tahu kalau pompa kosong atau selang lepas.',[]],
['Flow sensor kuningan','Menghitung liter tiap kali siram.','Bisa mematikan pompa kalau air tidak mengalir.','Perlu dikalibrasi dengan ember.',[B.flo]],
['Flow sensor stainless','Fungsinya sama, bodinya stainless.','Lebih tahan karat.','Harganya sekitar dua kali lipat.',[B.flos]]]},
{id:'suhu',im:'temp',n:'Sensor suhu udara',d:'Menampilkan suhu dan kelembapan di web.',o:[
['Tanpa sensor','Suhu dilihat manual dengan termometer.','Tidak ada biaya.','Kabut dan kipas tidak bisa jalan otomatis.',[]],
['Satu sensor SHT20','Dipasang di tengah greenhouse, setinggi tanaman.','Murah dan cukup untuk mulai.','Harus diberi pelindung karena tidak tahan air.',[B.sht,B.sh(1)]],
['Dua sensor industri','Satu di tiap sisi jalan tengah.','Lebih akurat, dan masih ada satu lagi kalau salah satu rusak.','Lebih mahal.',[B.thm,B.sh(2)]]]},
{id:'dingin',im:'fan',n:'Pendingin greenhouse',d:'Menurunkan suhu saat siang.',o:[
['Tanpa pendingin','Mengandalkan ventilasi yang ada.','Tidak ada biaya.','Suhu siang tidak bisa diatur.',[]],
['Kabut kecil pompa DC','Pompa kecil dengan selang dan nozzle.','Murah dan bisa dipasang sendiri.','Butirannya kasar, jadi daun bisa basah. Cocok untuk uji satu sisi.',[B.dc]],
['Mesin kabut 10 titik','Pompa kabut 220 V dengan selang dan nozzle.','Menjangkau area lebih luas.','Nozzle mudah mampet kalau airnya berkapur.',[B.mis]],
['Mesin kabut dan kipas','Kipas membuang udara panas dan lembap.','Paling efektif, dan kelembapan tidak menumpuk.','Mahal dan listriknya besar. Hitung ukuran bangunan dulu.',[B.mis,B.fan]]]},
{id:'listrik',im:'aki',n:'Saat listrik mati',d:'Apa yang tetap menyala ketika listrik padam.',o:[
['Tanpa cadangan','Alat mati, lalu jadwal lanjut saat listrik kembali.','Tidak ada biaya. Jamnya tetap tepat karena punya baterai.','Tidak ada siraman dan pemberitahuan selama padam.',[]],
['UPS mini','Hanya menyalakan ESP32 dan router.','Murah, dan web tetap bisa memberi tahu saat listrik padam.','Pompa tidak ikut menyala.',[B.ups]],
['Inverter dan aki VRLA','Pompa tetap bisa menyiram saat padam.','Aki mudah dicari dan diganti.','Berat, dan umurnya lebih pendek dari LiFePO4.',[B.inv,B.vr,B.chg]],
['Inverter dan aki LiFePO4','Sama, tapi akinya lithium.','Lebih ringan, awet, dan isinya bisa dipakai lebih banyak.','Paling mahal, dan pengisinya harus khusus LiFePO4.',[B.inv,B.li,B.chg]]]},
{id:'air',im:'qual',n:'Cek kualitas air',d:'Mengecek pH dan zat kapur.',o:[
['Strip celup','Celupkan ke air, lalu cocokkan warnanya.','Paling murah. Pilih yang ada pH, GH, dan KH.','Hasilnya kasar dan dicatat manual.',[B.strip]],
['Strip dan test kit cair','Kapur diukur dengan tetes, pH dengan strip.','Hasil kapur lebih teliti.','Tetap manual.',[B.strip,B.api]],
['Sensor analog','pH dan TDS terbaca di web.','Otomatis dengan harga menengah.','Sering dikalibrasi dan kurang cocok direndam terus. Kapur tetap dicek dengan strip.',[B.strip,B.pha,B.tda,B.ads]],
['Sensor RS485 industri','pH dan TDS dipantau terus dari web.','Lebih stabil untuk jangka panjang.','Mahal dan tetap perlu kalibrasi. Kapur tetap dicek dengan strip.',[B.strip,B.phr,B.tdr]]]},
{id:'kabel',im:'drip',n:'Kabel dan pipa',d:'Menyambung semua alat dan mencegah gigitan tikus.',o:[
['Secukupnya','Pelindung hanya di bagian yang rawan tikus.','Lebih murah.','Kabel lain masih bisa digigit.',[B.kab,B.pip]],
['Terlindung penuh','Semua kabel masuk conduit, ditambah penetes cadangan.','Lebih aman dari tikus dan air.','Biayanya mengikuti panjang jalur.',[B.kab2,B.pip2]]]}];
/* urutan mengikuti BELANJA */
const PAKET={hemat:['Hemat','Siram terjadwal dan isi tandon otomatis.',[0,0,0,1,0,0,0,0,0,0,0]],
pas:['Pas','Ditambah pantauan air dan suhu di web.',[1,0,1,1,1,1,1,0,1,1,0]],
lengkap:['Lengkap','Semua otomatis, termasuk pendingin dan listrik cadangan.',[2,1,2,1,2,1,2,3,2,3,1]]};
