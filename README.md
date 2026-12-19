# Eksperimen 1: PRD Only

| Identitas | Keterangan |
| --- | --- |
| Nama | Rima Marsya Putri Sabrina |
| NIM | 202310370311425 |
| Kelas | Rekayasa Interaksi C |

Repository ini berisi prototipe perbaikan pencarian UMM Institutional Repository untuk tugas mata kuliah Rekayasa Interaksi. Pada Eksperimen 1, aplikasi dibangun oleh AI coding agent hanya berdasarkan satu dokumen, yaitu PRD. Hasilnya dibandingkan dengan Eksperimen 2, yang memakai PRD yang sama ditambah dokumen UX Skill.

Versi terbaru adalah versi 1.2. Aplikasi terdiri atas halaman beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya.

- Website: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/
- Repository Eksperimen 2 (PRD + UX Skill): https://github.com/mecaaww/rekayasa-interaksi-eksperimen-2-umm

## Daftar Isi

1. [Product Requirements Document (PRD)](#1-product-requirements-document-prd)
2. [Changelog](#2-changelog)
3. [File Proyek](#3-file-proyek)
4. [Link Website](#4-link-website)
5. [Menjalankan di Komputer](#5-menjalankan-di-komputer)
6. [Pengujian](#6-pengujian)
7. [Batasan](#7-batasan)

Bagian 1 sampai 4 berisi kelengkapan yang diminta pada tugas, yaitu PRD dalam bentuk README, CHANGELOG.md, file proyek, dan link website.

## 1. Product Requirements Document (PRD)

Isi bagian ini sama dengan berkas [PRD.md](PRD.md).

| Keterangan | Isi |
| --- | --- |
| Produk | Perbaikan Pencarian UMM Institutional Repository |
| Versi | 1.2 |
| Eksperimen | Eksperimen 1 (PRD Only) |
| Tanggal revisi | 6 Desember 2026 |
| Catatan | Penulisan dirapikan pada 18 Desember 2026 tanpa mengubah isi kebutuhan |

### 1.1 Tujuan dan Pengguna

Mahasiswa menggunakan UMM Institutional Repository untuk mencari referensi tugas akhir. Perbaikan ini bertujuan agar mahasiswa dapat memulai pencarian dengan mudah, mengganti kata kunci langsung dari halaman hasil, dan mempersempit hasil melalui Advanced Search yang mudah dipahami.

Riset pada WS 5 sampai WS 7 menemukan tiga hambatan. R1 harus kembali ke halaman sebelumnya untuk mencari ulang. R2 kesulitan memahami beberapa kolom Advanced Search. R3 kesulitan menemukan cara memulai pencarian dan menentukan tindakan setelah hasil muncul.

### 1.2 Dasar Penyusunan

PRD ini disusun dari WS 3 (User dan Stakeholder), WS 5 (User Interview versi revisi), WS 6 (Empathy Map dan Persona), WS 7 (User Journey), serta pemetaan kebutuhan dan User Stories pada WS 8.

### 1.3 Cakupan dan Prioritas

Cakupan perbaikan meliputi halaman awal, halaman hasil, dan formulir Advanced Search. Akses ke detail karya disertakan untuk mendukung tindakan dari halaman hasil. Perubahan akun, unggah karya, dan algoritma pencarian berada di luar cakupan.

Pencarian ulang dari halaman hasil (UX01) menjadi fokus pertama karena hambatan ini dialami oleh R1 dan R3. UX02, UX03, UX04, dan UX06 mendukung alur utama, sedangkan UX05 merupakan kebutuhan pendukung. UX07 ditambahkan pada revisi 1.2.

| Kode | Kebutuhan | Prioritas |
| --- | --- | --- |
| UX01 | Pencarian ulang dari halaman hasil | P1, fokus pertama |
| UX02 | Akses pencarian awal | P1, tinggi |
| UX03 | Petunjuk isian Advanced Search | P1, tinggi |
| UX04 | Penyesuaian kriteria pencarian | P1, tinggi |
| UX05 | Konteks hasil pencarian | P2, sedang |
| UX06 | Tindakan setelah hasil muncul | P1, tinggi |
| UX07 | Dashboard | P2, sedang |

### 1.4 Alur yang Diusulkan

1. Pencarian awal: pengguna membuka halaman awal, memasukkan kata kunci, memilih Cari, lalu meninjau hasil.
2. Pencarian ulang: dari halaman hasil, pengguna mengganti kata kunci, memilih Cari, lalu meninjau hasil terbaru.
3. Advanced Search: dari halaman hasil, pengguna membuka Advanced Search, mengisi kriteria, menerapkannya, meninjau hasil, lalu mengubah kriteria bila perlu.

### 1.5 Kebutuhan Produk

#### UX01 Pencarian Ulang dari Halaman Hasil

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, fokus pertama |
| Kebutuhan pengguna | Pengguna membutuhkan cara mengganti kata kunci tanpa kembali ke halaman sebelumnya agar pencarian ulang lebih praktis. |
| Fungsi yang diusulkan | Sistem menyediakan kolom kata kunci dan tombol Cari pada halaman hasil untuk menjalankan pencarian ulang. |
| Kriteria penerimaan | Pengguna dapat mencari dengan kata kunci baru dari halaman hasil tanpa kembali ke halaman awal atau meminta arahan fasilitator. |

#### UX02 Akses Pencarian Awal

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan kejelasan tempat memulai pencarian agar dapat bertindak tanpa menebak fungsi elemen halaman. |
| Fungsi yang diusulkan | Sistem menampilkan akses pencarian utama dengan label Kata kunci dan Cari yang konsisten. |
| Kriteria penerimaan | Pengguna dapat mengenali tempat memasukkan kata kunci dan memulai pencarian tanpa membuka menu yang tidak terkait atau meminta arahan. |

#### UX03 Petunjuk Isian Advanced Search

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan pemahaman tentang fungsi dan cara mengisi setiap kolom agar dapat memasukkan kriteria dengan yakin. |
| Fungsi yang diusulkan | Sistem menyediakan label, penjelasan, contoh, dan status wajib atau opsional pada setiap kolom Advanced Search. |
| Kriteria penerimaan | Pengguna dapat menjelaskan fungsi kolom dan mengisinya sesuai petunjuk tanpa arahan. Petunjuk tetap terbaca saat pengguna mengetik. |

#### UX04 Penyesuaian Kriteria Pencarian

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan arahan untuk mempersempit dan menyesuaikan pencarian agar hasil sesuai dengan kebutuhan referensi. |
| Fungsi yang diusulkan | Sistem menyediakan akses ke Advanced Search, petunjuk pengisian, tombol Terapkan pencarian, dan tombol Ubah kriteria. |
| Kriteria penerimaan | Dari halaman hasil, pengguna dapat menemukan Advanced Search, menerapkan kriteria sesuai skenario, lalu mengubahnya tanpa arahan. |

#### UX05 Konteks Hasil Pencarian

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P2, sedang |
| Kebutuhan pengguna | Pengguna membutuhkan konteks pencarian yang jelas untuk memahami hasil dan menentukan penyesuaian. |
| Fungsi yang diusulkan | Sistem menampilkan kata kunci atau kriteria yang sedang aktif pada halaman hasil dan memperbaruinya setelah pencarian berubah. |
| Kriteria penerimaan | Pengguna dapat menyebutkan kata kunci atau kriteria aktif dengan benar, baik setelah pencarian awal maupun setelah pencarian diubah. |

#### UX06 Tindakan setelah Hasil Muncul

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P1, tinggi |
| Kebutuhan pengguna | Pengguna membutuhkan kejelasan pilihan langkah setelah hasil muncul agar dapat melanjutkan sesuai tujuan. |
| Fungsi yang diusulkan | Sistem menyediakan label tindakan untuk melihat detail, mencari ulang, dan membuka Advanced Search pada halaman hasil. |
| Kriteria penerimaan | Pengguna dapat memilih tindakan yang sesuai skenario pada halaman hasil tanpa mencoba menu yang tidak terkait atau meminta arahan. |

#### UX07 Dashboard

| Aspek | Keterangan |
| --- | --- |
| Prioritas | P2, ditambahkan atas permintaan pengguna setelah rilis 1.1 |
| Kebutuhan pengguna | Pengguna ingin melihat ringkasan koleksi dan membuka dokumentasi eksperimen dari satu halaman. |
| Fungsi yang diusulkan | Menu Dashboard membuka halaman yang menampilkan jumlah karya contoh, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Setiap jenis karya dapat dipilih untuk membuka hasil dengan filter yang sesuai. Halaman ini juga menyediakan akses ke Koleksi, Advanced Search, dan PRD versi terbaru di GitHub. Tautan Change log dan Hasil pengujian ditempatkan pada bagian riwayat pengerjaan. |
| Kriteria penerimaan | Ringkasan sesuai dengan data contoh, navigasi dan tautan dokumen dapat dipakai dengan keyboard, dan tampilan tetap terbaca pada lebar layar 320 px. Bagian dokumen masukan menampilkan satu PRD. |

### 1.6 Ketentuan Label dan Font

Bagian pencarian dengan kriteria tambahan memakai label Advanced Search pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagian. Label ini menggantikan label Pencarian lanjutan. Tombol Cari, Terapkan pencarian, Ubah kriteria, dan Lihat detail tetap memakai nama tersebut.

Seluruh teks antarmuka memakai font DM Sans, termasuk judul beranda, judul bagian, judul hasil, judul detail karya, label, isi, dan tombol. Font ini sama dengan font judul karya pada daftar hasil yang dijadikan contoh oleh pengguna. Font cadangannya adalah Arial dan sans-serif. Times New Roman dan font serif lainnya tidak digunakan. Ukuran dan ketebalan teks boleh berbeda untuk menjaga hierarki dan keterbacaan di desktop maupun ponsel.

### 1.7 Batas Implementasi

Hasil yang diharapkan berupa prototipe web dengan halaman beranda, Dashboard, hasil pencarian, Advanced Search, dan detail karya. Koleksi memakai data contoh yang diberi penanda.

PRD ini menjadi satu-satunya dokumen masukan untuk Eksperimen 1. Rilis pembanding dengan kebutuhan UX01–UX06 tersimpan pada tag `eksperimen-1-v1.1`. Kebutuhan UX07 berlaku mulai revisi 1.2.

## 2. Changelog

Riwayat perubahan lengkap beserta tanggal dan jamnya dicatat di [CHANGELOG.md](CHANGELOG.md). Ringkasannya adalah sebagai berikut.

| Versi | Tanggal | Perubahan utama |
| --- | --- | --- |
| 1.0 | 17 November 2026 | Aplikasi awal dibangun dari PRD, terdiri atas beranda, hasil pencarian, pencarian lanjutan, dan detail karya |
| 1.1 | 17 November 2026 | Label Pencarian lanjutan diganti menjadi Advanced Search dan seluruh teks memakai font DM Sans |
| 1.2 | 6 Desember 2026 | Kebutuhan UX07 ditambahkan ke PRD, lalu menu Dashboard dibuat |
| Dokumentasi | 12–18 Desember 2026 | README dan CHANGELOG dibuat, website dipublikasikan melalui GitHub Pages, branch `main` disamakan dengan versi terbaru, dan penulisan dokumen dirapikan |

Setiap versi aplikasi masih dapat dibuka kembali. Versi 1.0 tersimpan pada tag `eksperimen-1-v1`, versi 1.1 pada tag `eksperimen-1-v1.1`, dan versi 1.2 pada branch `main`.

## 3. File Proyek

Aplikasi ini berupa website statis yang ditulis dengan HTML, CSS, dan JavaScript (ES modules) tanpa framework. Proyek ini tidak memakai PHP maupun database. Sesuai batas pada PRD, prototipe tidak terhubung ke database UMM. Sebagai gantinya, 12 data karya contoh disimpan dalam berkas JavaScript `dist/data.js`. Server lokal Node.js disediakan hanya untuk menjalankan aplikasi di komputer.

| Lokasi | Isi |
| --- | --- |
| [dist/index.html](dist/index.html) | Kerangka halaman, navigasi, dan footer |
| [dist/app.js](dist/app.js) | Pengatur halaman beranda, Dashboard, hasil, Advanced Search, dan detail, termasuk perpindahan halaman melalui URL |
| [dist/search.js](dist/search.js) | Fungsi pencocokan kata kunci, kriteria, dan tahun, serta validasi isian |
| [dist/data.js](dist/data.js) | Data 12 karya contoh sebagai pengganti database |
| [dist/styles.css](dist/styles.css) | Tampilan, font DM Sans, dan tata letak untuk desktop maupun ponsel |
| [server.mjs](server.mjs) | Server lokal tanpa paket tambahan |
| [tests/](tests/) | Tes fungsi pencarian dan pemeriksaan browser |
| [catatan/](catatan/) | Asal sumber PRD, [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md), [hasil pemeriksaan](catatan/HASIL-EKSPERIMEN.md), dan screenshot |
| [PRD.md](PRD.md) | Satu-satunya dokumen masukan Eksperimen 1 |
| [CHANGELOG.md](CHANGELOG.md) | Riwayat perubahan beserta tanggal dan jamnya |

## 4. Link Website

Aplikasi dapat dibuka melalui tautan berikut.

- Beranda: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/
- Dashboard: https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/#/dashboard

Website ini dipublikasikan melalui GitHub Pages dari branch `gh-pages`, yang berisi salinan folder `dist/`. Konfigurasi hosting awal pada `.openai/hosting.json` bersifat privat dan hanya dapat dibuka dengan akun pemilik, sehingga tautan yang dipakai untuk tugas adalah tautan GitHub Pages di atas.

Langkah berikut dapat dipakai untuk mencoba fitur utama.

1. Dari beranda, cari kata kunci `usability`. Empat karya contoh akan muncul.
2. Di halaman hasil, ganti kata kunci menjadi `machine learning`. Satu karya akan muncul.
3. Pilih Ubah kriteria, kosongkan kata kunci, lalu isi penulis `Nadia`, tahun awal dan tahun akhir `2024`, program studi `Informatika`, serta jenis karya `Artikel`.
4. Pilih Terapkan pencarian, lalu pilih Lihat detail pada karya yang muncul.
5. Kembali ke hasil. Kata kunci dan kriteria sebelumnya masih tersedia.
6. Coba juga kata kunci yang tidak ada, atau tahun awal yang lebih besar daripada tahun akhir, untuk melihat tanggapan aplikasi.

Halaman Dashboard menampilkan ringkasan koleksi contoh. Jenis karya pada halaman tersebut dapat dipilih untuk membuka hasil yang sudah terfilter, dan bagian Dokumen masukan memuat tautan ke PRD.

## 5. Menjalankan di Komputer

Aplikasi memerlukan Node.js dan tidak memerlukan pemasangan paket. Jalankan perintah berikut dari folder proyek.

```sh
npm start
```

Setelah itu, buka http://127.0.0.1:4173 di browser. Berkas `dist/index.html` tidak dapat dibuka langsung sebagai `file://` karena aplikasi memakai JavaScript modules.

Jika port tersebut sedang dipakai aplikasi lain, tentukan port melalui `PORT`. Contoh pada PowerShell:

```powershell
$env:PORT = '4174'
npm start
```

## 6. Pengujian

```sh
npm test
```

Perintah ini menjalankan sepuluh tes yang memeriksa pencarian, kombinasi kriteria, rentang tahun, pencarian ulang, hasil kosong, dan penyimpanan kriteria di URL. Pada versi 1.2, sebanyak 16 pemeriksaan browser juga lulus, termasuk tiga skenario Dashboard. Buktinya tersimpan di `catatan/bukti/` dan `catatan/bukti/dashboard/`.

Pemeriksaan browser bersifat opsional. Pemeriksaan ini memerlukan Playwright dan server lokal yang sedang berjalan, lalu dijalankan dengan perintah `node tests/browser-check.mjs`. Lokasi Playwright dapat diatur melalui `PLAYWRIGHT_ENTRY`, sedangkan lokasi Chrome dapat diatur melalui `BROWSER_EXECUTABLE`.

## 7. Batasan

Aplikasi ini adalah prototipe antarmuka untuk eksperimen akademik, bukan situs resmi UMM. Semua judul, penulis, dan abstrak pada koleksi merupakan data contoh. Aplikasi tidak terhubung ke database UMM dan tidak menyediakan akun pengguna, unggah karya, maupun unduh dokumen asli. Pencocokan teks hanya dilakukan secara lokal untuk keperluan demo dan tidak menggantikan algoritma pencarian repository.

Kriteria pencarian yang aktif disimpan di URL sehingga hasil pencarian dapat dibuka ulang melalui tautan yang sama. Font DM Sans dimuat dari Google Fonts dengan Arial dan sans-serif sebagai cadangan. Kata kunci pencarian tidak dikirim ke server aplikasi. Selama uji usability Worksheet 13 pada 19 Desember 2026, website sempat memuat kode UXtweak untuk merekam sesi responden. Kode tersebut sudah dilepas setelah pengujian selesai.

Kelulusan tes teknis belum membuktikan bahwa aplikasi mudah digunakan oleh responden. Uji usability dengan tiga responden dilaksanakan pada Worksheet 13. Masalah terberat pada versi ini adalah menghapus satu kriteria: satu responden gagal dan dua responden berhasil setelah mengulang. Ringkasannya ada di [HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md#8-hasil-uji-responden).
