# Changelog

Dokumen ini mencatat perubahan pada Eksperimen 1 (PRD Only). Catatan disusun dari yang terbaru. Tanggal dan jam mengikuti waktu commit Git dalam WIB (UTC+7). Proses setiap iterasi dijelaskan di [catatan/PROMPT-DAN-ITERASI.md](catatan/PROMPT-DAN-ITERASI.md), sedangkan hasil pemeriksaan ada di [catatan/HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md).

## Riwayat Update

| Tanggal | Jam | Commit | Versi | Isi update |
| --- | --- | --- | --- | --- |
| 19 Des 2026 | 09.25 | – | Dokumentasi | Nomor commit pada tabel ini disesuaikan setelah pesan commit dirapikan |
| 19 Des 2026 | 09.08 | `a278273` | Dokumentasi | Hasil uji usability Worksheet 13 dengan tiga responden ditambahkan |
| 19 Des 2026 | 09.07 | `a5e55f5` (branch `gh-pages`) | Pengujian | Website diterbitkan ulang tanpa kode UXtweak |
| 19 Des 2026 | 09.07 | `b3844d3` | Pengujian | Kode UXtweak dilepas setelah pengujian selesai |
| 19 Des 2026 | 04.42 | `8ce6ad9` (branch `gh-pages`) | Pengujian | Website diterbitkan ulang dengan kode UXtweak |
| 19 Des 2026 | 04.41 | `92248e0` | Pengujian | Kode UXtweak dipasang pada `dist/index.html` untuk uji usability |
| 19 Des 2026 | 04.02 | `119bdb0` | Dokumentasi | Identitas mahasiswa ditambahkan di awal README |
| 18 Des 2026 | 20.44 | `516f362` | Dokumentasi | Penulisan README, CHANGELOG, PRD, dan catatan eksperimen dirapikan |
| 18 Des 2026 | 20.22 | `f7544c6` | Dokumentasi | Branch `main` disamakan dengan versi terbaru |
| 17 Des 2026 | 16.17 | `c51470a` | Dokumentasi | Baris 17 Desember ditambahkan pada tabel ini |
| 17 Des 2026 | 15.52 | `28af30e` (branch `gh-pages`) | 1.2 | Website di GitHub Pages diperbarui ke versi 1.2 yang memuat Dashboard |
| 17 Des 2026 | 15.51 | `2819898` | 1.2 | Update Dashboard 6 Desember digabung dengan dokumentasi 12 Desember |
| 12 Des 2026 | 10.20 | `efa4124` | Dokumentasi | Tabel riwayat update ditambahkan |
| 12 Des 2026 | 10.16 | `1488f1a` | Dokumentasi | Keterangan AI yang dipakai untuk pembaruan dokumentasi ditambahkan |
| 12 Des 2026 | 10.11 | `98f0dc1` (branch `gh-pages`) | 1.1 | Website dipublikasikan melalui GitHub Pages |
| 12 Des 2026 | 10.10 | `4a66320` | Dokumentasi | README memuat PRD lengkap dan CHANGELOG dibuat |
| 6 Des 2026 | 23.05 | `b5b374c` | 1.2 | Menu Dashboard, tiga pemeriksaan browser baru, dan bukti tampilan |
| 6 Des 2026 | 22.57 | `bd6c8e0` | 1.2 | PRD versi 1.2 menambahkan kebutuhan UX07 Dashboard |
| 17 Nov 2026 | 19.14 | `27d247a` (tag `eksperimen-1-v1.1`) | 1.1 | Label Advanced Search, font DM Sans, dan PRD versi 1.1 |
| 17 Nov 2026 | 18.56 | `8484ad7` (tag `eksperimen-1-v1`) | 1.0 | Perbaikan server di Windows dan form di ponsel, serta README, laporan, dan bukti pemeriksaan browser |
| 17 Nov 2026 | 18.50 | `e2f76e9` | 1.0 | Aplikasi awal dan 10 tes fungsi pencarian |
| 17 Nov 2026 | 18.44 | `eb51373` | 1.0 | PRD.md disiapkan sebagai satu-satunya masukan, serta asal dan hash sumbernya dicatat |

