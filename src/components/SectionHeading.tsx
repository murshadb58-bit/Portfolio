"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[#b8ff2c]/25 bg-[#b8ff2c]/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-[#b8ff2c] uppercase ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#b8ff2c]" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#f4f6f8] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#a1a8b3] sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
