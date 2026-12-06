# Hasil Teknis Eksperimen 1

Prototipe pencarian repository UMM telah mengimplementasikan enam kebutuhan produk dalam PRD WS 8. Sepuluh tes logika dan tiga belas pemeriksaan browser lulus pada versi setelah perbaikan. Hasil ini adalah verifikasi implementasi; pengujian dengan responden belum dilakukan.

## Pelaksanaan

| Aspek | Keterangan |
| --- | --- |
| Eksperimen | A / 1, baseline PRD only |
| Tanggal | 17 November 2026, WIB |
| Platform | Codex |
| Sumber produk | PRD Word WS 8 yang diekstrak menjadi PRD.md |
| Sumber metode | Materi PRD Overview pada folder Drive dosen |
| Implementasi | HTML, CSS, JavaScript; tanpa framework |
| Data | 12 karya fiktif, bukan data repository UMM |
| Siklus implementasi | 1 implementasi awal, 2 perbaikan teknis, dan 1 revisi label/font atas permintaan pengguna |
| Pengujian teknis | 10/10 tes logika; 13/13 pemeriksaan browser |
| Tampilan diperiksa | Desktop 1440px, ponsel 390px, tambahan cek form 320px |
| Eksperimen 2 | Belum dikerjakan |

Durasi terukur tersedia di `waktu-pengerjaan.json`. Pengukuran dimulai saat ekstraksi PRD dan persiapan proyek, berakhir setelah pemeriksaan aplikasi. Waktu identifikasi materi sebelum persiapan serta waktu publikasi sesudahnya tidak termasuk dalam interval tersebut.

## Kesesuaian fitur dengan PRD

| Kebutuhan | Implementasi | Bukti teknis | Status uji pengguna |
| --- | --- | --- | --- |
| UX01 Pencarian ulang | Kolom Kata kunci dan tombol Cari berada di halaman hasil | Mengubah usability menjadi machine learning memperbarui 4 hasil menjadi 1 hasil | Belum diuji tanpa arahan |
| UX02 Akses pencarian awal | Pencarian utama terlihat pada beranda dengan label konsisten | Form beranda menjalankan pencarian dan membuka hasil | Belum diuji tanpa arahan |
| UX03 Petunjuk isian | Tujuh kolom dengan label, penjelasan, contoh, dan status opsional | Petunjuk tetap terlihat ketika kolom diisi; pemeriksaan visual desktop dan ponsel | Pemahaman fungsi kolom belum diuji |
| UX04 Penyesuaian kriteria | Advanced Search, Terapkan pencarian, dan Ubah kriteria | Kombinasi penulis, tahun, program, dan jenis karya menghasilkan karya yang sesuai | Belum diuji tanpa arahan |
| UX05 Konteks hasil | Kriteria aktif ditampilkan dan ikut diperbarui | Kata kunci baru terlihat; kriteria bertahan setelah reload | Kemampuan menyebutkan kriteria belum diuji |
| UX06 Tindakan lanjutan | Lihat detail, cari ulang, dan Advanced Search | Detail terbuka; kembali ke hasil mempertahankan kriteria | Pemilihan tindakan sesuai skenario belum diuji |

## Temuan dan perbaikan

1. Pemeriksaan browser pertama menemukan CSS dan JavaScript tidak termuat pada server lokal Windows. Penyebabnya adalah separator direktori ganda pada pemeriksaan path. Normalisasi path memperbaiki pemuatan aset.
2. Pemeriksaan screenshot menemukan dropdown pada ponsel terlalu sempit. Dropdown program studi dan jenis karya disusun satu kolom pada layar kecil. Pemeriksaan browser setelah perubahan tetap lulus.
3. Kendala alat pratinjau CUA dicatat terpisah sebagai kendala lingkungan. Pengujian aplikasi tetap dilakukan dengan Playwright dan Chrome headless.

## Bukti yang disimpan

