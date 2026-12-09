"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Era } from "@/lib/types";
import { getAdjacentEras } from "@/lib/data/eras";
import { SectionHeading } from "@/components/shared/section-heading";
import { EraDepthSections } from "@/components/era/era-depth-sections";
import { EraArtworkGallery } from "@/components/era/era-artwork-gallery";
import { ArtworkDeepAnalysisSection } from "@/components/era/artwork-deep-analysis";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { artists } from "@/lib/data/artists";
import { RemoteImage } from "@/components/shared/remote-image";

interface EraPageProps {
  era: Era;
}

export function EraPageContent({ era }: EraPageProps) {
  const { prev, next } = getAdjacentEras(era.slug);
  const eraArtists = artists.filter((a) => a.eraSlug === era.slug);
  const immersive = era.immersive;

  return (
    <article className={immersive ? "immersive-era" : ""}>
      {/* Hero */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden grain">
        <RemoteImage
          src={era.heroImage}
          alt={era.title}
          fill
          priority
          className="object-cover"
        />
        <div
          className={`absolute inset-0 ${
            immersive
              ? "bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20"
              : "bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/40"
          }`}
        />
        {immersive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--color-gold-glow),_transparent_50%)]"
          />
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10 lg:pb-28">
          <Link
            href="/journey"
            className="editorial-caption inline-flex items-center gap-2 text-beige/70 hover:text-gold"
          >
            <ArrowLeft size={14} /> The Journey
          </Link>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="editorial-caption mt-8 text-gold"
          >
            {era.period}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-5xl font-light text-ivory md:text-7xl lg:text-8xl"
          >
            {era.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-4 font-display text-2xl italic text-beige/90"
          >
            {era.subtitle}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 max-w-2xl text-xl leading-relaxed text-ivory/90"
          >
            {era.tagline}
          </motion.p>
          <p className="editorial-caption mt-6 text-beige/60">Mood · {era.mood}</p>
        </div>
      </section>

      {/* Opening atmosphere + quote */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading eyebrow="Atmosphere" title="Historical weather" />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <p className="text-xl leading-relaxed text-beige/90 md:text-2xl md:leading-relaxed">
            {era.atmosphere}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:sticky lg:top-28">
            {era.artworks.slice(0, 2).map((work) => (
              <figure
                key={work.id}
                className="art-frame relative aspect-[4/5] min-h-[240px] overflow-hidden"
              >
                <RemoteImage
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/95 to-transparent px-6 py-5">
                  <p className="font-display text-lg text-ivory">{work.title}</p>
                  <p className="editorial-caption mt-1 text-beige/70">
                    {work.artist} · {work.year}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <blockquote className="mt-16 border-l border-gold/50 pl-8 lg:max-w-3xl">
          <p className="font-display text-2xl italic text-ivory md:text-3xl">
            &ldquo;{era.quote.text}&rdquo;
          </p>
          <cite className="editorial-caption mt-4 block not-italic">
            — {era.quote.attribution}
          </cite>
        </blockquote>
      </section>

      <EraArtworkGallery artworks={era.artworks} />

      {/* Full historical atmosphere + philosophy + comparisons + seminar + reading + essays */}
      <EraDepthSections era={era} />

      {/* Context grid (quick reference) */}
      <section className="border-y border-ivory/5 bg-brown-deep/40 py-24 grain">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Context"
            title="Philosophy, power, culture"
            description="Art never floats free—it breathes the air of its century."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Philosophy", text: era.philosophy },
              { label: "Politics", text: era.politics },
              { label: "Religion", text: era.religion },
              { label: "Architecture", text: era.architecture },
              { label: "Fashion", text: era.fashion },
              { label: "Music & Literature", text: `${era.music} ${era.literature}` },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="h-full border-ivory/5 bg-charcoal/40">
                  <CardHeader>
                    <p className="editorial-caption text-gold">{item.label}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-beige/80">{item.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep artwork analysis */}
      <ArtworkDeepAnalysisSection artworks={era.artworks} />

      {/* Visual analysis cards */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Train Your Eye" title="Visual intelligence" />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {era.visualAnalysis.map((card) => (
            <Card key={card.title} className="bg-charcoal/30">
              <CardHeader>
                <CardTitle>{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-beige/90">{card.observation}</p>
                {card.technique && (
                  <p className="editorial-caption mt-4 text-gold">{card.technique}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/train-your-eye"
            className="editorial-caption border border-gold/40 px-4 py-2 text-gold hover:bg-gold/10"
          >
            Practice exercises →
          </Link>
          <Link
            href="/compare"
            className="editorial-caption border border-ivory/20 px-4 py-2 text-beige/80 hover:border-gold/40 hover:text-gold"
          >
            Comparative analysis →
          </Link>
        </div>
      </section>

      {/* What changed & Why it mattered */}
      <section className="border-y border-ivory/5 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <SectionHeading eyebrow="Transition" title="What changed?" />
            <div className="mt-10 space-y-8">
              <div>
                <p className="editorial-caption text-beige/60">Before</p>
                <p className="mt-2 text-lg text-ivory">{era.whatChanged.before}</p>
              </div>
              <div>
                <p className="editorial-caption text-gold">After</p>
                <p className="mt-2 text-lg text-ivory">{era.whatChanged.after}</p>
              </div>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Legacy" title="Why this movement mattered" />
            <p className="mt-10 text-lg leading-relaxed text-beige/90">
              {era.whyItMattered}
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading eyebrow="Timeline" title="Moments that shaped the era" />
        <ul className="mt-12 space-y-6 border-l border-gold/30 pl-8">
          {era.timelineEvents.map((event) => (
            <li key={event.year + event.event}>
              <p className="editorial-caption text-gold">{event.year}</p>
              <p className="mt-1 text-lg text-ivory">{event.event}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Artists */}
      {eraArtists.length > 0 && (
        <section className="bg-brown-deep/50 py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <SectionHeading eyebrow="Masters" title="Artists of this era" />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {eraArtists.map((a) => (
                <Link
                  key={a.slug}
                  href={`/artists/${a.slug}`}
                  className="group art-frame overflow-hidden"
                >
                  <div className="relative aspect-[3/4]">
                    <RemoteImage
                      src={a.portraitImage}
                      alt={a.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="font-display text-xl text-ivory">{a.name}</span>
                      <p className="editorial-caption mt-1 text-gold/80">{a.movement}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Named artists (text list when no profile pages) */}
      {era.artists.length > 0 && eraArtists.length === 0 && (
        <section className="bg-brown-deep/30 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <SectionHeading eyebrow="Figures" title="Artists of the era" />
            <p className="mt-6 text-beige/80">{era.artists.join(" · ")}</p>
          </div>
        </section>
      )}

      {/* Navigation */}
      <nav className="border-t border-ivory/10 py-16">
        <div className="mx-auto flex max-w-7xl justify-between gap-6 px-6 lg:px-10">
          {prev ? (
            <Link
              href={`/eras/${prev.slug}`}
              className="group flex max-w-[45%] items-center gap-4 text-beige/80 hover:text-gold"
            >
              <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden art-frame sm:block">
                <RemoteImage
                  src={prev.heroImage}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="editorial-caption flex items-center gap-2">
                  <ArrowLeft size={14} /> Previous
                </p>
                <p className="font-display text-xl text-ivory group-hover:text-gold">
                  {prev.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={`/eras/${next.slug}`}
              className="group flex max-w-[45%] items-center gap-4 text-right text-beige/80 hover:text-gold"
            >
              <div className="min-w-0">
                <p className="editorial-caption flex items-center justify-end gap-2">
                  Next <ArrowRight size={14} />
                </p>
                <p className="font-display text-xl text-ivory group-hover:text-gold">
                  {next.title}
                </p>
              </div>
              <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden art-frame sm:block">
                <RemoteImage
                  src={next.heroImage}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>
    </article>
  );
}
