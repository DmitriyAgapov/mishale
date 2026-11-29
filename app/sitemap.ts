import type { MetadataRoute } from "next";
import { caseHref, getProjects, getSettings, projectHref, stockHref } from "@/lib/content";
import { site } from "@/lib/site";

// Карта сайта из данных: опубликованные проекты, варианты с баней, готовые дома в наличии и построенные дома.
// lastModified не указываем: дата сборки не говорит поисковику, менялась ли страница.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, settings] = await Promise.all([getProjects(), getSettings()]);
  const pages = ["/", "/proekty", "/postroennye", "/proizvodstvo", "/kontakty"];
  const projectPages = projects.flatMap((p) => [
    projectHref(p),
    ...(p.banyaVariant?.published ? [projectHref(p, true)] : []),
  ]);
  const stockPages = settings.inStock.map(stockHref);
  const casePages = settings.cases.map(caseHref);
  return [...pages, ...projectPages, ...stockPages, ...casePages].map((path) => ({ url: `${site.url}${path}` }));
}
