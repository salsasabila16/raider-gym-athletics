# RAIDER Gym — Website UMKM Gym

Website profil dan promosi digital untuk **RAIDER Gym**, sebuah usaha gym lokal. Dibangun untuk memperkenalkan identitas bisnis, fasilitas latihan, pilihan membership, lokasi, serta menyediakan akses komunikasi bagi calon member.

Dikembangkan menggunakan React 19, Vite 8, Tailwind CSS v4, dan Framer Motion dengan pendekatan *Single Page Application* (SPA).

---

## Gambaran Proyek

RAIDER Gym merupakan website yang dirancang untuk membantu bisnis gym lokal membangun kehadiran digital yang profesional. Website ini menyajikan informasi bisnis secara terstruktur dengan tampilan modern, responsif, dan interaktif.

Fokus pengembangan meliputi pengalaman pengguna, konsistensi desain, penggunaan komponen yang dapat digunakan kembali, serta struktur kode yang mudah dipelihara.

## Fitur Utama

- **Beranda** — Hero section dengan video tur gym, statistik bisnis, keunggulan, paket membership, testimoni, FAQ, dan ajakan bergabung.
- **Fasilitas** — Informasi area latihan, peralatan gym, fasilitas pendukung, dan galeri foto.
- **Lokasi** — Integrasi Google Maps, petunjuk arah, dan informasi kunjungan pertama.
- **Kontak** — Formulir kontak yang terhubung dengan WhatsApp dan email, jam operasional, serta kanal komunikasi lainnya.
- **Tentang Kami** — Cerita bisnis, nilai utama, visi, misi, dan tujuan.
- **Halaman 404** — Halaman khusus untuk alamat yang tidak ditemukan.
- **Navigasi Responsif** — Tampilan navigasi desktop dan menu mobile.
- **Animasi Interaktif** — Animasi reveal ketika halaman digulir dan interaksi antarkomponen.
- **Pengelolaan Metadata** — Judul dokumen yang menyesuaikan setiap halaman.

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| React 19 | Pengembangan antarmuka pengguna |
| Vite 8 | Development server dan build tool |
| Tailwind CSS v4 | Styling dan sistem desain |
| React Router v7 | Pengelolaan navigasi dan routing |
| Framer Motion | Animasi dan interaksi |
| Lucide React | Ikon antarmuka |
| ESLint | Pemeriksaan kualitas kode |

## Struktur Proyek

```text
raider-gym/
├── public/
├── src/
│   ├── assets/
│   │   ├── brand/
│   │   ├── images/
│   │   └── media/
│   ├── components/
│   │   ├── contact/
│   │   ├── facilities/
│   │   ├── home/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   │   └── site.js
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

## Instalasi dan Menjalankan Proyek

### Persyaratan

- Node.js versi 20 atau lebih baru.
- npm.

### 1. Clone Repository

```bash
git clone https://github.com/salsasabila16/umkm-gym.git
```

### 2. Masuk ke Direktori Proyek

```bash
cd umkm-gym
```

### 3. Instal Dependensi

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Buka alamat berikut melalui browser:

```text
http://localhost:5173
```

## Perintah yang Tersedia

| Perintah | Keterangan |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Membuat build untuk produksi |
| `npm run preview` | Menjalankan pratinjau hasil build |
| `npm run lint` | Memeriksa kualitas kode menggunakan ESLint |

## Pengelolaan Konten

Sebagian besar informasi bisnis dan konten website dikelola secara terpusat melalui:

```text
src/data/site.js
```

Pendekatan ini mempermudah perubahan informasi tanpa harus mengubah banyak komponen secara terpisah.

| Konfigurasi | Keterangan |
|---|---|
| `site` | Identitas bisnis, kontak, alamat, dan jam operasional |
| `memberships` | Paket membership, harga, dan keuntungan |
| `facilities` | Daftar fasilitas utama gym |
| `supportingFacilities` | Daftar fasilitas pendukung |
| `faqs` | Pertanyaan yang sering diajukan |
| `testimonials` | Testimoni pelanggan |
| `values` | Nilai utama bisnis |
| `visionMission` | Visi, misi, dan tujuan bisnis |
| `images` | Pengaturan aset gambar |

## Kustomisasi Website

### Informasi Bisnis

Ubah konfigurasi `site` pada `src/data/site.js` untuk menyesuaikan:

- Nama dan tagline gym.
- Nomor WhatsApp dan telepon.
- Email dan Instagram.
- Alamat lengkap.
- Jam operasional.
- Lokasi Google Maps.

### Mengganti Gambar dan Video

Letakkan aset baru pada direktori:

```text
src/assets/images/
src/assets/media/
```

Kemudian sesuaikan referensi aset melalui `src/data/site.js`.

### Menyesuaikan Tampilan

Pengaturan warna, tipografi, dan token desain tersedia pada blok `@theme` di:

```text
src/index.css
```

Perubahan pada token desain dapat diterapkan secara konsisten ke seluruh tampilan website.

## Build untuk Produksi

Buat hasil build menggunakan perintah:

```bash
npm run build
```

Hasil build akan tersimpan pada direktori:

```text
dist/
```

Untuk melihat hasil build secara lokal:

```bash
npm run preview
```

## Catatan Pengembangan

Sebelum website digunakan untuk operasional bisnis sebenarnya, pastikan seluruh informasi demonstrasi sudah diperbarui:

- Nomor WhatsApp dan telepon.
- Email dan akun Instagram.
- Alamat resmi gym.
- URL dan lokasi Google Maps.
- Data testimoni yang masih menggunakan konten demo.

---

**Dikembangkan oleh [Salsa Sabila Humaira](https://github.com/salsasabila16)**

Repository: [salsasabila16/umkm-gym](https://github.com/salsasabila16/umkm-gym)
