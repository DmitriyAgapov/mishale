import type { Metadata } from "next";
import { LeadSection, MapBlock } from "@/components/blocks/common";
import { DemoBadge, DemoFrame } from "@/components/demo/Demo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Eyebrow, Section } from "@/components/ui/Section";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Контакты — производство модульных домов в Миассе",
  description:
    "Телефон, мессенджеры и адрес цеха МИШАЛЕ в Миассе. Перезвоним и посчитаем стоимость дома под ключ.",
  alternates: { canonical: "/kontakty" },
};

// Контакты (ТЗ §7.10). Адрес, карта, режим работы и реквизиты выводятся, когда компания их пришлёт.
export default async function ContactsPage() {
  const s = await getSettings();
  const mapUrl = s.address ? `https://yandex.ru/maps/?pt=${s.address.lng},${s.address.lat}&z=16&l=map` : null;
  return (
    <>
      <Breadcrumbs items={[{ href: "/kontakty", label: "Контакты" }]} />
      <Section className="pt-6 md:pt-8">
        <Eyebrow className="text-ink-muted mb-3">Связаться с нами</Eyebrow>
        <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.95] font-medium tracking-[-0.035em]">
          Контакты
        </h1>
        {/* Тёмная карточка — как связаться, бежевая — где цех и реквизиты */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-card bg-dark flex flex-col gap-5 p-6 text-white md:p-8">
            <div>
              <p className="text-on-dark-muted text-sm">Телефон</p>
              <a
                href={s.phone.href}
                data-goal="click_phone"
                className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-medium tracking-tight hover:underline"
              >
                {s.phone.display}
              </a>
            </div>
            {s.email && (
              <div>
                <p className="text-on-dark-muted text-sm">Почта</p>
                <a href={`mailto:${s.email}`} className="text-lg font-medium hover:underline">
                  {s.email}
                </a>
              </div>
            )}
            {s.workHours && (
              <div>
                <p className="text-on-dark-muted text-sm">Режим работы</p>
                <p className="text-lg font-medium">
                  {s.workHours}
                  <DemoBadge note={s.demo.workHours} />
                </p>
              </div>
            )}
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              {s.whatsapp && (
                <a
                  href={s.whatsapp}
                  target="_blank"
                  rel="noopener"
                  data-goal="click_whatsapp"
                  className={button({ variant: "whatsapp" })}
                >
                  WhatsApp
                </a>
              )}
              {s.telegram && (
                <a
                  href={s.telegram}
                  target="_blank"
                  rel="noopener"
                  className={button({ variant: "outlineLight" })}
                >
                  Telegram
                </a>
              )}
              {s.vk && (
                <a href={s.vk} target="_blank" rel="noopener" className={button({ variant: "outlineLight" })}>
                  ВКонтакте
                </a>
              )}
            </div>
          </div>

          <div className="rounded-card bg-brand-soft flex flex-col gap-5 p-6 md:p-8">
            <div>
              <p className="text-ink-muted text-sm">Производство</p>
              <p className="text-2xl font-medium tracking-tight">
                {s.address ? s.address.text : "Собственный цех в Миассе"}
                <DemoBadge note={s.demo.address} />
              </p>
            </div>
            {mapUrl && (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener"
                className={button({ variant: "secondary", arrow: true }) + " self-start"}
              >
                Открыть на Яндекс Картах
                <ButtonArrow tone="dark" />
              </a>
            )}
            {s.legal && (
              <div className="border-ink/15 text-ink-muted mt-auto border-t pt-4 text-sm">
                <p>
                  {s.legal.name}
                  <DemoBadge note={s.demo.legal} />
                </p>
                <p>ИНН {s.legal.inn}</p>
                <p>ОГРН {s.legal.ogrn}</p>
              </div>
            )}
          </div>
        </div>
      </Section>
      <DemoFrame note={s.demo.address}>
        <MapBlock settings={s} />
      </DemoFrame>
      <LeadSection settings={s} title="Оставьте заявку" />
    </>
  );
}
