"use client";

import type { ReactNode, MouseEvent } from "react";

let cancelCurrentScroll: (() => void) | null = null;

function isScrollKey(key: string) {
  return ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(key);
}

export default function SmoothAnchor({
  href,
  children,
  className,
}: {
  href: `#${string}`;
  children: ReactNode;
  className?: string;
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", href);

    const scrollMargin =
      Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    const top =
      target.getBoundingClientRect().top + window.scrollY - scrollMargin;

    cancelCurrentScroll?.();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top, behavior: "instant" });
      return;
    }

    const start = window.scrollY;
    const distance = top - start;
    if (Math.abs(distance) < 1) return;

    const duration = 650;
    const startedAt = performance.now();
    let frame = 0;
    let cancelled = false;

    const cleanup = () => {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", onKeyDown);
      if (cancelCurrentScroll === cancel) cancelCurrentScroll = null;
    };
    const cancel = () => {
      if (cancelled) return;
      cancelled = true;
      cancelAnimationFrame(frame);
      cleanup();
    };
    const onKeyDown = (keyEvent: KeyboardEvent) => {
      if (isScrollKey(keyEvent.key)) cancel();
    };
    const step = (now: number) => {
      if (cancelled) return;
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo({
        top: start + distance * eased,
        behavior: "instant",
      });
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        cancelled = true;
        cleanup();
      }
    };

    cancelCurrentScroll = cancel;
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("pointerdown", cancel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    frame = requestAnimationFrame(step);
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
