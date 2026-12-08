"use client";

import { motion } from "framer-motion";
import { Compass, Layers, Sparkles, Target } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

const focusIcons = [Layers, Compass, Sparkles];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Practical full-stack engineering grounded in real product work."
          description="Focused on building clean, maintainable web applications across frontend interfaces, backend APIs, and database integrations."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-4">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#b8ff2c] uppercase">
                  Background &amp; Direction
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#f4f6f8]">
                  {profile.fullName}
                </h3>
              </div>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#a1a8b3]">
                {profile.alternateTitle}
              </span>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#a1a8b3] sm:text-base">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#b8ff2c]/20 bg-[#b8ff2c]/[0.06] p-4">
              <Target
                className="mt-0.5 h-5 w-5 shrink-0 text-[#b8ff2c]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#f4f6f8]">
                  Career Goal: {profile.careerGoal}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#a1a8b3] sm:text-sm">
                  Continuously strengthening system design, backend architecture,
                  and frontend engineering rigor through production delivery.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlights Bento Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {profile.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="glass-card group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#b8ff2c]/35"
              >
                <span className="font-mono text-xs tracking-wider text-[#717884] uppercase">
                  {item.label}
                </span>
                <div className="mt-4">
                  <div className="font-display text-xl font-bold text-[#f4f6f8] transition-colors group-hover:text-[#b8ff2c] sm:text-2xl">
                    {item.value}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a1a8b3]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Engineering Pillars */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {profile.engineeringFocus.map((pillar, idx) => {
            const Icon = focusIcons[idx % focusIcons.length];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.08 }}
                className="rounded-2xl border border-white/8 bg-[#0d0f13]/85 p-5 transition-colors hover:border-white/15"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#b8ff2c]/25 bg-[#b8ff2c]/10 text-[#b8ff2c]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-[#f4f6f8]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a1a8b3]">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
