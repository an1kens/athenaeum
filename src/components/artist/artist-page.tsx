"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Artist, EraSlug, ArtistSlug } from "@/lib/types";
import { getEra } from "@/lib/data/eras";
import { getArtist } from "@/lib/data/artists";
import { RemoteImage } from "@/components/shared/remote-image";

function relationshipHref(slug?: EraSlug | ArtistSlug | string): string | null {
  if (!slug) return null;
  if (getEra(slug)) return `/eras/${slug}`;
  if (getArtist(slug)) return `/artists/${slug}`;
  return null;
}
import { SectionHeading } from "@/components/shared/section-heading";
import { ArtworkImage } from "@/components/shared/artwork-image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ArtistPageProps {
  artist: Artist;
}

export function ArtistPageContent({ artist }: ArtistPageProps) {
  return (
    <article>
      <section className="relative flex min-h-[90vh] items-end overflow-hidden grain">
        <RemoteImage
          src={artist.heroImage}
          alt={artist.name}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10">
          <Link
            href={`/eras/${artist.eraSlug}`}
            className="editorial-caption text-beige/70 hover:text-gold"
          >
            {artist.movement}
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 font-display text-5xl font-light text-ivory md:text-7xl"
          >
            {artist.name}
          </motion.h1>
          <p className="editorial-caption mt-4">{artist.birthDeath} · {artist.nationality}</p>
          <p className="mt-8 max-w-2xl text-xl italic text-beige/90">{artist.tagline}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[280px_1fr]">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden">
            <RemoteImage
              src={artist.portraitImage}
              alt={`Portrait of ${artist.name}`}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Philosophy" title="How they saw the world" />
            <p className="mt-8 text-lg leading-relaxed text-beige/90">{artist.philosophy}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-ivory/5 bg-brown-deep/40 py-24 grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Life" title="Biography timeline" />
          <ul className="mt-12 space-y-8">
            {artist.biography.map((entry) => (
              <li key={entry.year} className="grid gap-4 md:grid-cols-[120px_1fr]">
                <p className="editorial-caption text-gold">{entry.year}</p>
                <p className="text-lg text-ivory">{entry.event}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Gallery" title="Major works" />
        </div>
        {artist.majorWorks.map((work, i) => (
          <div key={work.id} className="py-12">
            <div
              className={`mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10 ${
                i % 2 === 1 ? "lg:[direction:rtl]" : ""
              }`}
            >
              <div className={`relative min-h-[450px] ${i % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                <ArtworkImage src={work.image} alt={work.title} zoomable />
              </div>
              <div className={i % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                <p className="editorial-caption">{work.year}</p>
                <h3 className="font-display text-3xl text-ivory">{work.title}</h3>
                {work.analysis && (
                  <p className="mt-6 text-lg text-beige/90">{work.analysis}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Symbols" title="Recurring themes" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {artist.symbols.map((s) => (
            <Card key={s.title}>
              <CardHeader>
                <CardTitle className="text-xl">{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-beige/90">{s.meaning}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-ivory/5 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Analysis" title="Visual breakdown" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {artist.visualAnalysis.map((v) => (
              <Card key={v.title} className="bg-charcoal/30">
                <CardHeader>
                  <CardTitle>{v.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-beige/90">{v.observation}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Legacy" title="Influence on modern culture" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-beige/90">{artist.influence}</p>
      </section>

      <section className="bg-brown-deep/50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Voices" title="In their words" />
          <div className="mt-12 space-y-12">
            {artist.quotes.map((q) => (
              <blockquote key={q.text} className="max-w-3xl border-l border-gold/40 pl-8">
                <p className="font-display text-2xl italic text-ivory md:text-3xl">
                  &ldquo;{q.text}&rdquo;
                </p>
                {q.context && (
                  <cite className="editorial-caption mt-4 block not-italic">{q.context}</cite>
                )}
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Network" title="Relationships & movements" />
        <ul className="mt-12 flex flex-wrap gap-4">
          {artist.relationships.map((r) => {
            const href = relationshipHref(r.slug);
            return (
            <li key={r.name}>
              {href ? (
                <Link
                  href={href}
                  className="glass block px-5 py-3 hover:border-gold/40"
                >
                  <span className="font-display text-lg text-ivory">{r.name}</span>
                  <span className="editorial-caption mt-1 block">{r.relation}</span>
                </Link>
              ) : (
                <div className="glass px-5 py-3">
                  <span className="font-display text-lg text-ivory">{r.name}</span>
                  <span className="editorial-caption mt-1 block">{r.relation}</span>
                </div>
              )}
            </li>
          );
          })}
        </ul>
      </section>
    </article>
  );
}
