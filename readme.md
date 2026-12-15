# 🏁 APEX MOTOR — Online Shop Otomotif Premium

Website e-commerce otomotif multipage dengan konsep **premium, agresif, dan modern**. Dibangun 100% menggunakan **HTML5 semantik, CSS3 modern, dan Vanilla JavaScript (ES6+)** tanpa framework atau library eksternal apa pun.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Daftar Isi

1. [Tentang Proyek](#-tentang-proyek)
2. [Fitur Utama](#-fitur-utama)
3. [Struktur Direktori](#-struktur-direktori)
4. [Skema Warna & Desain](#-skema-warna--desain)
5. [Halaman Website](#-halaman-website)
6. [Cara Menjalankan](#-cara-menjalankan)
7. [Panduan Pengelolaan Toko (Training)](#-panduan-pengelolaan-toko-training)
8. [Penyimpanan Data (localStorage)](#-penyimpanan-data-localstorage)
9. [Logika Manajemen Stok](#-logika-manajemen-stok)
10. [Notifikasi & Modal](#-notifikasi--modal)
11. [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
12. [Struktur File Detail](#-struktur-file-detail)
13. [Kustomisasi](#-kustomisasi)
14. [Browser Support](#-browser-support)
15. [Testing Checklist](#-testing-checklist)
16. [Troubleshooting](#-troubleshooting)
17. [Changelog](#-changelog)
18. [Lisensi](#-lisensi)
19. [Kontak & Dukungan](#-kontak--dukungan)

---

## 🏎️ Tentang Proyek

**APEX MOTOR** adalah website portofolio e-commerce otomotif bertema premium yang menampilkan sistem katalog produk interaktif, keranjang belanja dengan manajemen stok otomatis, proses checkout dengan validasi, serta dashboard admin toko lengkap dengan modul training pengelolaan toko.

Proyek ini dirancang untuk:

- **Portofolio developer front-end** — memperlihatkan penguasaan HTML/CSS/JS murni tanpa framework
- **Simulasi toko online** — alur belanja end-to-end (katalog → keranjang → checkout)
- **Media pembelajaran** — cara membangun state management dengan `localStorage`
- **Dasar toko nyata** — bisa diadaptasi untuk toko suku cadang sungguhan

---

## ✨ Fitur Utama

### 🛍️ Sisi Pelanggan (Customer)

- ✅ **Beranda** dengan hero banner premium, 4 kartu kategori unggulan, produk terlaris dinamis, dan jaminan layanan
- ✅ **Katalog produk** dengan pencarian real-time, filter kategori (Mesin, Eksterior, Interior, Perawatan), dan pengurutan harga (Termurah/Termahal)
- ✅ **Keranjang belanja** dengan tombol `+`/`−`/Hapus, subtotal per item, ringkasan belanja, dan kalkulasi ongkos kirim per kurir
- ✅ **Checkout** dengan form validasi (nama, WhatsApp, alamat, kurir) dan halaman konfirmasi pesanan
- ✅ **Kontak** dengan info showroom, form kontak tervalidasi, dan FAQ akordeon
- ✅ **Badge keranjang real-time** di navbar (update otomatis saat tambah/hapus item)
- ✅ **Format Rupiah otomatis** menggunakan `Intl.NumberFormat('id-ID')`

### 🛠️ Sisi Admin (Dashboard)

- ✅ **Statistik toko**: Total produk aktif, Total nilai inventaris, Pesanan simulasi
- ✅ **CRUD Produk**: Tambah produk (nama, kategori, harga, stok, upload gambar via `FileReader`) dan hapus produk
- ✅ **Upload gambar lokal** — file diubah ke Base64 via `FileReader.readAsDataURL()` dan disimpan di `localStorage`
- ✅ **Gambar placeholder otomatis** — jika tidak upload gambar, sistem membuat SVG Data URI dinamis
- ✅ **Tabel produk** dengan preview thumbnail, harga Rupiah, dan tombol hapus
- ✅ **Modul training** 3 modul akordeon: Pengelolaan Produk, Manajemen Stok, Alur Pesanan

### 🎨 UI/UX

- ✅ **Responsif penuh** — mobile-friendly dengan breakpoint 1024 / 900 / 640 / 480 px
- ✅ **Navbar fixed** dengan efek blur kaca (backdrop-filter) dan hamburger menu mobile
- ✅ **Toast notifikasi** di tengah atas layar dengan animasi slide-down
- ✅ **Custom Confirm Modal** pengganti `window.confirm()` bawaan browser
- ✅ **Animasi halus** — hover lift, scale gambar, transisi 0.25s cubic-bezier
- ✅ **Aksesibilitas** — `aria-label`, `aria-expanded`, `role="dialog"`, fokus keyboard

### 💾 State & Sinkronisasi

- ✅ **Data persisten** — semua produk, keranjang, dan pesanan tersimpan di `localStorage`
- ✅ **Sinkronisasi lintas halaman** — perubahan di dashboard langsung terlihat di katalog
- ✅ **Manajemen stok otomatis** — stok berkurang saat tambah ke keranjang, kembali saat dihapus
- ✅ **Validasi stok** — tombol otomatis disabled + teks "Stok Habis" saat stok mencapai 0

---

## 📁 Struktur Direktori

```
apex-motor/
│
├── index.html            # 🏠 Beranda & Produk Unggulan
├── katalog.html          # 📦 Katalog Lengkap + Pencarian & Filter
├── keranjang.html        # 🛒 Keranjang Belanja & Checkout
├── dashboard.html        # 📊 Dashboard Admin & Training Toko
├── kontak.html           # 📞 Kontak, Lokasi Showroom & FAQ
│
├── css/
│   └── style.css         # 🎨 File CSS murni (semua styling)
│
├── js/
│   └── main.js           # ⚙️ Vanilla JavaScript (semua logika)
│
└── README.md             # 📖 Dokumentasi (file ini)
```

> **Catatan:** Semua HTML terhubung ke `href="css/style.css"` dan `src="js/main.js"`. Tidak ada CSS atau JS inline di dalam file HTML.

---

## 🎨 Skema Warna & Desain

Tema warna khas otomotif racing dengan kontras tinggi:

| Warna            | Hex       | Penggunaan                      |
| ---------------- | --------- | ------------------------------- |
| **Carbon Black** | `#0b0f19` | Background utama                |
| **Slate Dark**   | `#1e293b` | Card, panel, section alternatif |
| **Slate Light**  | `#334155` | Border, elemen sekunder         |
| **Slate Darker** | `#0f172a` | Input background                |
| **Racing Red**   | `#dc2626` | CTA utama, badge, aksen agresif |
| **Red Dark**     | `#b91c1c` | Gradient button primary         |
| **Gold Accent**  | `#f59e0b` | Harga, highlight, ikon penting  |
| **Gold Dark**    | `#d97706` | Gradient gold                   |
| **Off-White**    | `#f8fafc` | Teks utama                      |
| **Muted**        | `#94a3b8` | Teks sekunder                   |
| **Green**        | `#10b981` | Aksen sukses, stok tersedia     |
| **Red Danger**   | `#ef4444` | Aksen hapus, error              |

### Tipografi

- **Font Family:** `"Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`
- **Heading:** `font-weight: 800`, `letter-spacing: -0.02em`
- **Body:** `font-size: 16px`, `line-height: 1.65`

### Radius & Shadow

- **Border Radius:** `10px` (sm), `14px` (default), `22px` (lg)
- **Shadow:** `0 20px 48px rgba(0,0,0,0.5)` untuk modal/card utama

---

## 📄 Halaman Website

### 1. `index.html` — Beranda

- **Hero Section** — Banner promosi dengan headline besar, 2 tombol CTA ("Belanja Sekarang" & "Kelola Toko"), metrik statistik (10+ produk, 100% original, 24 jam support)
- **Kategori Unggulan** — 4 kartu kategori: Performa Mesin, Eksterior & Bodykit, Interior & Audio, Oli & Perawatan
- **Produk Terlaris** — Grid dinamis menampilkan 4 produk pilihan (di-render oleh JS)
- **Jaminan Layanan** — 3 kartu kepercayaan (Produk 100% Original, Pengiriman Aman, Dukungan Teknis)
- **Footer Semantik** — Navigasi cepat, jam operasional, hak cipta

### 2. `katalog.html` — Katalog Produk

- **Bar Pencarian & Filter** — Search input dengan ikon, dropdown filter kategori (Semua/Mesin/Eksterior/Interior/Perawatan), dropdown urut (Relevansi/Termurah/Termahal)
- **Grid Katalog** — Kartu produk dengan gambar, badge kategori, nama, harga Rupiah, info stok, dan tombol "Tambah ke Keranjang"
- **Empty State** — Tampilan khusus jika tidak ada produk yang cocok dengan pencarian

### 3. `keranjang.html` — Keranjang & Checkout

- **Tabel Item** — Kolom Produk (thumbnail + nama + kategori), Harga, Jumlah (tombol `+`/`−`), Subtotal, Aksi (Hapus)
- **Form Data Pengiriman** — Nama Penerima, No. WhatsApp, Alamat Lengkap, Pilihan Kurir (JNE Reguler, JNE YES, SiCepat BEST, Ambil di Showroom)
- **Ringkasan Belanja** — Jumlah item, Subtotal, Ongkir, Total Bayar, tombol "Buat Pesanan"
- **Halaman Konfirmasi** — Kartu ringkasan pesanan setelah checkout (Nomor Pesanan, Nama, WhatsApp, Kurir, Item, Total, Alamat)

### 4. `dashboard.html` — Dashboard Admin

- **Statistik Toko** — 3 kartu: Total Produk Aktif, Total Nilai Inventaris, Pesanan Simulasi
- **Form Tambah Produk** — Nama, Kategori, Harga (Rp), Stok, Upload Gambar (file input opsional)
- **Tabel Daftar Produk** — Menampilkan semua produk + tombol Hapus
- **Modul Training** — 3 modul akordeon:
  - **Modul 1:** Cara Menambah & Mengatur Harga Produk
  - **Modul 2:** Manajemen Stok & Kategori Otomotif
  - **Modul 3:** Alur Pemrosesan Pesanan Pelanggan

### 5. `kontak.html` — Kontak & Bantuan

- **Informasi Toko** — Alamat showroom, WhatsApp/Telepon, Jam operasional, Lokasi bengkel mitra
- **Form Kontak** — Nama, Email, Subjek, Pesan dengan validasi JS
- **FAQ Akordeon** — 3 pertanyaan umum:
  - Berapa lama pengiriman suku cadang ke luar kota?
  - Apakah part berat dikenakan packing kayu?
  - Bagaimana prosedur klaim garansi?

---

## 🚀 Cara Menjalankan

### Metode 1: Buka Langsung di Browser (Paling Cepat)

1. Download atau clone seluruh folder proyek
2. Klik dua kali file `index.html`
3. Website langsung berjalan di browser

### Metode 2: VS Code Live Server (Direkomendasikan)

1. Install ekstensi **Live Server** di VS Code
2. Buka folder proyek di VS Code
3. Klik kanan `index.html` → **"Open with Live Server"**
4. Browser akan terbuka di `http://127.0.0.1:5500/index.html`

### Metode 3: Python HTTP Server

```bash
cd apex-motor
python -m http.server 8000
# Buka http://localhost:8000 di browser
```

### Metode 4: Node.js http-server

```bash
npm install -g http-server
cd apex-motor
http-server -p 8000
# Buka http://localhost:8000 di browser
```

> **⚠️ Peringatan:** Jangan buka langsung dari `file://` jika Anda ingin menggunakan fitur `localStorage` di beberapa browser modern (beberapa browser memblokir `localStorage` untuk origin `file://`). Gunakan Live Server atau HTTP server lokal lainnya.

---

## 📚 Panduan Pengelolaan Toko (Training)

### Modul 1: Cara Menambah & Mengatur Harga Produk

**Langkah-langkah:**

1. Buka halaman **Dashboard Toko** (`dashboard.html`)
2. Isi formulir **"Tambah Produk Baru"**:
   - **Nama Produk** — deskriptif dengan ukuran/tipe (contoh: `Velg Racing Forged 18 Inci`)
   - **Kategori** — pilih sesuai (Mesin / Eksterior / Interior / Perawatan)
   - **Harga (Rp)** — angka tanpa titik/koma (contoh: `12500000`)
   - **Stok** — jumlah unit tersedia
   - **Upload Gambar** (opsional) — pilih file JPG/PNG/WEBP maks 2 MB
3. Klik **Simpan Produk**
4. Notifikasi hijau ✅ akan muncul di tengah atas layar

**💡 Tips Harga:**

- Gunakan harga kelipatan 1.000 agar format Rupiah lebih rapi
- Harga Rp 12.500.000 akan tampil sebagai `Rp 12.500.000` (format Indonesia)
- Untuk produk promo, gunakan angka yang mencolok (contoh: `Rp 899.000`)

### Modul 2: Manajemen Stok & Kategori Otomotif

**Kategori yang tersedia:**

| Kategori      | Contoh Produk                                  |
| ------------- | ---------------------------------------------- |
| **Mesin**     | Knalpot, coilover, busi, ECU, part performa    |
| **Eksterior** | Velg, bodykit, spion, lampu, aksesori tampilan |
| **Interior**  | Head unit, audio, cover jok, panel interior    |
| **Perawatan** | Oli, filter, cairan, paket servis rutin        |

**Aturan Stok Otomatis:**

- 🟢 **Stok berkurang otomatis** saat pelanggan klik "Tambah ke Keranjang"
- 🟢 **Stok kembali otomatis** saat pelanggan klik `−` atau Hapus dari keranjang
- 🔴 **Tombol disabled** saat stok = 0 (otomatis berganti teks menjadi "Stok Habis" dengan ikon ⛔)
- ⚠️ **Validasi stok** saat pelanggan klik `+` di keranjang jika stok sudah 0

**Kiat Manajemen Stok:**

- Lakukan pengecekan stok mingguan
- Prioritaskan restok produk kategori Mesin (perputaran cepat)
- Hapus produk lama & tambahkan ulang dengan stok terbaru untuk update stok

### Modul 3: Alur Pemrosesan Pesanan Pelanggan

**Alur end-to-end:**

```
1. Pelanggan pilih produk → Klik "Tambah ke Keranjang"
   ↓ (stok berkurang 1, badge navbar bertambah)
2. Pelanggan buka keranjang → Atur jumlah (+/−) atau hapus item
   ↓ (stok kembali jika dihapus)
3. Pelanggan isi data pengiriman → Pilih kurir → Klik "Buat Pesanan"
   ↓ (validasi form, simpan pesanan, kosongkan keranjang)
4. Sistem tampilkan konfirmasi pesanan (Nomor Pesanan, Total, dll)
   ↓
5. Admin verifikasi via WhatsApp:
   - Konfirmasi stok final
   - Ongkir final (jika perlu)
   - Metode pembayaran (Transfer BCA/Mandiri/OVO/COD)
   ↓
6. Admin siapkan barang → Packing aman (packing kayu untuk part berat)
   ↓
7. Admin kirim nomor resi ke pelanggan
   ↓
8. Pelanggan konfirmasi barang diterima dengan baik
   ↓
9. Pesanan selesai ✅
```

**💡 Tips:**

- Simpan riwayat WhatsApp minimal 30 hari sebagai bukti transaksi
- Foto/video unboxing pelanggan berguna untuk klaim garansi
- Gunakan kurir JNE YES untuk pengiriman cepat (1 hari kerja)

---

## 💾 Penyimpanan Data (localStorage)

Semua data disimpan di `localStorage` browser dengan 3 key:

| Key                      | Isi                  | Contoh                                             |
| ------------------------ | -------------------- | -------------------------------------------------- |
| `apexmotors_products_v1` | Array produk         | `[{id, name, category, price, stock, image}, ...]` |
| `apexmotors_cart_v1`     | Array item keranjang | `[{id, qty}, ...]`                                 |
| `apexmotors_orders_v1`   | Array pesanan        | `[{id, date, customer, items, total}, ...]`        |

### Data Dummy Awal (10 Produk)

Saat pertama kali dijalankan, sistem otomatis mengisi 10 produk dummy:

| ID      | Nama Produk                       | Kategori  | Harga         | Stok |
| ------- | --------------------------------- | --------- | ------------- | ---- |
| prd-001 | Velg Racing Forged 18 Inci        | Eksterior | Rp 12.500.000 | 8    |
| prd-002 | Knalpot Full System Titanium      | Mesin     | Rp 8.750.000  | 5    |
| prd-003 | Oli Sintetik Full 5W-40 (4 Liter) | Perawatan | Rp 485.000    | 42   |
| prd-004 | Coilover Suspension Adjustable    | Mesin     | Rp 15.900.000 | 4    |
| prd-005 | Head Unit Android 10 inci CarPlay | Interior  | Rp 3.250.000  | 12   |
| prd-006 | Bodykit Widebody Carbon Fiber     | Eksterior | Rp 22.000.000 | 3    |
| prd-007 | Audio System Premium 8 Speaker    | Interior  | Rp 6.400.000  | 7    |
| prd-008 | Filter Udara Sporty High Flow     | Perawatan | Rp 650.000    | 25   |
| prd-009 | Busi Iridium Racing (Set 4 pcs)   | Mesin     | Rp 890.000    | 18   |
| prd-010 | Cover Jok Kulit Sintetis Premium  | Interior  | Rp 2.100.000  | 9    |

### Reset Data (Debugging)

Buka **DevTools** → **Console**, lalu jalankan:

```javascript
// Hapus semua data toko
localStorage.removeItem("apexmotors_products_v1");
localStorage.removeItem("apexmotors_cart_v1");
localStorage.removeItem("apexmotors_orders_v1");
location.reload();
```

Atau untuk melihat isi `localStorage`:

```javascript
console.log(JSON.parse(localStorage.getItem("apexmotors_products_v1")));
console.log(JSON.parse(localStorage.getItem("apexmotors_cart_v1")));
console.log(JSON.parse(localStorage.getItem("apexmotors_orders_v1")));
```

---

## 📦 Logika Manajemen Stok

### Alur Stok Otomatis

```
┌─────────────────────────────────────────────────────────┐
│                    TAMBAH KE KERANJANG                   │
│  Stok > 0? → Ya: stock -1, cart +1, render, toast ✅     │
│              → Tidak: toast ⚠️ "Stok habis", abort       │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    KLIK (+) DI KERANJANG                 │
│  Stok > 0? → Ya: stock -1, qty +1, render               │
│              → Tidak: toast ⚠️ "Stok habis", abort       │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    KLIK (−) DI KERANJANG                 │
│  qty > 1? → Ya: stock +1, qty -1, render                │
│           → Tidak: stock +1, item dihapus, toast 🗑️      │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    HAPUS ITEM KERANJANG                  │
│  Modal confirm → Ya: stock +qty, item dihapus, toast 🗑️  │
│                 → Batal: tidak ada perubahan             │
└─────────────────────────────────────────────────────────┘
```

### Fungsi Kunci di `js/main.js`

| Fungsi                       | Tugas                                                         |
| ---------------------------- | ------------------------------------------------------------- |
| `addToCart(id)`              | Kurangi stok 1, tambah/increment item cart, update badge      |
| `changeQty(id, delta)`       | Handle `+` (kurangi stok) dan `−` (kembalikan stok)           |
| `removeFromCart(id)`         | Modal confirm → kembalikan seluruh qty → hapus item           |
| `refreshStockDisplays()`     | Re-render kartu produk agar stok terbaru langsung tampil      |
| `createProductCard(product)` | Render tombol disabled + teks "Stok Habis" saat `stock === 0` |

---

## 🔔 Notifikasi & Modal

### Toast Notifikasi (Top-Center)

Muncul di **tengah atas layar** (`top: 24px; left: 50%; transform: translateX(-50%)`) dengan animasi slide-down dari atas.

**4 Varian Toast:**

| Tipe      | Ikon | Aksen Warna     | Kapan Muncul                                    |
| --------- | ---- | --------------- | ----------------------------------------------- |
| `success` | ✅   | Hijau `#10b981` | Tambah ke keranjang, simpan produk, kirim pesan |
| `delete`  | 🗑️   | Merah `#ef4444` | Hapus item keranjang, hapus produk              |
| `error`   | ⚠️   | Merah `#dc2626` | Validasi gagal, stok habis, format tidak valid  |
| `info`    | ℹ️   | Gold `#f59e0b`  | Informasi umum                                  |

**Durasi tampil:** 2,5 detik, lalu otomatis hilang dengan fade-out.

### Custom Confirm Modal

Pengganti `window.confirm()` bawaan browser — muncul saat:

- **Hapus item** di `keranjang.html`
- **Hapus produk** di `dashboard.html`

**Fitur modal:**

- 🎨 Backdrop gelap + blur (`backdrop-filter: blur(8px)`)
- 🗑️ Ikon tempat sampah merah bulat di atas
- 📝 Judul tegas + deskripsi singkat
- 🔘 2 tombol: **"Batal"** (outline abu-abu) & **"Ya, Hapus"** (merah menyala)
- ⌨️ Keyboard support: `Escape` untuk batal, `Enter` untuk konfirmasi
- 🖱️ Klik backdrop = batal

---

## 🛠️ Teknologi yang Digunakan

### Frontend

- **HTML5** — Semantik markup (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`)
- **CSS3** — Flexbox, Grid, CSS Variables, `backdrop-filter`, `clamp()`, custom properties
- **JavaScript ES6+** — Arrow function, template literal, `const`/`let`, `async`/`await`, Promise, destructuring, spread operator

### Browser API

- **`localStorage`** — Persistensi data produk, keranjang, pesanan
- **`FileReader`** — Baca file gambar sebagai Base64 Data URL
- **`Intl.NumberFormat('id-ID')`** — Format Rupiah otomatis
- **`setTimeout`** — Auto-hide toast setelah 2.5 detik
- **`scrollIntoView({behavior: 'smooth'})`** — Smooth scroll ke konfirmasi

### Tanpa Framework

- ❌ Tidak ada Bootstrap / Tailwind
- ❌ Tidak ada jQuery / React / Vue
- ❌ Tidak ada library ikon eksternal (Font Awesome, dll)
- ✅ Ikon pakai **Unicode/Emoji** (`🛒`, `⚙`, `🔍`, `🗑️`, `✅`, `⚠️`, `ℹ️`)
- ✅ Placeholder gambar pakai **SVG Data URI** dinamis

---

## 📂 Struktur File Detail

### `index.html` (Beranda)

- **Navbar** — Logo brand, 5 menu navigasi, ikon keranjang dengan badge
- **Hero Section** — Headline, sub-headline, 2 CTA, metrik statistik, hero visual card
- **Kategori Unggulan** — 4 kartu (`<a class="category-card">`)
- **Produk Terlaris** — `<div class="product-grid" id="featuredGrid">` (di-render JS)
- **Jaminan Layanan** — 3 `<article class="guarantee-card">`
- **Footer** — 4 kolom: Brand, Navigasi, Layanan, Jam Operasional

### `katalog.html` (Katalog Produk)

- **Page Hero** — Judul halaman & deskripsi
- **Filter Panel** — Search input + sort dropdown + 5 chip kategori
- **Result Count** — Info "Menampilkan N produk"
- **Grid Katalog** — `<div class="product-grid" id="katalogGrid">`
- **Empty State** — `<div class="empty-state" id="katalogEmpty" hidden>`

### `keranjang.html` (Keranjang & Checkout)

- **Tabel Item** — `<table class="data-table">` dengan `<tbody id="cartBody">`
- **Empty State** — Jika keranjang kosong
- **Checkout Form** — `<form id="checkoutForm">` dengan 4 field
- **Ringkasan Belanja** — `<aside class="summary-card">`
- **Konfirmasi Pesanan** — `<section id="orderConfirmation" hidden>`

### `dashboard.html` (Dashboard Admin)

- **Statistik Toko** — 3 `<article class="stat-card">`
- **Form Tambah Produk** — `<form id="productForm">` (5 field + file input)
- **Tabel Produk** — `<tbody id="productTableBody">`
- **Modul Training** — 3 `<div class="accordion-item">`

### `kontak.html` (Kontak & Bantuan)

- **Info Toko** — 4 `<article class="info-card">`
- **Form Kontak** — `<form id="contactForm">` (4 field)
- **FAQ** — 3 `<div class="accordion-item">`

### `css/style.css`

File CSS murni ± 1900 baris dengan struktur:

1. Variabel & Reset
2. Utilitas & Layout
3. Tipografi Seksi
4. Navbar
5. Tombol (termasuk `:disabled` untuk stok habis)
6. Hero
7. Page Hero
8. Kartu Kategori
9. Grid & Kartu Produk
10. Jaminan Layanan
11. Filter Katalog (spacing search fixed)
12. Form & Input (termasuk file input)
13. Kartu (Card)
14. Tabel
15. Checkout & Ringkasan
16. Dashboard
17. Akordeon
18. Kontak
19. Empty State
20. Footer
21. Toast Notifikasi (Top-Center)
22. Custom Confirm Modal
23. Responsif (4 breakpoint)

### `js/main.js`

File JavaScript murni ± 1300 baris dengan struktur:

1. Konstanta (`STORAGE_KEYS`, `DEFAULT_PRODUCTS`, `ONGKIR`)
2. Utilitas Format (`formatRupiah`, `setText`)
3. Utilitas Gambar Placeholder (SVG Data URI)
4. File Reader (Base64)
5. Storage Helpers (`readJSON`, `writeJSON`)
6. Inisialisasi Data Dummy
7. Keranjang (add/change/remove + manajemen stok)
8. Toast Notifikasi + Custom Confirm Modal
9. Navbar Hamburger
10. Akordeon
11. Render Kartu Produk
12. Katalog (search/filter/sort)
13. Halaman Keranjang (render + checkout)
14. Dashboard (CRUD produk)
15. Halaman Kontak (validasi form)
16. Event Delegation Global
17. Bootstrap Aplikasi (`DOMContentLoaded`)

---

## 🎨 Kustomisasi

### Mengubah Warna Tema

Edit variabel di bagian atas `css/style.css`:

```css
:root {
  --carbon: #0b0f19; /* Background utama */
  --red: #dc2626; /* Aksen CTA */
  --gold: #f59e0b; /* Aksen highlight */
  /* ... ubah sesuai selera */
}
```

### Menambah Produk Default

Edit array `DEFAULT_PRODUCTS` di `js/main.js`:

```javascript
const DEFAULT_PRODUCTS = [
  { id: "prd-001", name: "Nama Produk", category: "Mesin", price: 1000000, stock: 10, image: "" },
  // tambahkan produk lain di sini
];
```

### Mengubah Ongkir Kurir

Edit objek `ONGKIR` di `js/main.js`:

```javascript
const ONGKIR = {
  "jne-reg": { label: "JNE Reguler (2-4 hari)", cost: 25000 },
  "jne-yes": { label: "JNE YES (1 hari)", cost: 55000 },
  // tambahkan kurir lain
};
```

### Mengubah Nama Brand

Ganti di semua file HTML pada bagian:

```html
<span class="brand-text">APEX<span class="brand-accent">MOTOR</span></span>
```

Dan di `js/main.js` pada fungsi `placeholderImage()`.

### Mengubah Informasi Kontak

Edit di `kontak.html` (bagian info cards) dan `index.html` (footer):

```html
<!-- kontak.html -->
<p>
  Jl. Raya Otomotif No. 88, Kawasan Industri Mekanik<br />
  Kel. Sukamaju, Kec. Cipta Karya, Jakarta Timur 13450
</p>
```

### Mengubah Ukuran Maksimal Gambar Upload

Edit di `js/main.js`:

```javascript
const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB → ubah ke 5 * 1024 * 1024 untuk 5 MB
```

---

## 🌐 Browser Support

| Browser             | Versi Minimum | Status          |
| ------------------- | ------------- | --------------- |
| Chrome              | 90+           | ✅ Full support |
| Edge                | 90+           | ✅ Full support |
| Firefox             | 88+           | ✅ Full support |
| Safari              | 14+           | ✅ Full support |
| Opera               | 76+           | ✅ Full support |
| Mobile Chrome       | 90+           | ✅ Full support |
| Mobile Safari (iOS) | 14+           | ✅ Full support |

**Fitur modern yang digunakan:**

- `backdrop-filter` (blur glass effect)
- CSS Grid & Flexbox
- `clamp()` untuk typography responsif
- ES6+ (arrow function, async/await, template literals)
- `Intl.NumberFormat`
- `FileReader` API

> **⚠️ Peringatan:** Browser lama seperti IE11 **tidak didukung** karena penggunaan ES6+ dan CSS Grid.

---

## 🧪 Testing Checklist

Sebelum deploy, pastikan semua fungsi berjalan:

### 🏠 Beranda

- [ ] Hero section tampil dengan 2 tombol CTA
- [ ] 4 kartu kategori tampil dan bisa diklik
- [ ] 4 produk terlaris tampil (di-render oleh JS)
- [ ] Badge keranjang di navbar menampilkan angka (0 saat awal)
- [ ] Footer dengan 4 kolom tampil responsif

### 📦 Katalog

- [ ] Search input berfungsi real-time
- [ ] Filter kategori (Semua/Mesin/Eksterior/Interior/Perawatan) berfungsi
- [ ] Sort harga (Termurah/Termahal) berfungsi
- [ ] Klik "Tambah ke Keranjang" memunculkan toast sukses
- [ ] Stok produk langsung berkurang setelah ditambahkan
- [ ] Jika stok 0, tombol disabled + teks "Stok Habis"
- [ ] Ikon search tidak tumpang tindih dengan placeholder

### 🛒 Keranjang

- [ ] Item yang ditambahkan tampil di tabel
- [ ] Klik `+` menambah qty dan mengurangi stok
- [ ] Klik `+` saat stok 0 → toast error "Stok habis"
- [ ] Klik `−` mengurangi qty dan mengembalikan stok
- [ ] Klik `−` saat qty 1 → item dihapus
- [ ] Klik "Hapus" → muncul Custom Modal (bukan `confirm()` bawaan)
- [ ] Klik "Batal" di modal → item tidak dihapus
- [ ] Klik "Ya, Hapus" → item dihapus + toast delete
- [ ] Total belanja ter-update otomatis

### 💳 Checkout

- [ ] Form validasi: nama min 3, WhatsApp valid, alamat min 10
- [ ] Pilihan kurir mempengaruhi total bayar
- [ ] Klik "Buat Pesanan" → halaman konfirmasi tampil
- [ ] Keranjang dikosongkan setelah checkout
- [ ] Pesanan tersimpan di `localStorage`

### 📊 Dashboard

- [ ] Statistik produk & inventaris ter-update otomatis
- [ ] Tambah produk baru → muncul di tabel & katalog
- [ ] Upload gambar → tampil di kartu produk
- [ ] Tanpa gambar → placeholder SVG otomatis
- [ ] Hapus produk → muncul Custom Modal + konfirmasi
- [ ] 3 modul training akordeon bisa dibuka/tutup

### 📞 Kontak

- [ ] Form validasi: nama, email, subjek, pesan
- [ ] Submit berhasil → toast sukses
- [ ] FAQ akordeon bisa dibuka/tutup

### 💾 Sinkronisasi Data

- [ ] Tambah produk di dashboard → muncul di katalog
- [ ] Tambah ke keranjang → badge navbar bertambah
- [ ] Refresh halaman → data tetap ada (`localStorage`)
- [ ] Buka di tab lain → data tersinkron

---

## 🐛 Troubleshooting

### Data Tidak Tersimpan di `localStorage`

**Penyebab:** Membuka langsung dari `file://` protokol.
**Solusi:** Gunakan Live Server atau HTTP server lokal.

### Gambar Tidak Tampil Setelah Upload

**Penyebab:** Ukuran file > 2 MB atau format tidak didukung.
**Solusi:** Kompres gambar atau ubah ke JPG/PNG/WEBP.

### Tombol "Tambah ke Keranjang" Tidak Bisa Diklik

**Penyebab:** Stok produk sudah 0.
**Solusi:** Hapus item yang sama di keranjang untuk mengembalikan stok, atau tambah produk baru dengan stok.

### Toast Tidak Muncul

**Penyebab:** Container toast belum terpasang.
**Solusi:** Refresh halaman (biasanya `ensureToastContainer()` otomatis dipanggil).

### Modal Konfirmasi Tidak Muncul

**Penyebab:** `ensureConfirmModal()` belum terpanggil atau CSS `.confirm-overlay` hilang.
**Solusi:** Pastikan CSS Section 22 ada dan `DOMContentLoaded` di `main.js` memanggil `ensureConfirmModal()`.

### Format Rupiah Tidak Muncul

**Penyebab:** `Intl.NumberFormat` tidak didukung browser lama.
**Solusi:** Update browser ke versi terbaru.

---

## 🔄 Changelog

### Versi 1.0.0 — Initial Release

- ✅ 5 halaman multipage (Beranda, Katalog, Keranjang, Dashboard, Kontak)
- ✅ Sistem katalog interaktif (search, filter, sort)
- ✅ Keranjang belanja dengan checkout
- ✅ Dashboard admin dengan CRUD produk
- ✅ State management via `localStorage`
- ✅ Format Rupiah otomatis
- ✅ Responsif penuh (mobile-friendly)
- ✅ Toast notifikasi terpusat
- ✅ Custom confirm modal
- ✅ Upload gambar lokal via FileReader
- ✅ Manajemen stok otomatis (berkurang saat add, kembali saat remove)
- ✅ Modul training 3 akordeon di dashboard
- ✅ FAQ akordeon di kontak

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah **MIT License**. Anda bebas untuk:

- ✅ Menggunakan untuk keperluan pribadi maupun komersial
- ✅ Memodifikasi kode sesuai kebutuhan
- ✅ Mendistribusikan ulang
- ✅ Menggunakan sebagai template portofolio

---

## 📞 Kontak & Dukungan

Butuh bantuan atau punya pertanyaan?

- 📧 **Email:** support@apexmotor.id
- 📱 **WhatsApp:** 0812-3456-7890
- 🌐 **Website:** [https://apexmotor.id](https://apexmotor.id) (placeholder)
- 📍 **Showroom:** Jl. Raya Otomotif No. 88, Jakarta Timur

---

## 🙏 Ucapan Terima Kasih

Terima kasih kepada:

- Semua kontributor komunitas front-end Indonesia
- Komunitas Developer Otomotif
- Semua yang sudah menggunakan template ini

---

## 🔗 Referensi

Dokumentasi resmi yang digunakan sebagai referensi:

- [MDN Web Docs — HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN Web Docs — CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [MDN Web Docs — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Web Storage API (localStorage)](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [FileReader API](https://developer.mozilla.org/en-US/docs/Web/API/FileReader)
- [Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

---

<div align="center">

**🏁 APEX MOTOR — Built with ❤️ and Pure Vanilla Code 🏁**

_"Upgrade Performa Kendaraan Anda ke Level Racing"_

[⬆ Kembali ke Daftar Isi](#-daftar-isi)

</div>
