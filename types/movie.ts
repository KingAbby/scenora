// Tipe data TMDB API v3. Dipakai lintas server & client (murni tipe, tanpa runtime).

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

// Field inti yang ada di daftar film maupun detail film.
export interface MovieCore {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  original_language: string;
  popularity: number;
  vote_average: number;
  vote_count: number;
  adult: boolean;
}

// Item dalam daftar (trending, popular, discover, search, similar).
export interface Movie extends MovieCore {
  genre_ids: number[];
  video: boolean;
}

// Respons berhalaman standar TMDB.
export interface Paged<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string; // "YouTube"
  type: string; // "Trailer"
  official: boolean;
}

export interface WatchProvider {
  logo_path: string;
  provider_id: number;
  provider_name: string;
  display_priority: number;
}

export interface WatchProviders {
  link: string;
  flatrate?: WatchProvider[];
  rent?: WatchProvider[];
  buy?: WatchProvider[];
  free?: WatchProvider[];
}

// Detail film hasil append_to_response=credits,videos,similar,watch/providers.
// Memakai `genres` (objek lengkap), bukan `genre_ids` seperti item daftar.
export interface MovieDetail extends MovieCore {
  runtime: number | null;
  tagline: string | null;
  status: string;
  genres: Genre[];
  homepage: string | null;
  production_companies: ProductionCompany[];
  credits: {
    cast: CastMember[];
    crew: CrewMember[];
  };
  videos: {
    results: Video[];
  };
  similar: Paged<Movie>;
  "watch/providers": {
    results: Record<string, WatchProviders>;
  };
}
