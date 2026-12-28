"use client";

import Link from "next/link";
import {
  FiCode,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiSmartphone,
  FiZap,
} from "react-icons/fi";
import ScrollReveal from "@/components/layout/ScrollReveal";

const SERVICES = [
  {
    title: "Responsive Web Apps",
    description:
      "Layouts built mobile-first and scaled cleanly across desktop and tablet using React, Next.js, and Tailwind CSS.",
    icon: FiSmartphone,
  },
  {
    title: "Performance Optimization",
    description:
      "Code splitting, asset optimization, and clean component architecture—with a track record of cutting bundle sizes by up to 30%.",
    icon: FiZap,
  },
  {
    title: "Interactive UI & Motion",
    description:
      "Translating Figma mockups into pixel-accurate interfaces with fluid transitions powered by Motion and GSAP.",
    icon: FiLayers,
  },
  {
    title: "Type-Safe Architecture",
    description:
      "Maintainable codebases with TypeScript, Zustand state management, and validated forms using React Hook Form and Zod.",
    icon: FiCode,
  },
  {
    title: "Backend & Auth Integration",
    description:
      "Connecting frontends to Node.js, Express, MongoDB, Supabase, Firebase, and Clerk authentication workflows.",
    icon: FiDatabase,
  },
  {
    title: "Remote Git & CI/CD",
    description:
      "Collaborative remote delivery with structured Git branching, pull request reviews, and automated Vercel/Netlify deployments.",
    icon: FiGitBranch,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f8f9fa] py-20 md:py-24 overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <ScrollReveal direction="up" className="mb-14 text-center">
          <div className="mx-auto mb-3 h-0.5 w-10 bg-[#61c728]" />
          <h2 className="text-3xl font-light text-slate-800">
            My <span className="font-bold text-slate-900">Services</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <ScrollReveal
                key={service.title}
                direction="up"
                delay={idx * 0.06}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#61c728] text-slate-900 shadow-xs">
                  <Icon className="h-8 w-8 stroke-[1.75]" />
                </div>

                <h3 className="text-lg font-normal text-slate-800">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500 max-w-xs">
                  {service.description}
                </p>

                <Link
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#2f8f1c] hover:underline"
                >
                  Discuss this service <span aria-hidden="true">&rsaquo;</span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
