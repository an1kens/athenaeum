"use client";

import { motion } from "framer-motion";
import type { Artwork } from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { RemoteImage } from "@/components/shared/remote-image";

interface EraArtworkGalleryProps {
  artworks: Artwork[];
}

export function EraArtworkGallery({ artworks }: EraArtworkGalleryProps) {
  if (artworks.length === 0) return null;

  return (
    <section className="border-y border-ivory/5 bg-brown-deep/20 py-24 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Gallery"
          title="Works of the era"
          description={`${artworks.length} touchstone images to anchor the period in your eye.`}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {artworks.map((work, i) => (
            <motion.figure
              key={work.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group art-frame relative aspect-[4/5] overflow-hidden"
            >
              <RemoteImage
                src={work.image}
                alt={work.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent px-5 py-5">
                <p className="font-display text-lg text-ivory">{work.title}</p>
                <p className="editorial-caption mt-1 text-beige/70">
                  {work.artist} · {work.year}
                </p>
                {work.analysis && (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-beige/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {work.analysis}
                  </p>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
