# Eksperimen 1 · PRD Only

Pencarian UMM Institutional Repository untuk Eksperimen A (baseline) mata kuliah Rekayasa Interaksi. Aplikasi dibangun oleh AI coding agent hanya dari satu dokumen kebutuhan, yaitu PRD di bawah ini.

| Yang ditunjukkan | Tautan |
| --- | --- |
| Repo GitHub | [mecaaww/rekayasa-interaksi-eksperimen-1-umm](https://github.com/mecaaww/rekayasa-interaksi-eksperimen-1-umm) |
| PRD | [Product Requirements Document](#product-requirements-document) di README ini |
| Changelog | [CHANGELOG.md](CHANGELOG.md) |
| Source code | [dist/](dist/) untuk aplikasi, [tests/](tests/) untuk pengujian |
| Deployment web | **https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/** |

Eksperimen 2 (PRD + UX Skill) berada di repository terpisah: [mecaaww/rekayasa-interaksi-eksperimen-2-umm](https://github.com/mecaaww/rekayasa-interaksi-eksperimen-2-umm).

---

## Product Requirements Document

Perbaikan Pencarian UMM Institutional Repository

**Versi:** 1.1  
**Eksperimen:** 1 / A, PRD Only  
**Tanggal revisi:** 17 November 2026

### Tujuan dan pengguna

Mahasiswa menggunakan UMM Institutional Repository untuk mencari referensi tugas akhir. Perbaikan ini bertujuan agar mereka dapat memulai pencarian dengan mudah, mengganti kata kunci langsung dari halaman hasil, serta mempersempit hasil melalui Advanced Search yang mudah dipahami.

Dalam riset WS 5–7, R1 harus kembali ke halaman sebelumnya untuk mencari ulang. R2 kesulitan memahami beberapa kolom Advanced Search. R3 kesulitan menemukan cara memulai pencarian dan menentukan tindakan setelah hasil muncul.

### Cakupan dan prioritas

Cakupan meliputi halaman awal, halaman hasil, dan formulir Advanced Search. Akses ke detail karya mendukung tindakan dari halaman hasil. Perubahan akun, unggah karya, dan algoritma pencarian berada di luar cakupan perbaikan ini.

Pencarian ulang dari halaman hasil (UX01) menjadi fokus pertama karena hambatan ini muncul pada R1 dan R3. UX02, UX03, UX04, dan UX06 mendukung alur utama. Konteks hasil (UX05) merupakan kebutuhan pendukung.

### Alur yang diusulkan

Pencarian awal. Halaman awal → masukkan kata kunci → pilih Cari → tinjau hasil.

Pencarian ulang. Halaman hasil → ganti kata kunci → pilih Cari → tinjau hasil terbaru.

Advanced Search. Halaman hasil → buka Advanced Search → isi kriteria → terapkan → tinjau hasil → ubah kriteria bila perlu.

### Dasar penyusunan

WS 3 User dan Stakeholder, WS 5 User Interview versi revisi, WS 6 Empathy Map dan Persona, WS 7 User Journey, serta pemetaan kebutuhan dan User Stories di WS 8.

### Kebutuhan produk

#### UX01 Pencarian ulang dari halaman hasil

**Prioritas.** P1 Fokus pertama

**Kebutuhan pengguna.** Pengguna membutuhkan cara mengganti kata kunci tanpa kembali ke halaman sebelumnya agar pencarian ulang lebih praktis.

**Fungsi yang diusulkan.** Sistem menyediakan kolom kata kunci dan tindakan Cari pada halaman hasil untuk menjalankan pencarian ulang.

**Kriteria penerimaan.** Pengguna dapat mencari dengan kata kunci baru dari halaman hasil tanpa kembali ke halaman awal atau meminta arahan fasilitator.

#### UX02 Akses pencarian awal

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan kejelasan tempat memulai pencarian agar dapat bertindak tanpa menebak fungsi elemen halaman.

**Fungsi yang diusulkan.** Sistem menampilkan akses pencarian utama dengan label Kata kunci dan Cari yang konsisten.

**Kriteria penerimaan.** Pengguna dapat mengenali tempat memasukkan kata kunci dan memulai pencarian tanpa membuka menu yang tidak terkait atau meminta arahan.

#### UX03 Petunjuk isian Advanced Search

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan pemahaman fungsi dan cara mengisi kolom agar dapat memasukkan kriteria dengan yakin.

**Fungsi yang diusulkan.** Sistem menyediakan label, penjelasan, contoh, dan status wajib atau opsional pada tiap kolom Advanced Search.

**Kriteria penerimaan.** Pengguna dapat menjelaskan fungsi kolom dan mengisinya sesuai petunjuk tanpa arahan. Petunjuk tetap terbaca saat pengguna mengetik.

### Kebutuhan produk lanjutan

#### UX04 Penyesuaian kriteria pencarian

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan arah untuk mempersempit dan menyesuaikan pencarian agar hasil sesuai kebutuhan referensi.

**Fungsi yang diusulkan.** Sistem menyediakan akses Advanced Search, petunjuk, tindakan Terapkan pencarian, dan Ubah kriteria.

**Kriteria penerimaan.** Dari halaman hasil, pengguna dapat menemukan Advanced Search, menerapkan kriteria sesuai skenario, lalu mengubahnya tanpa arahan.

#### UX05 Konteks hasil pencarian

**Prioritas.** P2 Sedang

**Kebutuhan pengguna.** Pengguna membutuhkan konteks pencarian yang jelas untuk memahami hasil dan menentukan penyesuaian.

**Fungsi yang diusulkan.** Sistem menampilkan kata kunci atau kriteria aktif pada hasil dan memperbaruinya setelah pencarian berubah.

**Kriteria penerimaan.** Pengguna dapat menyebutkan kata kunci atau kriteria aktif secara benar setelah pencarian awal dan setelah perubahan pencarian.

#### UX06 Tindakan setelah hasil muncul

**Prioritas.** P1 Tinggi

**Kebutuhan pengguna.** Pengguna membutuhkan kejelasan pilihan langkah setelah hasil muncul agar dapat melanjutkan sesuai tujuan.

**Fungsi yang diusulkan.** Sistem menyediakan label tindakan melihat detail, mencari ulang, dan Advanced Search pada halaman hasil.

**Kriteria penerimaan.** Pengguna dapat memilih tindakan yang sesuai skenario pada halaman hasil tanpa mencoba menu yang tidak terkait atau meminta arahan.

### Ketentuan label dan font

Bagian pencarian dengan kriteria tambahan menggunakan label **Advanced Search** pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagiannya. Label ini menggantikan Pencarian lanjutan. Tindakan **Cari**, **Terapkan pencarian**, **Ubah kriteria**, dan **Lihat detail** tetap memakai istilah tersebut.

Seluruh teks antarmuka menggunakan **DM Sans**, termasuk judul beranda, judul bagian, judul hasil, judul detail karya, label, isi, dan tombol. Font ini sama dengan font judul karya pada daftar hasil yang dijadikan contoh oleh pengguna. Font cadangan adalah Arial dan sans-serif. Tidak menggunakan Times New Roman atau font serif lainnya. Ukuran dan bobot teks boleh berbeda untuk menjaga hierarki dan keterbacaan pada desktop serta ponsel.

### Batas implementasi Eksperimen 1

Hasil berupa prototipe web untuk mencoba halaman awal, hasil pencarian, Advanced Search, dan detail karya. Koleksi prototipe menggunakan data contoh yang diberi penanda; tidak mengklaim terhubung dengan database UMM atau menyediakan berkas karya asli.

Dokumen ini menjadi satu dokumen kebutuhan produk untuk Eksperimen 1. Revisi versi 1.1 mempertahankan enam kebutuhan UX01–UX06 dan menambahkan arahan label serta font yang diminta pengguna. Dokumen spesifikasi Eksperimen 2 tidak digunakan.

---

## Cara mencoba

1. Cari `usability` dari beranda. Empat karya contoh akan muncul.
2. Ganti kata kunci menjadi `machine learning` langsung di halaman hasil. Satu karya akan muncul.
3. Buka **Ubah kriteria**, kosongkan kata kunci, lalu isi penulis `Nadia`, tahun awal dan akhir `2024`, program studi `Informatika`, serta jenis karya `Artikel`.
4. Pilih **Terapkan pencarian**, lalu **Lihat detail**.
5. Kembali ke hasil. Kata kunci dan kriteria sebelumnya tetap tersedia.
6. Coba kata kunci yang tidak ada atau tahun awal lebih besar dari tahun akhir untuk melihat respons aplikasi.

## Menjalankan di komputer

Diperlukan Node.js. Tidak ada paket yang perlu diinstal.

```sh
npm start
```

Buka http://127.0.0.1:4173 di browser. Jalankan dari folder proyek. Jangan membuka `dist/index.html` langsung sebagai `file://`, karena aplikasi menggunakan JavaScript modules.

Jika port digunakan aplikasi lain, tentukan `PORT`, misalnya pada PowerShell:

```powershell
$env:PORT = '4174'
npm start
```

## Pengujian

```sh
npm test
```

Sepuluh tes menguji pencarian, kombinasi kriteria, tahun, pencarian ulang, hasil kosong, dan penyimpanan kriteria dalam URL. Bukti pemeriksaan browser ada di `catatan/bukti/`.

Pemeriksaan browser bersifat opsional: sediakan Playwright, jalankan server lokal, lalu jalankan `node tests/browser-check.mjs`. `PLAYWRIGHT_ENTRY` dapat menunjuk berkas `playwright/index.mjs`, dan `BROWSER_EXECUTABLE` dapat menunjuk executable Chrome.

## Deployment

Aplikasi berupa file statis di folder `dist/`. Branch `gh-pages` berisi salinan isi `dist/` dan dipublikasikan oleh GitHub Pages ke https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/. Setelah aplikasi di `dist/` diubah, perbarui juga branch `gh-pages` agar situsnya ikut berubah.

Hosting awal yang dikonfigurasi di `.openai/hosting.json` bersifat privat dan hanya bisa dibuka dengan akun pemilik.

## Struktur

- `PRD.md`: berkas PRD asli yang menjadi input eksperimen. Hash-nya tercatat di `catatan/provenance.json`, jadi berkas ini tidak diubah. Isinya sama dengan bagian PRD di README ini.
- `CHANGELOG.md`: riwayat perubahan per versi.
- `dist/`: aplikasi yang dipublikasikan, terdiri dari HTML, CSS, JavaScript, dan 12 karya fiktif.
- `tests/`: tes fungsi dan alur browser.
- `catatan/`: asal sumber, [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md), [hasil pemeriksaan](catatan/HASIL-EKSPERIMEN.md), dan screenshot.
- `server.mjs`: server lokal tanpa dependensi tambahan.

## Batas cakupan

Aplikasi ini adalah prototipe antarmuka untuk eksperimen akademik, bukan situs resmi UMM. Semua judul, penulis, dan abstrak pada koleksi merupakan data contoh. Tidak ada koneksi ke database UMM, akun pengguna, unggah karya, atau unduh dokumen asli. Pencocokan teks lokal hanya menyediakan respons demo dan tidak menggantikan algoritma repository.

Kriteria aktif disimpan di URL sehingga tautan dapat dibuka ulang. Seluruh antarmuka menggunakan DM Sans dari Google Fonts dengan fallback Arial/sans-serif. Tidak ada analytics atau pengiriman kata kunci pencarian ke server.

Keberhasilan pengguna menyelesaikan tugas tanpa arahan masih perlu diuji dengan responden. Kelulusan tes teknis tidak membuktikan keberhasilan uji pengguna.

Versi awal tersimpan pada tag `eksperimen-1-v1`, dan revisi Advanced Search serta DM Sans pada tag `eksperimen-1-v1.1`.
