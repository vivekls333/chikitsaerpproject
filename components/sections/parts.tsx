import { Fragment, type ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Bullet, SectionHead as SectionHeadData } from "@/lib/content/types";
import { Reveal } from "@/components/fx/Reveal";

/** Renders CMS heading strings: `*text*` → animated gradient span, `\n` → line break. */
export function RichHeading({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(/(\*[^*]+\*)/g).map((part, pi) =>
            part.startsWith("*") && part.endsWith("*") ? (
              <span key={pi} className="grad">
                {part.slice(1, -1)}
              </span>
            ) : (
              <Fragment key={pi}>{part}</Fragment>
            ),
          )}
        </Fragment>
      ))}
    </>
  );
}

type HeadProps = {
  data: SectionHeadData;
  id: string;
  align?: "left" | "center";
  className?: string;
  /** Extra content beside the heading (e.g. filter tabs). */
  aside?: ReactNode;
  headingClassName?: string;
};

/** Eyebrow + H2 + lead, revealed on scroll. `id` labels the section (aria-labelledby). */
export function SectionHead({ data, id, align = "left", className, aside, headingClassName }: HeadProps) {
  const center = align === "center";
  const body = (
    <div className={cn(center && "flex flex-col items-center text-center")}>
      <span className="eyebrow">{data.eyebrow}</span>
      <h2 id={id} className={cn("h2 my-[18px]", headingClassName)}>
        <RichHeading text={data.heading} />
      </h2>
      {data.lead && <p className={cn("lead", center && "mx-auto")}>{data.lead}</p>}
    </div>
  );
  return (
    <Reveal className={cn(aside && "flex flex-wrap items-end justify-between gap-7", className)}>
      {body}
      {aside}
    </Reveal>
  );
}

export function Checklist({ items, className }: { items: Bullet[]; className?: string }) {
  return (
    <ul className={cn("flist", className)}>
      {items.map((b) => (
        <li key={b.strong}>
          <span className="chk" aria-hidden>
            <Check size={13} strokeWidth={3} />
          </span>
          <span>
            <b>{b.strong}</b>
            {b.text.startsWith(",") ? "" : " "}
            {b.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A labelled section shell with the standard vertical padding. */
export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("section-pad", className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}
