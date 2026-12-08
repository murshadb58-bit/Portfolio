"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, MapPin, TrendingUp } from "lucide-react";
import { experienceData } from "@/data/experience";
import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-white/6 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Engineering Experience"
          description="Hands-on full-stack software development contributing across modern frontend interfaces, API integrations, and database workflows."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Timeline Column */}
          <div className="lg:col-span-8">
            <div className="relative pl-7 sm:pl-9">
              {/* Vertical Timeline Rail */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[11px] w-[2px] bg-gradient-to-b from-[#b8ff2c] via-[#b8ff2c]/35 to-white/10"
              />

              {experienceData.map((entry) => (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="glass-card relative rounded-2xl p-6 sm:p-8"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#b8ff2c] bg-[#07080a] sm:-left-[33px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#b8ff2c]" />
                  </span>

                  {/* Header */}
                  <div className="flex flex-col gap-3 border-b border-white/8 pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#b8ff2c]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{entry.company}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#f4f6f8]">
                        {entry.position}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#b8ff2c]/35 bg-[#b8ff2c]/12 px-3 py-1 font-mono text-xs font-medium text-[#b8ff2c]">
                        {entry.statusLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-[#a1a8b3]">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {entry.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#a1a8b3] sm:text-base">
                    {entry.summary}
                  </p>

                  {/* Responsibilities */}
                  <div className="mt-6">
                    <h4 className="font-mono text-xs tracking-wider text-[#717884] uppercase">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3.5 grid gap-3 sm:grid-cols-2">
                      {entry.responsibilities.map((task, idx) => (
                        <motion.li
                          key={task}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          className="flex items-start gap-2.5 rounded-xl border border-white/6 bg-white/[0.02] p-3 text-sm text-[#e5e7eb]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#b8ff2c]"
                            aria-hidden="true"
                          />
                          <span>{task}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/8 pt-5">
                    {entry.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#d1d5db]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Right Context Column: Practical Trajectory */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="flex flex-col gap-4 lg:col-span-4"
          >
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#b8ff2c]/30 bg-[#b8ff2c]/10 text-[#b8ff2c]">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#f4f6f8]">
                Engineering Growth
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a8b3]">
                With approximately {profile.experienceYears} of practical
                development experience, my focus is mastering end-to-end web
                architecture on my path toward{" "}
                <span className="font-medium text-[#f4f6f8]">
                  {profile.careerGoal}
                </span>
                .
              </p>

              <div className="mt-5 space-y-2.5 border-t border-white/8 pt-4 font-mono text-xs">
                <div className="flex items-center justify-between text-[#a1a8b3]">
                  <span>Current Company</span>
                  <span className="text-[#f4f6f8]">{profile.currentCompany}</span>
                </div>
                <div className="flex items-center justify-between text-[#a1a8b3]">
                  <span>Practical Exp.</span>
                  <span className="text-[#b8ff2c]">{profile.experienceYears}</span>
                </div>
                <div className="flex items-center justify-between text-[#a1a8b3]">
                  <span>Target Role</span>
                  <span className="text-[#f4f6f8]">{profile.careerGoal}</span>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
