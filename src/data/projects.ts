export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  isExperimental?: boolean;
  description: string;
  honestNote: string;
  technologies: string[];
  features: string[];
  screenshot: string;
  screenshotAlt: string;
  isScreenshotPlaceholder: boolean;
  /**
   * Set to a valid URL when ready to expose live demo or source code links.
   * Leave as null to avoid broken or fabricated links.
   */
  liveUrl: string | null;
  githubUrl: string | null;
}

export const projectsData: ProjectItem[] = [
  {
    id: "sb-site-tracking",
    title: "SB-Site Tracking / Procurement Management System",
    subtitle: "Enterprise Procurement & Site Operations Platform",
    status: "Enterprise Application",
    description:
      "An enterprise procurement and site tracking application designed to manage material requests, site operations, workflow statuses, role-based access, and notifications.",
    honestNote:
      "Built for internal enterprise procurement and site operations workflows. Preview graphic illustrates the system architecture and module structure.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "Prisma",
      "Supabase",
      "Socket.IO",
    ],
    features: [
      "Role-based access control.",
      "Procurement request management.",
      "Site tracking.",
      "Workflow management.",
      "Dashboard and reporting.",
      "Real-time application notifications.",
    ],
    screenshot: "/images/projects/sb-site-tracking.svg",
    screenshotAlt:
      "Architectural UI preview for SB-Site Tracking and Procurement Management System",
    isScreenshotPlaceholder: true,
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "mughal-interior",
    title: "Mughal Interior Ecommerce",
    subtitle: "Interior Products Storefront & Order Platform",
    status: "Full-Stack Web App",
    description:
      "A modern interior products ecommerce application focused on showcasing products and managing online orders.",
    honestNote:
      "Full-stack Next.js and Supabase storefront with catalog, cart, and administrative order workflows. Preview graphic represents storefront layout.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
    ],
    features: [
      "Product catalogue.",
      "Product details.",
      "Shopping cart.",
      "Order management.",
      "Admin management.",
      "Responsive interface.",
    ],
    screenshot: "/images/projects/mughal-interior.svg",
    screenshotAlt:
      "Architectural UI preview for Mughal Interior Ecommerce application",
    isScreenshotPlaceholder: true,
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "uniform-textile-ecommerce",
    title: "Uniform Textile E-commerce Website",
    subtitle: "Full-Stack Textile Storefront & Automated Order Notifications",
    status: "Full-Stack Web App",
    description:
      "Full-stack e-commerce website for a textile business supporting product management, customer ordering workflows, admin order management, and automated SMTP email notifications.",
    honestNote:
      "Full-stack e-commerce platform built with Next.js, Node.js, Express.js, Prisma, MySQL, and Hostinger SMTP email automation. Preview graphic represents system modules.",
    technologies: ["Next.js", "Node.js", "Express.js", "Prisma", "MySQL"],
    features: [
      "Product management.",
      "Customer ordering workflow.",
      "Admin order management.",
      "Automated customer order confirmation emails via Hostinger SMTP.",
      "Automated admin order notification emails via Hostinger SMTP.",
    ],
    screenshot: "/images/projects/uniform-textile.svg",
    screenshotAlt:
      "Architectural UI preview for Uniform Textile E-commerce Website",
    isScreenshotPlaceholder: true,
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "heart-beat-monitoring",
    title: "Heart Beat – Machine Monitoring System",
    subtitle: "Heartbeat Telemetry Backend & Angular Admin Panel",
    status: "Full-Stack System",
    description:
      "A machine monitoring system with a Node.js backend for receiving heartbeat data and an Angular admin panel for session tracking, reports, screenshots, and file uploads.",
    honestNote:
      "Machine monitoring architecture using Angular, Node.js, and MongoDB with UTC-to-Pakistan-time conversion. Preview graphic illustrates monitoring modules.",
    technologies: ["Angular", "Node.js", "MongoDB"],
    features: [
      "Heartbeat data ingestion.",
      "Session management.",
      "Machine monitoring.",
      "Reports and screenshots.",
      "File uploads.",
      "UTC-to-Pakistan-time conversion.",
    ],
    screenshot: "/images/projects/heart-beat.svg",
    screenshotAlt:
      "Architectural UI preview for Heart Beat Machine Monitoring System",
    isScreenshotPlaceholder: true,
    liveUrl: null,
    githubUrl: null,
  },
];
