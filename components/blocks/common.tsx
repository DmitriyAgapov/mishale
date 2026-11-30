import Image from "next/image";
import Link from "next/link";
import { Building2, CalendarClock, Check, ShieldCheck, Snowflake, Wallet, X } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { Eyebrow, Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import type { Case, Settings } from "@/lib/content/schemas";
import { cn } from "@/lib/cn";
import { PhotoGrid } from "@/components/PhotoGrid";
import { CaseCard } from "@/components/CaseCard";
import { ButtonArrow } from "@/components/ui/ButtonArrow";

// Блоки, общие для главной, «Производства» и контактов (ТЗ §7.1)

export function TrustNumbers({ settings }: { settings: Settings }) {
  if (!settings.trust.length) return null;
  return (
    // Цифры крупно, колонки через тонкую линию сверху — как блок цифр в образце
    <section aria-label="Цифры о компании" className="py-8 md:py-12">
      <dl className="mx-auto grid w-full max-w-(--container-site) grid-cols-2 gap-x-6 gap-y-8 px-4 md:grid-cols-4 md:px-6">
        {settings.trust.map((t) => (
          <div key={t.label} className="border-ink/15 border-t pt-4">
            <dt className="sr-only">{t.label}</dt>
            <dd className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none font-medium tracking-tight">
              {t.value}
            </dd>
            <dd className="text-ink-muted mt-2">{t.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function WorkshopVsSite({
  settings,
  title = "Дом из цеха или стройка на участке",
}: {
  settings: Settings;
  title?: string;
}) {
  const rows = settings.workshopVsSite;
  if (!rows.length) return null;
  return (
    // Тёмный блок, как полоса каталога на главной. На телефоне — строки, на компьютере — таблица
    <Section
      eyebrow="Почему цех"
      title={title}
      lead="Почему мы собираем дома в цеху, а не на участке."
      tone="dark"
    >
      <div className="grid md:hidden">
        {rows.map((r) => (
          <div key={r.topic} className="border-t border-white/15 py-5">
            <h3 className="text-lg font-medium">{r.topic}</h3>
            <p className="mt-3 flex gap-2">
              <Check className="mt-0.5 size-5 shrink-0" aria-label="Цех" />
              {r.workshop}
            </p>
            <p className="text-on-dark-muted mt-2 flex gap-2">
              <X className="mt-0.5 size-5 shrink-0" aria-label="Стройка на участке" />
              {r.site}
            </p>
          </div>
        ))}
      </div>
      <table className="hidden w-full text-left md:table">
        <thead>
          <tr className="border-b border-white/15">
            <th scope="col" className="w-1/5 py-4 pr-6" />
            <th scope="col" className="py-4 pr-6 text-lg font-medium">
              Дом из цеха МИШАЛЕ
            </th>
            <th scope="col" className="text-on-dark-muted py-4 text-lg font-medium">
              Стройка на участке
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.topic} className="border-b border-white/15 last:border-0">
              <th scope="row" className="py-4 pr-6 font-medium">
                {r.topic}
              </th>
              <td className="py-4 pr-6">{r.workshop}</td>
              <td className="text-on-dark-muted py-4">{r.site}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}

// Панель с формой заявки: терракотовый блок со скруглением, слева — зачем оставлять заявку,
// справа — форма. Якорь #zayavka есть на каждой странице — на него ведут кнопки шапки и панели
export function FormPanel({
  settings,
  eyebrow = "Заявка",
  title,
  text,
  children,
}: {
  settings: Settings;
  eyebrow?: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section id="zayavka" className="scroll-mt-20 py-6 md:py-10">
      <div className="mx-auto w-full max-w-(--container-site) px-4 md:px-6">
        <div className="bg-brand rounded-card grid gap-8 px-5 py-8 text-white md:px-10 md:py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
          <div>
            <Eyebrow className="mb-3 text-white/70">{eyebrow}</Eyebrow>
            <h2 className="text-h2 font-medium tracking-tight md:text-[2.5rem] md:leading-[1.1]">{title}</h2>
            <p className="mt-3 text-lg text-white/80">{text}</p>
            <ul className="mt-6 hidden flex-col gap-2 lg:flex">
              {[
                "Перезвоним в рабочее время",
                "Ответим в MAX или Telegram, если удобнее",
                "Расчёт ни к чему не обязывает",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 size-5 shrink-0 text-white/70" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/70">Или позвоните сами</p>
            <a
              href={settings.phone.href}
              data-goal="click_phone"
              className="text-2xl font-medium tracking-tight hover:underline"
            >
              {settings.phone.display}
            </a>
          </div>
          <div className="text-ink">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function LeadSection({
  settings,
  title = "Обсудим ваш дом и участок",
  text = "Посчитаем полную стоимость под ключ: дом, фундамент, доставку и подключение.",
}: {
  settings: Settings;
  title?: string;
  text?: string;
}) {
  return (
    <FormPanel settings={settings} title={title} text={text}>
      <LeadForm form="contact" phone={settings.phone} />
    </FormPanel>
  );
}

// Гарантия (ТЗ §7.2 блок 13, §7.5). Срок — из настроек; что покрывает — список, когда компания его даст
export function Warranty({ settings }: { settings: Settings }) {
  return (
    // Слева срок крупно, справа что покрывает. Без бежевого фона: ниже на странице сразу идёт панель с формой
    <Section>
      <div className="border-ink/15 grid gap-6 border-t pt-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10">
        <div>
          <Eyebrow className="text-ink-muted mb-3">Гарантия</Eyebrow>
          <h2 className="text-h2 font-medium tracking-tight md:text-[2.5rem] md:leading-[1.1]">
            {settings.warrantyYears} лет по договору
          </h2>
          <ShieldCheck className="text-brand mt-6 size-10" aria-hidden />
        </div>
        <div className="text-lg md:pt-8">
          {settings.warrantyItems.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {settings.warrantyItems.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="text-success mt-1 size-5 shrink-0" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Гарантийный срок прописан в договоре. Менеджер до подписания расскажет, на что действует
              гарантия и как к ней обратиться.
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}

// Видео цеха и монтажа: главная и «Производство». Без звука, грузится только по нажатию (preload="none")
export function Video({ settings }: { settings: Settings }) {
  const v = settings.video;
  if (!v) return null;
  return (
    // Панель как у формы заявки (FormPanel): слева текст и этапы, справа видео — без пустого места сбоку
    <section className="scroll-mt-20 py-6 md:py-10">
      <div className="mx-auto w-full max-w-(--container-site) px-4 md:px-6">
        <div className="bg-brand-soft rounded-card grid gap-8 px-5 py-8 md:px-10 md:py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-14">
          <div>
            <Eyebrow className="text-ink-muted mb-3">Видео</Eyebrow>
            <h2 className="text-h2 font-medium tracking-tight md:text-[2.5rem] md:leading-[1.1]">
              Как мы везём и ставим дом
            </h2>
            <p className="text-ink-muted mt-3 text-lg">
              Модули выезжают из цеха готовыми — установка на участке за 1–2 дня.
            </p>
            <ol className="mt-6 flex flex-col gap-3">
              {[
                "Модули собирают и отделывают в цеху",
                "Кран грузит модули на машину",
                "На участке модули ставят на фундамент и соединяют",
              ].map((t, i) => (
                <li key={t} className="flex items-baseline gap-3">
                  <span className="text-brand w-6 shrink-0 text-sm font-semibold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
          <figure>
            <video
              controls
              playsInline
              muted
              preload="none"
              poster={v.poster ?? undefined}
              className="rounded-card bg-ink aspect-video w-full"
            >
              <source src={v.file} type="video/mp4" />
              Видео не поддерживается браузером.
            </video>
            <figcaption className="text-ink-muted mt-3 text-sm">{v.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

// «Строим под крышей, а не на участке» — главная и страницы домов в наличии:
// три карточки с фото цеха и коротко, чем цех лучше стройки на участке
export function WorkshopCards({ settings }: { settings: Settings }) {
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
  if (!workshop.length) return null;
  return (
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
  );
}

// Сезонное предложение (02 §6.4): главная и страницы проектов.
// Тёмная карточка выделяется среди светлых блоков: слева условия и срок, справа выгоды списком
export function Offer({ settings }: { settings: Settings }) {
  const o = settings.offer;
  if (!o) return null;
  const until = o.until
    ? new Date(o.until).toLocaleDateString("ru-RU", { day: "numeric", month: "long" })
    : null;
  return (
    <Section>
      <div className="rounded-card bg-brand relative overflow-hidden px-6 py-10 text-white md:px-12 md:py-14">
        {/* Декоративные снежинки — только фон */}
        <Snowflake
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-10 size-56 text-white/10 md:size-72"
          strokeWidth={1}
        />
        <Snowflake
          aria-hidden
          className="pointer-events-none absolute -bottom-8 left-1/3 hidden size-32 text-white/5 md:block"
          strokeWidth={1}
        />
        <div className="relative grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-bold tracking-wide uppercase">
              <Snowflake className="size-4" aria-hidden />
              Предложение сезона
            </p>
            <h2 className="text-h2 mt-4 font-medium tracking-tight md:text-4xl">{o.title}</h2>
            <p className="mt-4 text-lg text-white/85">{o.text}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#zayavka"
                className={cn(button({ size: "lg" }), "text-brand bg-white hover:bg-white/90")}
              >
                Забронировать место
              </a>
              {until && (
                <p className="flex items-center gap-2 font-semibold text-white/90">
                  <CalendarClock className="size-5 shrink-0" aria-hidden />
                  Действует до {until}
                </p>
              )}
            </div>
          </div>
          {o.points.length > 0 && (
            <ul className="flex flex-col gap-3">
              {o.points.map((p) => (
                <li key={p} className="rounded-control flex gap-3 bg-white/10 p-4 text-lg">
                  <Check className="mt-1 size-5 shrink-0" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}

// Построенные дома (02 §6.6): карточки как у проектов, у каждого дома своя страница.
// На главной — все дома и ссылка на список, на странице проекта — только дома этого проекта
export function Cases({
  settings,
  items = settings.cases,
  title = "Построенные дома",
  lead = "Дома, которые мы уже собрали и поставили.",
  showAll = false,
}: {
  settings: Settings;
  items?: Case[];
  title?: string;
  lead?: string;
  // Кнопка «Все построенные дома» справа от заголовка
  showAll?: boolean;
}) {
  if (!items.length) return null;
  return (
    <Section
      eyebrow="Наши дома"
      title={title}
      lead={lead}
      action={
        showAll && (
          <Link href="/postroennye" className={button({ variant: "secondary", size: "sm", arrow: true })}>
            Все построенные дома
            <ButtonArrow tone="dark" className="size-7" />
          </Link>
        )
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <CaseCard key={c.slug} item={c} />
        ))}
      </div>
    </Section>
  );
}

export function Business({ settings }: { settings: Settings }) {
  const b = settings.business;
  if (!b) return null;
  return (
    <Section title="Для бизнеса" tone="surface">
      <div className="grid gap-8 md:grid-cols-2 md:items-start">
        <div className="flex gap-4">
          <Building2 className="text-brand size-10 shrink-0" aria-hidden />
          <p className="text-lg">{b.text}</p>
        </div>
        <ul className="flex flex-col gap-2 text-lg">
          {b.items.map((i) => (
            <li key={i} className="flex gap-2">
              <Check className="text-accent mt-1 size-5 shrink-0" aria-hidden />
              {i}
            </li>
          ))}
        </ul>
      </div>
      <a href="#zayavka" className={`${button({ variant: "secondary" })} mt-8`}>
        Обсудить заказ партии
      </a>
    </Section>
  );
}

// Кредит и рассрочка — страницы проектов и домов в наличии
export function Financing({ settings }: { settings: Settings }) {
  if (!settings.financing.length) return null;
  return (
    <Section title="Кредит и рассрочка">
      <div className="grid gap-4 md:grid-cols-3">
        {settings.financing.map((f) => (
          <article key={f.title} className="rounded-card border-line border p-5">
            <Wallet className="text-brand size-8" aria-hidden />
            <h3 className="text-h3 mt-3 font-semibold">{f.title}</h3>
            <p className="text-ink-muted mt-2">{f.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

// Фото цеха — «Производство»
export function ProductionPhotos({ settings }: { settings: Settings }) {
  if (!settings.productionPhotos.length) return null;
  return (
    <Section
      eyebrow="Производство"
      title="Наш цех"
      lead="Модули собираются под крышей, по одной технологии, и проверяются до отгрузки."
    >
      <PhotoGrid photos={settings.productionPhotos} visible={6} />
    </Section>
  );
}

// Карта и как доехать — контакты. Виджет Яндекс Карт без ключа
export function MapBlock({ settings }: { settings: Settings }) {
  const a = settings.address;
  if (!a) return null;
  const point = `${a.lng},${a.lat}`;
  return (
    <Section eyebrow="Цех в Миассе" title="Как доехать">
      {/* Карта на всю ширину контейнера, без адреса и описания проезда рядом (решение пользователя от 12.11.2026) */}
      <iframe
        title={`Карта: ${a.text}`}
        src={`https://yandex.ru/map-widget/v1/?ll=${point}&z=15&pt=${point},pm2rdm`}
        loading="lazy"
        className="rounded-card border-line h-[30rem] w-full border md:h-[36rem]"
      />
    </Section>
  );
}
