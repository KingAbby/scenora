"use client";

import { useState } from "react";

export default function TrailerButton({
  videoKey,
  title,
}: {
  videoKey: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {open ? (
        <div className="aspect-video w-full overflow-hidden rounded-[10px] bg-surface">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1`}
            title={`${title} — trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-dusty-rose px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
        >
          Watch trailer
        </button>
      )}
    </div>
  );
}
