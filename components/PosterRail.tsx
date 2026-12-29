"use client";

import { useEffect, useRef, useState } from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "@/types/movie";

// Mobile cards peek into the next item; desktop arrows appear only when more content is available.
export default function PosterRail({ movies }: { movies: Movie[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 1);
      setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [movies]);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(
      0,
      Math.min(max, el.scrollLeft + dir * el.clientWidth * 0.85),
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Native smooth scrolling works with snap points; custom rAF scrolling does not.
    el.scrollTo({ left: target, behavior: reduced ? "auto" : "smooth" });
  };

  const chevron = (dir: "left" | "right") => (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  );

  return (
    <div className="relative">
      <div
        ref={railRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto md:gap-6"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            className="w-[36vw] shrink-0 snap-start sm:w-[240px] md:w-[220px]"
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent md:hidden" />

      {canLeft && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-background to-transparent md:block" />
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="absolute left-1.5 top-1/2 z-10 hidden -translate-y-1/2 p-2 text-ivory/75 transition-colors hover:text-ivory md:block"
          >
            {chevron("left")}
          </button>
        </>
      )}
      {canRight && (
        <>
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-20 bg-gradient-to-l from-background to-transparent md:block" />
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="absolute right-1.5 top-1/2 z-10 hidden -translate-y-1/2 p-2 text-ivory/75 transition-colors hover:text-ivory md:block"
          >
            {chevron("right")}
          </button>
        </>
      )}
    </div>
  );
}
