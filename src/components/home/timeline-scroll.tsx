"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { eras } from "@/lib/data/eras";
import { SectionHeading } from "@/components/shared/section-heading";
import { RemoteImage } from "@/components/shared/remote-image";

export function TimelineScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Chronology"
          title="Twelve doors through time"
          description="From cave pigment to digital infinity—each era a chapter in how humans learned to see."
        />

        <div className="relative mt-20">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-ivory/10 md:left-1/2 md:-translate-x-px">
            <motion.div
              style={{ scaleY: lineScale }}
              className="h-full w-full origin-top bg-gradient-to-b from-gold/80 to-gold/20"
            />
          </div>

          <div className="space-y-8 md:space-y-12">
            {eras.map((era, i) => {
              const imageOnRight = i % 2 === 0;
              return (
                <motion.div
                  key={era.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: 0.05 }}
                  className={`relative flex flex-col gap-6 md:min-h-[200px] md:flex-row md:items-stretch ${
                    imageOnRight ? "" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />

                  <div
                    className={`absolute left-4 z-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gold bg-charcoal md:left-1/2 ${
                      era.immersive ? "shadow-[0_0_20px_var(--color-gold-glow)]" : ""
                    }`}
                  />

                  <Link
                    href={`/eras/${era.slug}`}
                    className={`group relative ml-10 overflow-hidden art-frame md:ml-0 md:w-[calc(50%-2rem)] ${
                      imageOnRight ? "md:mr-8" : "md:ml-8"
                    }`}
                  >
                    <div className="relative aspect-[16/10] min-h-[180px] w-full md:aspect-auto md:min-h-[200px] md:h-full">
                      <RemoteImage
                        src={era.heroImage}
                        alt={era.title}
                        fill
                        className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                        <p className="editorial-caption text-gold">{era.period}</p>
                        <h3 className="mt-1 font-display text-2xl text-ivory transition-colors group-hover:text-gold md:text-3xl">
                          {era.title}
                        </h3>
                        <p className="mt-1 text-sm italic text-beige/80">{era.subtitle}</p>
                        {era.immersive && (
                          <span className="editorial-caption mt-2 inline-block text-gold">
                            Immersive chapter
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>

                  <div
                    className={`ml-10 flex flex-col justify-center md:ml-0 md:w-[calc(50%-2rem)] md:px-4 ${
                      imageOnRight ? "md:pr-8 md:text-left" : "md:pl-8 md:text-right"
                    }`}
                  >
                    <p className="line-clamp-3 text-sm leading-relaxed text-beige/75 md:text-base">
                      {era.tagline}
                    </p>
                    <Link
                      href={`/eras/${era.slug}`}
                      className="editorial-caption mt-4 inline-flex items-center gap-2 text-gold opacity-80 transition-opacity hover:opacity-100"
                    >
                      Enter the era →
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
