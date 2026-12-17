# TAHAP 3 — MENYATUKAN DASAR PERHITUNGAN LAPORAN
## Proyek Studio Tea POS

**Lokasi proyek:** `C:\laragon\www\studio-tea-pos`  
**Website pengujian:** `http://127.0.0.1:5500/`  
**Laporan pengerjaan:** `prompthasil.md`

## 1. Tujuan Pengerjaan

Samakan dasar perhitungan seluruh laporan Studio Tea POS agar menggunakan **tanggal operasional berdasarkan sesi operasional dibuka (`startedAt`)**.

Saat ini, beberapa bagian aplikasi berpotensi menggunakan tanggal transaksi, sedangkan kalender menggunakan tanggal sesi. Perbedaan ini harus diselesaikan.

Jangan mengubah tanggal dan waktu asli transaksi. Perubahan hanya dilakukan pada mekanisme pengelompokan dan pemfilteran laporan.

## 2. Aturan Dasar Tanggal Operasional

Terapkan aturan berikut di seluruh aplikasi:

1. Tanggal operasional ditentukan dari tanggal `startedAt` sesi.
2. Setiap transaksi yang memiliki `sessionId` mengikuti tanggal operasional sesi tersebut.
3. Transaksi tetap menyimpan tanggal dan waktu asli.
4. Sesi yang melewati tengah malam tetap dihitung pada tanggal sesi dibuka.
5. Sesi yang melewati pergantian bulan atau tahun tetap dihitung pada tanggal pembukaan.
6. Beberapa sesi yang dibuka pada tanggal yang sama dijumlahkan dalam ringkasan tanggal tersebut.
7. Setiap sesi tetap memiliki ID dan rincian masing-masing.

Contoh:

Sesi dibuka 13 Desember 2026 pukul 17.00 dan ditutup 14 Desember 2026 pukul 02.00.

Transaksi pada sesi tersebut, termasuk transaksi tanggal 14 Desember pukul 01.30, harus masuk ke laporan operasional 13 Desember.

## 3. Bagian yang Wajib Disesuaikan

### A. Dashboard

Pastikan seluruh ringkasan penjualan pada Dashboard menggunakan tanggal operasional.

Periksa:
- Total omzet.
- Jumlah transaksi.
- Jumlah produk terjual.
- Ringkasan metode pembayaran Cash dan QRIS.
- Ringkasan penjualan berdasarkan periode yang tersedia.

Pastikan angka tidak dihitung dua kali.

### B. Laporan Harian

Filter tanggal harus menggunakan tanggal operasional.

Jika Owner memilih 13 Desember, seluruh transaksi dari sesi yang dibuka pada 13 Desember harus masuk, termasuk transaksi yang terjadi setelah tengah malam.

### C. Laporan Bulanan

Kelompokkan penjualan berdasarkan bulan tanggal operasional.

Contoh: sesi dibuka 31 Desember 2026 dan ditutup 1 Januari 2027. Seluruh transaksi sesi tersebut masuk ke laporan Desember 2026.

### D. Laporan Tahunan

Kelompokkan penjualan berdasarkan tahun tanggal operasional.

Sesi yang melewati pergantian tahun tetap mengikuti tahun saat sesi dibuka.

### E. Laporan Rentang Tanggal

Filter tanggal awal dan akhir harus membandingkan tanggal operasional, bukan tanggal transaksi.

Pastikan batas awal dan akhir tidak menyebabkan sesi lintas tengah malam terpotong.

### F. Kalender Penjualan

Pastikan kalender bulanan:
- Menggunakan tanggal sesi dibuka.
- Menampilkan total omzet per tanggal operasional.
- Menampilkan jumlah transaksi.
- Menampilkan jumlah sesi.
- Menggabungkan beberapa sesi pada tanggal yang sama.
- Tetap menampilkan rincian masing-masing sesi ketika tanggal dipilih.

Transaksi tanpa sesi tidak boleh diam-diam dimasukkan ke tanggal operasional tertentu.

### G. Laporan Per Sesi Operasional