- `bukti/hasil-browser.json`: daftar 13 pemeriksaan, versi browser, dan timestamp.
- `bukti/01-beranda-desktop.png` sampai `bukti/09-detail-mobile.png`: tampilan aplikasi yang diperiksa.
- `provenance.json`: identitas berkas sumber serta SHA-256 sumber Word dan PRD teks.
- `PROMPT-DAN-ITERASI.md`: permintaan pengguna, prompt operasional, dan catatan perubahan.
- Git: histori perubahan kode dan dokumen; baseline awal ditandai `eksperimen-1-v1`; revisi pengguna ditandai `eksperimen-1-v1.1`.

## Parameter perbandingan yang belum dapat disimpulkan

Kelengkapan implementasi dapat dipetakan terhadap enam kebutuhan PRD. Kemudahan penggunaan oleh responden, tingkat penyelesaian tanpa bantuan, jumlah kesalahan pengguna, dan perbandingan kualitas dengan Eksperimen 2 belum memiliki data. Konsistensi terhadap DESIGN-SYSTEM tidak dinilai karena dokumen tersebut tidak menjadi input eksperimen ini. Tidak ada skor UX, CSAT, atau hasil penelitian yang dibuat-buat.

## Skenario untuk uji responden berikutnya

Skenario berikut adalah rancangan pengujian, bukan hasil:

1. Temukan karya tentang usability, lalu ubah pencarian menjadi machine learning dari halaman hasil.
2. Temukan artikel Nadia pada tahun 2024 dari program studi Informatika menggunakan Advanced Search.
3. Sebutkan kriteria yang sedang aktif, ubah tahun, lalu jelaskan perubahan hasil.
4. Buka detail salah satu karya dan kembali ke daftar hasil.

Catat penyelesaian berhasil/gagal, waktu per tugas, kesalahan, kebutuhan bantuan, dan komentar responden. Gunakan prosedur yang sama saat mengevaluasi Eksperimen 2.

## Revisi label dan tipografi versi 1.1

Atas permintaan pengguna, seluruh label akses fitur diubah menjadi Advanced Search. Seluruh teks aplikasi menggunakan DM Sans, sama dengan judul karya pada daftar hasil. Judul besar yang sebelumnya memakai Libre Caslon Display juga menggunakan DM Sans. PRD.md diperbarui dalam format Markdown untuk mencatat arahan tersebut. Enam kebutuhan produk dan cakupan Eksperimen 1 dipertahankan.

Bukti screenshot diperbarui mengikuti versi 1.1. Riwayat bukti versi awal tetap tersedia melalui Git. Durasi pada waktu-pengerjaan.json merupakan durasi versi awal; waktu revisi dicatat terpisah di provenance.json dan histori Git.

Pada versi 1.1, 13 pemeriksaan browser kembali lulus. Pemeriksaan tambahan atas empat halaman mengonfirmasi DM Sans termuat dan label Advanced Search digunakan pada akses fitur. Hasilnya disimpan di verifikasi-revisi.json. Tes logika pencarian sebelumnya tetap relevan karena fungsi pencarian tidak berubah pada revisi ini.

## Pemeriksaan Dashboard versi 1.2

Pada 6 Desember 2026, 10 tes logika dan 16 pemeriksaan browser lulus. Tiga skenario tambahan memeriksa UX07. Dashboard membuka satu PRD, menampilkan 12 karya dari 6 program studi dalam rentang 2022–2025, dan menampilkan 3 hasil saat jenis Artikel dipilih. Navigasi kembali, muat ulang, dan akses keyboard diperiksa. Tampilan tidak melampaui lebar layar pada 320, 390, dan 768 px.

[Hasil browser](bukti/dashboard/hasil-browser.json) · [Dashboard desktop](bukti/dashboard/dashboard-desktop.png) · [Dashboard ponsel 320 px](bukti/dashboard/dashboard-320.png)
