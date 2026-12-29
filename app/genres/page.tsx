import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import type { Metadata } from "next";
import { getGenres } from "@/lib/tmdb";

export const metadata: Metadata = { title: "Genres - SCENORA" };

export default function GenresPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-8">
      <h1 className="font-serif text-[30px] leading-tight text-ivory md:text-[40px]">
        Genres
      </h1>
      <Suspense fallback={<p className="mt-8 text-muted">Loading genres...</p>}>
        <GenreList />
      </Suspense>
    </section>
  );
}

async function GenreList() {
  await connection();
  const genres = await getGenres();

  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {genres.map((genre) => (
        <li key={genre.id}>
          <Link
            href={`/genres/${genre.id}`}
            className="block rounded-[10px] bg-surface px-5 py-4 text-base font-medium text-ivory transition-colors hover:bg-elevated"
          >
            {genre.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
