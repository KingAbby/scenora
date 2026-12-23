// Featured films dipilih manual — bukan hasil API. Data filmnya tetap diambil
// lewat getMovieOrNull(id). Catatan singkat untuk tiap slide carousel.

export interface FeaturedFilm {
  id: number;
  note: string;
}

export const FEATURED_FILMS: FeaturedFilm[] = [
  {
    id: 843,
    note: "Two neighbours imagine a love they never say aloud. Wong Kar-wai's masterpiece of longing and rain.",
  },
  {
    id: 976893,
    note: "A Tokyo toilet cleaner finds joy in small routines. Wim Wenders' quiet hymn to everyday life.",
  },
  {
    id: 666277,
    note: "Childhood friends reunite years later and wonder what they left behind. Celine Song's tender debut.",
  },
  {
    id: 758866,
    note: "A theatre director stages Uncle Vanya while grieving his wife. Hamaguchi's patient, moving epic.",
  },
];
