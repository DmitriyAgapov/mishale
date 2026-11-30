import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";
import { FormPanel } from "@/components/blocks/common";
import { CaseCard } from "@/components/CaseCard";
import { LeadForm } from "@/components/forms/LeadForm";
import { Lightbox, PhotoTrigger } from "@/components/Lightbox";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LEAD_ANCHOR } from "@/components/layout/nav";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { caseHref, type CaseItem } from "@/lib/content";
import type { Project, Settings } from "@/lib/content/schemas";
import { keepUnits } from "@/lib/format";

// Страница построенного дома (/postroennye/<slug>) — по образцу страницы дома в наличии:
// фото с миниатюрами, где и когда построили, описание, отзыв, остальные фото и другие дома

// Миниатюры на первом экране; остальные фото — в блоке «Фото»
const HERO_THUMBS = 4;

export function caseMetadata(item: CaseItem): Metadata {
  const title = `${item.title}, ${item.city} — построенный дом МИШАЛЕ`;
  const description = item.text;
  return {
    title,
    description,
    alternates: { canonical: caseHref(item) },
    openGraph: { title, description, images: item.photos[0] ? [{ url: item.photos[0].src }] : undefined },
  };
}

export function CaseView({
  item,
  settings,
  project,
}: {
  item: CaseItem;
  settings: Settings;
  // Проект каталога, по которому построен дом, — если указан
  project?: Project;
}) {
  const photo = item.photos[0];
  const thumbs = item.photos.slice(1, 1 + HERO_THUMBS);
  const rest = item.photos.slice(1 + HERO_THUMBS);
  const others = settings.cases.filter((c) => c.slug !== item.slug);
  const facts: Array<[string, string]> = [
    ["Где", item.city],
    ["Когда", item.date],
  ];
  if (item.size) facts.unshift(["Размер", item.size]);

  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/postroennye", label: "Построенные дома" },
          { href: caseHref(item), label: item.title },
        ]}
      />
      <section className="pt-4 pb-10 md:pb-16">
        <div className="mx-auto grid w-full max-w-(--container-site) gap-6 px-4 md:grid-cols-[1.35fr_1fr] md:gap-10 md:px-6 lg:gap-14">
          <Lightbox photos={item.photos}>
            <figure className="rounded-card bg-brand-soft relative aspect-[4/3] overflow-hidden">
              {photo && <PhotoTrigger index={0} alt={photo.alt} />}
              {photo && (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  fetchPriority="high"
                  loading="eager"
                  sizes="(min-width: 1440px) 742px, (min-width: 1216px) 658px, (min-width: 768px) 55vw, 100vw"
                  className="absolute inset-0 size-full object-cover"
                />
              )}
            </figure>
            {thumbs.length > 0 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {thumbs.map((t, i) => (
                  <div key={t.src} className="relative aspect-[4/3] overflow-hidden rounded-[0.875rem]">
                    <PhotoTrigger index={i + 1} alt={t.alt} />
                    <Image
                      src={t.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 14vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </Lightbox>
          <div className="flex flex-col">
            <p className="bg-dark mb-3 self-start rounded-full px-3 py-1 text-sm font-medium text-white">
              Построен
            </p>
            <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] font-medium tracking-[-0.03em]">
              {keepUnits(item.title)}
            </h1>
            <p className="text-ink-muted mt-4">{item.description ?? item.text}</p>
            <dl className="mt-6 grid grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k} className="border-ink/15 border-t py-3 pr-3">
                  <dt className="text-ink-muted text-sm">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            {item.review && (
              <blockquote className="rounded-control bg-brand-soft mt-4 px-4 py-3">
                <Quote className="text-brand mb-1 size-5" aria-hidden />
                <p className="italic">{item.review}</p>
                {item.author && <footer className="text-ink-muted mt-2 text-sm">— {item.author}</footer>}
              </blockquote>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href={LEAD_ANCHOR} className={button({ size: "lg", arrow: true })}>
                Хочу такой же
                <ButtonArrow className="size-9" />
              </a>
              {project && (
                <Link
                  href={`/proekty/${project.slug}`}
                  className={button({ variant: "secondary", size: "lg" })}
                >
                  Смотреть проект
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {rest.length > 0 && (
        <Section eyebrow="Галерея" title="Фото">
          <PhotoGrid photos={rest} slider />
        </Section>
      )}

      {others.length > 0 && (
        <Section eyebrow="Наши дома" title="Другие построенные дома">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <CaseCard key={c.slug} item={c} />
            ))}
          </div>
        </Section>
      )}

      <FormPanel
        settings={settings}
        eyebrow="Заявка"
        title="Построим такой же дом для вас"
        text="Посчитаем стоимость под ключ для вашего участка: дом, фундамент, доставку и подключение."
      >
        <LeadForm
          form="project"
          project={`Как построенный: ${item.title}, ${item.city}`}
          phone={settings.phone}
        />
      </FormPanel>
    </>
  );
}
