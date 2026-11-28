import { notFound } from "next/navigation";
import { GlowCard } from "@/components/fx/GlowCard";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { DemoCTA } from "@/components/sections/DemoCTA";
import { ButtonLink } from "@/components/ui/button-link";
import { getHomePage, getModules } from "@/lib/content";
import { ModuleIcon } from "@/lib/icons";
import { buildMetadata } from "@/lib/seo";

/**
 * Module landing page — Phase 2 stub so home-page module links resolve.
 * Phase 4 adds the full SEO page (hero, problem/solution, features, workflow, FAQ, target keyword)
 * and removes `noindex`.
 */
export async function generateStaticParams() {
  return (await getModules()).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/modules/[slug]">) {
  const { slug } = await params;
  const m = (await getModules()).find((x) => x.slug === slug);
  if (!m) return {};
  return buildMetadata({
    title: m.title,
    description: `${m.title} in Chikitsa ERP: ${m.shortDescription}`,
    path: `/modules/${m.slug}`,
    noindex: true,
  });
}

export default async function ModulePage({ params }: PageProps<"/modules/[slug]">) {
  const { slug } = await params;
  const [modules, home] = await Promise.all([getModules(), getHomePage()]);
  const m = modules.find((x) => x.slug === slug);
  if (!m) notFound();

  const related = modules.filter((x) => x.category === m.category && x.slug !== m.slug).slice(0, 3);
  const categoryLabel = home.platform.categories.find((c) => c.id === m.category)?.label ?? m.category;

  return (
    <>
      <section className="section-pad pt-12!">
        <div className="wrap">
          <Breadcrumbs items={[{ name: m.title, path: `/modules/${m.slug}` }]} />
          <div className="mt-10 max-w-[760px]">
            <span className="eyebrow">
              Module {String(m.number).padStart(2, "0")} · {categoryLabel}
            </span>
            <div className="mt-6 flex items-center gap-5">
              <span className="ico-tile size-16! rounded-2xl!" aria-hidden>
                <ModuleIcon name={m.icon} size={28} strokeWidth={1.8} />
              </span>
              <h1 className="h2">{m.title}</h1>
            </div>
            <p className="lead mt-6">{m.shortDescription}</p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <ButtonLink href="#demo" arrow>
                Book a live demo
              </ButtonLink>
              <ButtonLink href="/#platform" variant="ghost">
                All modules
              </ButtonLink>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-24">
              <h2 className="h3 mb-5">Related modules</h2>
              <ul className="grid gap-4 nav:grid-cols-3">
                {related.map((r) => {
                  return (
                    <li key={r.slug}>
                      <GlowCard href={`/modules/${r.slug}`} className="flex h-full flex-col gap-3 rounded-[20px]! p-[22px]">
                        <span className="ico-tile" aria-hidden>
                          <ModuleIcon name={r.icon} size={20} strokeWidth={1.8} />
                        </span>
                        <h3 className="h3">{r.title}</h3>
                        <p className="text-sm text-mute">{r.shortDescription}</p>
                      </GlowCard>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </section>
      <DemoCTA data={home.demo} />
    </>
  );
}
