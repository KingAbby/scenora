"use client";

import ResilientImage from "@/components/ResilientImage";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

export interface FeaturedSlide {
  id: number;
  title: string;
  year: string | null;
  overview: string;
  backdrop: string | null;
}

const AUTOPLAY_MS = 6000;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const PAUSE_AUTOPLAY_QUERY = "(pointer: coarse), (max-width: 767px)";

function subscribeToQuery(query: string, onChange: () => void) {
  const mediaQuery = window.matchMedia(query);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function subscribeToReducedMotion(onChange: () => void) {
  return subscribeToQuery(REDUCED_MOTION_QUERY, onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    () => false,
  );
}

function subscribeToPauseAutoplay(onChange: () => void) {
  return subscribeToQuery(PAUSE_AUTOPLAY_QUERY, onChange);
}

function getPauseAutoplay() {
  return window.matchMedia(PAUSE_AUTOPLAY_QUERY).matches;
}

function usePauseAutoplay() {
  return useSyncExternalStore(
    subscribeToPauseAutoplay,
    getPauseAutoplay,
    () => false,
  );
}

export default function FeaturedCarousel({
  slides,
}: {
  slides: FeaturedSlide[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const pauseAutoplay = usePauseAutoplay();
  const count = slides.length;
  const activeIndex = count ? index % count : 0;

  const go = useCallback(
    (i: number) => {
      if (count < 2) return;
      setIndex(((i % count) + count) % count);
    },
    [count],
  );

  // Autoplay pauses on pointer/focus and while reduced motion is requested.
  useEffect(() => {
    if (paused || prefersReducedMotion || pauseAutoplay || count < 2) return;
    const t = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, prefersReducedMotion, pauseAutoplay, count]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(activeIndex + 1);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 48) go(activeIndex + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured films"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative h-[440px] overflow-hidden rounded-[12px] outline-none sm:h-[480px] md:h-[520px]"
      >
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            aria-hidden={i !== activeIndex}
            aria-label={`Slide ${i + 1} of ${count}: ${slide.title}`}
            aria-roledescription="slide"
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === activeIndex
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            {slide.backdrop ? (
              <ResilientImage
                src={slide.backdrop}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover ${i === activeIndex ? "kenburns" : ""}`}
                fallback={<div className="absolute inset-0 bg-surface" />}
              />
            ) : (
              <div className="h-full w-full bg-surface" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-background/10" />

            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.25em] text-antique-brass">
                <span className="h-px w-6 bg-antique-brass" aria-hidden />
                Featured
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-[-0.02em] text-ivory md:text-5xl">
                {slide.title}
              </h2>
              {slide.year && (
                <p className="mt-1 text-sm font-medium text-muted">
                  {slide.year}
                </p>
              )}
              <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-ivory/80 md:line-clamp-3">
                {slide.overview}
              </p>
              <div className="mt-5">
                <Link
                  href={`/movie/${slide.id}`}
                  tabIndex={i === activeIndex ? 0 : -1}
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:border-ivory"
                >
                  View details
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        ))}

        {activeIndex > 0 && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background/50 to-transparent" />
            <button
              type="button"
              onClick={() => go(activeIndex - 1)}
              aria-label="Previous featured film"
              className="absolute left-1.5 top-1/2 z-10 -translate-y-1/2 p-2 text-ivory/75 transition-colors hover:text-ivory active:scale-95"
            >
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
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          </>
        )}
        {activeIndex < count - 1 && (
          <>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background/50 to-transparent" />
            <button
              type="button"
              onClick={() => go(activeIndex + 1)}
              aria-label="Next featured film"
              className="absolute right-1.5 top-1/2 z-10 -translate-y-1/2 p-2 text-ivory/75 transition-colors hover:text-ivory active:scale-95"
            >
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
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === activeIndex ? "true" : undefined}
            className="flex h-11 w-11 items-center justify-center rounded-full"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? "w-6 bg-ivory" : "w-1.5 bg-divider hover:bg-muted"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
