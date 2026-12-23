import Image from "next/image";
import Link from "next/link";
import { posterUrl } from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

export default function MovieCard({ movie }: { movie: Movie }) {
  const poster = posterUrl(movie.poster_path);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : null;

  return (
    <Link href={`/movie/${movie.id}`} className="group block">
      <div className="overflow-hidden rounded-[6px] bg-surface">
        {poster ? (
          <Image
            src={poster}
            alt={`${movie.title} poster`}
            width={500}
            height={750}
            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 25vw, 50vw"
            className="aspect-[2/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-1"
          />
        ) : (
          <div className="flex aspect-[2/3] w-full items-center justify-center p-4 text-center">
            <span className="line-clamp-3 text-sm font-medium text-muted">
              {movie.title}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-3 truncate text-base font-semibold text-ivory">
        {movie.title}
      </h3>
      {year && (
        <p className="mt-0.5 text-[13px] font-medium text-muted">{year}</p>
      )}
    </Link>
  );
}
