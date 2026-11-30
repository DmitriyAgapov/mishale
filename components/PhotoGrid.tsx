import Image from "next/image";
import type { SiteImage } from "@/lib/content/schemas";
import { cn } from "@/lib/cn";
import { Lightbox, PhotoTrigger } from "@/components/Lightbox";

// Сетка фото одного размера (4:3): фото с телефона бывают и вертикальные, и горизонтальные
// По клику фото открывается крупно (Lightbox), листаются все фото сетки, включая скрытые.
// visible — сколько фото показать сразу; остальные — под кнопкой «Показать ещё» (<details>, работает без JavaScript)
// slider — на телефоне лента с прокруткой пальцем (scroll-snap, без JavaScript), с md — обычная сетка
export function PhotoGrid({
  photos,
  cols = 3,
  visible,
  slider = false,
  className,
}: {
  photos: SiteImage[];
  cols?: 2 | 3 | 4;
  visible?: number;
  slider?: boolean;
  className?: string;
}) {
  if (!photos.length) return null;
  if (visible && photos.length > visible) {
    const more = photos.length - visible;
    return (
      <Lightbox photos={photos}>
        <div className={className}>
          <Grid photos={photos.slice(0, visible)} cols={cols} />
          <details className="group mt-3">
            <summary className="border-ink/20 hover:border-ink rounded-full mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 border px-5 font-medium group-open:mb-3 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Показать ещё {more} фото</span>
              <span className="hidden group-open:inline">Свернуть</span>
            </summary>
            <Grid photos={photos.slice(visible)} cols={cols} offset={visible} />
          </details>
        </div>
      </Lightbox>
    );
  }
  return (
    <Lightbox photos={photos}>
      <Grid photos={photos} cols={cols} slider={slider} className={className} />
    </Lightbox>
  );
}

// offset — номер первого фото этой сетки в общем списке Lightbox
function Grid({
  photos,
  cols,
  offset = 0,
  slider = false,
  className,
}: {
  photos: SiteImage[];
  cols: 2 | 3 | 4;
  offset?: number;
  slider?: boolean;
  className?: string;
}) {
  // Ширина фото при контенте заданной ширины: промежутки между колонками — 12 px (gap-3)
  const photoWidth = (content: number) => Math.ceil((content - 12 * (cols - 1)) / cols);
  return (
    <div
      className={cn(
        // Лента выходит за поля контейнера (px-4) до краёв экрана, следующее фото выглядывает справа
        slider
          ? "-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
          : "grid grid-cols-2 gap-3",
        cols === 3 && "md:grid-cols-3",
        cols === 4 && "md:grid-cols-4",
        className,
      )}
    >
      {photos.map((p, i) => (
        <figure
          key={p.src}
          className={cn(
            "rounded-control bg-surface relative aspect-[4/3] overflow-hidden",
            slider && "w-[85%] shrink-0 snap-start md:w-auto",
          )}
        >
          <PhotoTrigger index={offset + i} alt={p.alt} />
          <Image
            src={p.src}
            alt={p.alt}
            width={p.width}
            height={p.height}
            sizes={`(min-width: 1440px) ${photoWidth(1312)}px, (min-width: 1216px) ${photoWidth(1168)}px, (min-width: 768px) ${Math.round(100 / cols)}vw, ${slider ? 85 : 50}vw`}
            className="h-full w-full object-cover"
          />
          {p.render && (
            <figcaption className="bg-ink/70 absolute right-2 bottom-2 rounded-full px-2 py-0.5 text-xs text-white">
              Визуализация
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
