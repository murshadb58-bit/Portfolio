"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Skills } from "./Skills";
import { Experience } from "./Experience";
import { Projects } from "./Projects";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

interface PortfolioClientShellProps {
  resumeHref: string | null;
  isExternalResume: boolean;
  currentYear: number;
}

export function PortfolioClientShell({
  resumeHref,
  isExternalResume,
  currentYear,
}: PortfolioClientShellProps) {
  const [contactSubject, setContactSubject] = useState("");
  const [contactNotice, setContactNotice] = useState<string | null>(null);

  const scrollToContactWithNotice = (subject: string, notice: string) => {
    setContactSubject(subject);
    setContactNotice(notice);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleRequestResume = () => {
    scrollToContactWithNotice(
      "Resume Request — Zakaullah",
      "A local /resume.pdf file has not been added to public/ yet. Use the form below to request a copy, or place resume.pdf in public/ to enable direct downloads."
    );
  };

  const handleUnconfiguredSocial = (platform: "GitHub" | "LinkedIn") => {
    scrollToContactWithNotice(
      `${platform} Profile Request`,
      `The ${platform} URL is currently unconfigured in src/data/profile.ts. You can reach out directly via the contact section below.`
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        resumeHref={resumeHref}
        isExternalResume={isExternalResume}
        onRequestResume={handleRequestResume}
      />
      <main className="flex-1">
        <Hero
          resumeHref={resumeHref}
          isExternalResume={isExternalResume}
          onRequestResume={handleRequestResume}
          onUnconfiguredSocial={handleUnconfiguredSocial}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact
          subject={contactSubject}
          onSubjectChange={setContactSubject}
          noticeMessage={contactNotice}
        />
      </main>
      <Footer
        currentYear={currentYear}
        onUnconfiguredSocial={handleUnconfiguredSocial}
      />
    </div>
  );
}
