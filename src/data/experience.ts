export interface ExperienceEntry {
  id: string;
  company: string;
  position: string;
  statusLabel: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceData: ExperienceEntry[] = [
  {
    id: "consoledot",
    company: "ConsoleDot",
    position: "Junior Software Engineer",
    statusLabel: "Current Role",
    location: "Pakistan",
    summary:
      "Contributing to full-stack web application development with a focus on responsive frontend architecture, backend API integration, and reliable database workflows.",
    responsibilities: [
      "Frontend development using React and Next.js.",
      "Building reusable components.",
      "Working with APIs and backend integrations.",
      "Implementing responsive interfaces.",
      "Debugging and fixing application issues.",
      "Working with databases and full-stack application workflows.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "Databases",
    ],
  },
];
