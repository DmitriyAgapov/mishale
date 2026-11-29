import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseView, caseMetadata } from "@/components/CaseView";
import { getProjects, getSettings } from "@/lib/content";

// Страницы построенных домов — по списку settings.cases
export async function generateStaticParams() {
  return (await getSettings()).cases.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: PageProps<"/postroennye/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getSettings()).cases.find((x) => x.slug === slug);
  return item ? caseMetadata(item) : {};
}

export default async function CasePage({ params }: PageProps<"/postroennye/[slug]">) {
  const { slug } = await params;
  const [settings, projects] = await Promise.all([getSettings(), getProjects()]);
  const item = settings.cases.find((x) => x.slug === slug);
  if (!item) notFound();
  const project = item.project ? projects.find((p) => p.slug === item.project) : undefined;
  return <CaseView item={item} settings={settings} project={project} />;
}
