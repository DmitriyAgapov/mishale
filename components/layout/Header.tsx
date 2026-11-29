import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { getSettings } from "@/lib/content";
import { button } from "@/components/ui/button";
import { ButtonArrow } from "@/components/ui/ButtonArrow";
import { MobileMenu } from "./MobileMenu";
import { LEAD_ANCHOR, nav } from "./nav";

// Один адаптивный блок. Меню на телефоне — <details>, без JavaScript.
export async function Header() {
  const s = await getSettings();
  return (
    <header className="bg-bg/90 sticky top-0 z-40 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-(--container-site) items-center gap-4 px-4 md:h-20 md:px-6">
        <Link href="/" className="shrink-0" aria-label="МИШАЛЕ — на главную">
          <Image
            src="/logo.svg"
            alt="МИШАЛЕ"
            width={116}
            height={48}
            className="h-10 w-auto md:h-12"
            loading="eager"
          />
        </Link>

        {/* Полное меню — с lg: на меньших ширинах вместе с телефоном и кнопкой оно не помещается */}
        <nav aria-label="Основное меню" className="mx-auto hidden gap-8 lg:flex">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className="text-ink hover:text-brand text-[0.9375rem]">
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-5 md:flex lg:ml-0">
          <a
            href={s.phone.href}
            data-goal="click_phone"
            className="hover:text-brand flex items-center gap-2 font-medium whitespace-nowrap"
          >
            <Phone className="size-4" aria-hidden />
            {s.phone.display}
          </a>
          <a href={LEAD_ANCHOR} className={button({ variant: "primary", size: "sm", arrow: true })}>
            Рассчитать стоимость
            <ButtonArrow className="size-7" />
          </a>
        </div>

        <MobileMenu className="group ml-auto md:ml-0 lg:hidden">
          <summary
            className="border-ink/20 flex size-11 rounded-full cursor-pointer list-none items-center justify-center border [&::-webkit-details-marker]:hidden"
            aria-label="Меню"
          >
            <Menu className="size-6 group-open:hidden" aria-hidden />
            <X className="hidden size-6 group-open:block" aria-hidden />
          </summary>
          <div className="border-line bg-bg shadow-card absolute inset-x-0 top-16 border-b px-4 pb-6 md:top-20 md:px-6">
            <nav aria-label="Меню на телефоне" className="flex flex-col">
              {nav.map((i) => (
                <Link key={i.href} href={i.href} className="border-line border-b py-4 text-lg font-medium">
                  {i.label}
                </Link>
              ))}
            </nav>
            <a href={s.phone.href} className="mt-4 flex items-center gap-2 text-lg font-medium">
              <Phone className="size-5" aria-hidden />
              {s.phone.display}
            </a>
          </div>
        </MobileMenu>
      </div>
    </header>
  );
}
