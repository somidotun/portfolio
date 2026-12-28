"use client";

import { motion } from "motion/react";
import ScrollReveal from "@/components/layout/ScrollReveal";

const SKILLS = [
  { name: "React.js & Next.js", level: 95 },
  { name: "TypeScript & JavaScript", level: 92 },
  { name: "Tailwind CSS, HTML5 & CSS3", level: 96 },
  { name: "Zustand, React Hook Form & Zod", level: 90 },
  { name: "Motion & GSAP Animations", level: 88 },
  { name: "Node.js, Express, MongoDB & Supabase", level: 78 },
];

export default function Skills() {
  return (
    <section id="skill" className="bg-white py-16 md:py-20 overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <ScrollReveal direction="left" className="md:col-span-4">
            <div className="mb-3 h-0.5 w-10 bg-[#61c728]" />
            <h2 className="text-3xl font-light text-slate-800">
              My <span className="font-bold text-slate-900">Skills</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal
            direction="right"
            delay={0.08}
            className="flex flex-col gap-7 md:col-span-8"
          >
            {SKILLS.map((skill, idx) => (
              <div key={skill.name} className="relative">
                <p className="mb-2 text-sm font-normal text-slate-600">
                  {skill.name}
                </p>

                <div className="relative h-1 w-full bg-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.7,
                      delay: idx * 0.06,
                      ease: "easeOut",
                    }}
                    className="relative h-full bg-[#61c728]"
                  >
                    <span className="absolute -right-4 top-2.5 rounded-xs bg-[#61c728] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      {skill.level}%
                    </span>
                  </motion.div>
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
