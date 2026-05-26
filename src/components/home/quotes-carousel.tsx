"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { immersiveQuotes } from "@/lib/data/movements";

export function QuotesCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % immersiveQuotes.length);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  const quote = immersiveQuotes[index];

  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-brown-deep via-charcoal to-charcoal" />
      <div className="absolute inset-0 opacity-30">
        <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,_var(--color-gold-glow)_0%,_transparent_70%)]" />
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-display text-3xl font-light leading-snug text-ivory md:text-5xl md:leading-tight">
              &ldquo;{quote.text}&rdquo;
            </p>
            <p className="editorial-caption mt-10 text-gold">{quote.attribution}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-12 flex justify-center gap-2">
          {immersiveQuotes.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-1 transition-all ${
                i === index ? "w-8 bg-gold" : "w-2 bg-ivory/30"
              }`}
              aria-label={`Quote ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
