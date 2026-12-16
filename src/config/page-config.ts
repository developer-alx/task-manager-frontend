import type { CSSProperties } from "react";
import { ExternalLink, FileText, GitBranch, Link, Mail } from "lucide-react";
import type { SiteConfig, Theme } from "@/src/types/config";

/**
 * Owner customization guide — edit ONLY this file to change the dashboard page.
 *
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │ profile                                                                 │
 * │   name        Display name on the profile card                          │
 * │   handle      Short handle (e.g. @username)                             │
 * │   role        Optional role or title line above the name                │
 * │   bio         Short biography paragraph                                 │
 * │   imageUrl    Profile photo URL (absolute or relative path)             │
 * │   imageAlt    Accessible alt text for the profile image                 │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ links[]                                                                 │
 * │   title       Button label shown to visitors                            │
 * │   url         Destination URL (opens in a new tab)                      │
 * │   icon        Lucide icon component imported at the top of this file    │
 * │   description Optional text used for aria-label accessibility           │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ socialLinks[]  Same shape as links[]; rendered as icon-only buttons    │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ content                                                                 │
 * │   dashboardHeading        Hero heading on the dashboard                 │
 * │   dashboardDescription    Hero supporting text                          │
 * │   quickLinksHeading       Section title above the link list             │
 * │   quickLinksDescription   Section description above the link list       │
 * │   linkOpenLabel           Trailing label on each link button            │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ theme  (applied via CSS variables — see app/globals.css `.page-themed`) │
 * │   background        Page background color                               │
 * │   surface           Card / panel surface color                          │
 * │   text              Primary text color                                    │
 * │   accent            Accent color for hover, focus, and highlights       │
 * │   accentForeground  Text color on accent backgrounds                    │
 * │   customizationEnabled  Set false to use default globals.css theme      │
 * ├─────────────────────────────────────────────────────────────────────────┤
 * │ meta                                                                    │
 * │   title         Page / hero eyebrow title and SEO title                 │
 * │   description   SEO meta description                                      │
 * │   locale        Optional locale tag (e.g. en-US, pt-BR)                │
 * │   author        Optional author name for metadata                       │
 * └─────────────────────────────────────────────────────────────────────────┘
 *
 * Do not move these values into React components — keep owner customization here.
 */

export function getThemeCssVariables(theme: Theme): CSSProperties | undefined {
  if (theme.customizationEnabled === false) {
    return undefined;
  }

  return {
    "--background": theme.background,
    "--page-surface": theme.surface,
    "--card": theme.surface,
    "--foreground": theme.text,
    "--accent": theme.accent,
    "--accent-foreground": theme.accentForeground,
    "--page-accent-glow": theme.accent,
    "--page-shadow-color": theme.background,
  } as CSSProperties;
}

export const siteConfig: SiteConfig = {
  profile: {
    name: "Alexsandro da Silva",
    handle: "@alxtr",
    role: "Product Designer",
    bio: "I build clean task experiences and thoughtful dashboards for teams that want clarity without the clutter.",
    imageUrl: "https://avatars.githubusercontent.com/u/165718961?v=4",
    imageAlt: "GitHub avatar of Alexsandro da Silva",
  },
  links: [
    {
      title: "Open task board",
      url: "https://example.com/tasks",
      icon: ExternalLink,
      description: "View the active task board in a new tab",
    },
    {
      title: "Resume",
      url: "https://example.com/resume.pdf",
      icon: FileText,
      description: "Read the owner resume and professional summary",
    },
    {
      title: "Portifólio",
      url: "https://new-portifolio-nextjs.vercel.app/",
      icon: ExternalLink,
      description: "Novo Portólio MagicUI (que usa shadcn/ui + Next.js + Tailwind)",
    },
  ],
  socialLinks: [
    {
      title: "GitHub",
      url: "https://github.com/developer-alx",
      icon: GitBranch,
      description: "Open GitHub profile in a new tab",
    },
    {
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/alexsandro-da-silva-developer",
      icon: Link,
      description: "Open LinkedIn profile in a new tab",
    },
    {
      title: "Email",
      url: "mailto:alexdevsilva@gmail.com",
      icon: Mail,
      description: "Send an email to the owner",
    },
  ],
  content: {
    dashboardHeading: "Welcome to your dashboard",
    dashboardDescription:
      "This page is driven entirely from src/config/page-config.ts so you can customize profile, links, and theme without touching React components.",
    quickLinksHeading: "Quick links",
    quickLinksDescription:
      "Access curated resources configured in src/config/page-config.ts.",
    linkOpenLabel: "Open",
  },
  theme: {
    background: "#010102",
    surface: "#0f1011",
    text: "#f7f8f8",
    accent: "#5e6ad2",
    accentForeground: "#ffffff",
    customizationEnabled: true,
  },
  meta: {
    title: "Alexsandro da Silva | Task Manager",
    description: "A lightweight task landing page showing profile details and curated quick links.",
    locale: "en-US",
    author: "Alexsandro da Silva",
  },
};
