import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { caseHref, type CaseItem } from "@/lib/content";
import { keepUnits } from "@/lib/format";

// Построенный дом — карточка как у проекта каталога: фото 16:10, бежевый низ, кнопка «Смотреть».
// Вместо цены — город и когда сдали; ведёт на страницу дома /postroennye/<slug>
export function CaseCard({ item }: { item: CaseItem }) {
  const photo = item.photos[0];
  return (
    <Link
      href={caseHref(item)}
      className="group rounded-card bg-brand-soft text-ink flex flex-col overflow-hidden"
    >
      <div className="bg-line relative aspect-[16/10] overflow-hidden">
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1440px) 450px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <span className="bg-surface/90 text-ink absolute top-3 left-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium">
          <MapPin className="size-3.5" aria-hidden />
          {item.city}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="text-lg font-medium">{keepUnits(item.title)}</h3>
        <p className="text-ink-muted text-sm">{[item.size, item.date].filter(Boolean).join(" · ")}</p>
        <p className="text-ink-muted mt-2 line-clamp-2 text-sm">{item.text}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <p className="text-ink-muted text-sm">{item.photos.length} фото</p>
          <span className="border-ink/25 group-hover:bg-dark group-hover:border-dark inline-flex items-center gap-2 rounded-full border py-1 pr-1 pl-3 text-sm transition-colors group-hover:text-white">
            Смотреть
            <span className="bg-dark group-hover:text-ink grid size-6 place-items-center rounded-full text-white group-hover:bg-white">
              <ArrowRight className="size-3.5" aria-hidden />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
