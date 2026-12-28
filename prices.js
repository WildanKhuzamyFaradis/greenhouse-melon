/* Harga dalam ribuan rupiah per satuan. c:1 = dilihat di marketplace 28 Des 2026, c:0 = perkiraan */
const HARGA_TGL='28 Desember 2026';
const BELANJA=[
{id:'inti',n:'1. Inti: siram terjadwal dan tandon',t:'Beli ini dulu. Sudah cukup untuk siram dan isi tandon otomatis.',l:[
['Papan ESP32 dan terminal','Tipe WROOM 38 pin. Satu dipakai, satu cadangan.',2,80,150,0,'panel','ESP32 WROOM 38 pin expansion board'],
['Modul relay terisolasi','Minimal 6 kanal, ada optocoupler.',1,60,150,0,'panel','relay 8 channel optocoupler'],
['Modul RS485, jam DS3231, dan ADS1115','RS485 pilih yang terisolasi. Tambah resistor 150 ohm 0,1%.',1,100,200,0,'jam','modul RS485 isolated'],
['Kontaktor 9 A coil 220 V','Contoh Schneider LC1D09M7. Untuk pompa, kipas, dan kabut.',3,210,386,1,'panel','kontaktor LC1D09M7'],
['ELCB 30 mA 2 kutub','Memutus listrik saat ada kebocoran arus.',1,403,589,1,'panel','ELCB 2P 30mA Schneider'],
['MCB dan penahan petir (SPD)','Ukurannya ditentukan teknisi listrik.',1,300,700,0,'panel','SPD surge arrester 2P'],
['Kotak panel IP65','Sekitar 40 x 60 cm, tahan hujan.',1,400,1200,0,'panel','box panel IP65 40x60'],
['Catu daya 24 V dan 5 V','Model rel DIN, 24 V minimal 5 A.',1,200,500,0,'panel','power supply din rail 24V 5A'],
['Katup bola bermotor 1 inci 24 V','Pastikan ke penjual: harus menutup sendiri saat listrik mati.',1,235,425,1,'fill','motorized ball valve 1 inch 24V'],
['Filter 20 inci jumbo, tahap 1 dan 2','Housing dan isi sedimen 50 dan 10 mikron, drat 1 inci.',2,599,666,1,'filt','housing filter 20 inch jumbo set'],
['Manometer 0-6 bar','Sebelum dan sesudah filter.',2,40,120,0,'filt','manometer 6 bar'],
['Sensor level celup 4-20 mA','Stainless, rentang 0-2 m. Pengganti ultrasonik.',1,945,1750,1,'level','submersible level transmitter 4-20mA'],
['Saklar pelampung stainless','Batas bawah dan batas atas tandon.',2,55,106,1,'float','float switch stainless'],
['Katup pelampung mekanik 1 inci','Pengaman terakhir, bekerja tanpa listrik.',1,325,449,1,'float','pelampung kuningan 1 inch'],
['Katup solenoid 1 inci 24 V DC','Tipe biasanya tertutup. Tanyakan tekanan minimumnya.',2,416,595,1,'valve','solenoid valve 1 inch 24V DC normally closed'],
['Filter disc 1 inci','Minimal 120 mesh.',1,90,203,1,'disc','disc filter 1 inch 120 mesh'],
['Flow sensor 1 inci kuningan','Contoh YF-B10, 2-50 liter per menit.',1,220,325,1,'flow','water flow sensor 1 inch kuningan'],
['Penetes cadangan','Untuk mengganti yang mampet.',1,50,150,0,'drip','drip emitter irigasi tetes'],
['Test kit GH dan KH','Cek kapur sebelum membeli nozzle kabut.',1,87,422,1,'qual','test kit GH KH'],
['Kabel, conduit, kelenjar, dan kawat ram','Tergantung panjang jalur di lokasi.',1,500,1500,0,'panel','conduit kabel listrik'],
['Pipa PVC dan sambungan','Untuk menyambung alat baru.',1,300,800,0,'drip','fitting pipa pvc 1 inch']]},
{id:'suhu',n:'2. Suhu: kipas dan kabut',t:'Setelah siram berjalan lancar.',l:[
['Sensor suhu dan kelembapan RS485','Satu untuk tiap sisi jalan tengah.',2,225,423,1,'temp','sensor suhu kelembaban RS485 modbus'],
['Pelindung radiasi matahari','Versi pabrikan bisa di atas 2 juta, jadi hitungan ini untuk versi rakitan.',2,100,350,0,'temp','radiation shield sensor suhu'],
['Kipas exhaust 24 inci 220 V','Hitung ulang jumlahnya setelah ukuran bangunan pasti.',1,2462,3533,1,'fan','exhaust fan 24 inch 220V'],
['Paket pompa kabut dan nozzle','10-17 titik. Pilih nozzle anti-tetes.',1,1300,2000,1,'mist','paket misting nozzle 10 titik']]},
{id:'aki',n:'3. Listrik cadangan',t:'Kalau listrik di lokasi sering padam.',l:[
['Inverter gelombang murni 1.000 W','Pilih yang jelas dayanya. Yang cuma ratusan ribu berisiko tidak kuat menyalakan pompa.',1,2106,3500,1,'aki','inverter pure sine wave 1000W suoer'],
['Aki VRLA 12 V 100 Ah','Ukuran pastinya mengikuti lama padam.',1,2200,4250,1,'aki','aki VRLA 12V 100Ah'],
['Pengisi aki dan pemindah otomatis','Tidak perlu kalau inverternya sudah punya keduanya.',1,250,600,0,'aki','charger aki 12V ATS']]},
{id:'mutu',n:'4. Kualitas air',t:'Bisa ditunda. Sementara ukur manual dengan pH meter biasa.',l:[
['Sensor pH air RS485','Pilih untuk air, bukan sensor tanah.',1,2099,3060,1,'qual','sensor pH air RS485'],
['Sensor TDS/EC air RS485','Pilih untuk air, bukan sensor tanah.',1,1970,2498,1,'qual','sensor TDS air RS485'],
['Filter karbon 20 inci jumbo','Hanya kalau airnya berkaporit, misalnya PDAM.',1,599,759,1,'filt','housing big blue 20 carbon CTO']]}];
