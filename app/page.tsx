import Link from "next/link";
import ResilientImage from "@/components/ResilientImage";
import FeaturedCarousel, {
  type FeaturedSlide,
} from "@/components/FeaturedCarousel";
import HiddenGemFeature from "@/components/HiddenGemFeature";
import PosterImage from "@/components/PosterImage";
import PosterRail from "@/components/PosterRail";
import RecentlyReleasedSection from "@/components/RecentlyReleasedSection";
import Reveal from "@/components/Reveal";
import SmoothAnchor from "@/components/SmoothAnchor";
import { FEATURED_FILMS } from "@/lib/featured";
import { MOODS } from "@/lib/moods";
import { backdropUrl, posterUrl } from "@/lib/images";
import {
  discoverMovies,
  getGenres,
  getMovieOrNull,
  getTrending,
} from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

const HIDDEN_GEMS_PARAMS: Record<string, string | number> = {
  "vote_average.gte": 7.2,
  "vote_count.gte": 150,
  "vote_count.lte": 1500,
  without_genres: "99,10402",
  sort_by: "vote_average.desc",
};

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow?: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-antique-brass">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-serif text-[30px] leading-tight tracking-[-0.02em] text-ivory md:text-[40px]">
        {title}
      </h2>
    </div>
  );
}

async function getMoodCards() {
  const queries = await Promise.all(
    MOODS.map(async (mood) => {
      const { results } = await discoverMovies({
        ...mood.discover,
        sort_by: "popularity.desc",
      });
      return { mood, results };
    }),
  );
  const usedBackdrops = new Set<string>();

  return queries.map(({ mood, results }) => {
    const candidates = results.filter((movie) => movie.backdrop_path);
    const selected =
      candidates.find(
        (movie) =>
          movie.backdrop_path && !usedBackdrops.has(movie.backdrop_path),
      ) ?? candidates[0];
    const path = selected?.backdrop_path ?? null;
    if (path) usedBackdrops.add(path);
    return { ...mood, backdrop: backdropUrl(path) };
  });
}

// Recently Released reads Jakarta-local "today" at request time, so the route
// blocks render instead of streaming (which trips the Next 16.5.3 hydration bug
// for client PosterRail inside a streamed async server component).
export const instant = false;

