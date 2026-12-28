"use client";

import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/images/Dotun.jpg";
import ScrollReveal from "@/components/layout/ScrollReveal";

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-24 overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <ScrollReveal
            direction="left"
            className="md:col-span-6 overflow-hidden bg-slate-100"
          >
            <Image
              className="h-[420px] md:h-[480px] w-full object-cover"
              src={portrait}
              alt="Oluwasomidotun John Ayo-oluwole"
            />
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.08}
            className="md:col-span-6 md:pl-4"
          >
            <div className="mb-3 h-0.5 w-10 bg-[#61c728]" />
            <h2 className="text-3xl font-light text-slate-800">
              About <span className="font-bold text-slate-900">Me</span>
            </h2>

            <div className="mt-6 flex flex-col gap-4 text-sm leading-7 text-slate-500">
              <p>
                My name is{" "}
                <span className="font-medium text-slate-700">
                  Ayo-oluwole Oluwasomidotun John
                </span>
                , a graduate of Industrial and Production Engineering from the
                Federal University of Technology Akure (Second Class Upper). My
                frontend development journey began four years ago with HTML and
                CSS before advancing into modern JavaScript.
              </p>
              <p>
                Today, I build responsive, engaging, and scalable web
                applications using React, Next.js, and TypeScript—translating
                design mockups into clean components, managing state with
                Zustand, validating forms with React Hook Form &amp; Zod, and
                crafting smooth animations with Motion and GSAP.
              </p>
              <p>
                I have a proven track record of improving performance, including
                reducing bundle sizes by up to 30%, and collaborating in remote
                workflows with Git and CI/CD practices.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[#2f8f1c] px-7 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#267616] transition-colors"
              >
                Hire Me
              </Link>
              <a
                href="/Ayo-oluwole-Oluwasomidotun-john.pdf"
                download="Ayo-oluwole-Oluwasomidotun-john-software CV"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#6c757d] px-7 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white hover:bg-[#5a6268] transition-colors"
              >
                See Resume
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
