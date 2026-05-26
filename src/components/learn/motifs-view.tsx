"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { recurringMotifs } from "@/lib/data/guides";

export function MotifsView() {
  return (
    <section className="border-t border-ivory/5 bg-brown-deep/30 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Themes"
          title="Motifs across centuries"
          description="Visual ideas that recur—train your eye to recognize the thread."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {recurringMotifs.map((item) => (
            <li
              key={item.motif}
              className="border border-ivory/5 bg-charcoal/20 p-6"
            >
              <p className="font-display text-xl text-ivory">{item.motif}</p>
              <p className="mt-2 text-sm text-beige/80">{item.thread}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
