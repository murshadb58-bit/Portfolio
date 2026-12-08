"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Terminal, X } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import { ResumeButton } from "./ResumeButton";

interface NavbarProps {
  resumeHref: string | null;
  isExternalResume: boolean;
  onRequestResume: () => void;
}

export function Navbar({
  resumeHref,
  isExternalResume,
  onRequestResume,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/8 bg-[#07080a]/82 backdrop-blur-xl"
          : "border-b border-transparent bg-[#07080a]/45 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo / Name */}
        <a
          href="#home"
          onClick={() => handleLinkClick("home")}
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#b8ff2c]/35 bg-[#b8ff2c]/12 text-[#b8ff2c] transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-[#f4f6f8]">
              {profile.brandLabel}
              <span className="text-[#b8ff2c]">.</span>
            </span>
            <span className="hidden font-mono text-[10px] tracking-wider text-[#a1a8b3] uppercase sm:block">
              Full Stack Dev
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#f4f6f8]"
                    : "text-[#a1a8b3] hover:text-[#f4f6f8]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-white/10 bg-white/[0.06]"
                  />
                )}
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-3.5 bottom-1 left-3.5 h-[2px] rounded-full bg-[#b8ff2c]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <ResumeButton
              resumeHref={resumeHref}
              isExternal={isExternalResume}
              label="Download CV"
              fallbackLabel="Request CV"
              variant="nav"
              onRequestResume={onRequestResume}
            />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#f4f6f8] transition-colors hover:border-[#b8ff2c]/40 hover:text-[#b8ff2c] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/8 bg-[#0b0d11]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-[#b8ff2c]/30 bg-[#b8ff2c]/10 text-[#b8ff2c]"
                        : "text-[#d1d5db] hover:bg-white/[0.04] hover:text-[#f4f6f8]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#b8ff2c]" />
                    )}
                  </a>
                );
              })}
              <div className="mt-3 border-t border-white/8 pt-3">
                <ResumeButton
                  resumeHref={resumeHref}
                  isExternal={isExternalResume}
                  label="Download CV"
                  fallbackLabel="Request CV"
                  variant="primary"
                  onRequestResume={() => {
                    setMobileOpen(false);
                    onRequestResume();
                  }}
                  className="w-full"
                />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
