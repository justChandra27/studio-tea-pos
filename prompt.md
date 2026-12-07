# TASK: CUSTOMIZE MENU MANAGEMENT — BEVERAGE VARIANTS & FOOD CATEGORY

## 1. KONTEKS

Proyek: Studio Tea POS

Repository:
https://github.com/justChandra27/studio-tea-pos

Lakukan perubahan pada fitur Manajemen Menu dengan ketentuan:

Terdapat dua jenis produk:
1. Beverage (Minuman).
2. Food (Makanan).

Keduanya memiliki sistem pengaturan harga yang berbeda.

Sebelum melakukan perubahan, periksa terlebih dahulu struktur kode aktual, termasuk HTML, CSS, JavaScript, struktur LocalStorage, transaksi, dan export Excel.

Jangan mengasumsikan struktur implementasi saat ini.

## 2. SISTEM INPUT MENU MINUMAN

Kategori minuman:
- Tea
- Coffee
- Milk
- Mocktail

Setiap menu minuman mempunyai empat kemungkinan kombinasi varian:

| Size | Temperature |
|---|---|
| M | ICE |
| M | HOT |
| L | ICE |
| L | HOT |

Pada form Tambah Menu dan Edit Menu, tampilkan checklist untuk setiap kombinasi varian.

Contoh tampilan:

Nama Menu: Thai Tea

Kategori: Milk

VARIAN DAN HARGA:

[✓] M - ICE
Harga: Rp10.000

[✓] M - HOT
Harga: Rp10.000

[✓] L - ICE
Harga: Rp13.000

[ ] L - HOT
Harga: (tidak aktif)

Ketentuan:
- Setiap kombinasi memiliki checkbox sendiri.
- Checkbox menentukan apakah varian tersedia untuk dijual.
- Harga diinput secara terpisah untuk setiap kombinasi.
- Pengguna boleh mengaktifkan satu sampai empat kombinasi.
- Pengguna dapat mengisi dua atau lebih kombinasi sekaligus.
- Varian yang tidak dicentang tidak boleh muncul pada halaman kasir.
- Harga harus lebih besar dari nol untuk setiap varian aktif.
- Minimal satu varian harus diaktifkan.
- Checkbox yang dinonaktifkan tidak boleh menghapus data harga secara tidak sengaja.
- Saat mengedit menu, tampilkan kembali seluruh konfigurasi varian yang tersimpan.

## 3. SISTEM INPUT MENU MAKANAN

Tambahkan kategori:

Food

Menu makanan TIDAK mempunyai varian ukuran dan suhu.

Contoh:

Nama Menu: Risol Mayo

Kategori: Food

Harga Jual: Rp15.000

Status: Aktif

Ketentuan:
- Hanya memiliki satu harga jual.
- Tidak menampilkan pilihan Size M/L.
- Tidak menampilkan pilihan HOT/ICE.
- Tidak menggunakan sistem kombinasi varian.
- Harga wajib diisi.
- Harga harus lebih besar dari nol.
- Tidak boleh membuat empat varian otomatis untuk makanan.

Contoh menu:
- Risol Mayo: Rp15.000
- Cireng: Rp15.000
- Kentang Goreng: Rp10.000

## 4. PERUBAHAN FORM TAMBAH DAN EDIT MENU

Buat form yang dinamis berdasarkan kategori produk.

Ketika kategori Tea, Coffee, Milk, atau Mocktail dipilih:
- Tampilkan checklist kombinasi varian.
- Tampilkan input harga masing-masing varian.

Ketika kategori Food dipilih:
- Sembunyikan seluruh konfigurasi varian minuman.
- Tampilkan satu input harga jual.

Ketika kategori diubah:
- Pastikan nilai form tidak hilang secara tidak sengaja.
- Jangan menyimpan konfigurasi varian minuman sebagai varian makanan.
- Berikan validasi sebelum penyimpanan.

Pastikan perilaku ini berlaku pada form Tambah Menu maupun Edit Menu.

## 5. PERUBAHAN HALAMAN KASIR

Sesuaikan daftar menu kasir.

Untuk minuman:
- Tampilkan menu yang memiliki varian aktif.
- Kasir harus memilih kombinasi Size dan Temperature yang tersedia.
- Harga otomatis mengikuti kombinasi yang dipilih.
- Varian yang tidak aktif tidak boleh dipilih.

Untuk makanan:
- Kasir cukup memilih menu.
- Harga langsung mengikuti harga tunggal menu.
- Tidak perlu memilih ukuran.
- Tidak perlu memilih HOT atau ICE.

Pastikan satu transaksi tetap bisa berisi:
- Beberapa minuman.
- Beberapa makanan.
- Kombinasi makanan dan minuman.

## 6. STRUKTUR DATA DAN KOMPATIBILITAS

Ini bagian yang sangat penting.

Periksa struktur LocalStorage yang sudah digunakan.

Pastikan perubahan tidak merusak:
- Data menu lama.
- Riwayat transaksi.
- ID transaksi.
- Perhitungan total pembayaran.
- Metode pembayaran Cash dan QRIS.
- Export Excel.

