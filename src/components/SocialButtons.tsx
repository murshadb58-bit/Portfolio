"use client";

import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface SocialButtonsProps {
  onUnconfiguredClick?: (platform: "GitHub" | "LinkedIn") => void;
  compact?: boolean;
}

export function SocialButtons({
  compact = false,
}: SocialButtonsProps) {
  const items = [
    { name: "GitHub" as const, href: profile.social.github, icon: GitHubIcon },
    { name: "LinkedIn" as const, href: profile.social.linkedin, icon: LinkedInIcon },
  ].filter(
    (
      item
    ): item is {
      name: "GitHub" | "LinkedIn";
      href: string;
      icon: typeof GitHubIcon;
    } => Boolean(item.href)
  );

  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Zakaullah's ${item.name} profile`}
            className={`group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] text-sm font-medium text-[#d1d5db] transition-all hover:border-[#b8ff2c]/45 hover:bg-[#b8ff2c]/10 hover:text-[#f4f6f8] ${
              compact ? "px-3 py-2 text-xs" : "px-4 py-2.5"
            }`}
          >
            <Icon className="h-4 w-4 text-[#a1a8b3] transition-colors group-hover:text-[#b8ff2c]" />
            <span>{item.name}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        );
      })}
    </div>
  );
}
