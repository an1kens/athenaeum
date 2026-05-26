import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { artists, getArtist } from "@/lib/data/artists";
import { ArtistPageContent } from "@/components/artist/artist-page";

export function generateStaticParams() {
  return artists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) return { title: "Artist not found" };
  return {
    title: artist.name,
    description: artist.tagline,
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();
  return <ArtistPageContent artist={artist} />;
}
