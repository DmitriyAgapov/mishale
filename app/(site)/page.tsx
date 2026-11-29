import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  Frame,
  House,
  MessageCircle,
  PaintRoller,
  ShieldCheck,
  ThermometerSnowflake,
  Timer,
  TreePine,
  Truck,
  Warehouse,
} from "lucide-react";
import type { HomeAndConstructionBusiness } from "schema-dts";
import { Business, Cases, LeadSection, Offer, Video } from "@/components/blocks/common";
import { DemoFrame, DemoSlotBlock } from "@/components/demo/Demo";
import { InStock } from "@/components/blocks/InStock";
import { Steps } from "@/components/blocks/project";
import { Quiz } from "@/components/forms/Quiz";
import { JsonLd } from "@/components/JsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { Eyebrow, Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { getCatalogProjects, getDemoSlots, getSettings, siteMinPrice } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Модульные дома под ключ от производителя в Миассе | МИШАЛЕ" },
  description:
    "Модульные каркасные дома от 15 до 120 м² и бани из собственного цеха в Миассе. Производство от 2 недель, гарантия 5 лет, бесплатный монтаж по Челябинской области.",
  alternates: { canonical: "/" },
};

// Иконки для «Что входит в стоимость» — по названиям групп из settings.construction
const icons: Record<string, typeof Frame> = {
  Каркас: Frame,
  Утепление: ThermometerSnowflake,
  Крыша: House,
  Окна: AppWindow,
  "Внутренняя отделка": PaintRoller,
  "Наружная отделка": TreePine,
};

// Иконки цифр доверия под первым экраном — по порядку пунктов settings.trust
const trustIcons = [Warehouse, Timer, ShieldCheck, Truck];

// Проекты в тёмной полосе каталога: весь диапазон площадей. Полный каталог — /proekty
const featured = ["dom-20", "dom-45", "dom-75", "dom-120"];

