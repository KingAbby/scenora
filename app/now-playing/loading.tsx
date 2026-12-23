export default function Loading() {
  return (
    <section
      aria-label="Recently released films loading"
      className="mx-auto max-w-[1200px] px-6 py-12 md:py-16"
    >
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[2/3] animate-pulse rounded-[6px] bg-surface" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface" />
          </div>
        ))}
      </div>
    </section>
  );
}
