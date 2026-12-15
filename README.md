# KACO INDUSTRI

Website informasi persediaan bahan dan perlengkapan sablon. Dibuat dengan HTML, CSS, dan JavaScript vanilla tanpa framework dan tanpa proses build.

## Fitur

- Halaman publik berisi profil usaha, katalog produk, status stok, informasi terbaru, dan kontak.
- Dashboard admin dengan login demonstrasi.
- CRUD produk: tambah, lihat, ubah, dan hapus.
- Pencatatan barang masuk dan barang keluar.
- Stok otomatis bertambah atau berkurang setelah transaksi.
- Validasi agar barang keluar tidak melebihi stok tersedia.
- CRUD informasi / microblog.
- Data demonstrasi tersimpan di `localStorage` browser.
- Tampilan responsif untuk desktop dan perangkat seluler.

## Struktur proyek

```text
kaco-industri/
├── index.html
├── admin.html
├── README.md
├── vercel.json
├── netlify.toml
├── .nojekyll
├── css/
│   └── style.css
└── js/
    ├── data.js
    ├── public.js
    └── admin.js
```

## Menjalankan secara lokal

1. Ekstrak ZIP.
2. Buka `index.html` langsung di browser, atau jalankan static server dari folder proyek.
3. Untuk mengelola data, buka `admin.html`.
4. Akun demonstrasi: username `admin`, password `kaco123`.

Data disimpan pada browser yang digunakan. Jika membuka website dari browser atau perangkat lain, data tidak otomatis tersinkronisasi. Hapus data situs / localStorage dapat menghapus perubahan. Tombol reset tidak disediakan agar data demo yang sudah diedit tidak terhapus tanpa sengaja.

## Deployment

### Vercel

1. Ekstrak ZIP, lalu unggah folder proyek ke repository GitHub atau import repository tersebut ke Vercel.
2. Pada pengaturan proyek, pilih Framework Preset `Other`.
3. Biarkan Build Command kosong.
4. Biarkan Output Directory kosong atau gunakan `.` jika diminta.
5. Deploy. File `vercel.json` sudah menyetel konfigurasi static dan clean URLs.

### Netlify

1. Buka Netlify dan pilih Add new site.
2. Drag & drop folder proyek yang sudah diekstrak ke area deploy, atau hubungkan repository Git.
3. Build command dikosongkan.
4. Publish directory isi dengan `.`.
5. Deploy. File `netlify.toml` memuat direktori publik dan security headers dasar.

### GitHub Pages

1. Buat repository baru di GitHub.
2. Unggah seluruh isi folder ZIP ke root repository. Pastikan `index.html` berada di root.
3. Buka `Settings` → `Pages`.
4. Pada `Build and deployment`, pilih `Deploy from a branch`.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik Save.
6. Tunggu proses publikasi dan buka URL GitHub Pages yang diberikan.
7. File `.nojekyll` dan asset path relatif sudah disertakan agar mendukung project site `username.github.io/nama-repo/`.

## Catatan penting tentang penggunaan

Login admin ini hanya untuk demonstrasi. Pemeriksaan username dan password berjalan di JavaScript browser, sehingga siapa pun dapat melihat atau mengubahnya. `localStorage` juga hanya menyimpan data di browser lokal dan tidak menyediakan database, backup, sinkronisasi, atau kontrol akses. Jangan gunakan data sensitif atau mengandalkan login ini untuk operasional produksi.

Untuk penggunaan nyata, website perlu backend/API, database terpusat (misalnya MySQL), autentikasi dan otorisasi server-side, validasi server, backup, serta pencatatan audit. Harga dan produk pada versi demo adalah data contoh. Sesuaikan dengan data dan harga resmi KACO INDUSTRI.

## Teknologi

- HTML5 semantik
- CSS3 responsive
- Vanilla JavaScript ES6+
- Browser localStorage
- Google Fonts (DM Sans dan Manrope)

Tidak ada npm install, build command, atau framework. Three.js tidak digunakan karena versi ini tidak memerlukan animasi 3D interaktif. Ilustrasi hero dibuat dengan CSS ringan agar halaman tetap cepat dan dapat berjalan tanpa WebGPU/WebGL.
