import Link from "next/link";
import type { NavLink } from "@/lib/content/types";
import { APP_SIGNIN_URL } from "@/lib/env";
import { ButtonLink } from "@/components/ui/button-link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/** Sticky blurred-glass header, 68px (spec §5). Only the mobile menu is a client island. */
export function Header({ nav }: { nav: NavLink[] }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[rgba(4,6,12,0.62)] backdrop-blur-[18px] backdrop-saturate-[1.4]">
      <div className="wrap flex h-[var(--header-h)] items-center gap-7">
        <Logo />
        <nav aria-label="Primary" className="hidden flex-1 gap-1 nav:flex">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm text-mute transition-colors hover:bg-white/6 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={APP_SIGNIN_URL} className="hidden text-sm text-mute transition-colors hover:text-white nav:inline">
          Sign in
        </a>
        <ButtonLink href="/#demo" className="hidden min-h-[42px] px-[18px] text-sm nav:inline-flex">
          Book a demo
        </ButtonLink>
        <MobileMenu nav={nav} signInUrl={APP_SIGNIN_URL} />
      </div>
    </header>
  );
}
