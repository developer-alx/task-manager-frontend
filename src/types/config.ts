import type { LucideIcon } from "lucide-react";

export interface Profile {
  name: string;
  handle: string;
  role?: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
}

export interface LinkItem {
  title: string;
  url: string;
  icon: LucideIcon;
  description?: string;
}

export interface Theme {
  background: string;
  surface: string;
  text: string;
  accent: string;
  accentForeground: string;
  /** When false, dashboard falls back to default globals.css tokens. Defaults to true. */
  customizationEnabled?: boolean;
}

export interface PageContent {
  dashboardHeading: string;
  dashboardDescription: string;
  quickLinksHeading: string;
  quickLinksDescription: string;
  linkOpenLabel: string;
}

export interface Meta {
  title: string;
  description: string;
  locale?: string;
  author?: string;
}

export interface SiteConfig {
  profile: Profile;
  links: LinkItem[];
  socialLinks?: LinkItem[];
  content: PageContent;
  theme: Theme;
  meta: Meta;
}
