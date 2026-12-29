// Shared TMDB image URL helpers; unlike tmdb.ts, these are safe on client and server.

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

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

export function logoUrl(
  path: string | null,
  size: "w45" | "w92" | "w154" | "w185" = "w92",
): string | null {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}
