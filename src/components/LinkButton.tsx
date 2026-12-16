import type { LinkItem } from "@/src/types/config";

interface LinkButtonProps {
  item: LinkItem;
  openLabel: string;
}

export default function LinkButton({ item, openLabel }: LinkButtonProps) {
  const Icon = item.icon;
  const ariaLabel = item.description
    ? `${item.title} — ${item.description}`
    : item.title;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={ariaLabel}
      className="page-link-button group flex items-center justify-between gap-3 border border-border bg-card/80 text-left text-foreground transition duration-200 hover:border-accent hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--ds-primary-focus) focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="flex items-center gap-3">
        <Icon
          className="h-5 w-5 text-secondary-foreground transition-colors duration-200 group-hover:text-accent"
          aria-hidden="true"
        />
        <span className="font-medium text-foreground">{item.title}</span>
      </div>
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {openLabel}
      </span>
    </a>
  );
}
