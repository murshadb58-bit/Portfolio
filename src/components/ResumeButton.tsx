"use client";

import { Download, FileText } from "lucide-react";

interface ResumeButtonProps {
  resumeHref: string | null;
  isExternal?: boolean;
  label?: string;
  fallbackLabel?: string;
  variant?: "primary" | "outline" | "nav";
  onRequestResume?: () => void;
  className?: string;
}

/**
 * Renders a working download/external link when a resume file or URL exists.
 * When no PDF is available, avoids rendering a broken download link and instead
 * triggers a recruiter-friendly request action that scrolls to Contact.
 */
export function ResumeButton({
  resumeHref,
  isExternal = false,
  label = "Download Resume",
  fallbackLabel = "Request Resume",
  variant = "outline",
  onRequestResume,
  className = "",
}: ResumeButtonProps) {
  const baseStyles =
    variant === "nav"
      ? "inline-flex items-center gap-2 rounded-lg border border-[#b8ff2c]/35 bg-[#b8ff2c]/10 px-3.5 py-2 text-xs font-semibold text-[#b8ff2c] transition-all hover:border-[#b8ff2c] hover:bg-[#b8ff2c] hover:text-[#07080a]"
      : variant === "primary"
        ? "inline-flex items-center justify-center gap-2 rounded-xl bg-[#b8ff2c] px-5 py-3 text-sm font-semibold text-[#07080a] transition-all hover:bg-[#c9ff5c]"
        : "inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-medium text-[#f4f6f8] transition-all hover:border-[#b8ff2c]/45 hover:bg-white/[0.06] hover:text-[#b8ff2c]";

  if (resumeHref) {
    return (
      <a
        href={resumeHref}
        download={!isExternal ? "Zakaullah_Resume.pdf" : undefined}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className={`${baseStyles} ${className}`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onRequestResume}
      title="No local /resume.pdf file found yet — click to request a copy via Contact"
      className={`${baseStyles} cursor-pointer ${className}`}
    >
      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{fallbackLabel}</span>
    </button>
  );
}
