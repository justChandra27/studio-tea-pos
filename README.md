# Studio Tea — Temporary POS

Website kasir sederhana untuk pencatatan transaksi Studio Tea dan pengumpulan dataset penjualan.

## Fitur
- Dashboard omzet, jumlah transaksi, kuantitas item, dan menu aktif.
- Manajemen menu minuman: kategori Tea/Coffee/Milk/Mocktail dengan empat varian independen (M/L × ICE/HOT) dan harga per varian.
- Manajemen menu makanan: kategori Food dengan satu harga, tanpa ukuran maupun suhu penyajian.
- Transaksi dengan banyak item dalam satu ID transaksi.
- Pembayaran Cash dan QRIS.
- Riwayat transaksi dengan filter tanggal dan pembatalan transaksi.
- Export Excel (.xlsx), terdiri dari sheet `Detail Penjualan` dan `Ringkasan Transaksi`.
- Penyimpanan browser menggunakan LocalStorage; tanpa login dan tanpa backend.

## Menjalankan lokal
Buka `index.html` di browser modern. Untuk hasil paling stabil, jalankan melalui server lokal sederhana, misalnya ekstensi Live Server di VS Code.

## Hosting GitHub Pages
1. Buat repository GitHub baru, misalnya `studio-tea-pos`.
2. Upload seluruh isi folder ini ke root repository (pastikan `index.html` berada di root).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/ (root)`, lalu **Save**.
6. Tunggu proses deployment selesai. URL biasanya berbentuk `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Penting tentang data
- Data transaksi dan menu disimpan di LocalStorage browser/perangkat yang dipakai.
- Data tidak otomatis tersinkronisasi ke perangkat lain atau ke GitHub.
- Jangan gunakan mode Incognito untuk pencatatan operasional.
- Jangan hapus data situs/browser sebelum mengekspor data.
- Ekspor Excel secara berkala dan simpan salinannya di tempat aman.
- Excel memuat satu baris per item pesanan. Item dalam pesanan yang sama memiliki `ID Transaksi` yang sama, sesuai kebutuhan pembentukan transaksi Apriori.
- Kolom Excel: Tanggal, Waktu, ID Transaksi, Nama Menu, Kategori, Size, Suhu, Harga, Quantity, Subtotal, dan Metode Pembayaran. Baris Food memiliki Size dan Suhu kosong.
- Export Excel memakai library SheetJS dari CDN, sehingga perlu koneksi internet saat mengekspor.
- Website ini belum terhubung ke Appwrite/FastAPI dan bukan pengganti aplikasi utama.
