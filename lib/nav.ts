export interface NavLink {
  href: string;
  label: string;
  match: string[];
}

export const NAV_LINKS: NavLink[] = [
  { href: "/#moods", label: "Discover", match: ["/", "/mood"] },
  { href: "/genres", label: "Genres", match: ["/genres"] },
  { href: "/search", label: "Search", match: ["/search"] },
  { href: "/about", label: "About", match: ["/about"] },
];