Pastikan laporan per sesi:
- Menggunakan `sessionId` sebagai dasar pengelompokan.
- Menampilkan waktu mulai dan tutup.
- Menampilkan jumlah transaksi.
- Menampilkan omzet.
- Menampilkan total Cash dan QRIS.
- Menampilkan rincian transaksi sesuai sesi yang dipilih.

Pastikan filter periode membatasi sesi berdasarkan tanggal operasionalnya.

### H. Ekspor Excel

Ekspor Excel wajib mengikuti hasil dan filter laporan yang sedang dipilih.

Periksa seluruh sheet yang sudah tersedia, termasuk:
- Ringkasan Penjualan.
- Detail Penjualan.
- Ringkasan Transaksi.
- Apriori.
- Sheet lain yang sudah tersedia.

Ketentuan:
1. Ringkasan penjualan menggunakan tanggal operasional.
2. Detail transaksi tetap menampilkan tanggal dan waktu asli.
3. Informasi sesi harus tersedia pada detail transaksi jika memungkinkan.
4. Ringkasan kalender bulanan harus sesuai dengan tanggal operasional.
5. Filter sesi dan periode harus diterapkan secara konsisten.
6. Jangan menghapus sheet atau informasi ekspor yang sudah tersedia.
7. Jangan mengubah format ekspor secara tidak perlu.

### I. Analisis Apriori

Pastikan analisis Apriori menggunakan transaksi yang masuk dalam periode operasional yang dipilih.

Ketentuan:
1. Transaksi dikelompokkan berdasarkan ID transaksi asli.
2. Item dalam satu transaksi tetap menjadi satu kelompok.
3. Beberapa baris item dengan ID transaksi sama tidak boleh dihitung sebagai beberapa transaksi.
4. Filter tanggal menggunakan tanggal operasional sesi.
5. Filter sesi harus diterapkan secara konsisten.
6. Transaksi tanpa sesi tidak boleh otomatis dimasukkan ke analisis operasional.
7. Transaksi yang dibatalkan tetap mengikuti aturan pengecualian yang sudah berjalan.

Jangan mengubah algoritma Apriori, rumus support, confidence, dan lift tanpa alasan teknis yang jelas.

## 4. Penanganan Transaksi Tanpa Sesi

Transaksi yang tidak memiliki `sessionId` harus ditangani secara khusus.

Ketentuan:
- Jangan mengasumsikan tanggal transaksi sebagai tanggal operasional.
- Jangan memasukkannya secara otomatis ke laporan sesi.
- Jangan menghapus transaksi tersebut.
- Pertahankan agar tetap dapat dilihat pada riwayat transaksi.
- Jika sudah tersedia fitur untuk menampilkan transaksi tanpa sesi, pertahankan.
- Jika belum tersedia, tampilkan secara terpisah agar Owner dapat mengetahui jumlah dan nilai transaksinya.

Transaksi tanpa sesi tidak boleh dicampurkan ke total penjualan operasional karena belum memiliki tanggal operasional yang dapat dipastikan.

## 5. Fondasi Teknis dan Keamanan Data

Sebelum mengubah kode:

1. Audit fungsi perhitungan dan filter yang digunakan masing-masing laporan.
2. Identifikasi apakah ada fungsi yang menghitung tanggal operasional secara berbeda.
3. Usahakan menggunakan satu fungsi atau sumber data terpusat untuk menentukan tanggal operasional transaksi.
4. Hindari menyalin logika perhitungan tanggal ke banyak bagian aplikasi.
5. Pastikan format tanggal dan zona waktu konsisten dengan waktu lokal aplikasi.
6. Hindari kesalahan pergeseran tanggal akibat konversi UTC.
7. Buat backup sebelum perubahan.

Jangan:
- Mengubah tanggal transaksi asli.
- Mengubah waktu transaksi asli.
- Mengubah ID transaksi.
- Mengubah `sessionId` yang sudah benar.
- Menghapus sesi historis.
- Mereset LocalStorage.
- Menghapus fitur lama.
- Mengubah mekanisme buka/tutup sesi aktif.
- Mengubah mekanisme impor historis yang sudah selesai pada Tahap 2.

