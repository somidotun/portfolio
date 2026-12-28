"use client";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function Navbar() {
  return (
    <header className="relative md:absolute md:top-0 md:left-0 md:right-0 z-50 w-full bg-white md:bg-transparent border-b border-slate-200 md:border-b-0">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="hidden md:block">
          <DesktopNav />
        </div>
        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
