"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { howToLookSteps } from "@/lib/data/how-to-look";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export function HowToLookView() {
  const [index, setIndex] = useState(0);
  const step = howToLookSteps[index];

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 pt-32 lg:px-10">
      <SectionHeading
        eyebrow="Guide"
        title="How to look at art"
        description="Six movements of attention—from arrival to historical whisper."
      />

      <div className="mt-16 grid gap-12 lg:grid-cols-[240px_1fr]">
        <nav className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:gap-1">
          {howToLookSteps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`shrink-0 px-4 py-3 text-left transition-colors lg:w-full ${
                i === index
                  ? "border-l-2 border-gold bg-ivory/5 text-ivory"
                  : "text-ivory/50 hover:text-ivory"
              }`}
            >
              <span className="editorial-caption block text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg">{s.title}</span>
            </button>
          ))}
        </nav>

        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="editorial-caption text-gold">{step.subtitle}</p>
              <h3 className="mt-4 font-display text-4xl text-ivory">{step.title}</h3>
              <p className="mt-8 text-xl leading-relaxed text-beige/90">{step.body}</p>
              <div className="mt-10 border border-gold/20 bg-gold/5 p-6">
                <p className="editorial-caption text-gold">Practice</p>
                <p className="mt-2 text-ivory/90">{step.tip}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex gap-4">
            <Button
              variant="outline"
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
            >
              Previous
            </Button>
            <Button
              disabled={index === howToLookSteps.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
