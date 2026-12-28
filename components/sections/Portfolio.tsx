"use client";

import { useState } from "react";
import ScrollReveal from "@/components/layout/ScrollReveal";
import nike from "@/assets/images/project/nikeclone.png";
import agro from "@/assets/images/project/agrofresh.png";
import flyEmirate from "@/assets/images/project/fryEmirate.png";
import manage from "@/assets/images/project/manage.png";
import smdHabitTracker from "@/assets/images/project/smdHabitTracker.jpg";
import nexuswatch from "@/assets/images/project/nexuswatch.jpg";
import zeenote from "@/assets/images/project/zeenote.png";
import ProjectCard from "./ProjectCard";

const PROJECTS = [
  {
    id: "zeenote",
    image: zeenote,
    projectName: "Zeenote",
    category: "Next.js • TypeScript • Query Builder",
    tags: ["Next.js", "React", "TypeScript"],
    projectText:
      "A visual query builder with live SQL, MongoDB, and GraphQL previews, nested AND/OR rule groups, undo/redo history, and export/import.",
    liveLink: "https://zeenote2.netlify.app",
    githubLink: "https://github.com/somidotun/zeenote",
    alt: "Zeenote visual query builder preview",
  },
  {
    id: "nexuswatch",
    image: nexuswatch,
    projectName: "NexusWatch",
    category: "React • TypeScript • Real-Time Charts",
    tags: ["React", "TypeScript"],
    projectText:
      "A real-time system monitoring and observability dashboard tracking CPU, memory, latency, error rate, and network I/O with live charts and dark mode.",
    liveLink: "https://nexuswatch.netlify.app",
    githubLink: "https://github.com/somidotun/nexuswatch",
    alt: "NexusWatch real-time monitoring dashboard preview",
  },
  {
    id: "smd-habit-tracker",
    image: smdHabitTracker,
    projectName: "SMD Habit Tracker",
    category: "Next.js • TypeScript • Tailwind",
    tags: ["Next.js", "React"],
    projectText:
      "A data-first habit formation and progress tracking web app built with Next.js, featuring account authentication and zero-lag routine logging.",
    liveLink: "https://hng-stage-3.netlify.app",
    githubLink: "https://github.com/somidotun/stage-3",
    alt: "SMD Habit Tracker web application preview",
  },
  {
    id: "agrofresh",
    image: agro,
    projectName: "AgroFresh",
    category: "React • TypeScript • Tailwind",
    tags: ["React", "TypeScript"],
    projectText:
      "A farm-fresh marketplace connecting sustainable farms directly to consumers, powered by a dual-payment gateway.",
    liveLink: "https://agro-fresh-website.vercel.app/",
    githubLink: "https://github.com/somidotun/earth-harvest-site",
    alt: "AgroFresh web application preview",
  },
  {
    id: "nike-clone",
    image: nike,
    projectName: "Nike Clone",
    category: "Next.js • Zustand • Motion",
    tags: ["Next.js", "React", "Animation"],
    projectText:
      "Nike-inspired e-commerce demo built with TypeScript, Next.js, Zustand state management, and modern animations.",
    liveLink: "https://nike-clone2-ten.vercel.app/",
    githubLink: "https://github.com/somidotun/nike-clone",
    alt: "Nike Clone web application preview",
  },
  {
    id: "fly-emirate",
    image: flyEmirate,
    projectName: "Fly Emirate Clone",
    category: "React • TypeScript • Motion",
    tags: ["React", "Animation"],
    projectText:
      "An Emirates-inspired flight booking platform with responsive design and interactive booking components.",
    liveLink: "https://fly-emirate-clone.netlify.app/",
    githubLink: "https://github.com/somidotun/fly-emirate-clone",
    alt: "Fly Emirate Clone web application preview",
  },
  {
    id: "smd-manage",
    image: manage,
    projectName: "Smd Manage",
    category: "React • Tailwind • GSAP",
    tags: ["React", "Animation"],
    projectText:
      "Built an animated admin dashboard and landing experience using React, Tailwind CSS, and GSAP.",
    liveLink: "https://smdmanage.netlify.app/",
    githubLink: "https://github.com/somidotun/manage",
    alt: "Smd Manage web application preview",
  },
];

const FILTERS = ["All", "Next.js", "React", "Animation"] as const;

export default function Portfolio() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(activeFilter));

  return (
    <section id="projects" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <ScrollReveal direction="up" className="mb-10 text-center">
          <div className="mx-auto mb-3 h-0.5 w-10 bg-[#61c728]" />
          <h2 className="text-3xl font-light text-slate-800">
            Featured <span className="font-bold text-slate-900">Portfolio</span>
          </h2>
        </ScrollReveal>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-6">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`text-xs tracking-wide transition-colors cursor-pointer ${
                activeFilter === filter
                  ? "font-semibold text-[#2f8f1c]"
                  : "font-normal text-slate-400 hover:text-slate-700"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              projectName={project.projectName}
              category={project.category}
              projectText={project.projectText}
              liveLink={project.liveLink}
              githubLink={project.githubLink}
              alt={project.alt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