Pembaruan dokumentasi 12 Desember dibuat dari salinan di GitHub yang saat itu masih versi 1.1, karena update Dashboard 6 Desember belum di-push. Kedua jalur tersebut baru digabung pada 17 Desember.

## 19 Desember 2026: Perapian Pesan Commit

Baris co-author pada pesan commit sejak 12 Desember dihapus, sehingga nomor commit-nya berubah. Isi file, tanggal, dan urutan commit tidak berubah. Commit sebelum 12 Desember dan tag rilis tetap sama. Penggunaan Claude (Claude Code) tetap dicatat pada setiap bagian yang dikerjakannya.

## 19 Desember 2026: Uji Usability dengan Responden

Fungsi dan tampilan aplikasi tidak berubah. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Ditambahkan

- Kode UXtweak pada `dist/index.html` untuk merekam sesi uji usability Worksheet 13. Kode ini dilepas kembali setelah pengujian selesai.

### Diubah

- README bagian Batasan dan `catatan/HASIL-EKSPERIMEN.md` bagian 8 kini memuat hasil uji responden. Rencana uji dengan Google Form tidak dilaksanakan dan diganti dengan UXtweak.

## 19 Desember 2026: Identitas Mahasiswa

Tidak ada perubahan pada kode aplikasi maupun website. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Ditambahkan

- Tabel identitas mahasiswa (nama, NIM, dan kelas) di awal README.

## 18 Desember 2026: Perapian Dokumentasi dan Sinkronisasi Branch

Tidak ada perubahan pada kode aplikasi maupun website. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Branch `main` disamakan dengan branch `final/sinkron-dashboard` secara *fast-forward* tanpa menulis ulang riwayat commit. Link repository kini langsung menampilkan versi 1.2 yang sama dengan website.
- README disusun ulang mengikuti urutan kelengkapan tugas, yaitu PRD, Changelog, file proyek, dan link website, lalu dilengkapi daftar isi.
- Penulisan PRD.md dirapikan. Setiap kebutuhan kini disajikan dalam tabel dan bagiannya diberi nomor. Isi kebutuhan UX01–UX07 tidak berubah. PRD versi 1.1 yang dipakai saat implementasi awal tetap tersimpan pada tag `eksperimen-1-v1.1`.
- Penulisan CHANGELOG dan catatan eksperimen dirapikan. Rencana uji responden pada `catatan/HASIL-EKSPERIMEN.md` disesuaikan dengan pelaksanaan Worksheet 13 yang memakai tiga tugas.

## 17 Desember 2026: Sinkronisasi Dashboard

Tidak ada perubahan pada kode aplikasi. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Update Dashboard 6 Desember, yang sebelumnya hanya tersimpan di komputer pengguna, digabung dengan dokumentasi 12 Desember melalui *merge commit*. Riwayat commit lama tidak ditulis ulang.
- README memuat PRD versi 1.2 dan bagian File Proyek yang menjelaskan fungsi setiap berkas aplikasi. Aplikasi tidak memakai PHP maupun database, dan data contoh disimpan di `dist/data.js`.
- Website di GitHub Pages diperbarui ke versi 1.2 sehingga menu Dashboard ikut tampil.

## 12 Desember 2026: Dokumentasi Progres

Tidak ada perubahan pada kode aplikasi. Pembaruan ini dibuat dari salinan di GitHub yang saat itu masih versi 1.1.

Pembaruan dokumentasi dan deployment ini dikerjakan dengan Claude (Claude Code). Aplikasi dan PRD versi 1.0–1.1 dibuat dengan Codex pada 17 November 2026, sesuai [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md). Hasil eksperimen tidak berubah.

### Ditambahkan