export default async function Home() {
  const [featuredMovies, trending, hiddenGems, genres, moods] =
    await Promise.all([
      Promise.all(FEATURED_FILMS.map((f) => getMovieOrNull(f.id))),
      getTrending(),
      discoverMovies(HIDDEN_GEMS_PARAMS),
      getGenres(),
      getMoodCards(),
    ]);

  const featured: FeaturedSlide[] = FEATURED_FILMS.map((f, i) => {
    const m = featuredMovies[i];
    if (!m) return null;
    return {
      id: f.id,
      title: m.title,
      year: m.release_date ? m.release_date.slice(0, 4) : null,
      overview: m.overview || f.note,
      backdrop: backdropUrl(m.backdrop_path),
    };
  }).filter((s): s is FeaturedSlide => s !== null);

  // Keep the two static rails distinct; release-aware results are filtered at request time.
  const seen = new Set<number>();
  const pick = (list: Movie[], n: number) => {
    const out: Movie[] = [];
    for (const m of list) {
      if (seen.has(m.id)) continue;
      seen.add(m.id);
      out.push(m);
      if (out.length >= n) break;
    }
    return out;
  };

  const trendingPicked = pick(trending.results, 10);
  const gemsPicked = pick(hiddenGems.results, 5);
  const recentExcludeIds = Array.from(seen);

  const heroTitle = featured[0]?.title ?? "Featured film";
  const heroYear = featured[0]?.year;
  const heroBackdrop = featured[0]?.backdrop ?? null;

  return (
    <>
      <section
        aria-labelledby="home-hero-title"
        className="mx-auto max-w-[1200px] px-6 pt-8"
      >
        <div className="grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
          <div>
            <p className="motion-safe:animate-[rise-in_0.6s_ease-out_both] text-[12px] font-semibold uppercase tracking-[0.3em] text-antique-brass">
              A world of cinema
            </p>
            <div className="relative mt-4">
              <span
                aria-hidden
                className="aura pointer-events-none absolute inset-0"
              />
              <h1
                id="home-hero-title"
                className="light-sweep motion-safe:animate-[rise-in_0.6s_ease-out_60ms_both] relative font-serif text-[clamp(3rem,6.5vw,5rem)] leading-[0.98] tracking-[-0.03em] pb-[0.12em]"
              >
                Stories worth discovering.
              </h1>
            </div>
            <p className="motion-safe:animate-[rise-in_0.6s_ease-out_140ms_both] mt-5 max-w-md text-base leading-relaxed text-muted">
              Find films that stay with you, long after the credits roll.
            </p>
            <div className="motion-safe:animate-[rise-in_0.6s_ease-out_220ms_both] mt-7">
              <SmoothAnchor
                href="#moods"
                className="inline-flex items-center gap-2 rounded-full bg-dusty-rose px-7 py-3.5 text-sm font-semibold text-ink transition-[opacity,transform] hover:opacity-90 active:scale-[0.98]"
              >
                Explore films
                <span aria-hidden>↓</span>
              </SmoothAnchor>
            </div>
          </div>

          <Link
            href={`/movie/${featured[0]?.id ?? FEATURED_FILMS[0].id}`}
            aria-label={`View ${heroTitle} details`}
            className="motion-safe:animate-[rise-in_0.7s_ease-out_80ms_both] group relative block aspect-[16/10] overflow-hidden rounded-[12px] bg-surface shadow-xl shadow-ink/30"
          >
            <PosterImage
              src={heroBackdrop}
              alt=""
              title={heroTitle}
              sizes="(min-width: 1280px) 620px, (min-width: 768px) 55vw, 100vw"
              priority
              imgClassName="transition-transform duration-700 group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-antique-brass">
                  A film to begin with
                </p>
                <p className="mt-2 font-serif text-2xl leading-tight text-ivory md:text-3xl">
                  {heroTitle}
                </p>
                {heroYear && (
                  <p className="mt-1 text-[13px] font-medium text-muted">
                    {heroYear}
                  </p>
                )}
              </div>
              <span
                aria-hidden
                className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors group-hover:border-ivory"
              >
                ↗
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pt-12 md:pt-20">
        <SectionHeader eyebrow="Curated picks" title="Featured films" />
        <FeaturedCarousel slides={featured.slice(1)} />
      </section>

      <Reveal>
        <section
          id="moods"
          className="mx-auto max-w-[1200px] scroll-mt-8 px-6 py-14 md:py-24"
        >
          <SectionHeader eyebrow="Moods" title="Find your evening" />
          <div className="grid gap-4 sm:grid-cols-2">
            {moods.map((mood, i) => (
              <Link
                key={mood.slug}
                href={`/mood/${mood.slug}`}
                className={`group relative block overflow-hidden rounded-[10px] bg-surface ${
                  i === moods.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative ${
                    i === moods.length - 1
                      ? "aspect-[16/10] sm:aspect-[3/1]"
                      : "aspect-[16/10] sm:aspect-[16/9]"
                  }`}
                >
                  {mood.backdrop ? (
                    <ResilientImage
                      src={mood.backdrop}
                      alt=""
                      fill
                      sizes={
                        i === moods.length - 1
                          ? "(min-width: 1200px) 1200px, 100vw"
                          : "(min-width: 640px) 50vw, 100vw"
                      }
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      fallback={<div className="absolute inset-0 bg-surface" />}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-surface" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <span className="min-w-0">
                    <span className="block font-serif text-2xl text-ivory">
                      {mood.sentence}
                    </span>
                    <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-ivory/75">
                      {mood.description}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="text-ivory/70 transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
          <SectionHeader eyebrow="This week" title="Trending & popular" />
          <PosterRail movies={trendingPicked} />
        </section>
      </Reveal>

      {/* Rating/vote-count shortlist, not a hand-picked list. */}
      <Reveal>
        <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
          <SectionHeader eyebrow="TMDB shortlist" title="Hidden gems" />
          <p className="-mt-4 mb-8 max-w-2xl text-base leading-relaxed text-muted">
            Films rated 7.2+ with 150–1,500 TMDB votes, excluding documentaries
            and music titles. A data-led trailhead, not a handpicked verdict.
          </p>
          {gemsPicked.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <HiddenGemFeature movie={gemsPicked[0]} />
              {gemsPicked.length > 1 && (
                <ul className="grid gap-2.5">
                  {gemsPicked.slice(1).map((movie) => {
                    const poster = posterUrl(movie.poster_path);
                    const year = movie.release_date
                      ? movie.release_date.slice(0, 4)
                      : null;
                    return (
                      <li key={movie.id}>
                        <Link
                          href={`/movie/${movie.id}`}
                          className="group flex h-full min-h-24 items-center gap-4 rounded-[10px] border border-divider/70 p-2 transition-colors hover:border-ivory/50 hover:bg-surface"
                        >
                          <div className="relative aspect-[2/3] w-14 shrink-0 overflow-hidden rounded-[6px] bg-surface">
                            <PosterImage
                              src={poster}
                              alt={`${movie.title} poster`}
                              title={movie.title}
                              sizes="56px"
                              imgClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="line-clamp-2 text-sm font-semibold text-ivory">
                              {movie.title}
                            </h3>
                            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12px] font-medium text-muted">
                              {year && <span>{year}</span>}
                              {movie.vote_average > 0 && (
                                <span className="text-antique-brass">
                                  ★ {movie.vote_average.toFixed(1)}
                                </span>
                              )}
                              <span>{movie.vote_count.toLocaleString("en-US")} votes</span>
                            </p>
                          </div>
                          <span
                            aria-hidden
                            className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ivory"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ) : (
            <p className="text-base text-muted">
              No films match this selection right now.
            </p>
          )}
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
          <SectionHeader eyebrow="Browse" title="Explore by genre" />
          <ul aria-label="Browse films by genre" className="flex flex-wrap gap-2.5">
            {genres.map((genre) => (
              <li key={genre.id}>
                <Link
                  href={`/genres/${genre.id}`}
                  className="inline-block min-h-10 rounded-full border border-divider px-4 py-2.5 text-sm font-medium text-ivory transition-colors hover:border-ivory hover:bg-surface"
                >
                  {genre.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <RecentlyReleasedSection excludeIds={recentExcludeIds} />
      </Reveal>
    </>
  );
}
