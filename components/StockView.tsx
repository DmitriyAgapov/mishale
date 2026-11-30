import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Minus } from "lucide-react";
import type { FAQPage, Product } from "schema-dts";
import { Financing, FormPanel, WorkshopCards } from "@/components/blocks/common";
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
import { cn } from "@/lib/cn";
import { stockHref, type StockItem } from "@/lib/content";
import type { Settings } from "@/lib/content/schemas";
import { formatArea, formatPrice, keepUnits } from "@/lib/format";
import { site } from "@/lib/site";

// Страница готового дома в наличии (/v-nalichii/<slug>) — по образцу страницы проекта,
// но без комплектаций: дом уже собран, состав и цена — из settings.inStock.
// Порядок блоков — по ТЗ клиента от 30.11.2026: первый экран → фото → планировка → видео →
// характеристики → состав → сравнение → цех → доставка → кредит → вопросы → запись на осмотр.

export function stockMetadata(item: StockItem): Metadata {
  const title = `${item.title} в наличии — ${item.price ? formatPrice(item.price) : "цена по запросу"}, Миасс`;
  const where = item.location ? `Выставочный дом ${item.location}, Миасс.` : "Уже собран в цеху МИШАЛЕ в Миассе.";
  const description = `${item.title}, ${item.size}. ${where} Запишитесь на осмотр, установка на участке за 1–2 дня.`;
  return {
    title,
    description,
    alternates: { canonical: stockHref(item) },
    openGraph: { title, description, images: item.photos[0] ? [{ url: item.photos[0].src }] : undefined },
  };
}

const HERO_THUMBS = 4;
const CTA = "Записаться на осмотр";

