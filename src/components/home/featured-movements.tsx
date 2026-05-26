"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { featuredMovements } from "@/lib/data/movements";
import { SectionHeading } from "@/components/shared/section-heading";
import { RemoteImage } from "@/components/shared/remote-image";

export function FeaturedMovements() {
  return (
    <section className="border-y border-ivory/5 bg-brown-deep/50 py-32 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Movements"
          title="Ideas that changed the eye"
          description="Not labels on tombstones—living arguments about beauty, power, and truth."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredMovements.map((movement, i) => (
            <motion.div
              key={movement.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
            >
              <Link
                href={`/eras/${movement.eraSlug}`}
                className="group relative block aspect-[4/5] overflow-hidden"
              >
                <RemoteImage
                  src={movement.image}
                  alt={movement.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="editorial-caption text-gold">{movement.eraSlug.replace(/-/g, " ")}</p>
                  <h3 className="mt-2 font-display text-2xl text-ivory">{movement.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-beige/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {movement.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
