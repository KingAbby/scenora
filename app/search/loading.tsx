// Skeleton saat halaman search dimuat (server render).
export default function Loading() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
      <div className="h-9 w-32 animate-pulse rounded bg-surface" />
      <div className="mt-6 h-12 max-w-xl animate-pulse rounded-[10px] bg-surface" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[2/3] animate-pulse rounded-[6px] bg-surface"
          />
        ))}
      </div>
    </div>
  );
}
