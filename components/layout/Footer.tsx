import Link from "next/link";
import type { SiteSettings } from "@/lib/content/types";
import { Logo } from "./Logo";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

/** NAP block: rendered only from real siteSettings values — must match Google Business Profile. */
function Nap({ s }: { s: SiteSettings }) {
  const n = s.nap;
  const addressLines = [n.street, [n.locality, n.region, n.postalCode].filter(Boolean).join(", ")].filter(Boolean);
  if (!n.legalName && addressLines.length === 0 && !n.phone && !n.email) return null;
  return (
    <address className="mt-5 grid gap-1 text-sm not-italic text-mute">
      {n.legalName && <span className="text-text">{n.legalName}</span>}
      {addressLines.map((l) => (
        <span key={l}>{l}</span>
      ))}
      {n.phone && (
        <a href={`tel:${n.phone}`} className="hover:text-white">
          {n.phone}
        </a>
      )}
      {n.email && (
        <a href={`mailto:${n.email}`} className="hover:text-white">
          {n.email}
        </a>
      )}
    </address>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="relative z-[2] mt-[120px] border-t border-line pt-14 pb-10">
      <div className="wrap">
        <div className="grid gap-8 sm:grid-cols-2 nav:grid-cols-[1.6fr_repeat(3,minmax(0,1fr))]">
          <div>
            <Logo />
            <p className="mt-3.5 max-w-[300px] text-[12.5px] text-dim">{settings.tagline}</p>
            <Nap s={settings} />
            {settings.socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-4 text-sm">
                {settings.socials.map((x) => (
                  <li key={x.href}>
                    <a href={x.href} rel="noopener" target="_blank" className="text-mute hover:text-white">
                      {x.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {settings.footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-3.5 text-[13px] font-semibold text-white">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-1.5 text-sm text-mute hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-dim">
          <span>
            © <CopyrightYear /> Chikitsa ERP
          </span>
          {settings.legalLinks.length > 0 && (
            <ul className="flex flex-wrap gap-4">
              {settings.legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <span className="font-mono">REST API v1 · Laravel 12 · React 18</span>
        </div>
      </div>
    </footer>
  );
}
