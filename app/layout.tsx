import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Onest — плотный гротеск с кириллицей, ближе всего к образцу BARN SYSTEM; вариативный, все начертания одним файлом
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Подтверждение прав в Яндекс Вебмастере (20.11.2026)
  verification: { yandex: "2411799d1a9ef85f" },
  title: {
    default: "Модульные дома под ключ от производителя в Миассе | МИШАЛЕ",
    template: "%s | МИШАЛЕ",
  },
  description:
    "Модульные каркасные дома под ключ от собственного производства в Миассе. Доставка и монтаж по Челябинской области.",
  icons: { icon: "/icon.png" },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f4f1eb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${onest.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
