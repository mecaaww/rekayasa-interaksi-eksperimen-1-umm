# Catatan Eksperimen 1

## Permintaan pengguna

“Lanjut kesini, tetapi saya mau eksperimen 1 dulu, eksperimen 2 nanti saja.”

Pengguna melampirkan diagram Eksperimen A dengan input PRD.md dan tautan materi dosen. Konteks tugas sebelumnya adalah perbaikan pencarian UMM Institutional Repository.

## Dasar pengerjaan

- Platform: Codex, pada chat ini.
- Input kebutuhan produk: hanya `PRD.md`, hasil ekstraksi PRD WS 8 milik pengguna. Isi substantif dipertahankan, termasuk penomoran UX01–UX06 dan prioritasnya.
- Materi dosen dipakai untuk memahami metode eksperimen. PRD kalender tugas di Drive terbaca saat identifikasi sumber; isinya tidak dipakai sebagai kebutuhan aplikasi ini.
- Dokumen UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, dan AGENTS dari Drive tidak dibaca dan tidak dipakai.
- Riwayat chat mengandung konteks WS sebelumnya. Karena itu eksperimen ini tidak diklaim sebagai sesi model yang benar-benar tanpa konteks terdahulu.
- Eksperimen 2 belum dikerjakan.

## Prompt operasional baseline

Bangun aplikasi web berdasarkan PRD.md. Implementasikan kebutuhan dan cakupan dalam PRD tersebut. Catat keputusan implementasi, perubahan, dan hasil pemeriksaan. Berikan aplikasi yang bisa dicoba serta kode sumbernya.

## Iterasi 0 — Persiapan

Menyalin PRD Word menjadi teks Markdown tanpa menambah kebutuhan produk, menyimpan asal dan hash sumber, membuat Git repository terpisah, serta menyiapkan hosting privat.

## Iterasi 1 — Implementasi awal

Keputusan teknis agen: HTML, CSS, dan JavaScript tanpa framework; data contoh lokal; halaman awal, hasil, pencarian lanjutan, serta detail. Pilihan tampilan dan kolom pencarian merupakan keputusan implementasi agen, bukan tambahan spesifikasi dari Eksperimen 2. Data contoh dipakai karena akses server serta algoritma pencarian UMM berada di luar cakupan PRD.

Catatan perbaikan dan hasil pemeriksaan ditambahkan setelah pelaksanaan. Penilaian pengguna tanpa arahan belum dilakukan; hasil pemeriksaan teknis tidak menggantikan uji tersebut.

## Iterasi 2 — Perbaikan server lokal berdasarkan pengujian

Sepuluh tes fungsi pencarian lulus pada pemeriksaan pertama. Pemeriksaan browser pertama gagal karena server lokal menolak file CSS dan JavaScript: direktori root Windows berakhir dengan separator sehingga pemeriksaan prefix menjadi ganda. Root dinormalisasi menggunakan `path.resolve`. Locator pengujian kata kunci juga disesuaikan menjadi role `searchbox` sesuai elemen `input type=search`.

Pratinjau melalui CUA tidak dapat dimulai karena kernel assets pada lingkungan tidak ditemukan. Pemeriksaan aplikasi lokal dilanjutkan dengan Playwright yang tersedia di runtime, menggunakan Chrome headless dengan profil pengujian terpisah.

## Iterasi 3 — Perbaikan tampilan ponsel

Tiga belas pemeriksaan browser lulus setelah perbaikan server. Pemeriksaan screenshot menemukan pilihan program studi pada form ponsel terlalu sempit sehingga teks opsi terpotong. Kedua dropdown diubah menjadi satu kolom pada layar kecil. Pemeriksaan browser diulang untuk memverifikasi perubahan ini.

## Iterasi 4 — Revisi pengguna pada Eksperimen 1

Permintaan: mengganti label menjadi Advanced Search, menyamakan font dengan judul karya pada screenshot, dan menyediakan PRD.md serta Eksperimen 1 yang diperbarui.

Font referensi di kode aplikasi adalah DM Sans. Label akses, navigasi, dan breadcrumb diganti menjadi Advanced Search. Font judul besar dan detail disamakan menjadi DM Sans; ukuran judul disesuaikan agar tetap muat. PRD.md ditata sebagai Markdown dan memuat ketentuan label serta font tersebut. Revisi dicatat sebagai versi 1.1; baseline awal tetap tersedia pada tag eksperimen-1-v1. Ini adalah revisi Eksperimen 1, bukan pelaksanaan Eksperimen 2.

Validasi revisi: 13 pemeriksaan browser kembali lulus. Font DM Sans terkonfirmasi termuat pada empat halaman dan tidak ada label akses lama pada navigasi, tombol, breadcrumb, atau judul bagian. Screenshot desktop dan ponsel telah diperbarui serta diperiksa. Hasil khusus label/font tersimpan pada verifikasi-revisi.json.

## Iterasi 5 Dashboard · 6 Desember 2026

Pengguna meminta menu Dashboard pada kedua eksperimen dengan dokumentasi yang sesuai. PRD versi 1.2 mencatat UX07 sebelum kode ditambahkan.

Menu Dashboard membuka ringkasan yang dihitung dari koleksi contoh dan memberi tautan hasil berdasarkan jenis karya. Bagian Dokumen masukan menautkan PRD. Change log dan Hasil pengujian tersedia di bagian bawah panel dokumen. Pemeriksaan baru mencakup keyboard, navigasi kembali dan muat ulang, filter Artikel, dan tampilan ponsel.

Rilis pembanding tetap dapat dibuka lewat tag `eksperimen-1-v1.1`. Bukti dashboard disimpan di [bukti/dashboard](bukti/dashboard).
