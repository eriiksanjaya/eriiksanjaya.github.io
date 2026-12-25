# Teman Hijaiyah

Aplikasi belajar huruf hijaiyah untuk anak TK. Dibuat sebagai web app mobile-first dengan HTML, Tailwind CSS, dan JavaScript modular tanpa proses build.

## Fitur

- 29 huruf hijaiyah tanpa harakat.
- Materi fathah (bunyi a), kasrah (bunyi i), dan dhammah (bunyi u).
- Materi gabungan dengan urutan **dari kiri ke kanan: u · i · a**. Contoh: بُ · بِ · بَ (bu · bi · ba), تَ? Tidak — urutan tampil tetap u, i, a: تُ · تِ · تَ (tu · ti · ta).
- Tombol dengarkan menggunakan suara Arab dari Web Speech API browser/perangkat.
- Kuis tebak bunyi dengan umpan balik.
- Progres huruf tersimpan di `localStorage` pada perangkat/browser yang sama.
- Desain responsif mengikuti palet dan gaya ESL Pals yang diberikan.

## Menjalankan aplikasi

Karena JavaScript menggunakan ES Modules, jalankan melalui server lokal (bukan membuka `index.html` langsung dengan `file://`).

Contoh dengan Python bawaan:

```bash
cd hijaiyah-app
python3 -m http.server 8080
```

Buka `http://localhost:8080` dari browser. Untuk mencoba melalui ponsel, gunakan alamat IP komputer pada jaringan Wi-Fi yang sama, misalnya `http://192.168.1.10:8080`.

## Struktur file

```text
hijaiyah-app/
├── index.html
├── styles.css
├── README.md
└── js/
    ├── app.js
    ├── config.js
    └── data/
        └── hijaiyah.js
```

## Mengubah materi dan tampilan

- `js/data/hijaiyah.js`: urutan huruf, bentuk Arab, dan transliterasi.
- `js/config.js`: nama aplikasi, kategori materi, urutan harakat, dan navigasi.
- `styles.css`: font Arab, ukuran komponen khusus, dan detail tampilan.
- `index.html`: Tailwind CDN dan konfigurasi warna Tailwind.

## Font Uthmanic Hafs

`styles.css` memakai URL font yang diberikan:

- WOFF2: `https://verses.quran.foundation/fonts/quran/hafs/uthmanic_hafs/UthmanicHafs1Ver18.woff2`
- TTF: `https://verses.quran.foundation/fonts/quran/hafs/uthmanic_hafs/UthmanicHafs1Ver18.ttf`

Font dimuat dari host tersebut saat aplikasi dibuka sehingga perlu koneksi internet. Tailwind Play CDN dan Google Fonts untuk Plus Jakarta Sans juga memerlukan internet. Untuk distribusi offline/produksi, unduh font ke `assets/fonts/`, ubah `@font-face` menjadi path lokal, dan gunakan Tailwind CSS hasil build lokal.

## Catatan pengucapan

Audio menggunakan `SpeechSynthesis` browser dengan locale `ar-SA`. Ketersediaan dan kualitas suara Arab bergantung pada perangkat/browser yang digunakan. Untuk materi fonetik anak yang membutuhkan pelafalan baku, audio rekaman guru/ustazah lebih disarankan.

## Catatan urutan dan ejaan

- Kolom gabungan ditampilkan LTR secara eksplisit: dhammah/u di kiri, kasrah/i di tengah, fathah/a di kanan.
- Alif memakai bentuk hamzah pembawa vokal pada contoh bunyi pendek: أَ, إِ, أُ.
- Data dasar memuat 29 bentuk termasuk hamzah; لا tidak dimasukkan sebagai huruf tersendiri karena merupakan gabungan lam + alif.
