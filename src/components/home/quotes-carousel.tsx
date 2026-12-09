"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { immersiveQuotes } from "@/lib/data/movements";
import { artImage } from "@/lib/wikimedia";
import { RemoteImage } from "@/components/shared/remote-image";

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
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden py-32">
      <AnimatePresence mode="wait">
        <motion.div
          key={quote.imageKey}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <RemoteImage
            src={artImage(quote.imageKey, 1920)}
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/30" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-display text-3xl font-light leading-snug text-ivory text-on-art md:text-5xl md:leading-tight">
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