Setiap detail transaksi harus menyimpan informasi produk dan harga pada saat transaksi dibuat.

Untuk minuman, simpan:
- Nama menu.
- Kategori.
- Size.
- Temperature.
- Harga satuan.
- Quantity.
- Subtotal.

Untuk makanan, simpan:
- Nama menu.
- Kategori Food.
- Size: null atau kosong.
- Temperature: null atau kosong.
- Harga satuan.
- Quantity.
- Subtotal.

Jangan mengubah harga transaksi lama ketika harga menu diperbarui.

Jangan menghapus atau mereset LocalStorage pengguna.

Jika diperlukan migrasi data, buat migrasi yang aman, kompatibel, dan tidak merusak data lama.

## 7. EXPORT EXCEL DAN DATASET APRIORI

Pastikan export Excel tetap berfungsi.

Setiap item transaksi harus tetap menjadi satu baris data.

Gunakan struktur kolom yang konsisten:

- Tanggal
- ID Transaksi
- Nama Menu
- Kategori
- Size
- Suhu
- Harga
- Quantity
- Subtotal
- Metode Pembayaran

Untuk makanan:
- Kategori = Food.
- Size = kosong.
- Suhu = kosong.

Untuk minuman:
- Kategori sesuai kategori menu.
- Size = M atau L.
- Suhu = ICE atau HOT.

Pastikan ID Transaksi yang sama digunakan untuk seluruh item dalam satu pesanan.

Hal ini penting agar data makanan dan minuman dapat dianalisis menggunakan algoritma Apriori.

Jangan mengubah format dataset lama tanpa memeriksa kompatibilitasnya.

## 8. DESAIN UI/UX

Pertahankan identitas visual Studio Tea.

Gunakan:
- Warna hijau sebagai warna utama.
- Tampilan modern dan minimalis.
- Checklist yang mudah digunakan.
- Input harga yang jelas.
- Jarak antar-komponen konsisten.
- Responsif untuk smartphone, tablet, dan desktop.

Pastikan form tidak berantakan pada layar 320px sampai 430px.

## 9. PENGUJIAN

Lakukan pengujian berikut:

### Pengujian Minuman
1. Tambah menu dengan satu varian.
2. Tambah menu dengan dua varian.
3. Tambah menu dengan tiga varian.
4. Tambah menu dengan empat varian.
5. Edit harga varian.
6. Nonaktifkan salah satu varian.
7. Pastikan kasir hanya melihat varian aktif.

### Pengujian Makanan
1. Tambah menu Food.
2. Pastikan hanya ada satu input harga.
3. Pastikan pilihan M/L tidak muncul.
4. Pastikan HOT/ICE tidak muncul.
5. Edit harga makanan.
6. Pastikan harga terbaru muncul pada transaksi baru.

### Pengujian Transaksi
1. Transaksi minuman saja.
2. Transaksi makanan saja.
3. Transaksi campuran makanan dan minuman.
4. Pembayaran Cash.
5. Pembayaran QRIS.
6. Periksa perhitungan total.
7. Periksa riwayat transaksi.

### Pengujian Dataset
1. Export Excel.
2. Periksa setiap kolom.
3. Pastikan makanan memiliki Size dan Suhu kosong.
4. Pastikan minuman memiliki Size dan Suhu sesuai pilihan.
5. Pastikan ID transaksi konsisten.
6. Pastikan transaksi lama tetap memiliki harga historis.

## 10. BATASAN

Jangan:
- Menghapus fitur lama.
- Menghapus data transaksi.
- Mereset LocalStorage.
- Mengubah teknologi utama.
- Menambahkan backend baru.
- Mengubah algoritma transaksi tanpa kebutuhan.
- Melakukan commit atau push otomatis.

## 11. DOKUMENTASI

Catat seluruh pekerjaan dalam:

prompthasil.md

Buat bagian:

# MENU VARIANT CUSTOMIZATION & FOOD CATEGORY IMPLEMENTATION

Isi laporan:
1. Struktur kode sebelum perubahan.
2. Perubahan struktur form.
3. Perubahan sistem varian minuman.
4. Penambahan kategori Food.
5. Perubahan halaman kasir.
6. Perubahan struktur penyimpanan.
7. Kompatibilitas transaksi lama.
8. Kompatibilitas Excel.
9. Hasil seluruh pengujian.
10. File yang dimodifikasi.
11. Kendala yang ditemukan.
12. Status akhir.

Jangan mengklaim pengujian berhasil jika belum benar-benar dilakukan.

## 12. KRITERIA SELESAI

Implementasi dinyatakan selesai apabila:
- Minuman memiliki empat kombinasi varian independen.
- Setiap kombinasi memiliki harga masing-masing.
- Food hanya memiliki satu harga.
- Food tidak memiliki Size dan Temperature.
- Kasir dapat menjual makanan dan minuman dalam satu transaksi.
- Riwayat transaksi tetap aman.
- Export Excel tetap berjalan.
- Dataset tetap dapat digunakan untuk analisis Apriori.
- Tampilan tetap responsif.
- Seluruh pengujian selesai.

Mulai dengan audit kode aktual, kemudian implementasikan perubahan dan lakukan validasi menyeluruh.