// Главная (ТЗ §7.2), с этапа 19 — по образцу BARN SYSTEM. Блоки без данных компании не выводятся;
// на тестовом сайте в них примеры (lib/demo.ts), а для каталога PDF и видео — заглушки.
export default async function Home() {
  const [projects, settings, slots] = await Promise.all([
    getCatalogProjects(),
    getSettings(),
    getDemoSlots(),
  ]);
  const minPrice = siteMinPrice(settings, projects);
  const houses = projects.filter((p) => p.category !== "banya");
  const areas = houses.map((p) => p.params.area);
  const picked = featured.map((slug) => projects.find((p) => p.slug === slug)).filter((p) => p !== undefined);
  const catalogCards = picked.length === featured.length ? picked : projects.slice(0, 4);
  const readyPhoto = projects.find((p) => p.slug === "dom-45")?.photos[0] ?? projects[0]?.photos[0];
  // Настоящее фото дома из настроек — в блок «О компании»; на первом экране — визуализация без фона
  const realPhoto = settings.heroPhoto;
  const production = settings.productionPhotos.slice(0, 4);

  return (
    <>
      {/* Первый экран: крупный заголовок слева, дом без фона справа, цифры доверия в строку */}
      <section className="overflow-hidden pt-6 pb-10 md:pt-10 md:pb-14">
        <div className="mx-auto w-full max-w-(--container-site) px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
            <div className="relative z-10">
              <h1 className="font-medium">
                <span className="block text-[clamp(3rem,7.4vw,6.75rem)] leading-[0.92] tracking-[-0.04em]">
                  Модульные дома
                </span>
                <span className="mt-5 block max-w-md text-2xl leading-snug tracking-tight md:text-[1.875rem]">
                  под ключ от производителя в Миассе
                </span>
              </h1>
              <p className="text-ink-muted mt-4 max-w-md text-lg">
                Доставка и монтаж по горнозаводской зоне и всей Челябинской области.
              </p>
              {minPrice && (
                <p className="mt-6 text-lg">
                  Цена <span className="text-brand text-2xl font-semibold">от {formatPrice(minPrice)}</span>
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href="#kviz" className={button({ size: "lg", arrow: true })}>
                  Рассчитать свой дом
                  <ButtonArrow className="size-9" />
                </a>
                {settings.whatsapp && (
                  <a
                    href={settings.whatsapp}
                    target="_blank"
                    rel="noopener"
                    data-goal="click_whatsapp"
                    className="hover:text-whatsapp inline-flex items-center gap-2 font-medium underline underline-offset-4"
                  >
                    <MessageCircle className="text-whatsapp size-5" aria-hidden />
                    Написать в WhatsApp
                  </a>
                )}
              </div>
            </div>
            <div className="relative lg:-mr-6">
              <Image
                src="/images/home/hero.webp"
                alt="Модульный дом МИШАЛЕ — визуализация"
                width={1457}
                height={617}
                fetchPriority="high"
                loading="eager"
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>

          {settings.trust.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 md:mt-10 lg:grid-cols-4 lg:gap-0">
              {settings.trust.map((t, i) => {
                const Icon = trustIcons[i % trustIcons.length];
                return (
                  <div
                    key={t.label}
                    className="lg:border-line flex items-start gap-3 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
                  >
                    <Icon className="text-ink mt-0.5 size-6 shrink-0" strokeWidth={1.5} aria-hidden />
                    <div>
                      <dt className="sr-only">{t.label}</dt>
                      <dd className="font-semibold">{t.value}</dd>
                      <dd className="text-ink-muted text-sm">{t.label}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          )}
        </div>
      </section>

      {/* Две карточки-входа: готовые проекты и свой проект */}
      <section aria-label="С чего начать" className="pb-6 md:pb-10">
        <div className="mx-auto grid w-full max-w-(--container-site) gap-4 px-4 md:grid-cols-2 md:px-6">
          <EntryCard
            title="Готовые проекты"
            text={
              areas.length
                ? `${houses.length} проектов от ${Math.min(...areas)} до ${Math.max(...areas)} м² с ценой и планировкой.`
                : "Проекты с ценой и планировкой."
            }
            href="/proekty"
            cta="Смотреть каталог"
            image={readyPhoto ? { src: readyPhoto.src, alt: readyPhoto.alt } : undefined}
          />
          <EntryCard
            title="Свой проект"
            text="Адаптируем планировку и отделку под ваши задачи и участок, посчитаем стоимость."
            href="#zayavka"
            cta="Обсудить проект"
            image={{ src: "/images/home/individual.webp", alt: "Чертежи дома на столе у окна — визуализация" }}
          />
        </div>
      </section>

      {/* О компании: текст слева, два фото справа */}
      <section className="py-12 md:py-20">
        <div className="mx-auto grid w-full max-w-(--container-site) gap-8 px-4 md:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12">
          <div>
            <Eyebrow className="text-ink-muted mb-3">О компании</Eyebrow>
            <h2 className="text-h2 font-medium tracking-tight md:text-[2.5rem] md:leading-[1.1]">
              Собираем дома в своём цехе в Миассе
            </h2>
            <p className="text-ink-muted mt-5">
              МИШАЛЕ — производитель модульных каркасных домов. Модули собираем под крышей, в цехе 3 000 м²,
              сразу с отделкой, окнами и инженерией — погода не влияет ни на сроки, ни на качество.
            </p>
            <p className="text-ink-muted mt-3">
              На участок дом приезжает готовыми модулями. Монтаж по Челябинской области — бесплатно.
            </p>
            <Link href="/proizvodstvo" className={`${button({ arrow: true })} mt-7`}>
              Подробнее о производстве
              <ButtonArrow className="size-8" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {realPhoto && (
              <figure className="rounded-card relative aspect-[4/5] overflow-hidden">
                <Image
                  src={realPhoto.src}
                  alt={realPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="object-cover"
                />
              </figure>
            )}
            <figure
              className={`rounded-card relative overflow-hidden ${realPhoto ? "aspect-[4/5]" : "col-span-2 aspect-[3/2]"}`}
            >
              <Image
                src="/images/home/evening.webp"
                alt="Модульный дом 75 м² вечером — визуализация"
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover"
              />
              <figcaption className="bg-ink/70 absolute right-3 bottom-3 rounded-full px-3 py-1 text-xs text-white">
                Визуализация
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <DemoFrame note={settings.demo.offer}>
        <Offer settings={settings} />
      </DemoFrame>

      {/* Тёмная полоса каталога */}
      <Section
        id="proekty"
        tone="dark"
        eyebrow="Каталог проектов"
        title="Проекты и цены"
        lead="Цена «от» — дом в комплектации «Стандарт» с террасой по проекту и монтажом. Доставка и фундамент — отдельно."
        action={
          <Link href="/proekty" className={button({ variant: "outlineLight", size: "sm", arrow: true })}>
            Все проекты
            <ButtonArrow className="size-7" />
          </Link>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {catalogCards.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <InStock settings={settings} />

      <Section
        id="kviz"
        tone="panel"
        eyebrow="Подбор за 1 минуту"
        title="Рассчитайте свой дом"
        lead="4 вопроса — и мы подберём проект и посчитаем стоимость под ключ."
      >
        <div className="max-w-3xl">
          <Quiz phone={settings.phone} />
        </div>
      </Section>

      <DemoSlotBlock slot={slots.catalog} />

      {/* Что входит в стоимость: строка с иконками и тонкими разделителями, как «Наши преимущества» в образце */}
      <Section eyebrow="Что входит в стоимость" title="Дом приезжает с отделкой, окнами и инженерией">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 xl:grid-cols-6 xl:gap-0">
          {settings.construction.map((g) => {
            const Icon = icons[g.title] ?? House;
            return (
              <li key={g.title} className="xl:border-line xl:border-l xl:px-5 xl:first:border-l-0 xl:first:pl-0">
                <Icon className="size-7" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-3 font-medium">{g.title}</h3>
                <p className="text-ink-muted mt-1 text-sm">{g.items[0]}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Производство: текст слева, лента настоящих фото цеха с подписями */}
      {production.length > 0 && (
        <section className="pb-12 md:pb-20">
          <div className="mx-auto grid w-full max-w-(--container-site) gap-8 px-4 md:px-6 lg:grid-cols-[0.75fr_2fr] lg:gap-10">
            <div>
              <Eyebrow className="text-ink-muted mb-3">Производство</Eyebrow>
              <h2 className="text-h2 font-medium tracking-tight md:text-[2.5rem] md:leading-[1.1]">
                Строим под крышей, а не на участке
              </h2>
              <p className="text-ink-muted mt-4">
                Модули собираются в крытом цехе по одной технологии и проверяются до отгрузки.
              </p>
              <Link href="/proizvodstvo" className="hover:text-brand mt-6 inline-flex items-center gap-3 font-medium">
                Как устроено производство
                <ButtonArrow tone="dark" className="size-7" />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {production.map((ph) => (
                <li key={ph.src}>
                  <div className="rounded-card relative aspect-[4/3] overflow-hidden md:aspect-[3/4] lg:aspect-[4/3]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width: 1024px) 18vw, (min-width: 768px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-ink-muted mt-2 text-sm">{ph.alt}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Video settings={settings} />
      <DemoFrame note={settings.demo.cases}>
        <Cases settings={settings} />
      </DemoFrame>
      <DemoFrame note={settings.demo.business}>
        <Business settings={settings} />
      </DemoFrame>
      <Steps settings={settings} />
      <LeadSection settings={settings} />

      <JsonLd<HomeAndConstructionBusiness>
        data={{
          "@context": "https://schema.org",
          "@type": "HomeAndConstructionBusiness",
          name: site.name,
          url: site.url,
          logo: `${site.url}/logo.svg`,
          telephone: settings.phone.href.replace("tel:", ""),
          ...(settings.email ? { email: settings.email } : {}),
          areaServed: "Челябинская область",
          ...(settings.vk ? { sameAs: [settings.vk] } : {}),
          ...(settings.address
            ? {
                address: {
                  "@type": "PostalAddress",
                  streetAddress: settings.address.text,
                  addressLocality: "Миасс",
                  addressRegion: "Челябинская область",
                  addressCountry: "RU",
                },
                geo: {
                  "@type": "GeoCoordinates",
                  latitude: settings.address.lat,
                  longitude: settings.address.lng,
                },
              }
            : {}),
        }}
      />
    </>
  );
}

// Карточка-вход на бежевом фоне: слева заголовок, текст и ссылка со стрелкой, справа фото
function EntryCard({
  title,
  text,
  href,
  cta,
  image,
}: {
  title: string;
  text: string;
  href: string;
  cta: string;
  image?: { src: string; alt: string };
}) {
  const inner = (
    <>
      <div className="flex flex-col p-5 md:p-7">
        <h2 className="text-2xl font-medium tracking-tight md:text-[1.75rem]">{title}</h2>
        <p className="text-ink-muted mt-2 text-sm">{text}</p>
        <span className="mt-auto inline-flex items-center gap-3 pt-6 font-medium">
          {cta}
          <span className="border-ink/30 group-hover:bg-dark group-hover:border-dark grid size-8 place-items-center rounded-full border transition-colors group-hover:text-white">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </span>
      </div>
      {image && (
        <div className="relative m-2 min-h-44 overflow-hidden rounded-[0.875rem] sm:min-h-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 25vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}
    </>
  );
  const cls = "group rounded-card bg-brand-soft grid min-h-56 sm:grid-cols-[1fr_1.15fr]";
  return href.startsWith("#") ? (
    <a href={href} className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