export function StockView({ item, settings }: { item: StockItem; settings: Settings }) {
  const photo = item.photos[0];
  // Миниатюры на первом экране, остальные фото — в блоке «Фото»
  const thumbs = item.photos.slice(1, 1 + HERO_THUMBS);
  const rest = item.photos.slice(1 + HERO_THUMBS);
  const others = settings.inStock.filter((x) => x.slug !== item.slug);
  const lead = `Осмотр: ${item.title}`;
  const facts: Array<[string, string]> = [["Площадь", item.size]];
  if (item.location) facts.push(["Где посмотреть", `${item.location}, Миасс`]);
  if (item.purpose) facts.push(["Для чего", item.purpose]);
  facts.push(["Установка", "1–2 дня"]);
  const other = item.compare ? settings.inStock.find((x) => x.slug === item.compare?.slug) : undefined;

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
              {item.location ? "Выставочный дом" : "В наличии"}
            </p>
            <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] font-medium tracking-[-0.03em]">
              {keepUnits(item.title)}
            </h1>
            <p className="text-ink-muted mt-4">
              {item.location
                ? `Стоит на выставочной площадке ${item.location} в Миассе — приезжайте посмотреть вживую.`
                : "Уже собран в нашем цеху и готов к перевозке — можно приехать и посмотреть вживую."}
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
                {CTA}
                <ButtonArrow className="size-9" />
              </a>
              {settings.max && (
                <a
                  href={settings.max}
                  target="_blank"
                  rel="noopener"
                  data-goal="click_max"
                  className={button({ variant: "max", size: "lg" })}
                >
                  Написать в MAX
                </a>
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

      <StockPlans item={item} />
      <StockVideo item={item} />

      {item.specs.length > 0 && (
        <Section eyebrow="Технология" title="Технические характеристики">
          <dl className="grid max-w-3xl gap-x-6 md:grid-cols-[auto_1fr]">
            {item.specs.map((s) => (
              <div key={s.name} className="contents">
                <dt className="border-line text-ink-muted pt-3 md:border-b md:py-3">{s.name}</dt>
                <dd className="border-line border-b pb-3 font-semibold md:py-3">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {(item.items.length > 0 || item.extra.length > 0) && (
        // Две карточки в ряд, как в «Сравнении»: что входит — тёмная, доплаты — бежевая
        <Section eyebrow="Состав" title="Состав и доплаты">
          <div className={cn("grid gap-4", item.items.length > 0 && item.extra.length > 0 && "md:grid-cols-2")}>
            {item.items.length > 0 && (
              <article className="rounded-card bg-dark p-5 text-white md:p-6">
                <h3 className="text-h3 font-semibold">Что входит в стоимость</h3>
                <ul className="mt-4">
                  {item.items.map((i) => (
                    <li key={i} className="flex gap-3 border-t border-white/15 py-3">
                      <Check className="text-accent mt-0.5 size-5 shrink-0" aria-hidden />
                      {i}
                    </li>
                  ))}
                </ul>
              </article>
            )}
            {item.extra.length > 0 && (
              <article className="rounded-card bg-brand-soft p-5 md:p-6">
                <h3 className="text-h3 font-semibold">Оплачивается дополнительно</h3>
                <ul className="mt-4">
                  {item.extra.map((i) => (
                    <li key={i} className="border-ink/15 flex gap-3 border-t py-3">
                      <Minus className="text-ink-muted mt-0.5 size-5 shrink-0" aria-hidden />
                      {i}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        </Section>
      )}

      {other && <Compare item={item} other={other} />}

      <WorkshopCards settings={settings} />

      <DemoFrame note={settings.demo.deliveryPhotos}>
        <Delivery settings={settings} />
      </DemoFrame>

      <Financing settings={settings} />

      {item.faq.length > 0 && (
        <Section eyebrow="Вопросы" title="Частые вопросы об этом доме">
          <div className="max-w-3xl">
            {item.faq.map((f) => (
              <details key={f.q} className="group border-ink/15 border-t last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="text-ink-muted pb-4">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>
      )}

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
        eyebrow="Осмотр"
        title="Записаться на осмотр дома"
        text={
          item.location
            ? `Покажем дом на выставочной площадке ${item.location}, расскажем про доставку и установку на вашем участке.`
            : "Покажем дом в цеху, расскажем про доставку и установку на вашем участке."
        }
      >
        <LeadForm form="project" project={lead} phone={settings.phone} submitLabel={CTA} />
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
      {item.faq.length > 0 && (
        <JsonLd<FAQPage>
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: item.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </>
  );
}

// Планировка: чертёж открывается в полном размере в новой вкладке — на телефоне его можно
// увеличить пальцами. Комнаты с площадями — рядом, если указаны
function StockPlans({ item }: { item: StockItem }) {
  if (!item.plans.length) return null;
  return (
    <Section eyebrow="Внутри дома" title="Планировка">
      <div className="flex flex-col gap-10">
        {item.plans.map((p) => (
          <div
            key={p.src}
            className={cn(
              "grid gap-6 lg:gap-10",
              p.rooms.length > 0 && "lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]",
            )}
          >
            {p.rooms.length > 0 && (
              <ul>
                {p.rooms.map((r, i) => (
                  <li key={i} className="border-ink/15 flex justify-between gap-4 border-t py-2.5">
                    <span>{r.name}</span>
                    <span className="font-medium whitespace-nowrap">{formatArea(r.area)}</span>
                  </li>
                ))}
              </ul>
            )}
            <figure className="rounded-card bg-surface order-first p-3 md:p-5 lg:order-none">
              <a href={p.src} target="_blank" rel="noopener" title="Открыть в полном размере">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(min-width: 1440px) 800px, (min-width: 1024px) 60vw, 100vw"
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="text-ink-muted mt-3 text-sm">
                Нажмите на чертёж, чтобы открыть его в полном размере
              </figcaption>
            </figure>
          </div>
        ))}
      </div>
    </Section>
  );
}

// Видеообзор: без автозапуска, файл грузится только по нажатию (preload="none")
function StockVideo({ item }: { item: StockItem }) {
  const v = item.video;
  if (!v) return null;
  return (
    <Section eyebrow="Видео" title="Видеообзор дома">
      <video
        controls
        playsInline
        preload="none"
        poster={v.poster ?? undefined}
        className="rounded-card bg-ink aspect-video w-full max-w-4xl"
      >
        <source src={v.file} type="video/mp4" />
        Видео не поддерживается браузером.
      </video>
    </Section>
  );
}

// Сравнение двух домов в наличии: цены, разница и строки различий, ссылка на карточку второго дома
function Compare({ item, other }: { item: StockItem; other: StockItem }) {
  const rows = item.compare?.rows ?? [];
  const diff = item.price && other.price ? Math.abs(item.price - other.price) : null;
  const cols = [
    { x: item, key: "here" as const, current: true },
    { x: other, key: "there" as const, current: false },
  ];
  return (
    <Section
      eyebrow="Сравнение"
      title="Сравнение двух домов"
      lead={diff ? `Разница в цене — ${formatPrice(diff)}.` : undefined}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {cols.map(({ x, key, current }) => (
          <article
            key={x.slug}
            className={cn("rounded-card flex flex-col p-5 md:p-6", current ? "bg-dark text-white" : "border-line border")}
          >
            <h3 className="text-h3 font-semibold">{x.title}</h3>
            <p className="mt-1 text-2xl font-semibold">{x.price ? formatPrice(x.price) : "Цена по запросу"}</p>
            <dl className="mt-4">
              {rows.map((r) => (
                <div
                  key={r.name}
                  className={cn("flex justify-between gap-4 border-t py-2.5", current ? "border-white/15" : "border-ink/15")}
                >
                  <dt className={current ? "text-on-dark-muted" : "text-ink-muted"}>{r.name}</dt>
                  <dd className="text-right font-medium">{r[key]}</dd>
                </div>
              ))}
            </dl>
            {!current && (
              <Link href={stockHref(x)} className={cn(button({ variant: "secondary", arrow: true }), "mt-6 self-start")}>
                Смотреть этот дом
                <ButtonArrow tone="dark" className="size-8" />
              </Link>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
