# Contract: Page Configuration Schema

## Source File

`src/config/page-config.ts`

## SiteConfig Interface

```ts
export interface SiteConfig {
  profile: Profile;
  links: LinkItem[];
  theme: Theme;
  meta: Meta;
}
```

## Profile Interface

```ts
export interface Profile {
  name: string;
  handle: string;
  bio: string;
  avatarUrl?: string;
}
```

## LinkItem Interface

```ts
export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: string;
  highlighted?: boolean;
}
```

## Theme Interface

```ts
export interface Theme {
  primaryColor: string;
  backgroundColor: string;
  buttonColor: string;
  buttonTextColor: string;
  accentColor?: string;
}
```

## Meta Interface

```ts
export interface Meta {
  title: string;
  description: string;
  ogImage?: string;
}
```

## Sample Configuration

```ts
export const siteConfig: SiteConfig = {
  profile: {
    name: "Maria Silva",
    handle: "@maria",
    bio: "Developer, task manager enthusiast, and link page owner.",
    avatarUrl: "/avatar.jpg",
  },
  links: [
    {
      id: "tasks",
      title: "My Task Board",
      url: "https://example.com/tasks",
      icon: "ClipboardList",
      highlighted: true,
    },
    {
      id: "notes",
      title: "Quick Notes",
      url: "https://example.com/notes",
      icon: "Note",
    },
  ],
  theme: {
    primaryColor: "#2563eb",
    backgroundColor: "#f8fafc",
    buttonColor: "#1d4ed8",
    buttonTextColor: "#ffffff",
    accentColor: "#9333ea",
  },
  meta: {
    title: "Maria's Task Manager",
    description: "Task Manager page with profile and quick links for visitors.",
    ogImage: "/og-image.png",
  },
};
```

## Contract Notes

- The page owner edits only `src/config/page-config.ts` to customize the profile, links, theme, and metadata.
- The page renderer must not require edits to component source files for content updates.
- All `links` must open in a new tab when rendered for visitors.
