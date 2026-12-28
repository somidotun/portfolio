"use client";

import { FiCalendar } from "react-icons/fi";
import ScrollReveal from "@/components/layout/ScrollReveal";

const EDUCATION = [
  {
    period: "GRADUATED • SECOND CLASS UPPER (2:1)",
    title: "B.Eng. Industrial & Production Engineering",
    description:
      "Applied systems thinking, process optimization, and analytical problem-solving to software engineering and product delivery.",
    org: "Federal University of Technology Akure (FUTA)",
  },
  {
    period: "4+ YEARS • CONTINUOUS LEARNING",
    title: "Modern Frontend & Fullstack Engineering",
    description:
      "Progressed from HTML, CSS, and JavaScript fundamentals to React, Next.js, TypeScript, state management, and backend APIs.",
    org: "Self-Directed & Production Projects",
  },
];

const EXPERIENCE = [
  {
    period: "PRESENT • 4+ YEARS",
    title: "Frontend Developer",
    description:
      "Built responsive, scalable web apps with React, Next.js, and TypeScript. Reduced bundle sizes by up to 30% and shipped animated UIs with Motion and GSAP.",
    org: "Remote & Independent Projects",
  },
  {
    period: "IN VIEW • FULLSTACK PROGRESSION",
    title: "Backend & API Integration",
    description:
      "Developing REST APIs, database schemas, and authentication flows using Node.js, Express, MongoDB, Supabase, Firebase, and Clerk.",
    org: "Fullstack Development Track",
  },
];

export default function Resume() {
  return (
    <section id="experience" className="bg-[#f8f9fa] py-20 md:py-24 overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <ScrollReveal direction="up" className="mb-14 text-center">
          <div className="mx-auto mb-3 h-0.5 w-10 bg-[#61c728]" />
          <h2 className="text-3xl font-light text-slate-800">
            My <span className="font-bold text-slate-900">Resume</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h3 className="mb-6 text-xl font-normal text-slate-800">
              Education
            </h3>
            <div className="flex flex-col gap-6">
              {EDUCATION.map((item, idx) => (
                <ScrollReveal
                  key={item.title}
                  direction="left"
                  delay={idx * 0.08}
                  className="bg-white p-7 border border-slate-100 shadow-xs"
                >
                  <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider uppercase text-slate-400">
                    <FiCalendar className="h-3 w-3" />
                    {item.period}
                  </p>
                  <h4 className="mt-2.5 text-lg font-normal text-slate-800">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                  <p className="mt-4 text-sm text-slate-400">{item.org}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-xl font-normal text-slate-800">
              Experience
            </h3>
            <div className="flex flex-col gap-6">
              {EXPERIENCE.map((item, idx) => (
                <ScrollReveal
                  key={item.title}
                  direction="right"
                  delay={idx * 0.08}
                  className="bg-white p-7 border border-slate-100 shadow-xs"
                >
                  <p className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider uppercase text-slate-400">
                    <FiCalendar className="h-3 w-3" />
                    {item.period}
                  </p>
                  <h4 className="mt-2.5 text-lg font-normal text-slate-800">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                  <p className="mt-4 text-sm text-slate-400">{item.org}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
