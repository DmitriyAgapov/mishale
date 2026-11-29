import { cva, type VariantProps } from "class-variance-authority";

// Классы кнопки — для <a>, <Link> и <button> одинаково. Форма — «таблетка», как в образце BARN SYSTEM.
// arrow: место справа под кружок со стрелкой (<ButtonArrow />)
export const button = cva(
  "inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 text-base font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-dark text-white hover:bg-dark-soft",
        secondary: "border border-ink/20 bg-transparent text-ink hover:border-ink",
        // На тёмном фоне
        light: "bg-white text-ink hover:bg-brand-soft",
        outlineLight: "border border-white/40 text-white hover:border-white",
        whatsapp: "bg-whatsapp text-white hover:brightness-110",
        ghost: "px-0 text-ink underline-offset-4 hover:underline",
      },
      size: {
        md: "",
        sm: "min-h-9 px-4 text-sm",
        lg: "min-h-13 px-6 text-lg",
      },
      arrow: { true: "justify-between pr-1.5" },
      full: { true: "w-full" },
    },
    compoundVariants: [
      { arrow: true, size: "lg", class: "pr-2" },
      { arrow: true, size: "sm", class: "pr-1" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariants = VariantProps<typeof button>;
