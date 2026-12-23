// Skeleton global: tampil saat navigasi ke halaman yang kontennya streaming
// (detail film, mood, genre). Header/Footer tetap tampil (loading.js tidak
// membungkus layout).
export default function Loading() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
      <div className="h-9 w-48 animate-pulse rounded bg-surface" />
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[2/3] animate-pulse rounded-[6px] bg-surface" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface" />
          </div>
        ))}
      </div>
    </div>
  );
}
