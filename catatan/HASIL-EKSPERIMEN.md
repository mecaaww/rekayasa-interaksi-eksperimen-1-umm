# Hasil Pemeriksaan Teknis Eksperimen 1

Prototipe pencarian repository UMM telah mengimplementasikan enam kebutuhan produk pada PRD WS 8. Setelah perbaikan, sepuluh tes logika dan tiga belas pemeriksaan browser lulus. Hasil ini merupakan verifikasi implementasi. Pengujian dengan responden belum dilakukan pada tahap ini.

## 1. Pelaksanaan

| Aspek | Keterangan |
| --- | --- |
| Eksperimen | Eksperimen 1 (A), PRD Only |
| Tanggal | 17 November 2026, WIB |
| Platform | Codex |
| Sumber kebutuhan produk | PRD Word WS 8 yang disalin menjadi PRD.md |
| Sumber metode | Materi PRD Overview pada folder Drive dosen |
| Teknologi | HTML, CSS, dan JavaScript tanpa framework |
| Data | 12 karya fiktif, bukan data repository UMM |
| Siklus pengerjaan | 1 implementasi awal, 2 perbaikan teknis, dan 1 revisi label serta font atas permintaan pengguna |
| Pengujian teknis | 10 dari 10 tes logika dan 13 dari 13 pemeriksaan browser lulus |
| Tampilan yang diperiksa | Desktop 1440 px, ponsel 390 px, dan form pada 320 px |
| Eksperimen 2 | Belum dikerjakan saat laporan ini dibuat |

Durasi pengerjaan tercatat di `waktu-pengerjaan.json`. Pengukuran dimulai saat PRD disalin dan proyek disiapkan, lalu berakhir setelah pemeriksaan aplikasi selesai. Waktu untuk mengenali materi sebelum persiapan dan waktu publikasi sesudahnya tidak termasuk.

## 2. Kesesuaian Fitur dengan PRD

| Kebutuhan | Implementasi | Bukti teknis | Status uji pengguna |
| --- | --- | --- | --- |
| UX01 Pencarian ulang | Kolom Kata kunci dan tombol Cari tersedia di halaman hasil | Mengganti usability menjadi machine learning mengubah 4 hasil menjadi 1 hasil | Belum diuji tanpa arahan |
| UX02 Akses pencarian awal | Pencarian utama terlihat di beranda dengan label yang konsisten | Form beranda menjalankan pencarian dan membuka hasil | Belum diuji tanpa arahan |
| UX03 Petunjuk isian | Tujuh kolom memiliki label, penjelasan, contoh, dan status opsional | Petunjuk tetap terlihat saat kolom diisi, diperiksa secara visual pada desktop dan ponsel | Pemahaman fungsi kolom belum diuji |
| UX04 Penyesuaian kriteria | Advanced Search, tombol Terapkan pencarian, dan tombol Ubah kriteria | Kombinasi penulis, tahun, program studi, dan jenis karya menghasilkan karya yang sesuai | Belum diuji tanpa arahan |
| UX05 Konteks hasil | Kriteria aktif ditampilkan dan ikut diperbarui | Kata kunci baru terlihat, dan kriteria tetap ada setelah halaman dimuat ulang | Kemampuan menyebutkan kriteria belum diuji |
| UX06 Tindakan lanjutan | Tombol Lihat detail, pencarian ulang, dan Advanced Search | Detail terbuka, dan kembali ke hasil mempertahankan kriteria | Pemilihan tindakan sesuai skenario belum diuji |

## 3. Temuan dan Perbaikan

1. Pemeriksaan browser pertama menemukan bahwa CSS dan JavaScript tidak termuat pada server lokal di Windows. Penyebabnya adalah pemisah direktori ganda pada pemeriksaan path. Setelah path dinormalisasi, aset termuat dengan benar.
2. Pemeriksaan screenshot menemukan pilihan pada form ponsel terlalu sempit. Pilihan program studi dan jenis karya kemudian disusun dalam satu kolom pada layar kecil. Pemeriksaan browser setelah perubahan tetap lulus.
3. Alat pratinjau CUA tidak dapat dijalankan karena kendala lingkungan. Pengujian aplikasi tetap dilakukan dengan Playwright dan Chrome tanpa tampilan (*headless*).

## 4. Revisi Label dan Font (Versi 1.1)

