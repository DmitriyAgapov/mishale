import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  LeadSection,
  ProductionPhotos,
  TrustNumbers,
  Video,
  Warranty,
  WorkshopVsSite,
} from "@/components/blocks/common";
import { DemoFrame } from "@/components/demo/Demo";
import { Construction, Delivery, Steps } from "@/components/blocks/project";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Eyebrow, Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Производство модульных домов в Миассе — собственный цех 3 000 м²",
  description:
    "Модульные дома собираются в собственном крытом цеху 3 000 м² в Миассе: каркас из сухой сосны, утепление Knauf, окна Grain. Производство 2–4 недели, гарантия 5 лет.",
  alternates: { canonical: "/proizvodstvo" },
};

// «Производство» (ТЗ §7.5): фото цеха и монтажа — от компании; видео, люди, контроль качества
// и документы — когда компания пришлёт материалы.
export default async function ProductionPage() {
  const settings = await getSettings();
  // Широкое фото первого экрана — цех изнутри; если его нет, первое из фото цеха
  const cover = settings.productionPhotos[1] ?? settings.productionPhotos[0];
  return (
    <>
      <Breadcrumbs items={[{ href: "/proizvodstvo", label: "Производство" }]} />
      <Section className="pt-6 pb-0 md:pt-8 md:pb-0">
        {/* Шапка как в каталоге: крупный заголовок слева, пояснение и кнопка справа */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Eyebrow className="text-ink-muted mb-3">Производство</Eyebrow>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.035em]">
              Собственный крытый цех 3 000 м² в Миассе
            </h1>
          </div>
          <div className="lg:pb-2">
            <p className="text-ink-muted text-lg">
              Мы не строим дом на участке месяцами. Модули собираются под крышей по одной технологии и приезжают
              к вам готовыми: с отделкой, окнами и инженерией.
            </p>
            <Link href="/proekty" className={button({ size: "lg", arrow: true }) + " mt-6"}>
              Смотреть проекты
              <ButtonArrow className="size-9" />
            </Link>
          </div>
        </div>
        {cover && (
          <figure className="rounded-card bg-brand-soft relative mt-10 aspect-[4/3] overflow-hidden sm:aspect-[21/9]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(min-width: 1440px) 1376px, 100vw"
              className="object-cover"
            />
          </figure>
        )}
      </Section>
      <TrustNumbers settings={settings} />
      <DemoFrame note={settings.demo.productionPhotos}>
        <ProductionPhotos settings={settings} />
      </DemoFrame>
      <WorkshopVsSite settings={settings} title="Цех против стройки на участке" />
      <Construction settings={settings} />
      <Video settings={settings} />
      <Steps settings={settings} />
      <DemoFrame note={settings.demo.deliveryPhotos}>
        <Delivery settings={settings} />
      </DemoFrame>
      <DemoFrame note={settings.demo.warrantyItems}>
        <Warranty settings={settings} />
      </DemoFrame>
      <LeadSection settings={settings} />
    </>
  );
}
