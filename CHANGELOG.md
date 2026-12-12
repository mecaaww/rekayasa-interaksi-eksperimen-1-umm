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
| 12 Des 2026 | 10.10 | `358a6c1` | Dokumentasi progres | README berisi PRD lengkap, CHANGELOG dibuat |
| 12 Des 2026 | 10.11 | `98f0dc1` (branch `gh-pages`) | Dokumentasi progres | Deployment publik ke GitHub Pages |
| 12 Des 2026 | 10.16 | `d743c06` | Dokumentasi progres | Keterangan AI yang dipakai untuk pembaruan dokumentasi |
| 12 Des 2026 | 10.20 | – | Dokumentasi progres | Tabel riwayat update ini |

## [Dokumentasi progres] – 2026-12-12

Tidak ada perubahan pada kode aplikasi. Versi aplikasi tetap 1.1.0.

Pembaruan dokumentasi dan deployment ini dikerjakan dengan Claude (Claude Code), sehingga commit-nya mencantumkan Claude sebagai co-author. Aplikasi dan PRD versi 1.0–1.1 dibuat dengan Codex pada 17 November 2026, sesuai [catatan iterasi](catatan/PROMPT-DAN-ITERASI.md). Hasil eksperimen tidak berubah.

### Ditambahkan

- `CHANGELOG.md` ini, disusun dari riwayat commit dan catatan iterasi.
- Deployment publik melalui GitHub Pages di https://mecaaww.github.io/rekayasa-interaksi-eksperimen-1-umm/. Branch `gh-pages` berisi salinan isi `dist/` versi 1.1. Hosting awal bersifat privat sehingga hanya bisa dibuka dengan akun pemilik.

### Diubah

- `README.md` kini memuat PRD lengkap, tabel tautan progres (repo, PRD, changelog, source code, deployment), cara mencoba, cara menjalankan, dan batas cakupan. `PRD.md` tetap disimpan tanpa perubahan sebagai input asli eksperimen.
- Keterangan "Eksperimen 2 belum dibuat" diganti dengan tautan ke repository Eksperimen 2.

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
