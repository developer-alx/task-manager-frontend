import type { LinkItem } from "@/src/types/config";
import LinkButton from "@/src/components/LinkButton";

interface LinkListProps {
  links: LinkItem[];
  openLabel: string;
}

export default function LinkList({ links, openLabel }: LinkListProps) {
  return (
    <section className="grid gap-3 sm:grid-cols-2">
      {links.map((link) => (
        <LinkButton key={`${link.title}-${link.url}`} item={link} openLabel={openLabel} />
      ))}
    </section>
  );
}
