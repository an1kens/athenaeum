"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="editorial-caption mb-4 text-gold">{eyebrow}</p>
      )}
      <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-ivory md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-lg leading-relaxed text-beige/90",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
      <div
        className={cn(
          "gold-line mt-8",
          align === "center" && "mx-auto"
        )}
      />
    </motion.div>
  );
}
