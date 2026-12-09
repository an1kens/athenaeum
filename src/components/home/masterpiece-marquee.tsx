"use client";

import { artImage } from "@/lib/wikimedia";
import type { ImageKey } from "@/lib/data/image-manifest";
import { RemoteImage } from "@/components/shared/remote-image";

const masterpieces: { key: ImageKey; title: string }[] = [
  { key: "lascaux-hall-of-bulls", title: "Hall of Bulls" },
  { key: "venus-de-milo", title: "Venus de Milo" },
  { key: "mona-lisa", title: "Mona Lisa" },
  { key: "michelangelo-creation-adam", title: "Creation of Adam" },
  { key: "calling-of-saint-matthew", title: "Calling of Saint Matthew" },
  { key: "liberty-leading-the-people", title: "Liberty Leading the People" },
  { key: "wanderer-above-sea-of-fog", title: "Wanderer above the Sea of Fog" },
  { key: "monet-impression-sunrise", title: "Impression, Sunrise" },
  { key: "van-gogh-starry-night", title: "The Starry Night" },
  { key: "cezanne-mont-sainte-victoire", title: "Mont Sainte-Victoire" },
  { key: "picasso-demoiselles", title: "Les Demoiselles d'Avignon" },
  { key: "ghent-altarpiece-closed", title: "Ghent Altarpiece" },
];

function MarqueeTrack({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 gap-4 pr-4"
      aria-hidden={ariaHidden}
    >
      {masterpieces.map((work) => (
        <figure
          key={work.key}
          className="group relative h-44 w-36 shrink-0 overflow-hidden sm:h-52 sm:w-44 md:h-60 md:w-52"
        >
          <RemoteImage
            src={artImage(work.key, 800)}
            alt={work.title}
            fill
            className="object-cover transition-transform duration-[1.2s] group-hover:scale-110"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent px-3 py-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <p className="editorial-caption text-gold/90">{work.title}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function MasterpieceMarquee() {
  return (
    <section
      className="relative overflow-hidden border-y border-ivory/5 bg-charcoal py-14"
      aria-label="Masterworks across history"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-charcoal to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-charcoal to-transparent" />
      <div className="mb-8 px-6 text-center lg:px-10">
        <p className="editorial-caption text-gold">The collection</p>
        <p className="mt-2 font-display text-2xl font-light text-ivory md:text-3xl">
          Twelve thousand years of seeing
        </p>
      </div>
      <div className="marquee-track flex w-max">
        <MarqueeTrack />
        <MarqueeTrack ariaHidden />
      </div>
    </section>
  );
}
