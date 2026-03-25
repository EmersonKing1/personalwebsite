"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS, HONORS } from "@/lib/constants";

export default function ProjectsSection() {
  const projectsRef = useRef<HTMLDivElement>(null);
  const honorsRef = useRef<HTMLDivElement>(null);
  const projectsInView = useInView(projectsRef, { once: true, margin: "-80px" });
  const honorsInView = useInView(honorsRef, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-20 md:py-28 bg-white">
      {/* Subtle dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: "radial-gradient(circle, black 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <SectionHeading title="Projects & Honors" />

        {/* Projects */}
        <div ref={projectsRef} className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ y: 30, opacity: 0 }}
              animate={projectsInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className="group rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-zinc-300"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-zinc-900">{project.name}</h3>
                <ExternalLink
                  size={16}
                  className="text-zinc-300 transition-all duration-200 group-hover:text-zinc-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Honors */}
        <div ref={honorsRef} className="mt-16">
          <motion.h3
            initial={{ y: 20, opacity: 0 }}
            animate={honorsInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            className="mb-6 text-xl font-semibold text-zinc-900"
          >
            Honors & Activities
          </motion.h3>
          <ul className="space-y-3">
            {HONORS.map((honor, i) => (
              <motion.li
                key={honor}
                initial={{ x: -20, opacity: 0 }}
                animate={honorsInView ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + i * 0.08,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="flex items-start gap-3 text-zinc-600"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-zinc-400" />
                <span className="text-base">{honor}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
