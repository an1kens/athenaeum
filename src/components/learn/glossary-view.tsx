"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { glossaryEntries, getGlossaryByLetter } from "@/lib/data/glossary";
import { SectionHeading } from "@/components/shared/section-heading";

export function GlossaryView() {
  const grouped = getGlossaryByLetter();
  const letters = Object.keys(grouped).sort();

  return (
    <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      <SectionHeading
        eyebrow="Reference"
        title="Glossary of symbols & terms"
        description="Recurring vocabulary for visual intelligence—read paintings with precision."
      />
      <p className="mt-6 max-w-2xl text-beige/80">
        {glossaryEntries.length} terms across centuries. Link to an era when context deepens.
      </p>
      <div className="mt-16 space-y-16">
        {letters.map((letter) => (
          <section key={letter}>
            <p className="font-display text-4xl text-gold/40">{letter}</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {grouped[letter].map((entry, i) => (
                <motion.article
                  key={entry.term}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="border border-ivory/5 bg-charcoal/30 p-6"
                >
                  <h3 className="font-display text-2xl text-ivory">{entry.term}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-beige/90">
                    {entry.definition}
                  </p>
                  {entry.era && (
                    <Link
                      href={`/eras/${entry.era}`}
                      className="editorial-caption mt-4 inline-block text-gold hover:underline"
                    >
                      Explore {entry.era.replace(/-/g, " ")} →
                    </Link>
                  )}
                  {entry.relatedTerms && (
                    <p className="editorial-caption mt-3 text-beige/50">
                      Related: {entry.relatedTerms.join(", ")}
                    </p>
                  )}
                </motion.article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
