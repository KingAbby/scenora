"use client";

import { useEffect, useRef, useState } from "react";

export default function TrailerButton({
  videoKey,
  title,
}: {
  videoKey: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Clear the iframe source on close/unmount so playback stops.
  useEffect(() => {
    const iframe = iframeRef.current;
    return () => {
      if (iframe) iframe.src = "about:blank";
    };
  }, [open]);

  return (
    <div>
      {open ? (
        <div>
          <div className="aspect-video w-full overflow-hidden rounded-[10px] bg-surface">
            <iframe
              ref={iframeRef}
              src={`https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1`}
              title={`${title} — trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ivory cursor-pointer"
          >
            Close trailer
            <span aria-hidden>×</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-dusty-rose px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90 cursor-pointer"
        >
          Watch trailer
        </button>
      )}
    </div>
  );
}
