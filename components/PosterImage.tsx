"use client";

import Image from "next/image";
import { useState } from "react";

// Poster dengan fallback branded SCENORA: bila tidak ada path ATAU gambar
// gagal dimuat, tampilkan monogram + judul, bukan lubang kosong.
export default function PosterImage({
  src,
  alt,
  title,
  sizes,
  priority,
  imgClassName,
}: {
  src: string | null;
  alt: string;
  title: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 bg-surface p-4 text-center">
        <span
          aria-hidden
          className="h-px w-8 bg-antique-brass/70"
        />
        <span className="line-clamp-3 font-serif text-2xl leading-tight text-ivory/90">
          {title}
        </span>
        <span
          aria-hidden
          className="font-serif text-[11px] uppercase tracking-[0.3em] text-muted"
        >
          scenora
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setErrored(true)}
      className={`object-cover ${imgClassName ?? ""}`}
    />
  );
}
