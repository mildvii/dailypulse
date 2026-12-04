import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-baseline gap-2" aria-label={`${site.name} 홈으로`}>
      <span
        className={`font-display font-extrabold tracking-[-0.055em] text-ink ${
          compact ? "text-[22px]" : "text-[26px] sm:text-[30px]"
        }`}
      >
        데일리펄스
      </span>
      <span className="hidden items-center gap-1.5 pb-[3px] sm:inline-flex">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-accent/40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="kicker text-ink-mute transition-colors group-hover:text-accent">
          {site.nameEn}
        </span>
      </span>
    </Link>
  );
}
