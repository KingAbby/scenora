import Link from "next/link";
import PosterImage from "@/components/PosterImage";
import { backdropUrl } from "@/lib/images";
import type { Movie } from "@/types/movie";

export default function HiddenGemFeature({ movie }: { movie: Movie }) {
  const backdrop = backdropUrl(movie.backdrop_path);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null;

  return (
    <Link
      href={`/movie/${movie.id}`}
      aria-label={`View ${movie.title} details`}
      className="group relative block h-[360px] overflow-hidden rounded-[12px] bg-surface sm:aspect-[4/3] sm:h-auto"
    >
      <PosterImage
        src={backdrop}
        alt=""
        title={movie.title}
        sizes="(min-width: 1024px) 40vw, 100vw"
        imgClassName="transition-transform duration-500 group-hover:scale-[1.035]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-antique-brass">
          Highest rated in this list
        </p>
        <h3 className="mt-3 font-serif text-3xl leading-tight text-ivory">
          {movie.title}
        </h3>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-[13px] font-medium text-muted">
          {year && <span>{year}</span>}
          {movie.vote_average > 0 && (
            <span className="text-antique-brass">
              ★ {movie.vote_average.toFixed(1)}
            </span>
          )}
          <span>{movie.vote_count.toLocaleString("en-US")} votes</span>
        </p>
        {movie.overview && (
          <p className="mt-3 line-clamp-3 max-w-lg text-sm leading-relaxed text-ivory/80">
            {movie.overview}
          </p>
        )}
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ivory">
          View details <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}
