import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col items-start px-6 py-24 md:py-32">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-muted">
        404
      </p>
      <h1 className="mt-4 font-serif text-[30px] text-ivory md:text-[40px]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
        The film you&apos;re looking for may have moved — or never made it to
        the screen.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
      >
        Back home
      </Link>
    </section>
  );
}
