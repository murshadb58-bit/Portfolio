"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Braces,
  Cloud,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  Palette,
  Send,
  Server,
  TerminalSquare,
  Triangle,
  Webhook,
  Wrench,
  Zap,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import {
  skillCategories,
  skillsData,
  type SkillCategory,
  type SkillItem,
} from "@/data/skills";
import { SectionHeading } from "./SectionHeading";

type FilterOption = "All" | SkillCategory;

const categoryMeta: Record<
  SkillCategory,
  { label: string; description: string; icon: typeof Code2 }
> = {
  Frontend: {
    label: "Frontend",
    description: "Responsive UI engineering & modern React/Next.js architecture",
    icon: LayoutGrid,
  },
  Backend: {
    label: "Backend",
    description: "Server-side logic, Express APIs, and service integrations",
    icon: Server,
  },
  Database: {
    label: "Database",
    description: "Relational SQL, NoSQL stores, Prisma ORM, Supabase, and Redis",
    icon: Database,
  },
  Tools: {
    label: "Tools",
    description: "Version control, API verification, editor workflow, and hosting",
    icon: Wrench,
  },
};

function getSkillIcon(iconKey: SkillItem["iconKey"]) {
  switch (iconKey) {
    case "html":
      return FileCode2;
    case "css":
      return Palette;
    case "javascript":
    case "typescript":
      return Braces;
    case "react":
      return Code2;
    case "nextjs":
      return Globe;
    case "tailwind":
      return Layers;
    case "nodejs":
      return Server;
    case "express":
      return TerminalSquare;
    case "api":
      return Webhook;
    case "postgresql":
    case "mysql":
    case "mongodb":
      return Database;
    case "prisma":
      return HardDrive;
    case "supabase":
      return Cloud;
    case "redis":
      return Zap;
    case "git":
      return GitBranch;
    case "github":
      return GitHubIcon;
    case "postman":
      return Send;
    case "vscode":
      return Code2;
    case "vercel":
      return Triangle;
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");

  const visibleCategories: SkillCategory[] =
    selectedCategory === "All" ? skillCategories : [selectedCategory];

  return (
    <section
      id="skills"
      className="relative border-t border-white/6 bg-[#090b0e] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Technologies I work with across the stack."
            description="Practical tools and frameworks used in day-to-day frontend, backend, and database development."
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5 self-start rounded-2xl border border-white/10 bg-[#0d0f13] p-1.5"
          >
            {(["All", ...skillCategories] as FilterOption[]).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "text-[#07080a]"
                      : "text-[#a1a8b3] hover:text-[#f4f6f8]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#b8ff2c]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Skill Categories */}
        <div className="mt-12 space-y-10">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const meta = categoryMeta[category];
              const CategoryIcon = meta.icon;
              const categorySkills = skillsData.filter(
                (item) => item.category === category
              );

              return (
                <motion.div
                  key={category}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-2xl p-6 sm:p-7"
                >
                  <div className="mb-6 flex flex-col gap-2 border-b border-white/8 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#b8ff2c]/30 bg-[#b8ff2c]/10 text-[#b8ff2c]">
                        <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#f4f6f8]">
                          {meta.label}
                        </h3>
                        <p className="text-xs text-[#a1a8b3] sm:text-sm">
                          {meta.description}
                        </p>
                      </div>
                    </div>
                    <span className="self-start rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-[#a1a8b3] sm:self-center">
                      {categorySkills.length} technologies
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {categorySkills.map((skill, idx) => {
                      const SkillIcon = getSkillIcon(skill.iconKey);
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.97 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{ duration: 0.25, delay: idx * 0.03 }}
                          whileHover={{ y: -2 }}
                          className="group flex items-center gap-3.5 rounded-xl border border-white/8 bg-[#12151b]/75 p-3.5 transition-colors hover:border-[#b8ff2c]/40 hover:bg-[#161a22]"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#d1d5db] transition-colors group-hover:border-[#b8ff2c]/35 group-hover:bg-[#b8ff2c]/12 group-hover:text-[#b8ff2c]">
                            <SkillIcon className="h-4.5 w-4.5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-[#f4f6f8]">
                              {skill.name}
                            </div>
                            <div className="truncate font-mono text-[11px] text-[#a1a8b3]">
                              {skill.role}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
