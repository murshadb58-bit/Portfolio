"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Layers,
  Mail,
  MapPin,
  Server,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";
import { ResumeButton } from "./ResumeButton";
import { SocialButtons } from "./SocialButtons";

interface HeroProps {
  resumeHref: string | null;
  isExternalResume: boolean;
  onRequestResume: () => void;
  onUnconfiguredSocial: (platform: "GitHub" | "LinkedIn") => void;
}

type ConsoleTab = "profile" | "architecture" | "workflow";

const architectureLayers = [
  {
    layer: "01 / Client UI",
    title: "React.js · Next.js · TypeScript",
    detail: "Responsive interfaces, App Router, Tailwind CSS, reusable components",
    icon: Code2,
  },
  {
    layer: "02 / API & Realtime",
    title: "Node.js · Express.js · REST",
    detail: "Structured endpoints, role-based workflows, Socket.IO events",
    icon: Server,
  },
  {
    layer: "03 / Data Persistence",
    title: "PostgreSQL · MySQL · MongoDB",
    detail: "Prisma ORM schemas, Supabase auth/storage, query optimization",
    icon: Database,
  },
];

export function Hero({
  resumeHref,
  isExternalResume,
  onRequestResume,
  onUnconfiguredSocial,
}: HeroProps) {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("profile");
  const [selectedLayer, setSelectedLayer] = useState<number>(0);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/6 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle Background Grid & Ambient Radial Glow */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.32, 0.48, 0.32], scale: [1, 1.04, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(184,255,44,0.12)_0%,rgba(7,8,10,0)_68%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction & CTAs */}
          <div className="lg:col-span-7">
            {/* Availability Badge (rendered only when explicitly configured) */}
            {profile.availability.enabled && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#b8ff2c]/30 bg-[#b8ff2c]/10 px-3.5 py-1.5 text-xs font-medium text-[#b8ff2c]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b8ff2c] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b8ff2c]" />
                </span>
                {profile.availability.label}
              </motion.div>
            )}

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider text-[#a1a8b3] uppercase"
            >
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[#b8ff2c]">
                {profile.title}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#a1a8b3]">
                <MapPin className="h-3.5 w-3.5 text-[#b8ff2c]" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="hidden text-white/25 sm:inline">•</span>
              <span className="text-[#a1a8b3]">
                {profile.experienceYears} experience
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-[#f4f6f8] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              Hi, I&apos;m{" "}
              <span className="relative inline-block text-[#b8ff2c]">
                {profile.name}
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-1 left-0 h-[3px] rounded-full bg-[#b8ff2c]/50"
                />
              </span>
              .{" "}
              <span className="block pt-2 text-[#e5e7eb]">
                {profile.headline}
              </span>
            </motion.h1>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#a1a8b3] sm:text-lg"
            >
              {profile.summary}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#b8ff2c] px-6 py-3.5 text-sm font-semibold text-[#07080a] transition-all hover:bg-[#c9ff5c]"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#f4f6f8] transition-all hover:border-[#b8ff2c]/45 hover:bg-white/[0.08]"
              >
                <Mail className="h-4 w-4 text-[#b8ff2c]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <ResumeButton
                resumeHref={resumeHref}
                isExternal={isExternalResume}
                label="Download Resume"
                fallbackLabel="Request Resume"
                variant="outline"
                onRequestResume={onRequestResume}
                className="py-3.5"
              />
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/8 pt-6"
            >
              <span className="font-mono text-xs tracking-wider text-[#717884] uppercase">
                Connect
              </span>
              <SocialButtons onUnconfiguredClick={onUnconfiguredSocial} compact />
            </motion.div>
          </div>

          {/* Right Column: Interactive Developer Architecture Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-2xl shadow-2xl shadow-black/60">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#b8ff2c]/80" />
                </div>
                <span className="font-mono text-[11px] text-[#a1a8b3]">
                  zakaullah-workspace.tsx
                </span>
                <span className="rounded bg-[#b8ff2c]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[#b8ff2c]">
                  TSX
                </span>
              </div>

              {/* Interactive Console Tabs */}
              <div
                role="tablist"
                aria-label="Developer workspace views"
                className="flex border-b border-white/8 bg-[#090b0f] px-2 pt-2"
              >
                {(
                  [
                    { id: "profile", label: "profile.ts", icon: Terminal },
                    { id: "architecture", label: "stack.map", icon: Layers },
                    { id: "workflow", label: "focus.log", icon: Cpu },
                  ] as const
                ).map((tab) => {
                  const TabIcon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex cursor-pointer items-center gap-1.5 rounded-t-lg px-3 py-2 font-mono text-xs transition-colors ${
                        active
                          ? "bg-[#12151b] text-[#b8ff2c]"
                          : "text-[#a1a8b3] hover:text-[#f4f6f8]"
                      }`}
                    >
                      <TabIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                      {active && (
                        <motion.span
                          layoutId="hero-console-tab"
                          className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#b8ff2c]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="min-h-[300px] p-5">
                <AnimatePresence mode="wait">
                  {activeTab === "profile" && (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="font-mono text-xs leading-6 sm:text-[13px]"
                    >
                      <div className="text-[#717884]">
                        {`// Core engineering profile`}
                      </div>
                      <div>
                        <span className="text-[#c084fc]">const</span>{" "}
                        <span className="text-[#f4f6f8]">developer</span>{" "}
                        <span className="text-[#a1a8b3]">=</span>{" "}
                        <span className="text-[#b8ff2c]">{"{"}</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-[#a1a8b3]">name:</span>{" "}
                        <span className="text-[#b8ff2c]">
                          &quot;{profile.fullName}&quot;
                        </span>
                        ,
                      </div>
                      <div className="pl-4">
                        <span className="text-[#a1a8b3]">role:</span>{" "}
                        <span className="text-[#e5e7eb]">
                          &quot;{profile.title}&quot;
                        </span>
                        ,
                      </div>
                      <div className="pl-4">
                        <span className="text-[#a1a8b3]">company:</span>{" "}
                        <span className="text-[#e5e7eb]">
                          &quot;{profile.currentCompany}&quot;
                        </span>
                        ,
                      </div>
                      <div className="pl-4">
                        <span className="text-[#a1a8b3]">experience:</span>{" "}
                        <span className="text-[#e5e7eb]">
                          &quot;{profile.experienceYears}&quot;
                        </span>
                        ,
                      </div>
                      <div className="pl-4">
                        <span className="text-[#a1a8b3]">location:</span>{" "}
                        <span className="text-[#e5e7eb]">
                          &quot;{profile.location}&quot;
                        </span>
                        ,
                      </div>
                      <div className="pl-4">
                        <span className="text-[#a1a8b3]">stack:</span>{" "}
                        <span className="text-[#93c5fd]">
                          [&quot;React&quot;, &quot;Next.js&quot;, &quot;Node.js&quot;, &quot;TS&quot;]
                        </span>
                        ,
                      </div>
                      <div className="pl-4">
                        <span className="text-[#a1a8b3]">goal:</span>{" "}
                        <span className="text-[#b8ff2c]">
                          &quot;{profile.careerGoal}&quot;
                        </span>
                      </div>
                      <div>
                        <span className="text-[#b8ff2c]">{"}"}</span>;
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "architecture" && (
                    <motion.div
                      key="architecture"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <p className="font-mono text-[11px] text-[#a1a8b3]">
                        Select a layer to inspect full-stack coverage:
                      </p>
                      {architectureLayers.map((item, idx) => {
                        const Icon = item.icon;
                        const isSelected = selectedLayer === idx;
                        return (
                          <button
                            key={item.layer}
                            type="button"
                            onClick={() => setSelectedLayer(idx)}
                            className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-all ${
                              isSelected
                                ? "border-[#b8ff2c]/50 bg-[#b8ff2c]/10"
                                : "border-white/8 bg-white/[0.02] hover:border-white/20"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] text-[#b8ff2c]">
                                {item.layer}
                              </span>
                              <Icon
                                className={`h-4 w-4 ${
                                  isSelected ? "text-[#b8ff2c]" : "text-[#a1a8b3]"
                                }`}
                                aria-hidden="true"
                              />
                            </div>
                            <div className="mt-1 text-sm font-semibold text-[#f4f6f8]">
                              {item.title}
                            </div>
                            {isSelected && (
                              <p className="mt-1.5 text-xs leading-relaxed text-[#a1a8b3]">
                                {item.detail}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                  {activeTab === "workflow" && (
                    <motion.div
                      key="workflow"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3 font-mono text-xs"
                    >
                      <div className="rounded-xl border border-white/8 bg-[#090b0f] p-3.5">
                        <span className="text-[#b8ff2c]">$</span>{" "}
                        <span className="text-[#f4f6f8]">
                          daily-engineering --summary
                        </span>
                        <ul className="mt-3 space-y-2 text-[#a1a8b3]">
                          <li className="flex items-start gap-2">
                            <span className="text-[#b8ff2c]">✓</span>
                            <span>
                              Build reusable React &amp; Next.js UI components
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#b8ff2c]">✓</span>
                            <span>
                              Develop &amp; integrate Node.js / Express REST APIs
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#b8ff2c]">✓</span>
                            <span>
                              Connect PostgreSQL, MySQL, MongoDB &amp; Supabase
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-[#b8ff2c]">✓</span>
                            <span>
                              Debug full-stack issues &amp; refine UX performance
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 text-[11px] text-[#a1a8b3]">
                        <span>Target trajectory</span>
                        <span className="font-semibold text-[#b8ff2c]">
                          → {profile.careerGoal}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
