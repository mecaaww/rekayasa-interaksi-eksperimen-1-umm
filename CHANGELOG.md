# Changelog

Semua perubahan penting pada Eksperimen 1 (PRD Only) dicatat di sini, dari yang terbaru. Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/). Catatan lengkap setiap iterasi ada di [catatan/PROMPT-DAN-ITERASI.md](catatan/PROMPT-DAN-ITERASI.md), dan hasil pemeriksaan di [catatan/HASIL-EKSPERIMEN.md](catatan/HASIL-EKSPERIMEN.md).

## Riwayat update

Tanggal dan jam diambil dari waktu commit Git, dalam WIB (UTC+7). Rinciannya ada di bagian versi di bawah tabel.

| Tanggal | Jam | Commit | Versi | Isi update |
| --- | --- | --- | --- | --- |
| 17 Nov 2026 | 18.44 | `eb51373` | 1.0 | PRD.md disiapkan sebagai satu-satunya input, asal dan hash sumber dicatat |
| 17 Nov 2026 | 18.50 | `e2f76e9` | 1.0 | Aplikasi baseline (beranda, hasil, pencarian lanjutan, detail) dan 10 tes |
| 17 Nov 2026 | 18.56 | `8484ad7` | 1.0, tag `eksperimen-1-v1` | Perbaikan server di Windows dan form di ponsel; README, laporan, dan bukti browser |
| 17 Nov 2026 | 19.14 | `27d247a` | 1.1, tag `eksperimen-1-v1.1` | Label Advanced Search, font DM Sans, dan PRD versi 1.1 |
| 6 Des 2026 | 22.57 | `bd6c8e0` | 1.2 | PRD versi 1.2 menambahkan kebutuhan UX07 Dashboard |
| 6 Des 2026 | 23.05 | `b5b374c` | 1.2 | Menu Dashboard, tiga pemeriksaan browser baru, dan bukti tampilan |
| 12 Des 2026 | 10.10 | `358a6c1` | Dokumentasi progres | README berisi PRD lengkap, CHANGELOG dibuat |
| 12 Des 2026 | 10.11 | `98f0dc1` (branch `gh-pages`) | Dokumentasi progres | Deployment publik ke GitHub Pages |
| 12 Des 2026 | 10.16 | `d743c06` | Dokumentasi progres | Keterangan AI yang dipakai untuk pembaruan dokumentasi |
| 12 Des 2026 | 10.20 | – | Dokumentasi progres | Tabel riwayat update ini |
| 17 Des 2026 | 15.51 | `a13ec18` | Sinkronisasi | Update Dashboard 6 Desember digabung dengan dokumentasi 12 Desember; README disusun ulang dari PRD versi 1.2 |
| 17 Des 2026 | 15.52 | `28af30e` (branch `gh-pages`) | Sinkronisasi | GitHub Pages diperbarui ke versi 1.2 yang memuat Dashboard |
| 17 Des 2026 | 16.17 | – | Sinkronisasi | Baris 17 Desember pada tabel ini |
| 18 Des 2026 | 20.22 | – | Sinkronisasi | Branch `main` disamakan dengan versi terbaru sehingga link repository menampilkan versi yang sama dengan website; baris ini ditambahkan |

## [Sinkronisasi] – 2026-12-18

Tidak ada perubahan pada kode aplikasi. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Branch `main` disamakan dengan branch `final/sinkron-dashboard` secara fast-forward, tanpa menulis ulang riwayat commit. Link repository kini langsung menampilkan versi 1.2 yang sama dengan website.

## [Sinkronisasi] – 2026-12-17

Tidak ada perubahan pada kode aplikasi. Pembaruan ini dikerjakan dengan Claude (Claude Code).

### Diubah

- Update Dashboard 6 Desember, yang sebelumnya hanya tersimpan di komputer pengguna, digabungkan dengan dokumentasi 12 Desember melalui merge commit. Riwayat commit lama tidak ditulis ulang.
- `README.md` kini memuat PRD versi 1.2 dan bagian **Project file** yang menjelaskan fungsi setiap file aplikasi. Aplikasi tidak memakai PHP maupun server database; data contoh disimpan di `dist/data.js`.
- GitHub Pages diperbarui ke versi 1.2 sehingga menu Dashboard ikut tampil.

## [Dokumentasi progres] – 2026-12-12

Tidak ada perubahan pada kode aplikasi. Pembaruan ini dibuat dari salinan di GitHub, yang saat itu masih versi 1.1.0 karena update Dashboard 6 Desember belum di-push.

