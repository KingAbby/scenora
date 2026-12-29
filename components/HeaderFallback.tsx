import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav";

// Static-shell header; replaced with the interactive header after hydration.
export default function HeaderFallback() {
  return (
    <header className="sticky top-0 z-50 border-b border-divider bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-serif text-2xl tracking-tight text-ivory"
        >
          <Image
            src="/scenora_logo.webp"
            alt=""
            width={36}
            height={36}
            priority
            className="h-9 w-9 shrink-0"
          />
          scenora
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="h-10 w-10 md:hidden" aria-hidden="true" />
      </div>
    </header>
  );
}
