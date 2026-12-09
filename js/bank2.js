/* Bank soal tambahan (v10): IPA +32 soal, Bahasa Inggris +~140 soal (kosakata dan bentuk kata kerja tak beraturan). Format baris IPA: soal|jawaban|pengecoh;pengecoh;pengecoh|penjelasan|subtopik */
(function(){
const LM='Listrik & Magnet',PS='Pewarisan Sifat',BT='Bioteknologi',BM='Bumi & Tata Surya',KM='Kimia & Materi';
const RAW=`Rumus hukum Ohm adalah ...|V = I × R|V = I / R;V = R / I;I = V × R|Tegangan sama dengan kuat arus dikali hambatan.|${LM}
Alat untuk mengukur tegangan listrik disebut ...|Voltmeter|Amperemeter;Ohmmeter;Barometer|Voltmeter dipasang paralel dengan komponen.|${LM}
Pada rangkaian seri, kuat arus di setiap titik ...|sama besar|berbeda-beda;terbagi sesuai hambatan;selalu nol|Rangkaian seri hanya punya satu jalur arus.|${LM}
Pada rangkaian paralel, tegangan pada tiap cabang ...|sama besar|dijumlahkan;berbeda sesuai hambatan;selalu nol|Cabang paralel terhubung ke titik tegangan yang sama.|${LM}
Kutub senama pada magnet akan ...|tolak-menolak|tarik-menarik;diam;saling menempel|Senama tolak-menolak, tak senama tarik-menarik.|${LM}
Prinsip kerja generator adalah ...|induksi elektromagnetik|elektrolisis;efek fotolistrik;reaksi nuklir|GGL induksi muncul saat kumparan memotong garis gaya magnet.|${LM}
Transformator step-up memiliki ...|lilitan sekunder lebih banyak|lilitan primer lebih banyak;jumlah lilitan sama;tanpa lilitan|Np < Ns menaikkan tegangan.|${LM}
Daya listrik dirumuskan ...|P = V × I|P = V / I;P = I / V;P = R / I|Daya = tegangan × kuat arus.|${LM}
Satuan energi listrik pada tagihan PLN adalah ...|kWh|kVA;kΩ;kA|1 kWh = penggunaan 1 kW selama 1 jam.|${LM}
Komponen pengaman dari arus berlebih adalah ...|sekering|resistor;kapasitor;dioda|Sekering putus bila arus melebihi batas.|${LM}
Unit pewarisan sifat berupa segmen DNA disebut ...|gen|kromosom;nukleotida;ribosom|Gen terletak pada kromosom.|${PS}
Genotipe Tt menunjukkan individu ...|heterozigot|homozigot dominan;homozigot resesif;haploid|Dua alel berbeda = heterozigot.|${PS}
Persilangan Tt × Tt menghasilkan rasio fenotipe ...|3 : 1|1 : 1;1 : 2 : 1;9 : 3 : 3 : 1|TT, Tt, Tt tampak dominan; tt resesif.|${PS}
Jumlah kromosom sel tubuh manusia adalah ...|46|23;44;48|23 pasang kromosom = 46.|${PS}
Pembelahan sel yang menghasilkan gamet adalah ...|meiosis|mitosis;amitosis;fertilisasi|Meiosis mengurangi kromosom menjadi separuh.|${PS}
Tokoh yang meletakkan dasar hukum pewarisan sifat adalah ...|Gregor Mendel|Charles Darwin;Louis Pasteur;Robert Hooke|Mendel meneliti kacang ercis.|${PS}
Pembuatan tempe memanfaatkan jamur ...|Rhizopus oryzae|Lactobacillus;Acetobacter xylinum;Saccharomyces cerevisiae|Rhizopus mengubah kedelai menjadi tempe.|${BT}
Nata de coco dibuat dengan bantuan bakteri ...|Acetobacter xylinum|Rhizopus oryzae;Lactobacillus;Saccharomyces|Bakteri membentuk selulosa pada air kelapa.|${BT}
Contoh bioteknologi modern adalah ...|rekayasa genetika|pembuatan tape;pembuatan yoghurt;pembuatan oncom|Bioteknologi modern memanipulasi gen.|${BT}
Tanaman hasil kultur jaringan secara genetik ...|identik dengan induknya|berbeda dari induknya;campuran dua induk;selalu mutan|Kultur jaringan adalah perbanyakan vegetatif (klon).|${BT}
Planet terbesar di tata surya adalah ...|Jupiter|Saturnus;Neptunus;Bumi|Jupiter adalah planet gas raksasa terbesar.|${BM}
Gerhana bulan terjadi saat ...|Bumi berada di antara Matahari dan Bulan|Bulan di antara Matahari dan Bumi;Matahari di antara Bumi dan Bulan;Bulan terjauh dari Bumi|Bayangan Bumi menutupi Bulan.|${BM}
Pergantian siang dan malam disebabkan oleh ...|rotasi Bumi|revolusi Bumi;rotasi Bulan;kemiringan Bulan|Bumi berputar pada porosnya setiap ±24 jam.|${BM}
Pergantian musim terutama disebabkan oleh ...|revolusi Bumi dan kemiringan sumbunya|rotasi Bumi;revolusi Bulan;gerhana|Sumbu Bumi miring 23,5°.|${BM}
Lapisan atmosfer tempat terjadinya cuaca adalah ...|troposfer|stratosfer;mesosfer;termosfer|Troposfer adalah lapisan paling bawah.|${BM}
Lapisan Bumi yang paling tebal adalah ...|mantel|kerak;inti luar;inti dalam|Mantel tebalnya sekitar 2.900 km.|${BM}
Lambang unsur natrium adalah ...|Na|N;Ni;Ng|Natrium berasal dari kata Latin natrium.|${KM}
Rumus kimia air adalah ...|H₂O|HO₂;H₂O₂;OH|Dua atom hidrogen dan satu atom oksigen.|${KM}
Zat dengan pH 3 bersifat ...|asam|basa;netral;garam|pH < 7 bersifat asam.|${KM}
Perubahan wujud padat menjadi gas langsung disebut ...|menyublim|mengembun;melebur;membeku|Contoh: kapur barus.|${KM}
Partikel bermuatan negatif dalam atom adalah ...|elektron|proton;neutron;inti|Elektron mengelilingi inti atom.|${KM}
Campuran yang merata dan tidak tampak berbeda disebut ...|homogen|heterogen;suspensi;koloid kasar|Contoh: larutan gula.|${KM}`;
RAW.split('\n').forEach(l=>{const p=l.split('|');IPA.push([p[0],p[1],p[2].split(';'),p[3],p[4]])});
const V='abundant:melimpah;reluctant:enggan;ancient:kuno;brief:singkat;achieve:mencapai;accurate:tepat;adequate:memadai;ambitious:berambisi;anxious:cemas;benefit:manfaat;brave:berani;cautious:berhati-hati;challenge:tantangan;generous:dermawan;honest:jujur;improve:memperbaiki;ignore:mengabaikan;suggest:menyarankan;urgent:mendesak;vanish:lenyap;wander:berkelana;fragile:rapuh;genuine:asli;harmful:merugikan;prevent:mencegah;rapid:cepat;remove:menyingkirkan;rare:langka;strict:tegas;tiny:sangat kecil;victory:kemenangan;wealthy:kaya;witness:saksi;borrow:meminjam;crowded:padat;delicious:lezat;environment:lingkungan;exhausted:kelelahan'.split(';').map(x=>x.split(':'));
V.forEach(([w,m],i)=>{const o=V.filter((_,j)=>j!=i).sort(()=>Math.random()-.5).slice(0,3).map(x=>x[1]);ENG.push(['Arti kata "'+w+'" adalah ...',m,o,w+' = '+m+'.','Vocabulary'])});
const IV='begin:began:begun;break:broke:broken;bring:brought:brought;buy:bought:bought;choose:chose:chosen;come:came:come;do:did:done;draw:drew:drawn;drink:drank:drunk;drive:drove:driven;eat:ate:eaten;fall:fell:fallen;fly:flew:flown;forget:forgot:forgotten;give:gave:given;go:went:gone;grow:grew:grown;know:knew:known;ride:rode:ridden;rise:rose:risen;see:saw:seen;sing:sang:sung;speak:spoke:spoken;swim:swam:swum;take:took:taken;teach:taught:taught;write:wrote:written;wear:wore:worn'.split(';').map(x=>x.split(':'));
const pad=(a,c,x)=>{const s=new Set(x.filter(v=>v!=c));['ed','en','d','ing'].forEach(e=>{if(s.size<3)s.add(a+e)});return[...s].slice(0,3)};
IV.forEach(([a,b,c])=>{const t=a+' – '+b+' – '+c+' (V1 – V2 – V3).';
ENG.push(['Bentuk lampau (V2) dari "'+a+'" adalah ...',b,pad(a,b,[a,c,a+'ed']),t,'Grammar']);
ENG.push(['Bentuk past participle (V3) dari "'+a+'" adalah ...',c,pad(a,c,[a,b,a+'ed']),t,'Grammar'])});
})();
