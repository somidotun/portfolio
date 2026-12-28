"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { FiChevronDown } from "react-icons/fi";
import heroImage from "@/assets/images/herro.jpg";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[540px] md:min-h-[640px] w-full items-center justify-center overflow-hidden bg-slate-900"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 scale-110 will-change-transform"
      >
        <Image
          src={heroImage}
          alt="Oluwasomidotun workspace"
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

      <div aria-hidden="true" className="absolute inset-0 bg-slate-900/60" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-5 pt-8 md:pt-16 text-center will-change-transform"
      >
        <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl">
          Howdy, I&apos;m <span className="font-bold">Somidotun</span>
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
          A Frontend &amp; Fullstack Developer who turns complex ideas into
          responsive, high-performance web applications with React, Next.js, and
          TypeScript.
        </p>

        <Link
          href="#about"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[#2f8f1c] px-8 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-white shadow-md hover:bg-[#267616] transition-colors"
        >
          More On Me
        </Link>
      </motion.div>

      {/* Subtle Scroll Down Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70 hover:text-white transition-colors"
      >
        <FiChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
