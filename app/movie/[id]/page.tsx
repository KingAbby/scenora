import ResilientImage from "@/components/ResilientImage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MovieGrid from "@/components/MovieGrid";
import PosterImage from "@/components/PosterImage";
import TrailerButton from "@/components/TrailerButton";
import {
  backdropUrl,
  logoUrl,
  posterUrl,
  profileUrl,
} from "@/lib/images";
import { getMovieOrNull } from "@/lib/tmdb";
import type { Video, WatchProvider } from "@/types/movie";

// Halaman detail sepenuhnya dinamis (semua data bergantung pada id dari URL),
// jadi tidak ada static shell yang berguna - render per-request (blocking).
export const instant = false;

const WATCH_REGION = "ID";

function formatRuntime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

function pickTrailer(videos: Video[] | undefined): Video | undefined {
  if (!videos || videos.length === 0) return undefined;
  return (
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ??
    videos.find((v) => v.site === "YouTube" && v.type === "Teaser") ??
    videos.find((v) => v.site === "YouTube")
  );
}

function ProviderGroup({
  label,
  list,
}: {
  label: string;
  list?: WatchProvider[];
}) {
  if (!list || list.length === 0) return null;
  return (
    <div>
      <p className="text-[13px] font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {list.map((p) => (
          <li
            key={p.provider_id}
            className="flex items-center gap-2 rounded-[10px] bg-surface px-3 py-1.5"
          >
            {logoUrl(p.logo_path) && (
              <ResilientImage
                src={logoUrl(p.logo_path)!}
                alt={p.provider_name}
                width={24}
                height={24}
                className="h-5 w-5 rounded-[4px] object-contain"
                fallback={null}
              />
            )}
            <span className="text-sm text-ivory">{p.provider_name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/movie/[id]">): Promise<Metadata> {
  const { id } = await params;
  const movie = await getMovieOrNull(id);
  return { title: movie ? `${movie.title} - SCENORA` : "SCENORA" };
}

export default async function MoviePage({
  params,
}: PageProps<"/movie/[id]">) {
  const { id } = await params;
  const movie = await getMovieOrNull(id);
  if (!movie) notFound();

  const year = movie.release_date ? movie.release_date.slice(0, 4) : null;
  const poster = posterUrl(movie.poster_path);
  const backdrop = backdropUrl(movie.backdrop_path);
  const directors = (movie.credits?.crew ?? []).filter(
    (c) => c.job === "Director",
  );
  const cast = (movie.credits?.cast ?? []).slice(0, 8);
  const trailer = pickTrailer(movie.videos?.results);
  const providers = movie["watch/providers"]?.results?.[WATCH_REGION];

  return (
    <>
      <section className="relative">
        <div className="relative h-[48vh] min-h-[380px] w-full overflow-hidden">
          {backdrop ? (
            <ResilientImage
              src={backdrop}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
              fallback={<div className="absolute inset-0 bg-surface" />}
            />
          ) : (
            <div className="h-full w-full bg-surface" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-[1200px] px-6 pb-8">
              <h1 className="font-serif text-4xl leading-tight text-ivory md:text-5xl">
                {movie.title}
              </h1>
              <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-muted">
                {year && <span>{year}</span>}
                {movie.runtime && (
                  <>
                    <span aria-hidden>·</span>
                    <span>{formatRuntime(movie.runtime)}</span>
                  </>
                )}
                {movie.genres?.length > 0 && (
                  <>
                    <span aria-hidden>·</span>
                    <span>{movie.genres.map((g) => g.name).join(", ")}</span>
                  </>
                )}
                {movie.vote_average > 0 && (
                  <>
                    <span aria-hidden>·</span>
                    <span className="font-semibold text-ivory">
                      ★ {movie.vote_average.toFixed(1)}
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6 py-8">
        <div className="flex flex-col gap-10 md:flex-row md:gap-12">
          <div className="w-48 shrink-0 self-start md:w-64">
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[6px] bg-surface">
              <PosterImage
                src={poster}
                alt={`${movie.title} poster`}
                title={movie.title}
                sizes="(min-width: 768px) 256px, 192px"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            {movie.tagline && (
              <p className="font-serif text-xl italic text-muted">
                {movie.tagline}
              </p>
            )}

            {directors.length > 0 && (
              <p className="mt-3 text-sm font-medium text-muted">
                Directed by{" "}
                <span className="text-ivory">
                  {directors.map((d) => d.name).join(", ")}
                </span>
              </p>
            )}

            {trailer && (
              <div className="mt-6">
                <TrailerButton videoKey={trailer.key} title={movie.title} />
              </div>
            )}

            {movie.overview && (
              <section className="mt-10">
                <h2 className="font-serif text-2xl text-ivory">Synopsis</h2>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-ivory/80">
                  {movie.overview}
                </p>
              </section>
            )}

            {cast.length > 0 && (
              <section className="mt-10">
                <h2 className="font-serif text-2xl text-ivory">Cast</h2>
                <ul className="mt-5 grid grid-cols-3 gap-6 sm:grid-cols-4">
                  {cast.map((person) => {
                    const photo = profileUrl(person.profile_path);
                    return (
                      <li
                        key={person.id}
                        className="flex flex-col items-center gap-2 text-center"
                      >
                        {photo ? (
                          <ResilientImage
                            src={photo}
                            alt={person.name}
                            width={185}
                            height={185}
                            className="h-16 w-16 rounded-full object-cover"
                            fallback={(
                              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-xl font-semibold text-muted">
                                {person.name.charAt(0)}
                              </div>
                            )}
                          />
                        ) : (
                          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-xl font-semibold text-muted">
                            {person.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-ivory">
                            {person.name}
                          </p>
                          {person.character && (
                            <p className="mt-0.5 text-[13px] text-muted">
                              {person.character}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {providers && (
              <section className="mt-10">
                <h2 className="font-serif text-2xl text-ivory">
                  Where to watch
                </h2>
                <div className="mt-4 flex flex-col gap-5">
                  <ProviderGroup label="Stream" list={providers.flatrate} />
                  <ProviderGroup label="Rent" list={providers.rent} />
                  <ProviderGroup label="Buy" list={providers.buy} />
                </div>
                <p className="mt-4 text-[13px] text-muted">
                  Where to watch data by JustWatch.
                </p>
              </section>
            )}
          </div>
        </div>
      </div>

      {movie.similar?.results?.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-6 pb-8">
          <h2 className="mb-6 font-serif text-3xl text-ivory md:text-4xl">
            More like this
          </h2>
          <MovieGrid movies={movie.similar.results.slice(0, 10)} />
        </section>
      )}
    </>
  );
}
