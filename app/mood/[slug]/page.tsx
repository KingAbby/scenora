import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import { MOODS } from "@/lib/moods";
import { discoverMovies } from "@/lib/tmdb";

// Halaman mood sepenuhnya dinamis (data bergantung pada slug).
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/mood/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const mood = MOODS.find((m) => m.slug === slug);
  return { title: mood ? `${mood.sentence} — SCENORA` : "Mood — SCENORA" };
}

export default async function MoodPage({
  params,
}: PageProps<"/mood/[slug]">) {
  const { slug } = await params;
  const mood = MOODS.find((m) => m.slug === slug);
  if (!mood) notFound();

  const { results } = await discoverMovies(mood.discover);

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 pt-16 md:pt-24">
        <h1 className="font-serif text-[30px] leading-tight text-ivory md:text-[40px]">
          {mood.sentence}
        </h1>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
          {mood.description}
        </p>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-14 md:py-24">
        {results.length > 0 ? (
          <MovieGrid movies={results} />
        ) : (
          <p className="text-base text-muted">
            No films found for this mood yet.
          </p>
        )}
      </section>
    </>
  );
}
