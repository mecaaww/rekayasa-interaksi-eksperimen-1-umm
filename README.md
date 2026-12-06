# Eksperimen 1 Pencarian Repository UMM

Aplikasi baseline berdasarkan PRD WS 8 untuk mempermudah pencarian referensi pada UMM Institutional Repository. `PRD.md` versi 1.2 mencakup Dashboard, Advanced Search, dan tipografi DM Sans.

- Repository: https://github.com/mecaaww/rekayasa-interaksi-eksperimen-1-umm
- Hosting privat: https://marsya-repository-umm-eksperimen-1.teal-pony-8760.chatgpt.site
- [Dashboard di demo](https://marsya-repository-umm-eksperimen-1.teal-pony-8760.chatgpt.site/#/dashboard)
- Hasil pemeriksaan: [catatan/HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md)
- Riwayat prompt dan iterasi: [catatan/PROMPT-DAN-ITERASI.md](catatan/PROMPT-DAN-ITERASI.md)

## Yang bisa dicoba

Buka **Dashboard** untuk melihat ringkasan koleksi contoh. Pilih jenis karya untuk membuka hasil yang sudah terfilter. Di bagian **Dokumen masukan**, buka PRD untuk melihat kebutuhan Eksperimen 1 dan Change log untuk menelusuri revisinya.

1. Cari `usability` dari beranda. Empat karya contoh akan muncul.
2. Ganti kata kunci menjadi `machine learning` langsung di halaman hasil. Satu karya akan muncul.
3. Buka **Ubah kriteria**, kosongkan kata kunci, lalu isi penulis `Nadia`, tahun awal dan akhir `2024`, program studi `Informatika`, serta jenis karya `Artikel`.
4. Pilih **Terapkan pencarian**, lalu **Lihat detail**.
5. Kembali ke hasil. Kata kunci dan kriteria sebelumnya tetap tersedia.
6. Coba kata kunci yang tidak ada atau tahun awal lebih besar dari tahun akhir untuk melihat respons aplikasi.

## Menjalankan di komputer

Diperlukan Node.js. Tidak ada paket aplikasi yang perlu diinstal.

```sh
npm start
```

Buka http://127.0.0.1:4173 di browser. Jalankan dari folder proyek. Jangan membuka `dist/index.html` langsung sebagai `file://`, karena aplikasi menggunakan JavaScript modules.

Jika port digunakan aplikasi lain, tentukan `PORT`, misalnya pada PowerShell:

```powershell
$env:PORT = '4174'
npm start
```

## Pemeriksaan

```sh
npm test
```

Sepuluh tes menguji pencarian, kombinasi kriteria, tahun, pencarian ulang, hasil kosong, dan penyimpanan kriteria dalam URL. Bukti pemeriksaan browser ada di `catatan/bukti/`.

Untuk menjalankan ulang pemeriksaan browser secara opsional, sediakan Playwright pada lingkungan pengujian dan jalankan `node tests/browser-check.mjs` saat server lokal aktif. `PLAYWRIGHT_ENTRY` dapat menunjuk berkas `playwright/index.mjs`, dan `BROWSER_EXECUTABLE` dapat menunjuk executable Chrome. Keduanya hanya diperlukan untuk pemeriksaan, bukan untuk memakai aplikasi.

## Struktur

- `PRD.md`: PRD Markdown dengan enam kebutuhan WS 8 dan revisi label serta font dari pengguna; tanpa spesifikasi Eksperimen 2.
- `dist/`: aplikasi yang dipublikasikan, terdiri dari HTML, CSS, JavaScript, dan 12 karya fiktif.
- `tests/`: tes fungsi dan alur browser.
- `catatan/`: asal sumber, catatan iterasi, hasil teknis, dan screenshot.
- `server.mjs`: server lokal tanpa dependensi tambahan.
- `.openai/hosting.json`: identitas dan konfigurasi hosting privat.

## Batas cakupan

Aplikasi ini adalah prototipe antarmuka untuk eksperimen akademik, bukan situs resmi UMM. Semua judul, penulis, dan abstrak pada koleksi merupakan data contoh. Tidak ada koneksi ke database UMM, akun pengguna, unggah karya, atau unduh dokumen asli. Pencocokan teks lokal hanya menyediakan respons demo; tidak menggantikan algoritma repository.

Kriteria aktif disimpan di URL sehingga tautan dapat dibuka ulang. Seluruh antarmuka menggunakan DM Sans dari Google Fonts dengan fallback Arial/sans-serif. Tidak ada analytics atau pengiriman kata kunci pencarian ke server.

Keberhasilan pengguna menyelesaikan tugas tanpa arahan masih perlu diuji dengan responden. Kelulusan tes teknis tidak membuktikan keberhasilan uji pengguna.

## Penyimpanan baseline

Git mencatat input awal, implementasi, dan perbaikan yang ditemukan pada pemeriksaan. Versi awal tersimpan pada tag `eksperimen-1-v1`; gunakan tag `eksperimen-1-v1.1` untuk revisi Advanced Search dan DM Sans. Saat mengerjakan Eksperimen 2, gunakan folder atau branch terpisah dan pertahankan baseline ini agar perbandingan dapat ditelusuri.