Jika ditemukan data transaksi dengan `sessionId` yang tidak memiliki pasangan sesi, tandai sebagai data bermasalah dan jangan mengarang tanggal operasionalnya.

## 6. Pengujian Wajib

Gunakan data pengujian yang tidak merusak data produksi lokal.

Uji skenario berikut:

1. Sesi 13 Desember pukul 17.00–14 Desember pukul 02.00.
2. Transaksi tanggal 14 Desember pukul 01.30 masuk ke operasional 13 Desember.
3. Dua sesi yang dibuka pada tanggal operasional yang sama.
4. Sesi 31 Desember 2026–1 Januari 2027.
5. Filter laporan harian.
6. Filter laporan bulanan.
7. Filter laporan tahunan.
8. Filter rentang tanggal.
9. Kalender bulanan.
10. Rincian laporan per sesi.
11. Perhitungan Cash dan QRIS.
12. Ekspor Excel berdasarkan filter.
13. Analisis Apriori berdasarkan periode operasional.
14. Transaksi tanpa sesi.
15. Transaksi dengan `sessionId` yang tidak ditemukan.
16. Transaksi yang dibatalkan.
17. Pemanggilan ulang halaman dan pemeriksaan konsistensi data.

Untuk setiap skenario, bandingkan hasil perhitungan antarbagian aplikasi.

Pastikan:
- Total kalender sama dengan total laporan untuk tanggal yang sama.
- Total laporan sama dengan total ringkasan Excel untuk filter yang sama.
- Jumlah transaksi sesuai dengan jumlah ID transaksi unik, bukan jumlah baris item.
- Hasil Apriori menggunakan kelompok transaksi yang benar.

## 7. Pengujian Regresi Fitur Lama

Pastikan fitur berikut tetap berjalan:
- Transaksi baru.
- Multi-item transaksi.
- Pembayaran Cash dan QRIS.
- Riwayat transaksi.
- Pengeditan transaksi.
- Manajemen menu.
- Impor Excel biasa.
- Impor sesi historis.
- Pembukaan sesi.
- Penutupan sesi.
- Koreksi catatan transaksi.
- Ekspor Excel.
- Analisis Apriori.

Jangan menyatakan pengujian berhasil jika hanya dilakukan melalui pemeriksaan kode.

Pisahkan hasil pengujian kode, pengujian otomatis, dan pengujian browser.

## 8. Laporan Hasil Pengerjaan

Tuliskan hasil pengerjaan di:

`C:\laragon\www\studio-tea-pos\prompthasil.md`

Laporan wajib berisi:
1. Kondisi awal.
2. Hasil audit dasar perhitungan laporan.
3. Fungsi atau file yang diubah.
4. Backup yang dibuat.
5. Perubahan logika tanggal operasional.
6. Hasil perubahan setiap bagian laporan.
7. Hasil pengujian setiap skenario.
8. Hasil pengujian regresi.
9. Bug yang ditemukan dan diperbaiki.
10. Keterbatasan yang belum diselesaikan.
11. Status akhir.

Gunakan status:
- PASS.
- FAIL.
- NOT TESTED.

## 9. Kriteria Selesai

Tahap 3 dianggap selesai jika:

- Dashboard menggunakan tanggal operasional.
- Laporan harian, bulanan, tahunan, dan rentang tanggal konsisten.
- Kalender dan laporan per sesi konsisten.
- Ekspor Excel mengikuti filter dan perhitungan laporan.
- Apriori menggunakan transaksi berdasarkan periode operasional.
- Transaksi tanpa sesi tetap ditangani secara terpisah.
- Tanggal dan waktu asli transaksi tidak berubah.
- Data lama tetap utuh.
- Fitur POS lama tidak mengalami regresi.

**Kerjakan hanya Tahap 3. Jangan melanjutkan Tahap 4. Utamakan konsistensi perhitungan, keamanan data, dan kompatibilitas dengan seluruh fitur yang sudah ada.**