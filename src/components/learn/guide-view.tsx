"use client";

import { motion } from "framer-motion";
import type { GuideSection } from "@/lib/data/guides";
import { SectionHeading } from "@/components/shared/section-heading";

interface GuideViewProps {
  title: string;
  subtitle: string;
  sections: GuideSection[];
}

export function GuideView({ title, subtitle, sections }: GuideViewProps) {
  return (
    <div className="mx-auto max-w-4xl px-6 py-32 lg:px-10">
      <SectionHeading eyebrow="Practice" title={title} description={subtitle} />
      <div className="mt-16 space-y-16">
        {sections.map((section, i) => (
          <motion.section
            key={section.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="border-l-2 border-gold/30 pl-8"
          >
            <p className="editorial-caption text-gold">{section.subtitle}</p>
            <h2 className="mt-2 font-display text-3xl text-ivory">{section.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-beige/90">{section.body}</p>
            <ul className="mt-6 space-y-2">
              {section.tips.map((tip) => (
                <li key={tip} className="flex gap-3 text-sm text-beige/80">
                  <span className="text-gold">✦</span>
                  {tip}
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
