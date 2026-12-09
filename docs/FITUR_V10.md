# Perubahan v10
- **Soal baru**: IPA +32 soal, Bahasa Inggris +~94 soal (38 kosakata, bentuk kata kerja tak beraturan V2/V3). File: `js/bank2.js`.
- **Ulang soal salah**: soal yang salah disimpan (maks 40) dan muncul lagi beberapa soal kemudian sampai dijawab benar; soal yang baru muncul tidak diulang dalam 60 soal terakhir. Jumlahnya tampil di Laporan Belajar.
- **Ikon & manifest**: `manifest.webmanifest` dan ikon di `assets/images/icons` agar bisa "Tambah ke layar utama". Game berjalan online (Matter.js dari CDN), tanpa mode offline.
- **Cadangan progres**: Pengaturan > Cadangkan / Pulihkan (kode teks atau file .txt).
- **Bos multi-fase**: pada HP 66% dan 33% bos masuk fase baru (perisai singkat, pulih sedikit, TNT berjatuhan; fase 3 memunculkan glub pembantu). Tidak aktif di Mode Belajar.
- **Glub baru** (dunia 3 ke atas, bukan Mode Belajar): Glub TNT (meledak saat kalah, berpendar merah) dan Glub Baja (HP x1,8).
- **Efek baru** (`js/fx2.js`): latar dunia PNG, sinar matahari berputar, vignette, partikel bergambar (bintang, asap, bara, serpihan), jejak bercahaya di belakang burung, ledakan berlapis + kilat layar, ring gelombang pada skill, kilat dan cincin fase bos. Mati otomatis jika "Kurangi efek" aktif.
- **Gambar PNG** tertata di `assets/images/` (dibuat oleh `tools/gen_assets.py`): `backgrounds/` (10 latar 1280x720), `thumbs/`, `effects/`, `textures/` (kayu, batu, es, kaca, logam, TNT), `badges/` (7 lencana), `logo/`, `icons/`. Yang sudah dipakai game: backgrounds, effects, icons. Siap pakai berikutnya: textures, badges, logo, thumbs.
