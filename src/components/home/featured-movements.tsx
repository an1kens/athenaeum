"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { featuredMovements } from "@/lib/data/movements";
import { SectionHeading } from "@/components/shared/section-heading";
import { RemoteImage } from "@/components/shared/remote-image";
import { cn } from "@/lib/utils";

export function FeaturedMovements() {
  return (
    <section className="border-y border-ivory/5 bg-brown-deep/50 py-32 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Movements"
          title="Ideas that changed the eye"
          description="Not labels on tombstones—living arguments about beauty, power, and truth."
        />
        <div className="mt-16 grid auto-rows-[minmax(220px,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {featuredMovements.map((movement, i) => (
            <motion.div
              key={movement.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className={cn(
                i === 0 && "md:col-span-2 lg:col-span-2 lg:row-span-2",
                i === 3 && "lg:col-span-2"
              )}
            >
              <Link
                href={`/eras/${movement.eraSlug}`}
                className="group relative block h-full min-h-[260px] overflow-hidden art-frame lg:min-h-0"
              >
                <RemoteImage
                  src={movement.image}
                  alt={movement.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/10" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="editorial-caption text-gold">
                    {movement.eraSlug.replace(/-/g, " ")}
                  </p>
                  <h3
                    className={cn(
                      "mt-2 font-display text-ivory",
                      i === 0 ? "text-3xl md:text-4xl" : "text-2xl"
                    )}
                  >
                    {movement.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 leading-relaxed text-beige/85",
                      i === 0
                        ? "max-w-md text-base"
                        : "text-sm md:opacity-0 md:transition-opacity md:duration-500 md:group-hover:opacity-100"
                    )}
                  >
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
