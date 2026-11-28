import {
  Activity,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CalendarDays,
  FileText,
  FlaskConical,
  ListChecks,
  LogIn,
  Package,
  PenLine,
  Pill,
  Receipt,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";

/** CMS stores icon names as strings; this map is the allow-list (spec §6.3). */
export const ICONS: Record<string, LucideIcon> = {
  Activity,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CalendarDays,
  FileText,
  FlaskConical,
  ListChecks,
  LogIn,
  Package,
  PenLine,
  Pill,
  Receipt,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  User,
  Users,
};

export function getIcon(name: string): LucideIcon {
  return ICONS[name] ?? Activity;
}

/** Renders a CMS icon by name (keeps component lookup out of render bodies). */
export function ModuleIcon({ name, ...props }: { name: string } & import("lucide-react").LucideProps) {
  const Icon = ICONS[name] ?? Activity;
  return <Icon {...props} />;
}