- Berkas `CHANGELOG.md` ini, yang disusun dari riwayat commit dan catatan iterasi.
- Deployment publik melalui GitHub Pages di https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/. Branch `gh-pages` berisi salinan isi `dist/`. Hosting awal bersifat privat sehingga hanya dapat dibuka dengan akun pemilik.

### Diubah

- README memuat PRD lengkap, tabel tautan progres, cara mencoba, cara menjalankan, dan batas cakupan. `PRD.md` tetap disimpan sebagai masukan asli eksperimen.
- Keterangan "Eksperimen 2 belum dibuat" diganti dengan tautan ke repository Eksperimen 2.

## Versi 1.2: 6 Desember 2026

Revisi atas permintaan pengguna (iterasi 5).

### Ditambahkan

- Commit `bd6c8e0`: PRD naik ke versi 1.2 dengan kebutuhan UX07 Dashboard. Kebutuhan ini ditetapkan sebelum kode ditulis.
- Commit `b5b374c`: menu Dashboard yang menampilkan jumlah karya contoh, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Memilih jenis karya akan membuka hasil yang sudah terfilter. Bagian Dokumen masukan menautkan PRD, disertai tautan Change log dan Hasil pengujian.

### Diverifikasi

- Sepuluh tes logika dan 16 pemeriksaan browser lulus, termasuk tiga skenario Dashboard, yaitu akses keyboard, navigasi kembali dan muat ulang, filter Artikel, serta tampilan ponsel 320 px. Buktinya ada di `catatan/bukti/dashboard/`.

## Versi 1.1: 17 November 2026

Revisi atas permintaan pengguna (iterasi 4) pada commit `27d247a`, ditandai dengan tag `eksperimen-1-v1.1`.

### Diubah

- Label bagian pencarian dengan kriteria tambahan diganti dari "Pencarian lanjutan" menjadi Advanced Search pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagian.
- Seluruh teks antarmuka memakai DM Sans dengan cadangan Arial dan sans-serif, termasuk judul beranda dan judul detail karya. Ukuran judul disesuaikan agar tetap muat.
- `PRD.md` naik ke versi 1.1 dan memuat ketentuan label serta font tersebut. Enam kebutuhan UX01–UX06 tidak berubah.

### Diverifikasi

- Ketiga belas pemeriksaan browser kembali lulus. Font DM Sans terbukti termuat pada empat halaman, dan label lama tidak ditemukan lagi. Buktinya ada di `catatan/verifikasi-revisi.json` dan screenshot yang diperbarui.

## Versi 1.0: 17 November 2026

Versi awal PRD Only, ditandai dengan tag `eksperimen-1-v1`. Waktu dari persiapan sampai pemeriksaan selesai adalah 12,5 menit (`catatan/waktu-pengerjaan.json`).

### Ditambahkan

- Iterasi 0, commit `eb51373`: PRD Word WS 8 disalin menjadi `PRD.md` tanpa menambah kebutuhan produk. Asal dan hash sumbernya dicatat di `catatan/provenance.json`.
- Iterasi 1, commit `e2f76e9`: aplikasi web dengan HTML, CSS, dan JavaScript tanpa framework, yang terdiri atas beranda, hasil pencarian, pencarian lanjutan, dan detail karya. Koleksinya berisi 12 karya fiktif. Aplikasi disertai 10 tes fungsi pencarian dan server lokal tanpa paket tambahan.
- Commit `8484ad7`: README, laporan hasil, pemeriksaan browser dengan Playwright, serta screenshot desktop dan ponsel.

### Diperbaiki

- Iterasi 2, commit `8484ad7`: server lokal menolak berkas CSS dan JavaScript di Windows karena root direktori berakhir dengan pemisah direktori. Root kini dinormalisasi dengan `path.resolve`. Penanda elemen pada tes kata kunci juga disesuaikan menjadi role `searchbox`.
- Iterasi 3, commit `8484ad7`: teks pilihan program studi terpotong pada form ponsel. Kedua pilihan pada form kini disusun satu kolom pada layar kecil.
