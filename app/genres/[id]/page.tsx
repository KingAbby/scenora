import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import { discoverMovies, getGenres } from "@/lib/tmdb";

// Urutan sort sesuai PAGES.md: popularitas, rating, tanggal rilis.
const SORTS = [
  { key: "popularity", label: "Popularity", sort_by: "popularity.desc" },
  { key: "rating", label: "Rating", sort_by: "vote_average.desc" },
  { key: "release", label: "Release date", sort_by: "release_date.desc" },
] as const;

type SortKey = (typeof SORTS)[number]["key"];

// Halaman genre sepenuhnya dinamis (id + pilihan sort dari query).
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/genres/[id]">): Promise<Metadata> {
  const { id } = await params;
  const genres = await getGenres();
  const genre = genres.find((g) => g.id === Number(id));
  return { title: genre ? `${genre.name} — SCENORA` : "Genre — SCENORA" };
}

export default async function GenrePage({
  params,
  searchParams,
}: PageProps<"/genres/[id]">) {
  const { id } = await params;
  const sp = await searchParams;

  const genres = await getGenres();
  const genre = genres.find((g) => g.id === Number(id));
  if (!genre) notFound();

  const sortKey: SortKey =
    typeof sp.sort === "string" && SORTS.some((s) => s.key === sp.sort)
      ? (sp.sort as SortKey)
      : "popularity";
  const sort = SORTS.find((s) => s.key === sortKey)!;

  const { results } = await discoverMovies({
    with_genres: genre.id,
    sort_by: sort.sort_by,
  });

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 pt-16 md:pt-24">
        <h1 className="font-serif text-[30px] text-ivory md:text-[40px]">
          {genre.name}
        </h1>
        <nav
          className="mt-6 flex flex-wrap gap-6"
          aria-label="Sort by"
        >
          {SORTS.map((s) => {
            const active = s.key === sortKey;
            return (
              <Link
                key={s.key}
                href={`/genres/${genre.id}${active ? "" : `?sort=${s.key}`}`}
                className={`relative text-sm font-medium transition-colors ${
                  active ? "text-ivory" : "text-muted hover:text-ivory"
                }`}
              >
                {s.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1.5 h-px bg-dusty-rose" />
                )}
              </Link>
            );
          })}
        </nav>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-14 md:py-24">
        {results.length > 0 ? (
          <MovieGrid movies={results} />
        ) : (
          <p className="text-base text-muted">
            No films found in this genre yet.
          </p>
        )}
      </section>
    </>
  );
}
