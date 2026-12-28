"use client";

import Image, { StaticImageData } from "next/image";
import { motion } from "motion/react";
import { FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa6";

type ProjectCardProps = {
  image: string | StaticImageData;
  projectName: string;
  category: string;
  projectText: string;
  liveLink: string;
  githubLink: string;
  alt: string;
};

export default function ProjectCard({
  image,
  alt,
  projectName,
  category,
  liveLink,
  githubLink,
  projectText,
}: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.93, y: 28 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative w-full overflow-hidden bg-slate-100 shadow-xs">
        <Image
          src={image}
          alt={alt}
          className="h-64 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-slate-900/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <FaGithub className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2f8f1c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#267616] transition-colors"
          >
            <FiExternalLink className="h-3.5 w-3.5" />
            Live
          </a>
        </div>
      </div>

      <h3 className="mt-4 text-base font-normal text-slate-800">
        {projectName}
      </h3>
      <p className="mt-1 text-[11px] font-medium tracking-[0.16em] uppercase text-slate-400">
        {category}
      </p>
      <p className="mt-2 max-w-xs text-xs leading-5 text-slate-500">
        {projectText}
      </p>

      <div className="mt-3 flex items-center gap-4 md:hidden">
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-slate-600 underline"
        >
          GitHub
        </a>
        <a
          href={liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-[#2f8f1c] underline"
        >
          Live Demo
        </a>
      </div>
    </motion.article>
  );
}
