"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { FiMenu, FiX } from "react-icons/fi";
import { useMenuStore } from "@/store/useMenuStore";
import MobileNavList from "./MobileNavList";

export default function MobileNav() {
  const { isToggled, toggle } = useMenuStore();

  return (
    <div>
      <nav className="relative flex h-16 items-center justify-between bg-white">
        <button
          type="button"
          onClick={toggle}
          aria-label={isToggled ? "Close menu" : "Open menu"}
          className="flex h-9 w-9 items-center justify-center text-slate-700 hover:text-slate-900 cursor-pointer"
        >
          {isToggled ? (
            <FiX className="h-5 w-5" />
          ) : (
            <FiMenu className="h-5 w-5" />
          )}
        </button>

        <Link
          href="/"
          className="border border-slate-800 px-3.5 py-1 text-xs font-medium tracking-[0.22em] uppercase text-slate-900"
        >
          SOMIDOTUN
        </Link>
      </nav>

      <AnimatePresence>
        {isToggled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <MobileNavList />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
