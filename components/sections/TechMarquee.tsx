import { PauseOffscreen } from "@/components/fx/PauseOffscreen";
import type { HomePage } from "@/lib/content/types";

/** §6.2 Infinite marquee. The list is read once by screen readers; the duplicate is aria-hidden. */
export function TechMarquee({ data }: { data: HomePage["marquee"] }) {
  return (
    <PauseOffscreen className="marq relative z-[2]">
      <h2 className="sr-only">{data.label}</h2>
      <div className="mtrack">
        <ul className="contents">
          {data.items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <ul className="contents" aria-hidden>
          {data.items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </PauseOffscreen>
  );
}
