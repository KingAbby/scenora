import { connection } from "next/server";
import Link from "next/link";
import PosterRail from "@/components/PosterRail";
import { daysBefore, todayInIndonesia } from "@/lib/region-date";
import { getNowPlaying } from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

const RECENT_DAYS = 120;
const HOME_LIMIT = 10;

export default async function RecentlyReleasedSection({
  excludeIds,
}: {
  excludeIds: number[];
}) {
  await connection();
  const today = todayInIndonesia();
  const cutoff = daysBefore(today, RECENT_DAYS);
  const { results } = await getNowPlaying();
  const excluded = new Set(excludeIds);
  const movies = uniqueById(
    results.filter(
      (movie) =>
        movie.release_date &&
        movie.release_date >= cutoff &&
        movie.release_date <= today &&
        !excluded.has(movie.id),
    ),
  )
    .sort((a, b) => b.release_date.localeCompare(a.release_date))
    .slice(0, HOME_LIMIT);

  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-14 md:pb-24">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-antique-brass">
            In Indonesia · last 120 days
          </p>
          <h2 className="mt-2 font-serif text-[30px] leading-tight text-ivory md:text-[40px]">
            Recently released
          </h2>
        </div>
        <Link
          href="/now-playing"
          className="shrink-0 text-sm font-semibold text-muted transition-colors hover:text-ivory"
        >
          Browse all <span aria-hidden>→</span>
        </Link>
      </div>
      {movies.length > 0 ? (
        <PosterRail movies={movies} />
      ) : (
        <p className="text-base text-muted">
          No recent releases are listed in Indonesian cinemas right now.
        </p>
      )}
    </section>
  );
}

function uniqueById(movies: Movie[]): Movie[] {
  const seen = new Set<number>();
  return movies.filter((movie) => {
    if (seen.has(movie.id)) return false;
    seen.add(movie.id);
    return true;
  });
}
