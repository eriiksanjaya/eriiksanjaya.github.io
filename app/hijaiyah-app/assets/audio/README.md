# Folder Audio Pelafalan

Folder ini disiapkan untuk menyimpan rekaman audio makhraj asli di pembaruan berikutnya.

## Contoh penamaan file yang direkomendasikan

- Huruf tanpa harakat: `alif.mp3`, `ba.mp3`, `ta.mp3`, ..., `ya.mp3`
- Huruf berharakat fathah: `ba-fathah.mp3`, `ta-fathah.mp3`
- Huruf berharakat kasrah: `ba-kasrah.mp3`, `ta-kasrah.mp3`
- Huruf berharakat dhammah: `ba-dhammah.mp3`, `ta-dhammah.mp3`

Setelah file audio ditambahkan ke folder ini (dan `public/assets/audio/` untuk Vite), daftarkan pasangan `audioKey` dan path file pada objek `availableAudioMap` di `src/js/config.js`.

Tombol audio akan otomatis berubah dari status **Audio belum tersedia** menjadi tombol pemutar aktif.
