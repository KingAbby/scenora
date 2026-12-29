import Link from "next/link";
import type { Metadata } from "next";
import MovieGrid from "@/components/MovieGrid";
import { searchMovies } from "@/lib/tmdb";

export const metadata: Metadata = { title: "Search — SCENORA" };

export const instant = false;

export default async function SearchPage({
  searchParams,
}: PageProps<"/search">) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const rawPage = typeof sp.page === "string" ? Number(sp.page) : 1;
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  let data: Awaited<ReturnType<typeof searchMovies>> | null = null;
  let failed = false;
  if (q) {
    try {
      data = await searchMovies(q, page);
    } catch {
      failed = true;
    }
  }

  const href = (p: number) =>
    `/search?q=${encodeURIComponent(q)}&page=${p}`;

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-8">
      <h1 className="font-serif text-[30px] leading-tight text-ivory md:text-[40px]">
        Search
      </h1>

      <form
        action="/search"
        method="get"
        role="search"
        className="mt-6 flex max-w-xl gap-3"
      >
        <label className="sr-only" htmlFor="film-search">
          Search for a film
        </label>
        <input
          id="film-search"
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search for a film…"
          autoComplete="off"
          className="w-full rounded-[10px] border border-antique-brass bg-elevated px-4 py-3 text-base text-ivory placeholder:text-muted"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-dusty-rose px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90 cursor-pointer"
        >
          Search
        </button>
      </form>

      {!q ? (
        <p className="mt-16 font-serif text-2xl text-muted">
          Find a film by title.
        </p>
      ) : failed ? (
        <p className="mt-16 text-base text-muted">
          Something went wrong while searching. Try again in a moment.
        </p>
      ) : data && data.results.length > 0 ? (
        <>
          <p className="mt-10 text-sm font-medium text-muted">
            {data.total_results.toLocaleString("en-US")}{" "}
            {data.total_results === 1 ? "result" : "results"} for “{q}”
          </p>
          <div className="mt-6">
            <MovieGrid movies={data.results} />
          </div>
          {data.total_pages > 1 && (
            <nav
              className="mt-12 flex items-center justify-center gap-6"
              aria-label="Search pagination"
            >
              {page > 1 ? (
                <Link
                  href={href(page - 1)}
                  className="text-sm font-medium text-ivory transition-colors hover:text-muted"
                >
                  ← Previous
                </Link>
              ) : (
                <span className="text-sm font-medium text-muted" aria-hidden>
                  ← Previous
                </span>
              )}
              <span className="text-sm text-muted">
                Page {page} of {data.total_pages}
              </span>
              {page < data.total_pages ? (
                <Link
                  href={href(page + 1)}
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
        <p className="mt-16 font-serif text-2xl text-muted">
          No results for “{q}”. Try another title.
        </p>
      )}
    </section>
  );
}
