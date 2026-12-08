export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  role: string;
  iconKey:
    | "html"
    | "css"
    | "javascript"
    | "typescript"
    | "react"
    | "nextjs"
    | "tailwind"
    | "nodejs"
    | "express"
    | "api"
    | "postgresql"
    | "mysql"
    | "mongodb"
    | "prisma"
    | "supabase"
    | "redis"
    | "git"
    | "github"
    | "postman"
    | "vscode"
    | "vercel";
}

export const skillCategories: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

export const skillsData: SkillItem[] = [
  // Frontend
  { name: "HTML5", category: "Frontend", role: "Semantic Markup", iconKey: "html" },
  { name: "CSS3", category: "Frontend", role: "Responsive Styling", iconKey: "css" },
  { name: "JavaScript", category: "Frontend", role: "ES6+ Language", iconKey: "javascript" },
  { name: "TypeScript", category: "Frontend", role: "Type-Safe Code", iconKey: "typescript" },
  { name: "React.js", category: "Frontend", role: "Component UI", iconKey: "react" },
  { name: "Next.js", category: "Frontend", role: "App Router & SSR", iconKey: "nextjs" },
  { name: "Tailwind CSS", category: "Frontend", role: "Design Systems", iconKey: "tailwind" },

  // Backend
  { name: "Node.js", category: "Backend", role: "Server Runtime", iconKey: "nodejs" },
  { name: "Express.js", category: "Backend", role: "Web Framework", iconKey: "express" },
  { name: "REST APIs", category: "Backend", role: "API Integration", iconKey: "api" },

  // Database
  { name: "PostgreSQL", category: "Database", role: "Relational SQL", iconKey: "postgresql" },
  { name: "MySQL", category: "Database", role: "Relational SQL", iconKey: "mysql" },
  { name: "MongoDB", category: "Database", role: "Document Store", iconKey: "mongodb" },
  { name: "Prisma ORM", category: "Database", role: "Schema & Queries", iconKey: "prisma" },
  { name: "Supabase", category: "Database", role: "BaaS & Postgres", iconKey: "supabase" },
  { name: "Upstash Redis", category: "Database", role: "Serverless Redis", iconKey: "redis" },

  // Tools
  { name: "Git", category: "Tools", role: "Version Control", iconKey: "git" },
  { name: "GitHub", category: "Tools", role: "Code Collaboration", iconKey: "github" },
  { name: "Postman", category: "Tools", role: "API Testing", iconKey: "postman" },
  { name: "VS Code", category: "Tools", role: "Development IDE", iconKey: "vscode" },
  { name: "Vercel", category: "Tools", role: "Web Deployment", iconKey: "vercel" },
];
