"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { comparePairs } from "@/lib/data/compare-pairs";
import { ArtworkImage } from "@/components/shared/artwork-image";
import { SectionHeading } from "@/components/shared/section-heading";

export function CompareView() {
  const [activeId, setActiveId] = useState(comparePairs[0].id);
  const pair = comparePairs.find((p) => p.id === activeId) ?? comparePairs[0];
  const [slider, setSlider] = useState(50);

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 pt-32 lg:px-10">
      <SectionHeading
        eyebrow="Interactive"
        title="Compare two paintings"
        description="Slide between works. Read how light, structure, and emotion diverge."
      />

      <div className="mt-12 flex flex-wrap gap-3">
        {comparePairs.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setActiveId(p.id);
              setSlider(50);
            }}
            className={`editorial-caption border px-4 py-2 transition-colors ${
              activeId === p.id
                ? "border-gold bg-gold/10 text-gold"
                : "border-ivory/20 text-ivory/60 hover:border-ivory/40"
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      <p className="mt-8 font-display text-xl italic text-beige/90">{pair.theme}</p>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-beige/80">
        <span className="text-gold">Worldview: </span>
        {pair.worldviewDifference}
      </p>

      <div className="relative mt-12 aspect-[16/10] overflow-hidden">
        <div className="absolute inset-0">
          <ArtworkImage src={pair.right.image} alt={pair.right.title} />
        </div>
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        >
          <ArtworkImage src={pair.left.image} alt={pair.left.title} />
        </div>
        <input
          type="range"
          min={10}
          max={90}
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          className="absolute inset-x-4 bottom-6 z-20 accent-gold"
          aria-label="Comparison slider"
        />
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-gold shadow-[0_0_20px_var(--color-gold-glow)]"
          style={{ left: `${slider}%` }}
        />
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* We render two sibling panels (left/right) per pair change, so "wait" is inappropriate. */}
        <AnimatePresence mode="sync">
          <motion.div
            key={pair.id + "-left"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-6"
          >
            <p className="editorial-caption">{pair.left.year}</p>
            <h3 className="font-display text-2xl text-ivory">{pair.left.title}</h3>
            <p className="text-sm text-beige/70">{pair.left.artist}</p>
            <p className="mt-4 text-beige/90">{pair.left.analysis}</p>
          </motion.div>
          <motion.div
            key={pair.id + "-right"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-6"
          >
            <p className="editorial-caption">{pair.right.year}</p>
            <h3 className="font-display text-2xl text-ivory">{pair.right.title}</h3>
            <p className="text-sm text-beige/70">{pair.right.artist}</p>
            <p className="mt-4 text-beige/90">{pair.right.analysis}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12">
        <p className="editorial-caption text-gold">Consider</p>
        <ul className="mt-4 space-y-3">
          {pair.prompts.map((prompt) => (
            <li key={prompt} className="text-lg text-ivory/90">
              {prompt}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
