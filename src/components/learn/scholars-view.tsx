"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { scholars } from "@/lib/data/scholars";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ScholarsView() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
      <SectionHeading
        eyebrow="Scholarship"
        title="Art historians & theorists"
        description="How to read the readers—Vasari to Nochlin, simplified without dumbing down."
      />
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {scholars.map((scholar, i) => (
          <motion.div
            key={scholar.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full border-ivory/5 bg-charcoal/30">
              <CardHeader>
                <p className="editorial-caption text-gold">{scholar.dates}</p>
                <CardTitle className="font-display text-2xl">{scholar.name}</CardTitle>
                <p className="text-sm text-beige/60">{scholar.field}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="leading-relaxed text-beige/90">{scholar.contribution}</p>
                {scholar.keyWork && (
                  <p className="text-sm italic text-beige/70">Key work: {scholar.keyWork}</p>
                )}
                {scholar.excerpt && (
                  <blockquote className="border-l border-gold/40 pl-4 text-sm italic text-ivory/90">
                    {scholar.excerpt}
                  </blockquote>
                )}
                <div className="flex flex-wrap gap-2 pt-2">
                  {scholar.eras.map((era) => (
                    <Link
                      key={era}
                      href={`/eras/${era}`}
                      className="editorial-caption rounded border border-ivory/10 px-2 py-1 text-gold hover:border-gold/40"
                    >
                      {era.replace(/-/g, " ")}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
