import "server-only";
import { cacheLife } from "next/cache";
import type { Genre, Movie, MovieDetail, Paged } from "@/types/movie";

const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";
const TOKEN = process.env.TMDB_READ_TOKEN;

// Region JustWatch untuk "where to watch" (Indonesia).
const WATCH_REGION = "ID";

// Error TMDB dengan kode status, supaya halaman bisa membedakan
// "film tidak ditemukan" (404) dari kegagalan lain (mis. 500/429).
export class TmdbError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "TmdbError";
    this.status = status;
  }
}

/**
 * Satu-satunya fungsi yang memanggil TMDB. Tidak di-cache sendiri:
 * dipanggil oleh fungsi ber-`use cache` di bawah, yang cache outputnya.
 */
async function tmdbFetch<T>(
  path: string,
  params?: Record<string, string | number | undefined>,
): Promise<T> {
  if (!TOKEN) {
    throw new Error("TMDB_READ_TOKEN tidak di-set di .env.local");
  }

  const url = new URL(`${BASE_URL}${path}`);
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  // Status 429 (rate limit): coba lagi sekali dengan jeda singkat.
  const res = await fetchWithRetry(url);
  if (!res.ok) {
    throw new TmdbError(
      res.status,
      `TMDB request failed (${res.status} ${res.statusText}): ${url.pathname}`,
    );
  }
  return res.json() as Promise<T>;
}

async function fetchWithRetry(url: URL, attempt = 0): Promise<Response> {
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/json",
    },
  });
  if (res.status === 429 && attempt < 2) {
    await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
    return fetchWithRetry(url, attempt + 1);
  }
  return res;
}

// --- Daftar film -----------------------------------------------------------

// Trending & popular: revalidate 1 jam.
export async function getTrending(): Promise<Paged<Movie>> {
  "use cache";
  cacheLife("hours");
  return tmdbFetch<Paged<Movie>>("/trending/movie/week");
}

export async function getPopular(): Promise<Paged<Movie>> {
  "use cache";
  cacheLife("hours");
  return tmdbFetch<Paged<Movie>>("/movie/popular");
}

// Recently released: film sedang tayang di bioskop region ID.
export async function getNowPlaying(): Promise<Paged<Movie>> {
  "use cache";
  cacheLife("hours");
  return tmdbFetch<Paged<Movie>>("/movie/now_playing", { region: WATCH_REGION });
}

// Daftar genre: revalidate 7 hari (jarang berubah).
export async function getGenres(): Promise<Genre[]> {
  "use cache";
  cacheLife("weeks");
  const data = await tmdbFetch<{ genres: Genre[] }>("/genre/movie/list");
  return data.genres;
}

// Discover (mood, hidden gems, halaman genre).
export async function discoverMovies(
  params: Record<string, string | number | undefined>,
): Promise<Paged<Movie>> {
  "use cache";
  cacheLife("hours");
  return tmdbFetch<Paged<Movie>>("/discover/movie", params);
}

// Search.
export async function searchMovies(
  query: string,
  page = 1,
): Promise<Paged<Movie>> {
  "use cache";
  cacheLife("hours");
  return tmdbFetch<Paged<Movie>>("/search/movie", { query, page });
}

// --- Detail film -----------------------------------------------------------

// Detail + credits, videos, similar, watch providers: revalidate 1 hari.
// getMovieOrNull mengembalikan null bila film tidak ada (404), supaya halaman
// bisa memanggil notFound() alih-alih melempar (error di dalam "use cache"
// membuat client hydrate ke error.tsx, bukan not-found.tsx).
export async function getMovieOrNull(
  id: number | string,
): Promise<MovieDetail | null> {
  "use cache";
  cacheLife("days");
  try {
    return await tmdbFetch<MovieDetail>(`/movie/${id}`, {
      append_to_response: "credits,videos,similar,watch/providers",
      watch_region: WATCH_REGION,
    });
  } catch (e) {
    if (e instanceof TmdbError && e.status === 404) return null;
    throw e;
  }
}

export async function getMovie(id: number | string): Promise<MovieDetail> {
  const movie = await getMovieOrNull(id);
  if (!movie) throw new TmdbError(404, `Movie not found: ${id}`);
  return movie;
}

// --- Helper URL gambar -----------------------------------------------------

// Mengembalikan null bila tidak ada path, supaya komponen bisa skip <Image>.
export function posterUrl(
  path: string | null,
  size: "w342" | "w500" = "w500",
): string | null {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

export function backdropUrl(
  path: string | null,
  size: "w780" | "w1280" = "w1280",
): string | null {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

export function profileUrl(
  path: string | null,
  size: "w185" = "w185",
): string | null {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

// Logo provider streaming (JustWatch).
export function logoUrl(
  path: string | null,
  size: "w45" | "w92" | "w154" | "w185" = "w92",
): string | null {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}
