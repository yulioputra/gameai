# Mode Belajar (target: SMP kelas 9)
Menu utama > Mode Belajar. Tiga mata pelajaran, masing-masing punya progres level, bintang, dan statistik sendiri.

| Mata pelajaran | Subtopik | Jenis soal |
|---|---|---|
| Matematika | Pangkat & Akar, Persamaan Kuadrat, Bangun Ruang Sisi Lengkung, Statistika & Peluang | dibuat otomatis (angka acak, kesulitan naik dengan level) |
| IPA | Listrik & Magnet, Pewarisan Sifat, Bioteknologi, Bumi & Tata Surya, Kimia & Materi | bank 29 soal + soal hukum Ohm otomatis |
| Bahasa Inggris | Grammar (tenses, conditional, passive, reported speech, preposisi), Vocabulary | bank 24 soal |

**Cara main**: soal tampil di atas layar, setiap glub membawa satu jawaban. Tembak glub dengan jawaban benar; setelah benar, soal baru muncul dan jawaban di glub tersisa diacak ulang. Glub salah yang kena = 1 kesalahan, jawaban benar + penjelasan singkat ditampilkan. Bintang: 3 = tanpa salah, 2 = maksimal 1 salah, 1 = selesai. Setelah menang tampil kartu "Tahukah kamu?".
**Laporan Belajar**: akurasi per mata pelajaran dan daftar subtopik yang perlu diulang (setelah minimal 3 soal per subtopik).

## Mengubah / menambah soal (js/edu.js)
- Bank soal: array `IPA` dan `ENG`. Format: `[soal, jawaban benar, [3 pengecoh], penjelasan, subtopik]` (pengecoh tambahan diambil otomatis dari jawaban soal lain).
- Soal matematika: objek `GEN` (satu fungsi per subtopik, mengembalikan `{q, a, d, x, s}`: soal, jawaban, daftar pengecoh minimal 6, penjelasan, subtopik).
- Kartu fakta: `EFACT`. Mata pelajaran baru: tambah di `EDN`, `EIC`, `EDS`, `EFACT`, dan tangani di `genQ`.
Isi soal sebaiknya dicek oleh guru dan disesuaikan dengan kurikulum yang dipakai sekolah.
