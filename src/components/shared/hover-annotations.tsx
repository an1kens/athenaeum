"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Annotation {
  x: number;
  y: number;
  label: string;
  detail: string;
}

interface HoverAnnotationsProps {
  annotations: Annotation[];
  children: React.ReactNode;
  className?: string;
}

export function HoverAnnotations({
  annotations,
  children,
  className,
}: HoverAnnotationsProps) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className={cn("relative", className)}>
      {children}
      {annotations.map((a) => (
        <button
          key={a.label}
          type="button"
          className="absolute z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60 bg-gold/20 transition-transform hover:scale-125"
          style={{ left: `${a.x}%`, top: `${a.y}%` }}
          onMouseEnter={() => setActive(a.label)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(a.label)}
          onBlur={() => setActive(null)}
          aria-label={a.label}
        />
      ))}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute bottom-4 left-4 right-4 z-20 glass p-4 md:left-auto md:right-4 md:max-w-xs"
          >
            <p className="editorial-caption text-gold">{active}</p>
            <p className="mt-2 text-sm text-ivory/90">
              {annotations.find((a) => a.label === active)?.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
