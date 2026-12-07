# TASK: FIX MOBILE MODAL — LABEL VARIAN DAN HARGA MINUMAN

Lakukan perbaikan tampilan pada modal Tambah Menu dan Edit Menu di Studio Tea POS.

## 1. MASALAH

Berdasarkan screenshot pada smartphone POCO F3, ditemukan masalah:

Tulisan "Varian dan harga minuman" tertutup atau bertumpuk dengan kartu pilihan varian M-ICE, M-HOT, L-ICE, dan L-HOT.

Akibatnya, label tersebut tidak terbaca dengan jelas.

## 2. PERBAIKAN YANG DIMINTA

Perbaiki layout bagian konfigurasi varian dan harga minuman.

Ketentuan:

1. Tulisan "Varian dan harga minuman" harus terlihat sepenuhnya.
2. Berikan jarak yang cukup antara label dan kartu varian pertama.
3. Pastikan tidak ada elemen yang saling bertumpuk.
4. Gunakan margin dan padding yang konsisten.
5. Pastikan tinggi container menyesuaikan isi.
6. Hindari penggunaan position absolute jika menyebabkan elemen saling menutupi.
7. Periksa kemungkinan penggunaan overflow hidden yang memotong elemen.
8. Pastikan seluruh kartu varian tetap terlihat dan dapat digunakan.

## 3. TAMPILAN YANG DIHARAPKAN

Susunan harus seperti berikut:

VARIAN DAN HARGA MINUMAN

[ ] M - ICE                  [Harga]

[ ] M - HOT                  [Harga]

[ ] L - ICE                  [Harga]

[ ] L - HOT                  [Harga]

Centang varian yang tersedia. Harga varian yang tidak dicentang tetap tersimpan.

Label harus berada di atas seluruh kartu varian, bukan tertutup atau berada di belakang kartu.

## 4. RESPONSIVE DESIGN

Pastikan perbaikan bekerja pada:

- 320px
- 360px
- 375px
- 390px
- 393px
- 412px
- 430px
- 768px
- 1024px
- 1366px

Periksa juga orientasi portrait dan landscape.

Pastikan:
- Label tidak terpotong.
- Kartu varian tidak bertumpuk.
- Input harga tidak keluar dari container.
- Modal dapat di-scroll jika kontennya melebihi tinggi layar.
- Tombol Batal dan Simpan Menu tetap dapat diakses.
- Tidak ada horizontal overflow.

## 5. BATASAN

Jangan mengubah:
- Struktur data menu.
- Sistem checklist varian.
- Harga setiap varian.
- Fungsi tambah menu.
- Fungsi edit menu.
- LocalStorage.
- Sistem transaksi.
- Export Excel.

Fokus hanya pada perbaikan layout dan responsive CSS.

## 6. PENGUJIAN DAN DOKUMENTASI

Setelah perbaikan:

1. Periksa CSS dan HTML aktual.
2. Temukan penyebab utama tulisan tertutup.
3. Perbaiki sumber masalah, bukan sekadar menambahkan margin secara sembarangan.
4. Uji modal Tambah Menu.
5. Uji modal Edit Menu.
6. Pastikan kategori Food tetap tampil dengan benar.
7. Uji beberapa ukuran viewport.
8. Dokumentasikan file yang diubah dan hasil pengujian dalam prompthasil.md.

Jangan mengklaim berhasil apabila belum diuji secara aktual.

Jangan melakukan commit atau push otomatis.

Mulai dengan audit komponen modal dan lanjutkan sampai perbaikan selesai.