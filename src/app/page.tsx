import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import { PortfolioClientShell } from "@/components/PortfolioClientShell";
import { profile } from "@/data/profile";

async function getPortfolioRuntimeConfig() {
  "use cache";
  cacheLife("days");

  let resumeHref: string | null = null;
  let isExternalResume = false;

  if (profile.resume.enabled) {
    if (profile.resume.externalUrl) {
      resumeHref = profile.resume.externalUrl;
      isExternalResume = true;
    } else {
      const normalized = profile.resume.defaultPath.replace(/^\/+/, "");
      const localPath = path.join(process.cwd(), "public", normalized);
      if (fs.existsSync(localPath)) {
        resumeHref = profile.resume.defaultPath;
      }
    }
  }

  const currentYear = new Date().getFullYear();

  return {
    resumeHref,
    isExternalResume,
    currentYear,
  };
}

export default async function HomePage() {
  const { resumeHref, isExternalResume, currentYear } =
    await getPortfolioRuntimeConfig();

  return (
    <PortfolioClientShell
      resumeHref={resumeHref}
      isExternalResume={isExternalResume}
      currentYear={currentYear}
    />
  );
}
