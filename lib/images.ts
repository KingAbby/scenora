// Helper URL gambar TMDB — fungsi murni, aman dipakai dari client maupun
// server (tidak butuh token). Pisah dari lib/tmdb.ts yang `server-only`.

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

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
