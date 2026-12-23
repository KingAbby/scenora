import Image from "next/image";
import Link from "next/link";
import MovieGrid from "@/components/MovieGrid";
import { FEATURED_ID, FEATURED_NOTE } from "@/lib/featured";
import { MOODS } from "@/lib/moods";
import {
  backdropUrl,
  discoverMovies,
  getGenres,
  getMovie,
  getNowPlaying,
  getTrending,
} from "@/lib/tmdb";

// Hidden Gems (PAGES.md): film bagus tapi kurang dikenal.
const HIDDEN_GEMS_PARAMS: Record<string, string | number> = {
  "vote_average.gte": 7,
  "vote_count.gte": 100,
  "vote_count.lte": 1500,
  sort_by: "vote_average.desc",
};

export default async function Home() {
  const [featured, trending, hiddenGems, genres, nowPlaying] =
    await Promise.all([
      getMovie(FEATURED_ID),
      getTrending(),
      discoverMovies(HIDDEN_GEMS_PARAMS),
      getGenres(),
      getNowPlaying(),
    ]);

  const featuredBackdrop = backdropUrl(featured.backdrop_path);
  const featuredYear = featured.release_date
    ? featured.release_date.slice(0, 4)
    : null;

  return (
    <>
      {/* 1. Hero */}
      <section className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 px-6 pb-14 pt-24 text-center md:pb-24">
        <h1 className="font-serif text-[44px] leading-none text-ivory md:text-[72px]">
          scenora
        </h1>
        <p className="font-serif text-2xl text-muted">
          Stories worth discovering.
        </p>
        <Link
          href="/#moods"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Find your mood
        </Link>
      </section>

      {/* 2. Featured Film */}
      <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
        <div className="relative overflow-hidden rounded-[10px]">
          {featuredBackdrop ? (
            <Image
              src={featuredBackdrop}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-surface" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/25" />
          <div className="relative flex min-h-[420px] flex-col justify-end p-6 md:min-h-[520px] md:p-10">
            <p className="flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.25em] text-terracotta">
              <span className="h-px w-6 bg-terracotta" aria-hidden />
              Featured
            </p>
            <h2 className="mt-4 font-serif text-[30px] leading-tight text-ivory md:text-[40px]">
              {featured.title}
            </h2>
            {featuredYear && (
              <p className="mt-1 text-[13px] font-medium text-muted">
                {featuredYear}
              </p>
            )}
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ivory/80">
              {FEATURED_NOTE}
            </p>
            <div className="mt-6">
              <Link
                href={`/movie/${featured.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:border-ivory"
              >
                Read the story
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Discover by Mood */}
      <section
        id="moods"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-6 pb-14 md:pb-24"
      >
        <h2 className="mb-6 font-serif text-[30px] text-ivory md:text-[40px]">
          Discover by mood
        </h2>
        <ul className="flex flex-col divide-y divide-divider border-y border-divider">
          {MOODS.map((mood) => (
            <li key={mood.slug}>
              <Link
                href={`/mood/${mood.slug}`}
                className="group flex items-center justify-between gap-4 py-5"
              >
                <span className="font-serif text-2xl text-ivory md:text-3xl">
                  {mood.sentence}
                </span>
                <span
                  className="text-muted transition-transform motion-safe:group-hover:translate-x-1"
                  aria-hidden
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Trending & Popular */}
      <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
        <h2 className="mb-6 font-serif text-[30px] text-ivory md:text-[40px]">
          Trending &amp; popular
        </h2>
        <MovieGrid movies={trending.results.slice(0, 10)} />
      </section>

      {/* 5. Hidden Gems */}
      <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
        <h2 className="mb-6 font-serif text-[30px] text-ivory md:text-[40px]">
          Hidden gems
        </h2>
        <MovieGrid movies={hiddenGems.results.slice(0, 5)} />
      </section>

      {/* 6. Explore by Genre */}
      <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
        <h2 className="mb-6 font-serif text-[30px] text-ivory md:text-[40px]">
          Explore by genre
        </h2>
        <ul className="flex flex-wrap gap-x-3 gap-y-2">
          {genres.map((genre) => (
            <li key={genre.id}>
              <Link
                href={`/genres/${genre.id}`}
                className="text-base text-muted transition-colors hover:text-ivory"
              >
                {genre.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Recently Released */}
      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <h2 className="mb-6 font-serif text-[30px] text-ivory md:text-[40px]">
          Recently released
        </h2>
        <MovieGrid movies={nowPlaying.results.slice(0, 10)} />
      </section>
    </>
  );
}
