# Karakter

## Burung (`assets/characters/birds/`, file `birds_orig_*.png`, buatan sendiri)
| Burung | Kekuatan (ketuk saat terbang) |
|---|---|
| Bobo (default) | **Tanpa kekuatan**, burung biasa |
| Blitz | Petir menyambar dari langit |
| Cika | Hantam lurus ke bawah, meledak saat mendarat |
| Dentum | Bom beruntun 3x |
| Mila | Hujan 4 biji peledak |
| Titan | Hantam gempa |
| Frost | Bekukan area |
| Phoenix | Terbang menyala, jejak api |

- Pemain baru hanya punya Bobo (tanpa kekuatan). Burung lain dibuka dengan koin di menu Karakter.
- **Mode Belajar: semua burung tanpa kekuatan** (tombol skill disembunyikan).
- Kekuatan sudah dilemahkan (ledakan skill 55%, petir/gempa/beku lebih kecil).

## Musuh: Glub (`assets/characters/monsters/`)
Sprite orisinal, dibuat lewat kode: `python3 tools/gen_monsters.py`.
01 blob, 02 cyclops, 03 horned, 04 spiky, 05 helmet, 06 masked (muncul bertahap per dunia), 07 armor (Glub Baja), 08 tnt (Glub TNT), 09 strong, 10 boss, 11 king (Raja Glub, dunia 10). Pemetaan ada di `js/sprites.js` (tabel `PGS` dan fungsi `pigKey`).
Jika gambar gagal dimuat, game memakai gambar vektor bawaan.

## Kesulitan level
Diatur di `js/level.js` (fungsi `play`): menara 1 sampai 5, musuh 1 sampai 12, lantai menara makin tinggi, HP blok dan musuh naik tiap level, jumlah burung makin sedikit dibanding musuh. Level bos tetap 2 menara + bos besar.
