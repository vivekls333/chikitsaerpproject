import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = Omit<ComponentProps<typeof Link>, "children"> & {
  variant?: "primary" | "ghost";
  /** Show the nudging arrow on the right (primary CTAs). */
  arrow?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};

/** Pill CTA link (spec §4.3): teal→blue primary or glass ghost. */
export function ButtonLink({ variant = "primary", arrow, icon, className, children, ...rest }: Props) {
  return (
    <Link className={cn("btn", variant === "primary" ? "btn-primary" : "btn-ghost", className)} {...rest}>
      {icon}
      {children}
      {arrow && <ArrowRight data-nudge aria-hidden size={16} strokeWidth={2.4} />}
    </Link>
  );
}
