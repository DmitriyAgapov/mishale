import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  Frame,
  House,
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
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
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

// Картинка первого экрана: вечер, дом в правой половине кадра, слева место под текст.
// Дом 75 м² вечером (site-assets/render-pack/hero/hero.png, увеличен в 4 раза и ужат до 3840 px). Барнхаус hero-2.png не взяли
const heroImage = {
  alt: "Модульный дом МИШАЛЕ вечером на участке — визуализация",
  // Широкий кадр 3:2 — компьютер (от 1024 px): дом справа, слева место под текст
  wide: { src: "/images/home/hero-evening.webp", width: 3840, height: 2560 },
  // Вертикальная обрезка — телефон и планшет: правая часть дома с крыльцом крупно, снизу газон под текст
  narrow: { src: "/images/home/hero-evening-mobile.webp", width: 1200, height: 1335 },
};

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
  // Три карточки «Строим под крышей»: фото цеха и коротко, чем цех лучше стройки на участке
  const ph = settings.productionPhotos;
  const workshop = [
    {
      photo: ph[1],
      title: "Крытый цех 3 000 м²",
      text: "Сборка не зависит от дождя и снега, материалы хранятся под крышей и не мокнут.",
    },
    {
      photo: ph[3],
      title: "Одна технология на каждом модуле",
      text: "Каркас из сухой сосны, утепление Knauf, ветрозащита — одинаково на каждом модуле, с проверкой до отгрузки.",
    },
    {
      photo: ph[2],
      title: "Модули приезжают готовыми",
      text: "С отделкой, окнами и инженерией. Пока идёт сборка, на участке готовят фундамент.",
    },
  ].filter((w) => w.photo);

  return (
    <>
      {/* Первый экран: вечерняя картинка на всю ширину, текст белым поверх затемнения слева (решение пользователя от 29.11.2026).
          Картинка — heroImage: дом в правой половине кадра, слева спокойное небо и лес под текст */}
      {/* Телефон: картинка полосой сверху, текст под ней на тёмном фоне — дом виден, текст сразу под рукой.
          Компьютер (lg): картинка фоном всей секции, текст поверх затемнения слева. Высота — половина ширины экрана,
          но не выше окна (минус шапка 5rem) и не ниже 44rem: на ультрашироких мониторах картинка 3:2 не растягивается
          в 2–3 раза и дом не обрезается */}
      <section className="bg-dark relative isolate overflow-hidden">
        {/* Телефон и планшет: под всей секцией — та же обрезка, размытая и затемнённая (48 px, 0,3 КБ; фоном CSS,
            поэтому на компьютере, где слой скрыт, не скачивается) */}
        <div
          aria-hidden
          className="absolute inset-0 -z-20 scale-125 bg-cover bg-bottom blur-2xl lg:hidden"
          style={{ backgroundImage: "url(/images/home/hero-evening-blur.webp)" }}
        />
        <div aria-hidden className="bg-dark/55 absolute inset-0 -z-20 lg:hidden" />
        {/* Чёткий кадр. Телефон и планшет — вертикальная обрезка в своих пропорциях сверху: дом крупно, видна правая
            часть с крыльцом и дверью; низ кадра растворяется в размытый фон. Компьютер — широкий кадр фоном всей секции */}
        <div className="absolute inset-x-0 top-0 -z-10 aspect-[1200/1335] [mask-image:linear-gradient(to_bottom,#000_65%,transparent)] lg:inset-0 lg:aspect-auto lg:[mask-image:none]">
          <HeroPicture />
          {/* Затемнение под текст: на телефоне снизу вверх, на компьютере слева направо */}
          <div
            aria-hidden
            className="from-dark/70 absolute inset-0 bg-gradient-to-t to-transparent to-50% lg:bg-gradient-to-r lg:from-black/75 lg:via-black/35 lg:via-50% lg:to-transparent lg:to-100%"
          />
        </div>
        <div className="relative mx-auto flex w-full max-w-(--container-site) px-4 pt-[min(76vw,34rem)] pb-10 md:px-6 lg:h-[min(calc(100svh_-_5rem),50vw)] lg:min-h-[44rem] lg:items-center lg:py-20">
          <div className="max-w-xl text-white">
            <h1 className="font-medium">
              <span className="block text-[clamp(3rem,7.4vw,6.75rem)] leading-[0.92] tracking-[-0.04em]">
                Модульные дома
              </span>
              <span className="mt-5 block max-w-md text-2xl leading-snug tracking-tight md:text-[1.875rem]">
                под ключ от производителя в Миассе
              </span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-white/80">
              Доставка и монтаж по горнозаводской зоне и всей Челябинской области.
            </p>
            {minPrice && (
              <p className="mt-6 text-lg">
                Цена <span className="text-2xl font-semibold">от {formatPrice(minPrice)}</span>
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#kviz" className={button({ variant: "light", size: "lg", arrow: true })}>
                Рассчитать свой дом
                <ButtonArrow tone="dark" className="size-9" />
              </a>
              {settings.whatsapp && (
                <a
                  href={settings.whatsapp}
                  target="_blank"
                  rel="noopener"
                  data-goal="click_whatsapp"
                  className="inline-flex items-center gap-2 font-medium underline underline-offset-4 hover:text-white/80"
                >
                  <WhatsAppIcon className="text-whatsapp size-5" />
                  Написать в WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Цифры доверия — строкой под картинкой */}
      <section aria-label="Коротко о компании" className="pt-8 pb-10 md:pt-10 md:pb-14">
        <div className="mx-auto w-full max-w-(--container-site) px-4 md:px-6">
          {settings.trust.length > 0 && (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4 lg:gap-0">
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
            image={{
              src: "/images/home/individual.webp",
              alt: "Чертежи дома на столе у окна — визуализация",
            }}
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

      {/* Квиз: тёмный блок в две колонки — слева что получите, справа сами вопросы */}
      <Section id="kviz" tone="dark">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
          <div>
            <Eyebrow className="text-on-dark-muted mb-3">Подбор за 1 минуту</Eyebrow>
            <h2 className="text-h2 font-medium tracking-tight md:text-[2.5rem] md:leading-[1.1]">
              Подберём дом под ваши задачи
            </h2>
            <p className="text-on-dark-muted mt-3 text-lg">
              Ответьте на 4 вопроса — предложим подходящие проекты и посчитаем стоимость под ключ.
            </p>
            <ul className="mt-6 hidden flex-col lg:flex">
              {[
                "Проекты под ваше назначение и площадь",
                "Стоимость под ключ: дом, фундамент, доставка",
                "Расчёт — звонком или в мессенджер",
              ].map((t, i) => (
                <li key={t} className="flex gap-4 border-t border-white/15 py-3">
                  <span className="text-on-dark-muted w-6 shrink-0 text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-ink">
            <Quiz phone={settings.phone} />
          </div>
        </div>
      </Section>

      <DemoSlotBlock slot={slots.catalog} />

      {/* Что входит в стоимость: строка с иконками и тонкими разделителями, как «Наши преимущества» в образце */}
      <Section eyebrow="Что входит в стоимость" title="Дом приезжает с отделкой, окнами и инженерией">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 xl:grid-cols-6 xl:gap-0">
          {settings.construction.map((g) => {
            const Icon = icons[g.title] ?? House;
            return (
              <li
                key={g.title}
                className="xl:border-line xl:border-l xl:px-5 xl:first:border-l-0 xl:first:pl-0"
              >
                <Icon className="size-7" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-3 font-medium">{g.title}</h3>
                <p className="text-ink-muted mt-1 text-sm">{g.items[0]}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Производство: заголовок сверху, три карточки с фото цеха — как блоки преимуществ в образце */}
      {workshop.length > 0 && (
        <Section
          eyebrow="Производство"
          title="Строим под крышей, а не на участке"
          lead="Модули собираются в крытом цехе по одной технологии и проверяются до отгрузки."
          action={
            <Link href="/proizvodstvo" className={button({ variant: "secondary", size: "sm", arrow: true })}>
              Как устроено производство
              <ButtonArrow tone="dark" className="size-7" />
            </Link>
          }
        >
          <ul className="grid gap-4 md:grid-cols-3">
            {workshop.map(({ photo, title, text }) => (
              <li key={title} className="rounded-card bg-brand-soft flex flex-col overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1440px) 450px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <h3 className="text-lg font-medium">{title}</h3>
                  <p className="text-ink-muted mt-2">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Video settings={settings} />
      <DemoFrame note={settings.demo.cases}>
        <Cases settings={settings} showAll />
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

// Картинка первого экрана: <picture> с двумя кадрами (art direction, getImageProps из next/image).
// Браузер грузит только один: обрезку на телефоне и планшете, широкий кадр на компьютере
function HeroPicture() {
  const common = {
    alt: heroImage.alt,
    sizes: "100vw",
    fetchPriority: "high" as const,
    loading: "eager" as const,
  };
  const {
    props: { srcSet: wide },
  } = getImageProps({ ...common, ...heroImage.wide });
  const {
    props: { srcSet: narrow, ...rest },
  } = getImageProps({ ...common, ...heroImage.narrow });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={wide} />
      <source srcSet={narrow} />
      <img
        {...rest}
        alt={heroImage.alt}
        className="absolute inset-0 size-full object-cover lg:object-[70%_60%]"
      />
    </picture>
  );
}
