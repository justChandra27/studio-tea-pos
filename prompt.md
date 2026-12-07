# TASK: DEEP RESPONSIVE UI FIX — VARIANT SECTION LABEL OVERLAPPING

## 1. MASALAH YANG HARUS DIPERBAIKI

Berdasarkan screenshot terbaru dari perangkat POCO F3, ditemukan masalah yang masih terjadi pada modal Tambah Menu.

Tulisan:

"Varian dan harga minuman"

MASIH TERTUTUP oleh kartu varian pertama (M - ICE).

Perbaikan sebelumnya belum berhasil menyelesaikan masalah.

Jangan mengulangi perbaikan sebelumnya dengan sekadar menambahkan margin atau padding tanpa menemukan penyebab utamanya.

## 2. TARGET PERBAIKAN

Fokus pada bagian form:

- Nama Menu
- Kategori
- Label Varian dan Harga Minuman
- Kartu M - ICE
- Kartu M - HOT
- Kartu L - ICE
- Kartu L - HOT

Susunan yang wajib dihasilkan:

VARIAN DAN HARGA MINUMAN

(Jarak yang cukup)

[ ] M - ICE                  [Harga]

[ ] M - HOT                  [Harga]

[ ] L - ICE                  [Harga]

[ ] L - HOT                  [Harga]

Tulisan label harus sepenuhnya terlihat dan tidak boleh bertumpuk dengan elemen di bawahnya.

## 3. AUDIT PENYEBAB MASALAH

Periksa kode HTML dan CSS aktual yang mengatur bagian tersebut.

Investigasi secara khusus:

1. Apakah label menggunakan position absolute?
2. Apakah kartu varian menggunakan position absolute?
3. Apakah terdapat margin-top negatif?
4. Apakah terdapat transform: translateY()?
5. Apakah parent menggunakan height atau max-height tetap?
6. Apakah terdapat overflow: hidden?
7. Apakah line-height label terlalu kecil?
8. Apakah margin-bottom label mengalami margin collapsing?
9. Apakah terdapat selector CSS lain yang menimpa styling label?
10. Apakah media query mobile menyebabkan perubahan posisi elemen?

Periksa juga kemungkinan penggunaan grid atau flexbox yang menyebabkan elemen saling menutupi.

Jangan membuat kesimpulan sebelum memeriksa implementasi aktual.

## 4. PERBAIKAN STRUKTUR LAYOUT

Jika diperlukan, rapikan struktur HTML menjadi:

<div class="variant-section">

    <label class="variant-section-title">
        Varian dan harga minuman
    </label>

    <div class="variant-list">

        <!-- M ICE -->
        <!-- M HOT -->
        <!-- L ICE -->
        <!-- L HOT -->

    </div>

    <p class="variant-description">
        Centang varian yang tersedia.
        Harga varian yang tidak dicentang tetap tersimpan.
    </p>

</div>

Struktur di atas merupakan referensi. Sesuaikan dengan kode aktual dan pertahankan seluruh event handler serta fungsi JavaScript yang sudah ada.

Pastikan:

- Label menggunakan position: static atau relative.
- Label memiliki display yang sesuai.
- Label memiliki margin-bottom yang cukup.
- Daftar varian berada setelah label dalam alur dokumen normal.
- Tidak ada elemen yang saling menutupi.
- Container menggunakan tinggi otomatis.
- Jarak antar-elemen konsisten.

Jangan menggunakan position absolute untuk mengatur posisi label dan daftar varian.

## 5. PENGUJIAN KHUSUS POCO F3

Lakukan pengujian dengan browser DevTools atau Playwright jika tersedia.

Prioritaskan:

- Viewport 360px.
- Viewport 393px.
- Viewport 412px.

Uji juga:
- Portrait.
- Landscape.
- Modal Tambah Menu.
- Modal Edit Menu.

Periksa apakah teks label terlihat sepenuhnya.

Jika memungkinkan, ambil screenshot hasil pengujian.

Jangan hanya menguji melalui inspeksi kode CSS.

## 6. PERTAHANKAN FUNGSI APLIKASI

Jangan mengubah:

- Sistem checklist varian.
- Harga masing-masing varian.
- Kategori minuman.
- Kategori Food.
- Sistem penyimpanan LocalStorage.
- Fungsi tambah menu.
- Fungsi edit menu.
- Fungsi transaksi.
- Export Excel.

Perbaikan hanya difokuskan pada struktur layout dan CSS yang menyebabkan label tertutup.

## 7. DOKUMENTASI

Catat hasil pekerjaan dalam prompthasil.md dengan bagian:

# DEEP FIX VARIANT LABEL OVERLAPPING

Dokumentasikan:

1. Penyebab utama masalah.
2. File dan selector CSS yang bermasalah.
3. Perubahan HTML jika diperlukan.
4. Perubahan CSS.
5. Hasil pengujian 360px.
6. Hasil pengujian 393px.
7. Hasil pengujian 412px.
8. Screenshot sebelum dan sesudah jika tersedia.
9. Status pengujian Tambah Menu.
10. Status pengujian Edit Menu.

Jangan mengklaim berhasil jika belum diuji.

## 8. BATASAN GIT

- Periksa git status terlebih dahulu.
- Jangan menghapus perubahan pengguna.
- Jangan melakukan git reset.
- Jangan melakukan commit otomatis.
- Jangan melakukan push otomatis.

## 9. KRITERIA SELESAI

Pekerjaan hanya dianggap selesai jika:

1. Label Varian dan Harga Minuman terlihat sepenuhnya.
2. Kartu M - ICE tidak menutupi label.
3. Seluruh kartu varian tersusun rapi.
4. Modal Tambah Menu berfungsi.
5. Modal Edit Menu berfungsi.
6. Tampilan responsif pada POCO F3.
7. Tampilan tidak rusak pada ukuran layar lainnya.

Mulai dengan mengaudit penyebab masalah pada kode aktual. Temukan akar masalah, perbaiki struktur jika diperlukan, lalu lakukan pengujian visual sebelum menyatakan pekerjaan selesai.