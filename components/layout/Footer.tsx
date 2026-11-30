import Image from "next/image";
import Link from "next/link";
import { getSettings } from "@/lib/content";
import { nav } from "./nav";

// Подвал — тёмный блок со скруглением, как в образце BARN SYSTEM. Логотип — оригинал клиента (public/logo.png), как в шапке.
export async function Footer() {
  const s = await getSettings();
  const link = "hover:text-white transition-colors";
  return (
    <footer className="mt-auto px-2 pb-24 md:px-4 md:pb-4">
      <div className="bg-dark text-on-dark-muted mx-auto w-full max-w-[calc(var(--container-site)+2rem)] rounded-[1.75rem] md:rounded-[2rem]">
        <div className="mx-auto grid w-full max-w-(--container-site) gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-6 md:py-14">
          <div>
            <Link href="/" className="inline-block" aria-label="МИШАЛЕ — на главную">
              <Image src="/logo.png" alt="МИШАЛЕ" width={145} height={60} className="h-12 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs">Модульные каркасные дома под ключ от производителя в Миассе.</p>
          </div>

          <nav aria-label="Разделы сайта" className="flex flex-col gap-3">
            <Link href="/" className={`text-white ${link}`}>
              Главная
            </Link>
            {nav.map((i) => (
              <Link key={i.href} href={i.href} className={`text-white ${link}`}>
                {i.label}
              </Link>
            ))}
            <Link href="/politika" className={`mt-3 text-sm ${link}`}>
              Политика обработки персональных данных
            </Link>
            <Link href="/soglasie" className={`text-sm ${link}`}>
              Согласие на обработку персональных данных
            </Link>
          </nav>

          <address className="flex flex-col gap-2 not-italic">
            <a href={s.phone.href} className="text-xl font-medium text-white hover:text-white/80">
              {s.phone.display}
            </a>
            {s.email && (
              <a href={`mailto:${s.email}`} className={link}>
                {s.email}
              </a>
            )}
            {(s.max || s.vk) && (
              <span className="flex flex-wrap gap-x-5 gap-y-2">
                {s.max && (
                  <a href={s.max} target="_blank" rel="noopener" className={`underline underline-offset-4 ${link}`}>
                    MAX
                  </a>
                )}
                {s.vk && (
                  <a href={s.vk} target="_blank" rel="noopener" className={`underline underline-offset-4 ${link}`}>
                    ВКонтакте
                  </a>
                )}
              </span>
            )}
            {s.address && <span className="mt-2">{s.address.text}</span>}
            {s.workHours && <span>{s.workHours}</span>}
            {s.legal && (
              <span className="mt-2 text-sm">
                {s.legal.name}, ИНН {s.legal.inn}, ОГРН {s.legal.ogrn}
              </span>
            )}
          </address>
        </div>
      </div>
    </footer>
  );
}
