import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eras, getEra } from "@/lib/data/eras";
import { EraPageContent } from "@/components/era/era-page";

export function generateStaticParams() {
  return eras.map((era) => ({ slug: era.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const era = getEra(slug);
  if (!era) return { title: "Era not found" };
  return {
    title: era.title,
    description: era.tagline,
    openGraph: {
      title: `${era.title} — ${era.subtitle}`,
      description: era.tagline,
    },
  };
}

export default async function EraPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const era = getEra(slug);
  if (!era) notFound();
  return <EraPageContent era={era} />;
}
