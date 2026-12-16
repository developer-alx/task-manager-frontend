import type { LinkItem } from "@/src/types/config";

interface SocialIconsProps {
  socialLinks?: LinkItem[];
}

export default function SocialIcons({ socialLinks }: SocialIconsProps) {
  if (!socialLinks?.length) {
    return null;
  }

  return (
    <section className="mt-6 flex flex-wrap items-center justify-center gap-3">
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={`${link.title}-${link.url}`}
            href={link.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={link.description ?? link.title}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/90 text-foreground transition duration-200 hover:border-accent hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">{link.title}</span>
          </a>
        );
      })}
    </section>
  );
}
