# Catatan Iterasi Eksperimen 1

Dokumen ini mencatat permintaan pengguna, prompt yang dipakai, dan setiap iterasi pengerjaan Eksperimen 1. Kutipan permintaan pengguna ditulis apa adanya.

## 1. Permintaan Pengguna

"Lanjut kesini, tetapi saya mau eksperimen 1 dulu, eksperimen 2 nanti saja."

Pengguna melampirkan diagram Eksperimen A dengan masukan PRD.md dan tautan materi dosen. Konteks tugas sebelumnya adalah perbaikan pencarian UMM Institutional Repository.

## 2. Dasar Pengerjaan

1. Platform yang dipakai adalah Codex pada chat yang sama.
2. Masukan kebutuhan produk hanya `PRD.md`, yaitu salinan PRD WS 8 milik pengguna. Isi utamanya dipertahankan, termasuk penomoran UX01–UX06 dan prioritasnya.
3. Materi dosen dipakai untuk memahami metode eksperimen. PRD aplikasi kalender pada Drive sempat terbaca saat mencari sumber, tetapi isinya tidak dipakai sebagai kebutuhan aplikasi ini.
4. Dokumen UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, dan AGENTS dari Drive tidak dibaca dan tidak dipakai.
5. Riwayat chat memuat konteks worksheet sebelumnya. Oleh karena itu, eksperimen ini tidak diklaim sebagai sesi tanpa konteks sebelumnya.
6. Eksperimen 2 belum dikerjakan pada saat itu.

## 3. Prompt Operasional

Bangun aplikasi web berdasarkan PRD.md. Implementasikan kebutuhan dan cakupan dalam PRD tersebut. Catat keputusan implementasi, perubahan, dan hasil pemeriksaan. Berikan aplikasi yang bisa dicoba serta kode sumbernya.

## 4. Iterasi 0: Persiapan

PRD Word disalin menjadi teks Markdown tanpa menambah kebutuhan produk. Asal dan hash sumber disimpan, Git repository terpisah dibuat, dan hosting privat disiapkan.

## 5. Iterasi 1: Implementasi Awal

Agen memutuskan memakai HTML, CSS, dan JavaScript tanpa framework, data contoh lokal, serta halaman awal, hasil, pencarian lanjutan, dan detail. Pilihan tampilan dan kolom pencarian merupakan keputusan agen saat implementasi, bukan tambahan spesifikasi dari Eksperimen 2. Data contoh dipakai karena akses ke server dan algoritma pencarian UMM berada di luar cakupan PRD.

Catatan perbaikan dan hasil pemeriksaan ditambahkan setelah pelaksanaan. Penilaian oleh pengguna tanpa arahan belum dilakukan, dan pemeriksaan teknis tidak menggantikan pengujian tersebut.

## 6. Iterasi 2: Perbaikan Server Lokal

Sepuluh tes fungsi pencarian lulus pada pemeriksaan pertama. Pemeriksaan browser pertama gagal karena server lokal menolak berkas CSS dan JavaScript. Direktori root di Windows berakhir dengan pemisah direktori sehingga pemeriksaan awalan path menjadi ganda. Root kemudian dinormalisasi dengan `path.resolve`. Penanda elemen pada tes kata kunci juga disesuaikan menjadi role `searchbox` sesuai elemen `input type=search`.

Pratinjau melalui CUA tidak dapat dijalankan karena berkas pendukungnya tidak ditemukan di lingkungan kerja. Pemeriksaan aplikasi lokal dilanjutkan dengan Playwright memakai Chrome tanpa tampilan dan profil pengujian terpisah.

## 7. Iterasi 3: Perbaikan Tampilan Ponsel

Setelah server diperbaiki, tiga belas pemeriksaan browser lulus. Pemeriksaan screenshot menemukan pilihan program studi pada form ponsel terlalu sempit sehingga teks pilihannya terpotong. Kedua pilihan pada form diubah menjadi satu kolom pada layar kecil, lalu pemeriksaan browser diulang untuk memastikan perubahan ini.

## 8. Iterasi 4: Revisi Label dan Font

Pengguna meminta label diganti menjadi Advanced Search, font disamakan dengan judul karya pada screenshot, serta PRD.md dan Eksperimen 1 diperbarui.

Font judul karya pada kode aplikasi adalah DM Sans. Label pada akses fitur, navigasi, dan breadcrumb diganti menjadi Advanced Search. Font judul besar dan judul detail disamakan menjadi DM Sans, dan ukuran judul disesuaikan agar tetap muat. PRD.md ditata dalam format Markdown dan memuat ketentuan label serta font tersebut. Revisi ini dicatat sebagai versi 1.1, sedangkan versi awal tetap tersedia pada tag `eksperimen-1-v1`. Revisi ini termasuk Eksperimen 1, bukan pelaksanaan Eksperimen 2.

Setelah revisi, tiga belas pemeriksaan browser kembali lulus. Font DM Sans terbukti termuat pada empat halaman, dan label lama tidak ditemukan lagi pada navigasi, tombol, breadcrumb, maupun judul bagian. Screenshot desktop dan ponsel diperbarui dan diperiksa. Hasil pemeriksaan label dan font tersimpan di `verifikasi-revisi.json`.

## 9. Iterasi 5: Dashboard (6 Desember 2026)

Pengguna meminta menu Dashboard pada kedua eksperimen, lengkap dengan dokumentasinya. PRD versi 1.2 mencatat kebutuhan UX07 sebelum kode ditambahkan.

Menu Dashboard membuka ringkasan yang dihitung dari koleksi contoh dan menyediakan tautan hasil berdasarkan jenis karya. Bagian Dokumen masukan menautkan PRD, sedangkan tautan Change log dan Hasil pengujian berada di bagian bawah panel dokumen. Pemeriksaan baru mencakup akses keyboard, navigasi kembali, muat ulang halaman, filter Artikel, dan tampilan ponsel.

Rilis pembanding tetap dapat dibuka melalui tag `eksperimen-1-v1.1`. Bukti pemeriksaan Dashboard tersimpan di [bukti/dashboard](bukti/dashboard).
