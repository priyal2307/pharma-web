import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Placeholder brand mark: a stylised capsule. Replace with the real logo SVG. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8", className)}>
      <rect width="32" height="32" rx="8" className="fill-primary" />
      <g transform="rotate(-45 16 16)">
        <rect x="6" y="11.5" width="20" height="9" rx="4.5" fill="none" stroke="white" strokeWidth="2" />
        <path d="M16 11.5h5.5a4.5 4.5 0 0 1 0 9H16z" fill="white" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 font-semibold tracking-tight", className)}>
      <LogoMark />
      <span className="text-lg">{siteConfig.shortName}</span>
      <span className="sr-only"> {siteConfig.name} home</span>
    </span>
  );
}
