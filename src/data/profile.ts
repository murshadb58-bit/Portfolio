export interface SocialLinks {
  github: string | null;
  linkedin: string | null;
}

export interface AvailabilityConfig {
  /**
   * Set to true only when you want to display an availability badge in the Hero.
   */
  enabled: boolean;
  label: string;
}

export interface ResumeConfig {
  /**
   * Controls whether the Resume/CV button is shown in the Navigation and Hero.
   */
  enabled: boolean;
  /**
   * Default local path inside /public (e.g. public/resume.pdf -> "/resume.pdf").
   */
  defaultPath: string;
  /**
   * Optional external resume link (e.g. Google Drive / hosted PDF).
   * Takes precedence over defaultPath when provided.
   */
  externalUrl: string | null;
}

export interface ProfileConfig {
  name: string;
  fullName: string;
  brandLabel: string;
  title: string;
  alternateTitle: string;
  location: string;
  experienceYears: string;
  currentCompany: string;
  careerGoal: string;
  headline: string;
  summary: string;
  aboutParagraphs: string[];
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  engineeringFocus: {
    title: string;
    description: string;
  }[];
  availability: AvailabilityConfig;
  contact: {
    /**
     * Add your real email address here (e.g. "zakaullah@yourdomain.com").
     * Leave empty ("") if not configured yet — the Contact form will provide
     * a clipboard copy fallback instead of fabricating an address.
     */
    email: string;
    locationLabel: string;
  };
  social: SocialLinks;
  resume: ResumeConfig;
}

export const profile: ProfileConfig = {
  name: "Zakaullah",
  fullName: "Zakaullah",
  brandLabel: "Zakaullah",
  title: "Junior Full Stack Developer",
  alternateTitle: "Software Engineer",
  location: "Pakistan",
  experienceYears: "2+ Years",
  currentCompany: "ConsoleDot",
  careerGoal: "Senior Software Engineer",
  headline: "Building reliable full-stack web applications from UI to database.",
  summary:
    "I am a passionate software developer with practical experience building modern web applications. I work with React.js, Next.js, Node.js, and modern JavaScript technologies. I enjoy developing responsive user interfaces, building backend APIs, integrating databases, solving real-world problems, and improving application performance.",
  aboutParagraphs: [
    "I am Zakaullah, a Junior Full Stack Developer and Software Engineer based in Pakistan with 2+ years of practical development experience.",
    "Currently working at ConsoleDot as a Junior Software Engineer, I contribute across the web stack—crafting responsive React and Next.js interfaces, building reusable UI components, integrating REST APIs, debugging application issues, and working with relational and document databases.",
    "I care about writing maintainable TypeScript code, structuring clean full-stack workflows, and steadily growing toward my goal of becoming a Senior Software Engineer.",
  ],
  highlights: [
    {
      label: "Experience",
      value: "2+ Years",
      detail: "Practical full-stack web development",
    },
    {
      label: "Current Team",
      value: "ConsoleDot",
      detail: "Junior Software Engineer",
    },
    {
      label: "Core Stack",
      value: "React / Next / Node",
      detail: "TypeScript & modern databases",
    },
    {
      label: "Location",
      value: "Pakistan",
      detail: "Collaborating across time zones",
    },
  ],
  engineeringFocus: [
    {
      title: "Frontend Craft & Architecture",
      description:
        "Designing responsive, accessible interfaces with React.js, Next.js, TypeScript, and reusable component systems.",
    },
    {
      title: "APIs & Data Workflows",
      description:
        "Building structured Node.js / Express.js endpoints and connecting PostgreSQL, MySQL, MongoDB, Prisma, and Supabase.",
    },
    {
      title: "Debugging & Performance",
      description:
        "Tracing full-stack bottlenecks, resolving UI and API edge cases, and improving responsiveness across devices.",
    },
  ],
  availability: {
    enabled: false,
    label: "Open to opportunities",
  },
  contact: {
    email: "zakaullah.dev.2005@gmail.com",
    locationLabel: "Pakistan",
  },
  social: {
    // Configure your real profile URLs below when ready:
    github: null,
    linkedin: "https://www.linkedin.com/in/zakaullah-naeem-3aab12291/",
  },
  resume: {
    enabled: true,
    defaultPath: "/resume.pdf",
    externalUrl: null,
  },
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];
