"use client";

import { ArrowUp, Terminal } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import { SocialButtons } from "./SocialButtons";

interface FooterProps {
  currentYear: number;
  onUnconfiguredSocial: (platform: "GitHub" | "LinkedIn") => void;
}

export function Footer({ currentYear, onUnconfiguredSocial }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/8 bg-[#050608] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#b8ff2c]/30 bg-[#b8ff2c]/10 text-[#b8ff2c]">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-[#f4f6f8]">
                {profile.fullName}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#a1a8b3]">
              {profile.title} / {profile.alternateTitle} · {profile.location}
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm text-[#a1a8b3] transition-colors hover:text-[#b8ff2c]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <SocialButtons onUnconfiguredClick={onUnconfiguredSocial} compact />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            <p className="text-xs text-[#717884]">
              &copy; {currentYear} {profile.fullName}. All rights reserved.
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#d1d5db] transition-colors hover:border-[#b8ff2c]/45 hover:text-[#b8ff2c]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
