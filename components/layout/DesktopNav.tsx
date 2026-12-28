"use client";

import Link from "next/link";

export const NAV_LINKS = [
  { id: 1, name: "Home", link: "#home", active: true },
  { id: 2, name: "About", link: "#about" },
  { id: 3, name: "Services", link: "#services" },
  { id: 4, name: "Portfolio", link: "#projects" },
  { id: 5, name: "Resume", link: "#experience" },
  { id: 6, name: "Contact", link: "#contact" },
];

export default function DesktopNav() {
  return (
    <nav className="flex h-24 items-center justify-between">
      <Link
        href="/"
        className="border border-white/85 px-4 py-1.5 text-xs font-medium tracking-[0.25em] uppercase text-white hover:bg-white hover:text-slate-900 transition-colors"
      >
        SOMIDOTUN
      </Link>

      <div className="flex items-center gap-7">
        {NAV_LINKS.map((nav) => (
          <Link
            key={nav.id}
            href={nav.link}
            className={`text-xs font-medium tracking-[0.16em] uppercase transition-colors pb-1.5 ${
              nav.active
                ? "text-white border-b-2 border-[#61c728]"
                : "text-white/80 hover:text-white border-b-2 border-transparent hover:border-[#61c728]"
            }`}
          >
            {nav.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
