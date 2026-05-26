"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { eras } from "@/lib/data/eras";
import { SectionHeading } from "@/components/shared/section-heading";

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

          <div className="space-y-4 md:space-y-0">
            {eras.map((era, i) => (
              <motion.div
                key={era.slug}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.05 }}
                className={`relative flex md:min-h-[120px] ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-8 py-8 md:py-12`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div
                  className={`absolute left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gold bg-charcoal md:left-1/2 ${
                    era.immersive ? "shadow-[0_0_20px_var(--color-gold-glow)]" : ""
                  }`}
                />
                <Link
                  href={`/eras/${era.slug}`}
                  className={`group ml-10 md:ml-0 md:w-1/2 ${
                    i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                  }`}
                >
                  <p className="editorial-caption text-gold/80">{era.period}</p>
                  <h3 className="mt-2 font-display text-2xl text-ivory transition-colors group-hover:text-gold md:text-3xl">
                    {era.title}
                  </h3>
                  <p className="mt-2 text-sm italic text-beige/70">{era.subtitle}</p>
                  {era.immersive && (
                    <span className="editorial-caption mt-3 inline-block text-gold">
                      Immersive chapter
                    </span>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
