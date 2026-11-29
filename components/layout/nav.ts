// Меню сайта. Разделы второй очереди (оплата, для бизнеса) добавятся после запуска.
export const nav = [
  { href: "/proekty", label: "Проекты и цены" },
  { href: "/postroennye", label: "Построенные дома" },
  { href: "/proizvodstvo", label: "Производство" },
  { href: "/kontakty", label: "Контакты" },
] as const;

// Якорь формы заявки на каждой странице
export const LEAD_ANCHOR = "#zayavka";
