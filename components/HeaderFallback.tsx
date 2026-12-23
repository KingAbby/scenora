import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav";

// Fallback statis untuk static shell: header yang sama tanpa indikator aktif
// dan tanpa menu mobile interaktif. Diganti <Header /> setelah hydration.
export default function HeaderFallback() {
  return (
    <header className="sticky top-0 z-50 border-b border-divider bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link href="/" className="font-serif text-2xl tracking-tight text-ivory">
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
