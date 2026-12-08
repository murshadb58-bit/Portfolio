"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Info,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0d0f13] shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/8 bg-[#0d0f13]/95 px-6 py-5 backdrop-blur-md">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      project.isExperimental
                        ? "border border-amber-400/35 bg-amber-400/10 text-amber-300"
                        : "border border-[#b8ff2c]/35 bg-[#b8ff2c]/12 text-[#b8ff2c]"
                    }`}
                  >
                    {project.isExperimental && (
                      <FlaskConical className="h-3 w-3" aria-hidden="true" />
                    )}
                    {project.status}
                  </span>
                  {project.isScreenshotPlaceholder && (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[#a1a8b3]">
                      Architecture Preview
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-xl font-bold text-[#f4f6f8] sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#a1a8b3]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#a1a8b3] transition-colors hover:border-white/25 hover:text-[#f4f6f8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6">
              {/* Preview Visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#07080a]">
                <Image
                  src={project.screenshot}
                  alt={project.screenshotAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>

              {/* Description */}
              <div>
                <h4 className="font-mono text-xs tracking-wider text-[#717884] uppercase">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#e5e7eb] sm:text-base">
                  {project.description}
                </p>
              </div>

              {/* Honest Scope Notice */}
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-[#a1a8b3] sm:text-sm">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#b8ff2c]"
                  aria-hidden="true"
                />
                <span>{project.honestNote}</span>
              </div>

              {/* Features */}
              <div>
                <h4 className="font-mono text-xs tracking-wider text-[#717884] uppercase">
                  Implemented Features
                </h4>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-sm text-[#e5e7eb]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#b8ff2c]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-mono text-xs tracking-wider text-[#717884] uppercase">
                  Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#b8ff2c]/25 bg-[#b8ff2c]/10 px-3 py-1 font-mono text-xs font-medium text-[#b8ff2c]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
                {project.liveUrl || project.githubUrl ? (
                  <div className="flex flex-wrap gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#b8ff2c] px-4 py-2.5 text-sm font-semibold text-[#07080a] transition-colors hover:bg-[#c9ff5c]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#f4f6f8] transition-colors hover:border-white/25"
                      >
                        <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <span className="font-mono text-xs text-[#717884]">
                    External demo / repository links can be configured in{" "}
                    <code className="text-[#a1a8b3]">src/data/projects.ts</code>
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto cursor-pointer rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-[#f4f6f8] transition-colors hover:bg-white/[0.08]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
