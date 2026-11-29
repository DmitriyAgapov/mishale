import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import type { Product } from "schema-dts";
import { FormPanel } from "@/components/blocks/common";
import { Delivery } from "@/components/blocks/project";
import { StockCard } from "@/components/blocks/InStock";
import { DemoFrame } from "@/components/demo/Demo";
import { LeadForm } from "@/components/forms/LeadForm";
import { Lightbox, PhotoTrigger } from "@/components/Lightbox";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LEAD_ANCHOR } from "@/components/layout/nav";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { stockHref, type StockItem } from "@/lib/content";
import type { Settings } from "@/lib/content/schemas";
import { formatPrice, keepUnits } from "@/lib/format";
import { site } from "@/lib/site";

// Страница готового дома в наличии (/v-nalichii/<slug>) — по образцу страницы проекта,
// но без комплектаций и планировок: дом уже собран, состав и цена — из settings.inStock

export function stockMetadata(item: StockItem): Metadata {
  const title = `${item.title} в наличии — ${item.price ? formatPrice(item.price) : "цена по запросу"}, Миасс`;
  const description = `${item.title}, ${item.size}. Уже собран в цеху МИШАЛЕ в Миассе, установка на участке за 1–2 дня.`;
  return {
    title,
    description,
    alternates: { canonical: stockHref(item) },
    openGraph: { title, description, images: item.photos[0] ? [{ url: item.photos[0].src }] : undefined },
  };
}

const HERO_THUMBS = 4;

export function StockView({ item, settings }: { item: StockItem; settings: Settings }) {
  const photo = item.photos[0];
  // Миниатюры на первом экране, остальные фото — в блоке «Фото»
  const thumbs = item.photos.slice(1, 1 + HERO_THUMBS);
  const rest = item.photos.slice(1 + HERO_THUMBS);
  const others = settings.inStock.filter((x) => x.slug !== item.slug);
  const lead = `В наличии: ${item.title}`;
  const facts: Array<[string, string]> = [["Площадь", item.size]];
  if (item.purpose) facts.push(["Для чего", item.purpose]);
  facts.push(["Установка", "1–2 дня"]);

  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/proekty#v-nalichii", label: "Готовые дома в наличии" },
          { href: stockHref(item), label: item.title },
        ]}
      />
      <section className="pt-4 pb-10 md:pb-16">
        <div className="mx-auto grid w-full max-w-(--container-site) gap-6 px-4 md:grid-cols-[1.35fr_1fr] md:gap-10 md:px-6 lg:gap-14">
          {/* Как первый экран страницы проекта: главное фото 4:3 и миниатюры под ним */}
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
            <p className="bg-accent mb-3 self-start rounded-full px-3 py-1 text-sm font-semibold text-white">
              В наличии
            </p>
            <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] font-medium tracking-[-0.03em]">
              {keepUnits(item.title)}
            </h1>
            <p className="text-ink-muted mt-4">
              Уже собран в нашем цеху и готов к перевозке — можно приехать и посмотреть вживую.
            </p>
            <dl className="mt-6 grid grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k} className="border-ink/15 border-t py-3 pr-3">
                  <dt className="text-ink-muted text-sm">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="rounded-control bg-brand-soft mt-4 px-4 py-3">
              <span className="text-ink-muted block text-sm">Цена</span>
              <span className="text-2xl font-semibold">
                {item.price ? formatPrice(item.price) : "По запросу"}
              </span>
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href={LEAD_ANCHOR} className={button({ size: "lg", arrow: true })}>
                Забронировать
                <ButtonArrow className="size-9" />
              </a>
              {settings.whatsapp && (
                <a
                  href={`${settings.whatsapp}?text=${encodeURIComponent(`Здравствуйте! Интересует ${lead}`)}`}
                  target="_blank"
                  rel="noopener"
                  data-goal="click_whatsapp"
                  className={button({ variant: "whatsapp", size: "lg" })}
                >
                  Написать в WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {item.items.length > 0 && (
        <Section eyebrow="Состав" title="Что входит" tone="panel">
          <ul className="grid gap-x-10 md:grid-cols-2">
            {item.items.map((i) => (
              <li key={i} className="border-ink/15 flex gap-3 border-t py-3">
                <Check className="text-accent mt-0.5 size-5 shrink-0" aria-hidden />
                {i}
              </li>
            ))}
          </ul>
          <p className="text-ink-muted mt-6">
            Можно под ключ: септик, скважина, мебель. В пределах города бесплатно приедем на участок и оценим,
            можно ли поставить дом.
          </p>
        </Section>
      )}

      {rest.length > 0 && (
        <Section eyebrow="Галерея" title="Фото">
          <PhotoGrid photos={rest} />
        </Section>
      )}

      <DemoFrame note={settings.demo.deliveryPhotos}>
        <Delivery settings={settings} />
      </DemoFrame>

      {others.length > 0 && (
        <Section eyebrow="В наличии" title="Другие дома в наличии">
          <div className="grid gap-4 md:grid-cols-3">
            {others.map((x) => (
              <StockCard key={x.slug} item={x} settings={settings} />
            ))}
          </div>
        </Section>
      )}

      <FormPanel
        settings={settings}
        eyebrow="Бронь"
        title={`Забронировать ${item.title.toLowerCase()}`}
        text="Готовый дом может уйти другому покупателю. Оставьте заявку — придержим его за вами, расскажем про доставку и покажем дом в цеху."
      >
        <LeadForm form="project" project={lead} phone={settings.phone} submitLabel="Забронировать" />
      </FormPanel>

      <JsonLd<Product>
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: item.title,
          description: `${item.title}, ${item.size}`,
          url: `${site.url}${stockHref(item)}`,
          image: item.photos.map((p) => `${site.url}${p.src}`),
          brand: { "@type": "Brand", name: site.name },
          ...(item.price
            ? {
                offers: {
                  "@type": "Offer",
                  priceCurrency: "RUB",
                  price: item.price,
                  availability: "https://schema.org/InStock",
                },
              }
            : {}),
        }}
      />
    </>
  );
}