Pembaruan dokumentasi dan deployment ini dikerjakan dengan Claude (Claude Code), sehingga commit-nya mencantumkan Claude sebagai co-author. Aplikasi dan PRD versi 1.0–1.1 dibuat dengan Codex pada 17 November 2026, sesuai [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md). Hasil eksperimen tidak berubah.

### Ditambahkan

- `CHANGELOG.md` ini, disusun dari riwayat commit dan catatan iterasi.
- Deployment publik melalui GitHub Pages di https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/. Branch `gh-pages` berisi salinan isi `dist/` versi 1.1. Hosting awal bersifat privat sehingga hanya bisa dibuka dengan akun pemilik.

### Diubah

- `README.md` kini memuat PRD lengkap, tabel tautan progres (repo, PRD, changelog, source code, deployment), cara mencoba, cara menjalankan, dan batas cakupan. `PRD.md` tetap disimpan tanpa perubahan sebagai input asli eksperimen.
- Keterangan "Eksperimen 2 belum dibuat" diganti dengan tautan ke repository Eksperimen 2.

## [1.2] – 2026-12-06

Revisi atas permintaan pengguna (iterasi 5).

### Ditambahkan

- Commit `bd6c8e0`: PRD naik ke versi 1.2 dengan kebutuhan **UX07 Dashboard**, ditetapkan sebelum kode ditulis.
- Commit `b5b374c`: menu **Dashboard** yang menampilkan jumlah karya contoh, jumlah program studi, rentang tahun, dan jumlah karya per jenis. Memilih jenis karya membuka hasil yang sudah terfilter. Bagian Dokumen masukan menautkan PRD, disertai tautan Change log dan Hasil pengujian.

### Diverifikasi

- 10 tes logika dan 16 pemeriksaan browser lulus, termasuk tiga skenario Dashboard: akses keyboard, navigasi kembali dan muat ulang, filter Artikel, serta tampilan ponsel 320 px. Bukti ada di `catatan/bukti/dashboard/`.

## [1.1] – 2026-11-17 · tag `eksperimen-1-v1.1`

Revisi atas permintaan pengguna (iterasi 4), commit `27d247a`.

### Diubah

- Label bagian pencarian dengan kriteria tambahan diganti dari "Pencarian lanjutan" menjadi **Advanced Search** pada navigasi, tautan, tombol akses, breadcrumb, dan judul bagian.
- Seluruh teks antarmuka memakai **DM Sans** dengan cadangan Arial/sans-serif, termasuk judul beranda dan judul detail karya. Ukuran judul disesuaikan agar tetap muat.
- `PRD.md` naik ke versi 1.1 dan memuat ketentuan label serta font tersebut. Enam kebutuhan UX01–UX06 tidak berubah.

### Diverifikasi

- 13 pemeriksaan browser kembali lulus. DM Sans terkonfirmasi termuat di empat halaman, dan label lama tidak ditemukan lagi. Bukti ada di `catatan/verifikasi-revisi.json` dan screenshot yang diperbarui.

## [1.0] – 2026-11-17 · tag `eksperimen-1-v1`

Baseline PRD Only. Waktu dari persiapan hingga selesai pemeriksaan: 12,5 menit (`catatan/waktu-pengerjaan.json`).

### Ditambahkan

- Iterasi 0, commit `eb51373`: PRD Word WS 8 disalin menjadi `PRD.md` tanpa menambah kebutuhan produk. Asal dan hash sumber dicatat di `catatan/provenance.json`.
- Iterasi 1, commit `e2f76e9`: aplikasi web dengan HTML, CSS, dan JavaScript tanpa framework, terdiri dari beranda, hasil pencarian, pencarian lanjutan, dan detail karya. Koleksinya 12 karya fiktif. Disertai 10 tes fungsi pencarian dan server lokal tanpa dependensi.
- Commit `8484ad7`: README, laporan hasil, pemeriksaan browser dengan Playwright, serta screenshot desktop dan ponsel.

### Diperbaiki

- Iterasi 2, commit `8484ad7`: server lokal menolak file CSS dan JavaScript di Windows karena root direktori berakhir dengan separator. Root kini dinormalisasi dengan `path.resolve`. Locator tes kata kunci juga disesuaikan menjadi role `searchbox`.
- Iterasi 3, commit `8484ad7`: teks pilihan program studi terpotong pada form ponsel. Kedua dropdown kini tersusun satu kolom pada layar kecil.
