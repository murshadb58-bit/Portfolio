import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Zakaullah — Junior Full Stack Developer | Software Engineer",
    template: "%s | Zakaullah",
  },
  description:
    "Portfolio of Zakaullah, a Junior Full Stack Developer / Software Engineer in Pakistan with 2+ years of practical experience building React, Next.js, Node.js, and database-driven web applications.",
  keywords: [
    "Zakaullah",
    "Junior Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript",
    "Pakistan Software Engineer",
    "ConsoleDot",
  ],
  authors: [{ name: "Zakaullah" }],
  creator: "Zakaullah",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Zakaullah — Junior Full Stack Developer",
    description:
      "Full-stack web developer working with React.js, Next.js, Node.js, TypeScript, and modern SQL/NoSQL databases. Based in Pakistan.",
    siteName: "Zakaullah Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zakaullah — Junior Full Stack Developer",
    description:
      "Building responsive interfaces, backend APIs, and database-driven web applications with React, Next.js, and Node.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#07080a] text-[#f4f6f8]"
      >
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
