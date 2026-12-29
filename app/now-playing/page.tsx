import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import MovieGrid from "@/components/MovieGrid";
import { daysBefore, todayInIndonesia } from "@/lib/region-date";
import { getNowPlaying } from "@/lib/tmdb";

const RECENT_DAYS = 120;

export const metadata: Metadata = {
  title: "Recently Released in Indonesia — SCENORA",
  description:
    "Films released in the last 120 days and listed as playing in Indonesian cinemas.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

// This browse-all route is request-time because its release window depends on Jakarta-local today.
export const instant = false;

export default async function NowPlayingPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const rawPage = typeof params.page === "string" ? Number(params.page) : 1;
  const requestedPage = Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1;
  await connection();
  const today = todayInIndonesia();
  const cutoff = daysBefore(today, RECENT_DAYS);
  const firstPage = await getNowPlaying(1);
  const totalPages = Math.max(1, firstPage.total_pages);
  if (requestedPage > totalPages) redirect(`/now-playing?page=${totalPages}`);
  const data = requestedPage === 1 ? firstPage : await getNowPlaying(requestedPage);
  const page = data.page;
  const seen = new Set<number>();
  const movies = data.results
    .filter((movie) => {
      if (
        !movie.release_date ||
        movie.release_date < cutoff ||
        movie.release_date > today ||
        seen.has(movie.id)
      ) {
        return false;
      }
      seen.add(movie.id);
      return true;
    })
    .sort((a, b) => b.release_date.localeCompare(a.release_date));
  const pageHref = (nextPage: number) =>
    nextPage === 1 ? "/now-playing" : `/now-playing?page=${nextPage}`;

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-8">
      <section>
        <p className="text-[12px] font-semibold uppercase tracking-[0.25em] text-antique-brass">
          In Indonesia · last 120 days
        </p>
        <h1 className="mt-2 font-serif text-[30px] leading-tight text-ivory md:text-[40px]">
          Recently released
        </h1>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
          Films listed as playing in Indonesian cinemas, filtered to release
          dates within the last 120 days and up to today.
        </p>
      </section>

      <section>
        {movies.length > 0 ? (
          <>
            <p className="mb-6 text-sm font-medium text-muted">
              {movies.length} films on this page · Page {page} of {totalPages}
            </p>
            <MovieGrid movies={movies} />
            {totalPages > 1 && (
              <nav
                className="mt-12 flex items-center justify-center gap-6"
                aria-label="Recently released pagination"
              >
                {page > 1 ? (
                  <Link
                    href={pageHref(page - 1)}
                    className="text-sm font-medium text-ivory transition-colors hover:text-muted"
                  >
                    ← Previous
                  </Link>
                ) : (
                  <span className="text-sm font-medium text-muted" aria-hidden>
                    ← Previous
                  </span>
                )}
                {page < totalPages ? (
                  <Link
                    href={pageHref(page + 1)}
                    className="text-sm font-medium text-ivory transition-colors hover:text-muted"
                  >
                    Next →
                  </Link>
                ) : (
                  <span className="text-sm font-medium text-muted" aria-hidden>
                    Next →
                  </span>
                )}
              </nav>
            )}
          </>
        ) : (
          <p className="font-serif text-2xl text-muted">
            No recent releases are listed in Indonesian cinemas right now.
          </p>
        )}
      </section>
    </div>
  );
}

