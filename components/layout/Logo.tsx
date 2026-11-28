import Link from "next/link";
import { cn } from "@/lib/utils";

/** Rotating conic mark with a white medical "+" (spec §5). */
export function LogoMark({ size = 30, className }: { size?: number; className?: string }) {
  const inner = Math.round(size * 0.6);
  return (
    <span
      aria-hidden
      className={cn("logo-mark shrink-0", className)}
      style={{ width: size, height: size, borderRadius: size * 0.3 }}
    >
      <span className="grid place-items-center bg-ink" style={{ width: inner, height: inner, borderRadius: inner * 0.33 }}>
        <svg width={inner * 0.66} height={inner * 0.66} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round">
          <path d="M12 4v16M4 12h16" />
        </svg>
      </span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 font-display text-xl font-bold tracking-[-0.02em] text-white", className)}
    >
      <LogoMark />
      <span>
        Chikitsa <span className="font-medium text-mute">ERP</span>
      </span>
    </Link>
  );
}
