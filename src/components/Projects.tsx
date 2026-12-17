"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FlaskConical,
  Images,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { projectsData, type ProjectItem } from "@/data/projects";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="relative border-t border-white/6 bg-[#090b0e] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected full-stack and experimental work."
          description="Real applications and technical explorations spanning enterprise operations, ecommerce workflows, and computer vision."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-[#b8ff2c]/35"
            >
              {/* Screenshot / Preview Header */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.title} visuals and details`}
                className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-white/8 bg-[#07080a] text-left"
              >
                <Image
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0f13]/85 via-transparent to-transparent" />

                {/* Top Status Pill */}
                <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${
                      project.isExperimental
                        ? "border border-amber-400/40 bg-black/70 text-amber-300"
                        : "border border-[#b8ff2c]/40 bg-black/70 text-[#b8ff2c]"
                    }`}
                  >
                    {project.isExperimental && (
                      <FlaskConical className="h-3 w-3" aria-hidden="true" />
                    )}
                    {project.status}
                  </span>
                </div>

                {project.gallery && project.gallery.length > 1 ? (
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-[#f4f6f8] backdrop-blur-md">
                    <Images className="h-3 w-3 text-[#b8ff2c]" aria-hidden="true" />
                    {project.gallery.length} Screens
                  </span>
                ) : (
                  project.isScreenshotPlaceholder && (
                    <span className="absolute right-3 bottom-3 rounded-md border border-white/12 bg-black/70 px-2 py-0.5 font-mono text-[10px] text-[#a1a8b3] backdrop-blur-md">
                      System Preview
                    </span>
                  )
                )}
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] tracking-wider text-[#b8ff2c] uppercase">
                  {project.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[#f4f6f8]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a1a8b3]">
                  {project.description}
                </p>

                {/* Key Features Preview (top 3 + count) */}
                <div className="mt-5 space-y-2 border-t border-white/8 pt-4">
                  <div className="font-mono text-[11px] tracking-wider text-[#717884] uppercase">
                    Key Features
                  </div>
                  <ul className="space-y-1.5">
                    {project.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-[#d1d5db]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b8ff2c]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {project.features.length > 3 && (
                    <p className="font-mono text-[11px] text-[#717884]">
                      +{project.features.length - 3} more capabilities
                    </p>
                  )}
                </div>

                {/* Tech Stack Badges */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#d1d5db]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#b8ff2c]/35 bg-[#b8ff2c]/10 px-4 py-2.5 text-xs font-semibold text-[#b8ff2c] transition-all hover:bg-[#b8ff2c] hover:text-[#07080a]"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live demo for ${project.title}`}
                      className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[#d1d5db] transition-colors hover:border-[#b8ff2c]/40 hover:text-[#b8ff2c]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View GitHub repository for ${project.title}`}
                      className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[#d1d5db] transition-colors hover:border-[#b8ff2c]/40 hover:text-[#b8ff2c]"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
