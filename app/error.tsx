"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Tampilkan di console saat development; tidak dikirim ke layanan eksternal.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex max-w-[1200px] flex-col items-start px-6 py-24 md:py-32">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-muted">
        Error
      </p>
      <h1 className="mt-4 font-serif text-[30px] text-ivory md:text-[40px]">
        Something went wrong.
      </h1>
      <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
        We couldn&apos;t load that right now. The film data service may be
        having a moment — try again in a bit.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
      >
        Try again
      </button>
    </section>
  );
}
