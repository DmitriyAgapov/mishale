import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

// Кружок со стрелкой в конце кнопки (образец BARN SYSTEM). Цвет кружка — противоположный кнопке:
// на тёмной кнопке светлый, на светлой и контурной — тёмный.
export function ButtonArrow({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full",
        tone === "light" ? "bg-white text-ink" : "bg-dark text-white",
        className,
      )}
    >
      <ArrowRight className="size-4" />
    </span>
  );
}
