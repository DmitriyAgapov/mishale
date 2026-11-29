import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DemoBadge } from "@/components/demo/Demo";
import { projectPriceFrom } from "@/lib/content";
import type { Project } from "@/lib/content/schemas";
import { formatArea, formatPrice, keepUnits, pluralModules } from "@/lib/format";

// Число спален по комнатам первой планировки: «2 спальни». Без планировки — пусто
function bedrooms(project: Project): string | null {
  const n = (project.plans[0]?.rooms ?? []).filter((r) => /спальн/i.test(r.name)).length;
  if (!n) return null;
  const word =
    n % 10 === 1 && n % 100 !== 11
      ? "спальня"
      : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)
        ? "спальни"
        : "спален";
  return `${n} ${word}`;
}

// Карточка в стиле образца BARN SYSTEM: фото сверху, бежевый низ, цена «от» и контурная кнопка-«таблетка».
// eager — карточка на первом экране: картинка грузится сразу, первая — с высоким приоритетом (главный кадр каталога)
export function ProjectCard({ project, eager }: { project: Project; eager?: "first" | "visible" }) {
  const photo = project.photos[0];
  const price = projectPriceFrom(project);
  return (
    <Link
      href={`/proekty/${project.slug}`}
      data-card
      data-p={project.purposes.join(" ")}
      className="group rounded-card bg-brand-soft text-ink flex flex-col overflow-hidden"
    >
      <div className="bg-line relative aspect-[16/10] overflow-hidden">
        {photo && (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1440px) 644px, (min-width: 640px) 50vw, 100vw"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager === "first" ? "high" : undefined}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {project.stock.available && (
            <span className="bg-accent rounded-full px-3 py-1 text-sm font-semibold text-white">
              В наличии
            </span>
          )}
          {project.banyaVariant?.published && (
            <span className="bg-surface/90 text-ink rounded-full px-3 py-1 text-sm font-semibold">
              Есть вариант с баней
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="text-lg font-medium">{keepUnits(project.title)}</h3>
        <p className="text-ink-muted text-sm">
          {[formatArea(project.params.area), pluralModules(project.params.modules), bedrooms(project)]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <p className="font-semibold">
            {price ? `от ${formatPrice(price)}` : "Цена по запросу"}
            <DemoBadge note={project.demo.packages ?? project.demo.priceFrom} />
          </p>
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