Atas permintaan pengguna, seluruh label akses fitur diganti menjadi Advanced Search. Seluruh teks aplikasi memakai DM Sans, sama dengan font judul karya pada daftar hasil. Judul besar yang sebelumnya memakai Libre Caslon Display juga diganti menjadi DM Sans. PRD.md diperbarui dalam format Markdown untuk mencatat ketentuan tersebut. Enam kebutuhan produk dan cakupan Eksperimen 1 tidak berubah.

Screenshot bukti diperbarui sesuai versi 1.1, sedangkan bukti versi awal tetap tersedia melalui riwayat Git. Durasi pada `waktu-pengerjaan.json` adalah durasi versi awal. Waktu revisi dicatat terpisah di `provenance.json` dan riwayat Git.

Pada versi 1.1, ketiga belas pemeriksaan browser kembali lulus. Pemeriksaan tambahan pada empat halaman memastikan font DM Sans termuat dan label Advanced Search dipakai pada akses fitur. Hasilnya disimpan di `verifikasi-revisi.json`. Tes logika pencarian tetap berlaku karena fungsi pencarian tidak berubah pada revisi ini.

## 5. Pemeriksaan Dashboard (Versi 1.2)

Pada 6 Desember 2026, 10 tes logika dan 16 pemeriksaan browser lulus. Tiga skenario tambahan memeriksa kebutuhan UX07. Dashboard menautkan satu PRD, menampilkan 12 karya dari 6 program studi dengan rentang tahun 2022–2025, dan menampilkan 3 hasil saat jenis Artikel dipilih. Navigasi kembali, muat ulang halaman, dan akses keyboard juga diperiksa. Tampilan tidak melebihi lebar layar pada 320, 390, dan 768 px.

Bukti pemeriksaan Dashboard:

- [Hasil pemeriksaan browser](bukti/dashboard/hasil-browser.json)
- [Dashboard pada desktop](bukti/dashboard/dashboard-desktop.png)
- [Dashboard pada ponsel 320 px](bukti/dashboard/dashboard-320.png)

## 6. Bukti yang Disimpan

| Berkas | Isi |
| --- | --- |
| `bukti/hasil-browser.json` | Daftar 13 pemeriksaan browser, versi browser, dan waktu pemeriksaan |
| `bukti/01-beranda-desktop.png` sampai `bukti/09-detail-mobile.png` | Screenshot tampilan aplikasi yang diperiksa |
| `provenance.json` | Identitas berkas sumber serta hash SHA-256 PRD Word dan PRD teks |
| `PROMPT-DAN-ITERASI.md` | Permintaan pengguna, prompt yang dipakai, dan catatan perubahan |
| Riwayat Git | Perubahan kode dan dokumen. Versi awal ditandai `eksperimen-1-v1`, dan revisi pengguna ditandai `eksperimen-1-v1.1` |

## 7. Hal yang Belum Dapat Disimpulkan

Kelengkapan implementasi dapat dipetakan terhadap kebutuhan pada PRD. Namun, kemudahan penggunaan oleh responden, tingkat penyelesaian tanpa bantuan, jumlah kesalahan pengguna, dan perbandingan kualitas dengan Eksperimen 2 belum memiliki data. Kesesuaian dengan DESIGN-SYSTEM tidak dinilai karena dokumen tersebut bukan dokumen masukan eksperimen ini. Tidak ada skor UX, CSAT, maupun hasil penelitian yang dibuat tanpa data.

## 8. Rencana Uji Responden

Rancangan awal uji responden memuat empat tugas. Pada Worksheet 13, tugas ketiga dan keempat digabung sehingga pengujian memakai tiga tugas berikut untuk kedua versi.

1. Mencari karya tentang usability, lalu mengganti pencarian menjadi machine learning dari halaman hasil.
2. Menemukan artikel karya Nadia tahun 2024 dari Program Studi Informatika.
3. Menyebutkan kriteria yang sedang aktif, menghapus batas program studi tanpa menghapus kriteria lain, lalu membuka detail karya dan kembali ke daftar hasil.

Rincian metode dan data yang dikumpulkan ada di [rencana uji usability](https://github.com/mecaaww/rekayasa-interaksi-eksperimen-2-umm/blob/main/catatan/PANDUAN-UJI-RESPONDEN.md) pada repository Eksperimen 2. Hasilnya dilaporkan pada laporan Worksheet 13.
