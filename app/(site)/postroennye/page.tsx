import type { Metadata } from "next";
import { LeadSection } from "@/components/blocks/common";
import { CaseCard } from "@/components/CaseCard";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Eyebrow, Section } from "@/components/ui/Section";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Построенные модульные дома МИШАЛЕ — фото объектов",
  description:
    "Модульные дома и бани, которые мы собрали в цеху в Миассе и поставили на участки: фото снаружи и внутри, где и когда построены.",
  alternates: { canonical: "/postroennye" },
};

// Список построенных домов — по принципу каталога: шапка и сетка карточек, у каждого дома своя страница
export default async function CasesPage() {
  const settings = await getSettings();
  return (
    <>
      <Breadcrumbs items={[{ href: "/postroennye", label: "Построенные дома" }]} />
      <Section className="pt-6 md:pt-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Eyebrow className="text-ink-muted mb-3">Наши дома</Eyebrow>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.035em]">
              Построенные дома
            </h1>
          </div>
          <p className="text-ink-muted text-lg lg:pb-2">
            Дома и бани, которые мы собрали в цеху в Миассе и поставили на участки. На странице каждого — фото
            снаружи и внутри.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {settings.cases.map((c) => (
            <CaseCard key={c.slug} item={c} />
          ))}
        </div>
      </Section>
      <LeadSection settings={settings} />
    </>
  );
}
