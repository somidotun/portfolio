"use client";

import Link from "next/link";
import { useMenuStore } from "@/store/useMenuStore";
import { NAV_LINKS } from "./DesktopNav";

export default function MobileNavList() {
  const { setToggled } = useMenuStore();

  return (
    <div className="border-t border-slate-100 bg-white py-3 pb-5 flex flex-col">
      {NAV_LINKS.map((nav) => (
        <Link
          key={nav.id}
          href={nav.link}
          onClick={() => setToggled(false)}
          className="px-2 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-slate-600 hover:text-[#2f8f1c] transition-colors"
        >
          {nav.name}
        </Link>
      ))}
    </div>
  );
}
