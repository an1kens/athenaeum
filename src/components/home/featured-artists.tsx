"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { artists } from "@/lib/data/artists";
import { SectionHeading } from "@/components/shared/section-heading";
import { RemoteImage } from "@/components/shared/remote-image";

export function FeaturedArtists() {
  return (
    <section className="py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Masters"
          title="Eight lives in pigment"
          description="Biography as cinema—philosophy, obsession, and the works that outlived them."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {artists.map((artist, i) => (
            <motion.div
              key={artist.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link href={`/artists/${artist.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden art-frame">
                  <RemoteImage
                    src={artist.portraitImage}
                    alt={artist.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-60" />
                  <div className="absolute inset-x-0 bottom-0 p-4 md:hidden">
                    <h3 className="font-display text-xl text-ivory">{artist.name}</h3>
                    <p className="editorial-caption mt-1 text-gold/90">{artist.movement}</p>
                  </div>
                </div>
                <div className="mt-4 hidden border-l border-gold/0 pl-0 transition-all group-hover:border-gold/60 group-hover:pl-4 md:block">
                  <h3 className="font-display text-xl text-ivory">{artist.name}</h3>
                  <p className="editorial-caption mt-1">{artist.movement}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-beige/70">{artist.tagline}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
