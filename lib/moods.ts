// Suasana (mood) untuk "Discover by Mood" di beranda dan halaman /mood/[slug].
// Filter di bawah adalah titik awal (lihat PAGES.md) — cek hasilnya, lalu sesuaikan.
// Koma = AND, garis tegak (|) = OR.
// Genre: 18 Drama, 10749 Romance, 9648 Mystery, 10751 Family,
//        28 Action, 27 Horror, 53 Thriller.

export interface Mood {
  slug: string;
  sentence: string;
  description: string;
  discover: Record<string, string | number | undefined>;
}

export const MOODS: Mood[] = [
  {
    slug: "melancholic",
    sentence: "Something melancholic.",
    description:
      "Films that ache a little: love that lingers, goodbyes, and a sadness that feels almost beautiful.",
    discover: { with_genres: "18,10749", "vote_count.gte": 300 },
  },
  {
    slug: "mystery",
    sentence: "A little mystery tonight.",
    description:
      "Questions that pull you in, and answers that arrive slowly. Secrets, disappearances, and the strange.",
    discover: { with_genres: "9648", "vote_count.gte": 300 },
  },
  {
    slug: "quiet-evening",
    sentence: "For a quiet evening.",
    description:
      "Gentle, warm, unhurried. Nothing explodes — these are films to sink into.",
    discover: {
      with_genres: "18|10751",
      without_genres: "28,27,53",
      "vote_count.gte": 300,
    },
  },
  {
    slug: "stays-with-you",
    sentence: "Stories that stay with you.",
    description:
      "The ones you're still turning over days later — deeply loved dramas, measured by time.",
    discover: {
      with_genres: "18",
      "vote_average.gte": 7.5,
      "vote_count.gte": 1000,
    },
  },
  {
    slug: "outside-mainstream",
    sentence: "Outside the mainstream.",
    description:
      "World cinema off the beaten path, from Japan to Indonesia and points between.",
    discover: {
      "vote_average.gte": 7,
      "vote_count.gte": 100,
      "vote_count.lte": 1500,
      with_original_language: "ja|ko|fr|id|es|fa",
    },
  },
];
