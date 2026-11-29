import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  // Подпись раздела мелкими заглавными над заголовком («О КОМПАНИИ» в образце)
  eyebrow?: string;
  title?: string;
  lead?: string;
  // dark — тёмный блок со скруглением внутри страницы, как полоса каталога в образце;
  // panel — бежевая панель со скруглением (полоса с формой заявки в образце)
  tone?: "default" | "surface" | "brand" | "dark" | "panel";
  // Справа от заголовка: например, кнопка «Смотреть все проекты»
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

const container = "mx-auto w-full max-w-(--container-site) px-4 md:px-6";

export function Eyebrow({ className, children }: { className?: string; children: React.ReactNode }) {
  return <p className={cn("text-xs font-medium tracking-[0.08em] uppercase", className)}>{children}</p>;
}

// Обёртка блока страницы: отступы, ширина, заголовок H2
export function Section({ id, eyebrow, title, lead, tone = "default", action, className, children }: Props) {
  const dark = tone === "dark";
  const head = (eyebrow || title || lead || action) && (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-3xl">
        {eyebrow && <Eyebrow className={cn("mb-3", dark ? "text-on-dark-muted" : "text-ink-muted")}>{eyebrow}</Eyebrow>}
        {title && <h2 className="text-h2 font-medium tracking-tight md:text-[2.5rem] md:leading-[1.1]">{title}</h2>}
        {lead && <p className={cn("mt-3 max-w-2xl text-lg", dark ? "text-on-dark-muted" : "text-ink-muted")}>{lead}</p>}
      </div>
      {action}
    </div>
  );
  const body = (
    <>
      {head}
      <div className={cn(head ? "mt-8 md:mt-10" : undefined)}>{children}</div>
    </>
  );

  if (dark) {
    return (
      <section id={id} className={cn("scroll-mt-20 py-6 md:py-8", className)}>
        <div className="mx-auto w-full max-w-[calc(var(--container-site)+2rem)] px-2 md:px-4">
          <div className="bg-dark rounded-[1.75rem] px-4 py-10 text-white md:rounded-[2rem] md:px-8 md:py-14">
            {body}
          </div>
        </div>
      </section>
    );
  }

  if (tone === "panel") {
    return (
      <section id={id} className={cn("scroll-mt-20 py-6 md:py-10", className)}>
        <div className={container}>
          <div className="bg-brand-soft rounded-card px-4 py-10 md:px-10 md:py-12">{body}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 py-12 md:py-20",
        tone === "surface" && "bg-surface",
        tone === "brand" && "bg-brand-soft",
        className,
      )}
    >
      <div className={container}>{body}</div>
    </section>
  );
}

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn(container, className)}>{children}</div>;
}
