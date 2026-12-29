import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="border-t border-divider">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <span className="inline-flex items-center gap-2.5 font-serif text-3xl text-ivory">
              <Image
                src="/scenora_logo.webp"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 shrink-0"
              />
              scenora
            </span>
            <span aria-hidden className="mt-3 block h-px w-42 bg-antique-brass" />
            <div className="mt-3 text-sm leading-relaxed text-muted">
              <p>
                Stories worth discovering.
              </p>
              <p>
                A quiet place for every kind of
                cinema.
              </p>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-muted transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-divider pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Scenora</p>
          <p>
            Film data &amp; images from{" "}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory underline decoration-antique-brass underline-offset-4 transition-colors hover:text-muted"
            >
              TMDB
            </a>
            {" · "}where to watch by{" "}
            <a
              href="https://www.justwatch.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory underline decoration-antique-brass underline-offset-4 transition-colors hover:text-muted"
            >
              JustWatch
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
