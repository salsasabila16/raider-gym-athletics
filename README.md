# RAIDER Gym — Website UMKM Gym

Website profil dan promosi untuk **RAIDER Gym**, sebuah UMKM gym lokal. Situs ini
memperkenalkan tempat latihan, fasilitas, pilihan membership, lokasi, serta
menjadi jalur kontak bagi calon member.

Dibangun sebagai *single page application* (SPA) dengan React + Vite, styling
memakai Tailwind CSS v4, dan animasi memakai Framer Motion.

## Fitur

- **Beranda** — hero dengan video tur gym, statistik singkat, keunggulan,
  paket membership, testimoni, FAQ, dan ajakan bergabung.
- **Facilities** — daftar area & peralatan latihan, fasilitas pendukung, dan
  galeri foto.
- **Peta** — peta Google Maps yang di-*embed*, petunjuk arah, dan tips
  kunjungan pertama.
- **Contact** — formulir kontak (membuka WhatsApp/email), jam operasional, dan
  kanal komunikasi lain.
- **Tentang Kami** — cerita gym, nilai yang dipegang, visi, misi, dan tujuan.
- **Halaman 404** — tampilan ramah untuk URL yang tidak dikenal.
- Navigasi responsif (desktop + menu mobile), animasi *reveal* saat scroll,
  *scroll to top* otomatis saat pindah halaman, dan judul dokumen per halaman.

## Teknologi

| Kebutuhan      | Pustaka                     |
| -------------- | --------------------------- |
| Framework UI   | React 19                    |
| Build tool     | Vite 8                      |
| Styling        | Tailwind CSS v4 (`@theme`)  |
| Routing        | React Router v7             |
| Animasi        | Framer Motion               |
| Ikon           | lucide-react                |
| Linting        | ESLint (flat config)        |

## Menjalankan Proyek

Prasyarat: **Node.js 20+** dan npm.

```bash
npm install     # pasang dependensi
npm run dev     # jalankan dev server (default http://localhost:5173)
```

Perintah lain:

```bash
npm run build     # build produksi ke folder dist/
npm run preview   # pratinjau hasil build
npm run lint      # cek aturan ESLint
```

## Struktur Folder

```
.
├── public/                  # Aset statis yang disajikan apa adanya (favicon)
├── src/
│   ├── assets/
│   │   ├── brand/           # File logo & varian brand (sumber desain)
│   │   ├── images/          # Foto gym, lokasi, dan foto eksterior
│   │   └── media/           # Video tur gym
│   ├── components/
│   │   ├── contact/         # Komponen khusus halaman Contact
│   │   ├── facilities/      # Kartu fasilitas & galeri
│   │   ├── home/            # Section-section beranda (Hero, Faq, dll.)
│   │   ├── layout/          # Navbar & Footer
│   │   └── ui/              # Komponen dasar: Button, Logo, Accordion, Reveal, ...
│   ├── data/site.js         # Sumber tunggal konten: kontak, harga, FAQ, fasilitas
│   ├── hooks/               # Custom hook (useDocumentTitle)
│   ├── layouts/             # MainLayout (Navbar + Outlet + Footer)
│   ├── pages/               # Satu file per halaman/route
│   ├── App.jsx              # Definisi route
│   ├── main.jsx             # Entry point React
│   └── index.css            # Tailwind + token desain (warna, font, utilitas)
├── index.html               # HTML shell, meta tag, dan font
├── vite.config.js           # Konfigurasi plugin React & Tailwind
└── eslint.config.js
```

## Kustomisasi Konten

Hampir semua teks dan data bisnis berada di **`src/data/site.js`**. Ubah di satu
tempat, perubahan otomatis tersebar ke seluruh halaman:

- `site` — nama, tagline, nomor WhatsApp/telepon, email, Instagram, alamat,
  patokan, jam operasional, dan URL Google Maps.
- `memberships` — nama paket, harga, dan daftar benefit.
- `facilities` / `supportingFacilities` — fasilitas utama dan pendukung.
- `faqs`, `testimonials`, `values`, `visionMission` — konten naratif.
- `images` — pemetaan foto dari `src/assets` supaya mudah diganti.

### Sebelum dipakai untuk data asli

Beberapa nilai masih berupa *placeholder* dan perlu diganti:

1. Nomor WhatsApp (`whatsapp` & `whatsappDisplay`) dan telepon.
2. Email, akun Instagram, dan alamat lengkap gym.
3. `mapQuery` / `mapEmbedUrl` — sesuaikan dengan lokasi resmi di Google Maps.
4. Testimoni — saat ini berisi data demo.

### Mengganti foto atau video

Letakkan file baru di `src/assets/images` (atau `src/assets/media` untuk video),
lalu perbarui impor pada `src/data/site.js`. Vite akan mengoptimalkan dan
memberi nama file ber-hash saat build.

### Menyesuaikan warna & font

Token desain ada di blok `@theme` pada `src/index.css` (mis. `--color-flame`,
`--color-ink`, `--color-cream`). Mengubah token di sana akan mengubah tampilan
seluruh situs secara konsisten.

## Catatan Teknis

- `.venv-image/` adalah Python virtualenv (dengan Pillow) yang hanya dipakai
  untuk mengolah aset gambar. Folder ini sudah diabaikan Git dan **tidak**
  dibutuhkan untuk menjalankan website.
- Karena memakai React Router, hosting perlu aturan *fallback* ke
  `index.html` agar URL seperti `/facilities` tetap bisa dibuka langsung
  (Netlify: `_redirects`, Vercel: `rewrites`, Nginx: `try_files`).
- `dist/` adalah hasil build dan dapat dihapus kapan saja; dibuat ulang lewat
  `npm run build`.

## Lisensi

Proyek ini dibuat untuk keperluan pembelajaran dan profil UMKM. Seluruh foto dan
logo RAIDER Gym merupakan milik pemilik usaha.
