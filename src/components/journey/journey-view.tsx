"use client";

import { artImage } from "@/lib/wikimedia";
import Link from "next/link";
import { motion } from "framer-motion";
import { eras } from "@/lib/data/eras";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { RemoteImage } from "@/components/shared/remote-image";

export function JourneyView() {
  return (
    <div className="pb-24">
      <section className="relative flex min-h-[70vh] items-end overflow-hidden grain">
        <RemoteImage
          src={artImage("mona-lisa", 1920)}
          alt="Mona Lisa"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10">
          <p className="editorial-caption text-gold">The Journey</p>
          <h1 className="mt-4 font-display text-5xl font-light text-ivory md:text-7xl">
            Twelve eras. One story.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-beige/90">
            Move chronologically as civilization learns to see itself—cave to contemporary.
            Each era includes historical atmosphere, philosophical context, seminar debates,
            comparative thinking, reading lists, and essay training—not surface facts, but how
            to think.
          </p>
          <Button asChild className="mt-10" size="lg">
            <Link href="/eras/ancient-world">Start with the Ancient World</Link>
          </Button>
        </div>
      </section>

      <section className="border-y border-ivory/5 bg-brown-deep/30 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Practice"
            title="Train visual intelligence"
            description="Tools that accompany every chapter."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {[
              { href: "/how-to-look", label: "How to Look" },
              { href: "/train-your-eye", label: "Train Your Eye" },
              { href: "/compare", label: "Compare" },
              { href: "/glossary", label: "Glossary" },
              { href: "/scholarship", label: "Scholarship" },
              { href: "/museum-guide", label: "Museum Guide" },
              { href: "/how-to-speak", label: "How to Speak" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="editorial-caption border border-ivory/15 px-4 py-2 text-beige/80 transition-colors hover:border-gold/40 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionHeading
          eyebrow="Curriculum"
          title="Choose your chapter"
        />
        <div className="mt-16 space-y-4">
          {eras.map((era, i) => (
            <motion.div
              key={era.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
            >
              <Link
                href={`/eras/${era.slug}`}
                className={`group flex flex-col gap-6 border border-ivory/10 p-6 transition-all hover:border-gold/40 md:flex-row md:items-center ${
                  era.immersive ? "bg-gradient-to-r from-gold/5 to-transparent" : "bg-charcoal/20"
                }`}
              >
                <div className="relative h-40 w-full shrink-0 overflow-hidden art-frame md:h-36 md:w-56">
                  <RemoteImage
                    src={era.heroImage}
                    alt={era.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 transition-colors group-hover:bg-transparent" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-4">
                    <span className="editorial-caption text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="font-display text-2xl text-ivory group-hover:text-gold md:text-3xl">
                      {era.title}
                    </h2>
                    {era.immersive && (
                      <span className="editorial-caption text-gold">Immersive</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-beige/70">{era.period}</p>
                  <p className="mt-3 line-clamp-2 text-beige/80">{era.tagline}</p>
                </div>
                <span className="editorial-caption hidden text-gold md:block">Enter →</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
