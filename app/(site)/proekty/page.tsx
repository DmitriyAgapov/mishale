import type { Metadata } from "next";
import { LeadSection } from "@/components/blocks/common";
import { InStock } from "@/components/blocks/InStock";
import { Quiz } from "@/components/forms/Quiz";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProjectGroups } from "@/components/ProjectGroups";
import { Eyebrow, Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { getCatalogProjects, getSettings, siteMinPrice } from "@/lib/content";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Проекты модульных домов и бань — цены и планировки",
  description:
    "Модульные каркасные дома от 15 до 120 м², варианты с баней внутри и отдельные бани от производителя в Миассе: планировки, комплектации, цены.",
  alternates: { canonical: "/proekty" },
};

// Каталог (ТЗ §7.3): группы, подбор по назначению и площади, карточки «Скоро», квиз кнопкой, вопросы, форма
export default async function ProjectsPage() {
  const [projects, settings] = await Promise.all([getCatalogProjects(), getSettings()]);
  const minPrice = siteMinPrice(settings, projects);
  return (
    <>
      <Breadcrumbs items={[{ href: "/proekty", label: "Проекты и цены" }]} />
      <Section className="pt-6 md:pt-8">
        {/* Шапка: крупный заголовок слева, пояснение и цена справа — как первый экран главной */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Eyebrow className="text-ink-muted mb-3">Каталог</Eyebrow>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.035em]">
              Проекты модульных домов
            </h1>
          </div>
          <div className="text-ink-muted lg:pb-2">
            <p className="text-lg">
              Дома от 15 до 120 м², у средних и больших — вариант с баней внутри. Все дома собираются в нашем
              цеху в Миассе и приезжают на участок готовыми.
            </p>
            {minPrice && (
              <p className="mt-3">
                Цена <span className="text-brand text-xl font-semibold">от {formatPrice(minPrice)}</span> — дом
                в комплектации «Стандарт» с террасой по проекту и монтажом.
              </p>
            )}
          </div>
        </div>
        <div className="mt-10">
          <ProjectGroups projects={projects} phone={settings.phone} eagerCount={2} />
        </div>
      </Section>
      <InStock settings={settings} />
      {/* Квиз кнопкой (ТЗ §7.3): <details> раскрывается без JavaScript. Тёмная полоса — как каталог на главной */}
      <Section tone="dark">
        <details className="group">
          <summary className="flex cursor-pointer list-none flex-col gap-4 md:flex-row md:items-center md:justify-between [&::-webkit-details-marker]:hidden">
            <span>
              <span className="text-h2 block font-medium tracking-tight md:text-3xl">
                Не знаете, какой проект выбрать?
              </span>
              <span className="text-on-dark-muted mt-2 block text-lg">
                Ответьте на 4 вопроса — подберём проект и посчитаем стоимость под ключ.
              </span>
            </span>
            <span className={button({ variant: "light", size: "lg", arrow: true }) + " shrink-0 group-open:hidden"}>
              Рассчитать за 1 минуту
              <ButtonArrow tone="dark" className="size-9" />
            </span>
          </summary>
          <div className="text-ink mt-8 max-w-3xl">
            <Quiz phone={settings.phone} />
          </div>
        </details>
      </Section>
      <LeadSection
        settings={settings}
        title="Не нашли подходящий проект?"
        text="Расскажите, какой дом нужен, — подберём проект или адаптируем планировку и посчитаем стоимость под ключ."
      />
    </>
  );
}
