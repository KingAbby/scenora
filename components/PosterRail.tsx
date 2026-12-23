"use client";

import { useRef } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "@/types/movie";

// Rail poster horizontal dengan tombol prev/next (desktop). Di mobile cukup
// swipe/touch-scroll, tombol disembunyikan.
export default function PosterRail({ movies }: { movies: Movie[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const cancelScrollRef = useRef<(() => void) | null>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;

    cancelScrollRef.current?.();
    const start = el.scrollLeft;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(
      0,
      Math.min(max, start + dir * el.clientWidth * 0.85),
    );
    if (Math.abs(target - start) < 1) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollLeft = target;
      return;
    }

    const duration = 500;
    const startedAt = performance.now();
    let frame = 0;
    let cancelled = false;

    const cleanup = () => {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", onKeyDown);
      if (cancelScrollRef.current === cancel) cancelScrollRef.current = null;
    };
    const cancel = () => {
      if (cancelled) return;
      cancelled = true;
      cancelAnimationFrame(frame);
      cleanup();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") cancel();
    };
    const step = (now: number) => {
      if (cancelled) return;
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.scrollLeft = start + (target - start) * eased;
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        cancelled = true;
        cleanup();
      }
    };

    cancelScrollRef.current = cancel;
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("pointerdown", cancel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    frame = requestAnimationFrame(step);
  };

  return (
    <div className="relative">
      <div
        ref={railRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth md:gap-6"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            className="w-[60vw] shrink-0 snap-start sm:w-[240px] md:w-[220px]"
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollBy(-1)}
        aria-label="Scroll left"
        className="absolute -left-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-divider bg-background/90 text-lg text-ivory backdrop-blur transition-colors hover:border-ivory md:flex"
      >
        ←
      </button>
      <button
        type="button"
        onClick={() => scrollBy(1)}
        aria-label="Scroll right"
        className="absolute -right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-divider bg-background/90 text-lg text-ivory backdrop-blur transition-colors hover:border-ivory md:flex"
      >
        →
      </button>
    </div>
  );
}
