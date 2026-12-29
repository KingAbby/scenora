# SCENORA

SCENORA adalah aplikasi discovery film dengan pendekatan editorial: cari film lewat mood, genre, pilihan kurasi, dan film yang sedang ramai. SCENORA membantu menemukan film; aplikasi ini bukan layanan streaming.

## Fitur

- Beranda dengan hero, lima pilihan film kurasi, mood cards, trending, Hidden Gems, genre, dan Recently Released.
- Pencarian film dengan pagination.
- Halaman mood dan genre dengan hasil discovery TMDB.
- Halaman detail dengan sinopsis, rating, pemeran, sutradara, trailer YouTube, film serupa, dan tempat menonton di Indonesia bila tersedia.
- Poster dan backdrop memakai fallback SCENORA jika gambar tidak tersedia atau gagal dimuat.
- Recently Released memakai region Indonesia dan tanggal lokal Asia/Jakarta; hasilnya dibatasi ke 120 hari terakhir.

## Teknologi

- Next.js 16.5.3 App Router, React 19, TypeScript 5
- Tailwind CSS 4 dan Turbopack
- TMDB API untuk data film dan gambar
- JustWatch melalui data watch-provider TMDB

Tidak ada database atau backend terpisah yang perlu dipasang.

## Menjalankan secara lokal

Prasyarat: Node.js 20.9 atau lebih baru dan npm.

1. Clone repository, lalu pasang dependency:

   ```bash
   npm ci
   ```

2. Buat `.env.local` di root project dan isi dengan TMDB API Read Access Token v4:

   ```dotenv
   TMDB_READ_TOKEN=your_tmdb_read_access_token
   ```

   Token dibaca di server. Jangan beri prefix `NEXT_PUBLIC_` dan jangan commit `.env.local`.

3. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

4. Buka `http://localhost:3000`.

## Perintah

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Development server dengan hot reload |
| `npm run lint` | Menjalankan ESLint |
| `npx tsc --noEmit` | Pemeriksaan TypeScript |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production build lokal; jalankan setelah `npm run build` |

Belum ada automated test script di `package.json`.

## Halaman

| Route | Isi |
|---|---|
| `/` | Beranda dan koleksi discovery |
| `/mood/[slug]` | Film berdasarkan mood: `melancholic`, `mystery`, `quiet-evening`, `stays-with-you`, `outside-mainstream` |
| `/genres` | Daftar genre |
| `/genres/[id]` | Hasil genre, dapat diurutkan berdasarkan popularitas, rating, atau tanggal rilis |
| `/search?q=judul&page=1` | Pencarian dan pagination |
| `/now-playing?page=1` | Film yang terdaftar sedang tayang di Indonesia dan dirilis dalam 120 hari terakhir |
| `/movie/[id]` | Detail film dan informasi ketersediaan menonton |
| `/about` | Tentang SCENORA dan atribusi data |

Featured films dipilih manual di `lib/featured.ts`. Hidden Gems adalah shortlist berbasis rating dan jumlah vote TMDB, bukan klaim kurasi manual.

## Deploy ke Vercel

Hubungkan repository GitHub ke Vercel. Vercel akan mendeteksi Next.js, menjalankan production build saat deploy, lalu membuat deployment untuk branch yang terhubung. Tambahkan `TMDB_READ_TOKEN` di Environment Variables project Vercel untuk environment Production dan Preview; simpan nilainya sebagai secret di Vercel, bukan di repository. Database tidak diperlukan.

## Atribusi

SCENORA menggunakan TMDB API dan tidak didukung atau disertifikasi oleh TMDB. Data tempat menonton disediakan oleh JustWatch. Atribusi lengkap ditampilkan di halaman `/about`.
