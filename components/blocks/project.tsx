import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Minus } from "lucide-react";
import { DemoBadge } from "@/components/demo/Demo";
import { Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { LEAD_ANCHOR } from "@/components/layout/nav";
import { Lightbox, PhotoTrigger } from "@/components/Lightbox";
import { PhotoGrid } from "@/components/PhotoGrid";
import { projectPriceFrom } from "@/lib/content";
import type { Project, Settings } from "@/lib/content/schemas";
import { formatArea, formatPrice, keepUnits, pluralModules } from "@/lib/format";
import { cn } from "@/lib/cn";

// Блоки страницы проекта (ТЗ §7.4). Блок без данных не выводится.

// Сколько фото, кроме главного, показываем миниатюрами на первом экране; остальные — в блоке «Фото»
const HERO_THUMBS = 4;

export function ProjectHero({ project, settings }: { project: Project; settings: Settings }) {
  const photo = project.photos[0];
  const thumbs = project.photos.slice(1, 1 + HERO_THUMBS);
  const price = projectPriceFrom(project);
  const facts: Array<[string, string]> = [];
  facts.push(["Площадь", formatArea(project.params.area)]);
  facts.push(["Модули", pluralModules(project.params.modules)]);
  if (project.params.moduleSize) facts.push(["Размер модуля", project.params.moduleSize]);
  facts.push(["Производство", `${project.params.productionWeeks ?? settings.productionWeeks} недели`]);
  const tiers = project.packages.filter((p) => p.price);
  return (
    <section className="pt-4 pb-10 md:pb-16">
      <div className="mx-auto grid w-full max-w-(--container-site) gap-6 px-4 md:grid-cols-[1.35fr_1fr] md:gap-10 md:px-6 lg:gap-14">
        {/* Рамка 4:3: вертикальное фото не вытягивает первый экран. По клику — все фото проекта крупно */}
        <Lightbox photos={project.photos}>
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
            {photo?.render && (
              <figcaption className="bg-ink/70 absolute right-3 bottom-3 rounded-full px-3 py-1 text-xs text-white">
                Визуализация
              </figcaption>
            )}
          </figure>
          {/* Миниатюры под главным фото — как в карточках образца */}
          {thumbs.length > 0 && (
            <div className="mt-3 grid grid-cols-4 gap-2 md:gap-3">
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
          {project.stock.available && (
            <p className="bg-accent mb-3 self-start rounded-full px-3 py-1 text-sm font-semibold text-white">
              В наличии
              {project.stock.deliveryWeeks ? `, поставка за ${project.stock.deliveryWeeks} нед.` : ""}
            </p>
          )}
          <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] font-medium tracking-[-0.03em]">
            {keepUnits(project.title)}
          </h1>
          {project.summary && <p className="text-ink-muted mt-4">{project.summary}</p>}
          <dl className="mt-6 grid grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="border-ink/15 border-t py-3 pr-3">
                <dt className="text-ink-muted text-sm">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          {/* Цены комплектаций рядом с названием; без комплектаций — цена «от» */}
          {tiers.length > 0 ? (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {tiers.map((t) => (
                <li key={t.name} className="rounded-control bg-brand-soft px-4 py-3">
                  <a href="#komplektacii" className="block">
                    <span className="text-ink-muted text-sm">{t.name}</span>
                    <span className="block text-xl font-semibold">от {formatPrice(t.price!)}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-2xl font-semibold">
              {price ? `от ${formatPrice(price)}` : "Цена — по запросу"}
            </p>
          )}
          <DemoBadge note={project.demo.packages ?? project.demo.priceFrom} />
          {!price && <p className="text-ink-muted">Рассчитаем стоимость под ваш участок и комплектацию.</p>}
          <p className="text-ink-muted mt-2 text-sm">С монтажом. Доставка и фундамент — отдельно.</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={LEAD_ANCHOR} className={button({ size: "lg", arrow: true })}>
              Получить смету
              <ButtonArrow className="size-9" />
            </a>
            {settings.whatsapp && (
              <a
                href={`${settings.whatsapp}?text=${encodeURIComponent(`Здравствуйте! Интересует ${project.title}`)}`}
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
  );
}

export function SuitableFor({ project }: { project: Project }) {
  if (!project.suitableFor.length) return null;
  return (
    <Section eyebrow="Для кого" title="Кому подходит">
      <ul className="grid gap-x-6 gap-y-8 md:grid-cols-3">
        {project.suitableFor.map((s) => (
          <li key={s.title} className="border-ink/15 border-t pt-5">
            <h3 className="text-lg font-medium">{s.title}</h3>
            <p className="text-ink-muted mt-2">{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// Планировка как в образце GLASSHAVEN: слева площадь и список комнат, справа чертёж
export function FloorPlans({ project }: { project: Project }) {
  if (!project.plans.length) return null;
  return (
    <Section eyebrow="Внутри дома" title="Планировка">
      <div className="flex flex-col gap-10">
        {project.plans.map((p) => {
          const rooms = p.rooms;
          const total = rooms.reduce((sum, r) => sum + r.area, 0);
          return (
            <div
              key={p.src}
              className={cn(
                "grid gap-6 lg:gap-10",
                rooms.length > 0 && "lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]",
              )}
            >
              {rooms.length > 0 && (
                <div>
                  <p className="text-ink-muted text-sm">Площадь дома</p>
                  <p className="text-3xl font-medium tracking-tight">{formatArea(project.params.area)}</p>
                  <ul className="mt-6">
                    {rooms.map((r, i) => (
                      <li key={i} className="border-ink/15 flex justify-between gap-4 border-t py-2.5">
                        <span>{r.name}</span>
                        <span className="font-medium whitespace-nowrap">{formatArea(r.area)}</span>
                      </li>
                    ))}
                    <li className="border-ink/15 text-ink-muted flex justify-between gap-4 border-t pt-2.5 text-sm">
                      <span>Сумма площадей на плане</span>
                      <span className="whitespace-nowrap">{formatArea(Math.round(total * 100) / 100)}</span>
                    </li>
                  </ul>
                </div>
              )}
              {/* На телефоне чертёж — над списком комнат */}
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
              </figure>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function Gallery({ project }: { project: Project }) {
  // Главное фото и миниатюры уже на первом экране
  const rest = project.photos.slice(1 + HERO_THUMBS);
  if (!rest.length) return null;
  return (
    <Section title="Ещё фото">
      <PhotoGrid photos={rest} />
    </Section>
  );
}

// Комплектации рядом: последняя (самая полная) — тёмная карточка, «Своя» — строкой под ними
export function Packages({ project }: { project: Project }) {
  if (!project.packages.length) return null;
  const n = project.packages.length;
  return (
    <Section
      id="komplektacii"
      eyebrow="Цены"
      title="Комплектации и цены"
      lead="Цена — с монтажом на участке. Доставка и фундамент считаются отдельно."
    >
      <div className={cn("grid gap-4", n === 2 && "md:grid-cols-2", n >= 3 && "md:grid-cols-3")}>
        {project.packages.map((p, i) => {
          const dark = n > 1 && i === n - 1;
          return (
            <article
              key={p.name}
              className={cn(
                "rounded-card flex flex-col p-6 md:p-8",
                dark ? "bg-dark text-white" : "bg-brand-soft",
              )}
            >
              <h3 className="text-2xl font-medium tracking-tight">{p.name}</h3>
              <p className="mt-3 text-3xl font-semibold tracking-tight">
                {p.price ? formatPrice(p.price) : "По запросу"}
              </p>
              {p.priceDate && (
                <p className={cn("text-sm", dark ? "text-on-dark-muted" : "text-ink-muted")}>
                  Цена действует с {new Date(p.priceDate).toLocaleDateString("ru-RU")}
                </p>
              )}
              <ul className="mt-6 flex flex-col">
                {p.items.map((it) => {
                  // «Отдельно оплачиваются: …» — не входит в цену: прочерк вместо галочки
                  const extra = /^Отдельно оплачива/.test(it);
                  const Icon = extra ? Minus : Check;
                  return (
                    <li
                      key={it}
                      className={cn(
                        "flex gap-3 border-t py-2.5",
                        dark ? "border-white/15" : "border-ink/15",
                        extra && (dark ? "text-on-dark-muted" : "text-ink-muted"),
                      )}
                    >
                      <Icon
                        className={cn(
                          "mt-0.5 size-5 shrink-0",
                          dark || extra ? (dark ? "text-on-dark-muted" : "text-ink-muted") : "text-accent",
                        )}
                        aria-hidden
                      />
                      {it}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-auto pt-6">
                <a
                  href={LEAD_ANCHOR}
                  className={button({ variant: dark ? "light" : "primary", full: true, arrow: true })}
                >
                  Выбрать «{p.name}»
                  <ButtonArrow tone={dark ? "dark" : "light"} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="border-ink/20 rounded-card mt-4 flex flex-col gap-4 border p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-medium">Своя комплектация</h3>
          <p className="text-ink-muted mt-1">Соберём состав под ваши задачи и бюджет.</p>
        </div>
        <a href={LEAD_ANCHOR} className={button({ variant: "secondary", arrow: true }) + " shrink-0"}>
          Обсудить с менеджером
          <ButtonArrow tone="dark" />
        </a>
      </div>
    </Section>
  );
}

export function Options({ project }: { project: Project }) {
  if (!project.options.length) return null;
  return (
    <Section eyebrow="Можно добавить" title="Опции">
      <ul className="grid gap-x-10 md:grid-cols-2">
        {project.options.map((o) => (
          <li key={o.name} className="border-ink/15 flex justify-between gap-4 border-t py-3">
            <span>{o.name}</span>
            <span className="font-medium whitespace-nowrap">
              {o.price ? formatPrice(o.price) : "по запросу"}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function IncludedExtra({ project }: { project: Project }) {
  if (!project.included.length && !project.extra.length) return null;
  return (
    <Section title="Что входит в цену" tone="panel">
      <div className="grid gap-6 md:grid-cols-2">
        <ul className="flex flex-col gap-2">
          {project.included.map((i) => (
            <li key={i} className="flex gap-2">
              <Check className="text-accent mt-0.5 size-5 shrink-0" aria-hidden />
              {i}
            </li>
          ))}
        </ul>
        {project.extra.length > 0 && (
          <div>
            <h3 className="font-semibold">Оплачивается отдельно</h3>
            <ul className="mt-2 flex flex-col gap-2">
              {project.extra.map((i) => (
                <li key={i} className="text-ink-muted flex gap-2">
                  <Minus className="mt-0.5 size-5 shrink-0" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Section>
  );
}

export function CalcExample({ project }: { project: Project }) {
  const c = project.calcExample;
  if (!c) return null;
  return (
    <Section
      title="Пример расчёта под ключ"
      lead={`${c.city}, ${new Date(c.date).toLocaleDateString("ru-RU")}. Точная смета зависит от участка.`}
    >
      <table className="w-full max-w-2xl">
        <tbody>
          {c.rows.map((r) => (
            <tr key={r.name} className="border-line border-b">
              <td className="py-3">{r.name}</td>
              <td className="py-3 text-right font-semibold whitespace-nowrap">{formatPrice(r.sum)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="py-3 text-lg font-semibold">Итого</td>
            <td className="py-3 text-right text-lg font-semibold whitespace-nowrap">
              {formatPrice(c.total)}
            </td>
          </tr>
        </tfoot>
      </table>
    </Section>
  );
}

export function Specs({ project, settings }: { project: Project; settings: Settings }) {
  if (project.specs.length) {
    return (
      <Section eyebrow="Технология" title="Технические характеристики">
        <dl className="grid max-w-3xl gap-x-6 md:grid-cols-[auto_1fr]">
          {project.specs.map((s) => (
            <div key={s.name} className="contents">
              <dt className="border-line text-ink-muted border-b py-3">{s.name}</dt>
              <dd className="border-line border-b py-3 font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
    );
  }
  // Пока у проекта нет своих характеристик — общий состав конструкции
  return <Construction settings={settings} />;
}

export function Construction({ settings }: { settings: Settings }) {
  return (
    <Section
      eyebrow="Технология"
      title="Из чего строим"
      lead="Конструкция дома; где «Стандарт» и «Комфорт» отличаются — указано в пунктах."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {settings.construction.map((g) => (
          <div key={g.title} className="rounded-card bg-brand-soft p-5 md:p-6">
            <h3 className="text-lg font-medium">{g.title}</h3>
            <ul className="text-ink-muted mt-3 flex flex-col gap-2">
              {g.items.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="text-accent mt-0.5 size-4 shrink-0" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Steps({ settings }: { settings: Settings }) {
  return (
    <Section eyebrow="Как мы работаем" title="Как строим">
      {/* Номера «01, 02…» и тонкая линия сверху — как нумерация в образце */}
      <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {settings.steps.map((s, i) => (
          <li key={s.title} className="border-ink/15 border-t pt-5">
            <span className="text-brand text-3xl font-medium tracking-tight">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
            <p className="text-ink-muted mt-1">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Delivery({ settings }: { settings: Settings }) {
  if (!settings.delivery.length && !settings.deliveryPhotos.length) return null;
  return (
    <Section eyebrow="На участке" title="Доставка и монтаж">
      {/* Пункты колонками через тонкую линию сверху, с номером — как шаги работы */}
      <ul className="grid gap-x-6 gap-y-6 md:grid-cols-3">
        {settings.delivery.map((d, i) => (
          <li key={d} className="border-ink/15 border-t pt-4">
            <span className="text-brand text-sm font-medium">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-2 text-lg">{d}</p>
          </li>
        ))}
      </ul>
      <PhotoGrid photos={settings.deliveryPhotos} className="mt-8" />
    </Section>
  );
}

export function ProjectPager({ prev, next }: { prev?: Project; next?: Project }) {
  return (
    <div className="mt-8 flex justify-between gap-4">
      {prev ? (
        <Link
          href={`/proekty/${prev.slug}`}
          className="hover:text-brand flex items-center gap-2 font-semibold"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={`/proekty/${next.slug}`}
          className="hover:text-brand flex items-center gap-2 text-right font-semibold"
        >
          {next.title}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
