# SCENORA

SCENORA adalah aplikasi discovery film dengan pendekatan editorial: membantu menemukan film lewat mood, genre, kurasi pilihan, dan film yang sedang ramai. SCENORA hanya alat discovery, bukan layanan streaming.

## Fitur

- Beranda dengan hero, kurasi pilihan, mood cards, trending, Hidden Gems, genre, dan Recently Released.
- Pencarian film dengan pagination.
- Halaman mood dan genre dengan hasil discovery TMDB.
- Halaman detail film: sinopsis, rating, pemeran, sutradara, trailer YouTube, film serupa, dan tempat menonton di Indonesia bila tersedia.
- Fallback poster dan backdrop SCENORA saat gambar tidak tersedia atau gagal dimuat.
- Recently Released memakai region Indonesia dan tanggal lokal Asia/Jakarta, dibatasi ke 120 hari terakhir.

## Teknologi

- Next.js 16.5.3 App Router, React 19, TypeScript 5
- Tailwind CSS 4 dan Turbopack
- TMDB API untuk data film dan gambar
- Watch provider TMDB (JustWatch) untuk ketersediaan menonton

Tidak ada database atau backend terpisah yang perlu dipasang.

## Menjalankan secara lokal

Prasyarat: Node.js 20.9 atau lebih baru dan npm.

1. Pasang dependency:

   ```bash
   npm ci
   ```

2. Buat `.env.local` di root project berisi TMDB API Read Access Token v4:

   ```dotenv
   TMDB_READ_TOKEN=your_tmdb_read_access_token
   ```

   Token hanya dibaca di server, jangan beri prefix `NEXT_PUBLIC_` dan jangan commit `.env.local`.

3. Jalankan development server:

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
| `npm run build` | Production build |
| `npm run start` | Menjalankan production build lokal (setelah `npm run build`) |

## Halaman

| Route | Isi |
|---|---|
| `/` | Beranda dan koleksi discovery |
| `/mood/[slug]` | Film berdasarkan mood: `melancholic`, `mystery`, `quiet-evening`, `stays-with-you`, `outside-mainstream` |
| `/genres` | Daftar genre |
| `/genres/[id]` | Hasil genre, dapat diurutkan berdasarkan popularitas, rating, atau tanggal rilis |
| `/search?q=judul&page=1` | Pencarian dan pagination |
| `/now-playing?page=1` | Film yang sedang tayang di Indonesia dan dirilis dalam 120 hari terakhir |
| `/movie/[id]` | Detail film dan ketersediaan menonton |
| `/about` | Tentang SCENORA dan atribusi data |

Featured films dipilih manual di `lib/featured.ts`. Hidden Gems adalah shortlist berbasis rating dan jumlah vote TMDB, bukan klaim kurasi manual.

## Atribusi

SCENORA menggunakan TMDB API dan tidak didukung atau disertifikasi oleh TMDB. Data tempat menonton disediakan oleh JustWatch. Atribusi lengkap tersedia di halaman `/about`.
