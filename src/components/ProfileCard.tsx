import Image from "next/image";
import type { Profile } from "@/src/types/config";

interface ProfileCardProps {
  profile: Profile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <section className="page-profile-card mx-auto flex max-w-3xl flex-col items-center gap-4 border border-border bg-card/90 backdrop-blur-sm transition-colors duration-200 sm:px-8">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border border-(--page-border)">
        <Image
          src={profile.imageUrl}
          alt={profile.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 150px"
          className="object-cover"
        />
      </div>
      <div className="text-center">
        <p className="page-eyebrow">{profile.role}</p>
        <h1 className="page-headline mt-2 text-foreground">{profile.name}</h1>
        <p className="page-body-sm text-secondary-foreground">{profile.handle}</p>
      </div>
      <p className="page-body-sm max-w-2xl text-center text-muted-foreground">
        {profile.bio}
      </p>
    </section>
  );
}
