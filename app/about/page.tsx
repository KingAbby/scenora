import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — SCENORA" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-8">
      <h1 className="font-serif text-[30px] leading-tight text-ivory md:text-[40px]">
        About
      </h1>

      <div className="mt-8 max-w-prose space-y-6 text-base leading-relaxed text-ivory/80">
        <p>
          Scenora is a quiet place for cinema — film discovery built around
          moods instead of feeds. No infinite scroll, no algorithm pushing the
          same blockbusters. Just films worth an evening, arranged by how they
          make you feel.
        </p>
        <p>
          The name comes from <em>scene</em> and <em>aura</em>: the moment a
          film takes hold, and the feeling it leaves behind.
        </p>
      </div>

      <section className="mt-16 border-t border-divider pt-8">
        <h2 className="font-serif text-2xl text-ivory">Attribution</h2>
        <div className="mt-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG resmi TMDB, tidak dioptimasi next/image */}
              <img
                src="/tmdb-logo.svg"
                alt="The Movie Database (TMDB)"
                className="h-5 w-auto"
              />
            </a>
            <p className="max-w-prose text-sm text-muted">
              This product uses the TMDB API but is not endorsed or certified
              by TMDB.
            </p>
          </div>
          <p className="text-sm text-muted">
            Where to watch data provided by{" "}
            <a
              href="https://www.justwatch.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory underline decoration-antique-brass underline-offset-4 transition-colors hover:text-muted"
            >
              JustWatch
            </a>
            .
          </p>
        </div>
      </section>
    </section>
  );
}
