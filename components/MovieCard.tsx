import Link from "next/link";
import { posterUrl } from "@/lib/images";
import type { Movie } from "@/types/movie";
import PosterImage from "./PosterImage";

export default function MovieCard({
  movie,
  className,
}: {
  movie: Movie;
  className?: string;
}) {
  const poster = posterUrl(movie.poster_path);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null;

  return (
    <Link href={`/movie/${movie.id}`} className={`group block ${className ?? ""}`}>
      {/* Media wrapper: overflow-hidden + clip zoom, posisi card tidak bergeser. */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[6px] bg-surface">
        <PosterImage
          src={poster}
          alt={`${movie.title} poster`}
          title={movie.title}
          sizes="(min-width: 1280px) 20vw, (min-width: 768px) 25vw, 50vw"
          imgClassName="transition-transform duration-300 group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-center justify-between p-3 text-[13px] font-semibold text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span>Details</span>
          <span aria-hidden>→</span>
        </div>
      </div>

      <h3 className="mt-3 truncate text-base font-semibold text-ivory">
        {movie.title}
      </h3>
      <div className="mt-0.5 flex items-center gap-2 text-[13px] font-medium text-muted">
        {year && <span>{year}</span>}
        {movie.vote_average > 0 && (
          <>
            <span aria-hidden className="text-antique-brass">★</span>
            <span>{movie.vote_average.toFixed(1)}</span>
          </>
        )}
      </div>
    </Link>
  );
}
