"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Artwork } from "@/lib/types";
import { SectionHeading } from "@/components/shared/section-heading";
import { ArtworkImage } from "@/components/shared/artwork-image";
import { HoverAnnotations } from "@/components/shared/hover-annotations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, ChevronDown } from "lucide-react";

interface ArtworkDeepAnalysisSectionProps {
  artworks: Artwork[];
}

const analysisLabels: { key: keyof NonNullable<Artwork["deepAnalysis"]>; label: string }[] = [
  { key: "composition", label: "Composition" },
  { key: "lighting", label: "Lighting" },
  { key: "colorPsychology", label: "Color psychology" },
  { key: "symbolism", label: "Symbolism" },
  { key: "perspective", label: "Perspective" },
  { key: "gesture", label: "Gesture" },
  { key: "texture", label: "Texture" },
  { key: "space", label: "Space" },
  { key: "narrative", label: "Narrative structure" },
  { key: "emotionalAtmosphere", label: "Emotional atmosphere" },
  { key: "patronage", label: "Patronage signals" },
  { key: "classIndicators", label: "Class indicators" },
  { key: "religiousSymbolism", label: "Religious symbolism" },
  { key: "mythological", label: "Mythological references" },
];

export function ArtworkDeepAnalysisSection({ artworks }: ArtworkDeepAnalysisSectionProps) {
  return (
    <section className="border-y border-ivory/5 bg-brown-deep/20 py-24 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Visual Analysis Training"
          title="Read paintings like texts"
          description="Composition, light, color, symbolism—guided close-looking for every major work."
        />
        <div className="mt-16 space-y-24">
          {artworks.map((work, i) => (
            <ArtworkAnalysisBlock key={work.id} work={work} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArtworkAnalysisBlock({ work, index }: { work: Artwork; index: number }) {
  const [exerciseOpen, setExerciseOpen] = useState<number | null>(0);
  const deep = work.deepAnalysis;

  if (!deep) {
    return (
      <div className="grid gap-12 lg:grid-cols-2">
        <ArtworkImage src={work.image} alt={work.title} zoomable className="min-h-[400px]" />
        <div>
          <p className="editorial-caption">{work.year}</p>
          <h3 className="mt-2 font-display text-3xl text-ivory">{work.title}</h3>
          <p className="mt-2 text-beige/70">{work.artist}</p>
          {work.analysis && (
            <p className="mt-6 text-lg leading-relaxed text-beige/90">{work.analysis}</p>
          )}
        </div>
      </div>
    );
  }

  const annotations = deep.annotations ?? [];

  return (
    <div
      className={`grid gap-12 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[direction:rtl]" : ""}`}
    >
      <div className={`relative ${index % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
        {annotations.length > 0 ? (
          <HoverAnnotations className="min-h-[400px]" annotations={annotations}>
            <ArtworkImage
              src={work.image}
              alt={work.title}
              zoomable
              className="min-h-[400px]"
            />
          </HoverAnnotations>
        ) : (
          <ArtworkImage
            src={work.image}
            alt={work.title}
            zoomable
            className="min-h-[400px]"
          />
        )}
        {annotations.length > 0 && (
          <p className="editorial-caption mt-3 text-beige/50">
            Hover hotspots for annotated close-looking
          </p>
        )}
      </div>
      <div className={index % 2 === 1 ? "lg:[direction:ltr]" : ""}>
        <p className="editorial-caption">{work.year}</p>
        <h3 className="mt-2 font-display text-3xl text-ivory md:text-4xl">{work.title}</h3>
        <p className="mt-2 text-beige/70">{work.artist}</p>
        {work.medium && (
          <p className="editorial-caption mt-2 text-beige/50">{work.medium}</p>
        )}
        {work.analysis && (
          <p className="mt-6 text-lg leading-relaxed text-beige/90">{work.analysis}</p>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {analysisLabels.map(({ key, label }) => {
            const value = deep[key];
            if (!value || typeof value !== "string") return null;
            return (
              <Card key={key} className="border-ivory/5 bg-charcoal/40">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-normal text-gold">{label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs leading-relaxed text-beige/80">{value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {deep.closeLooking && deep.closeLooking.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-gold" />
              <p className="editorial-caption text-gold">Guided close-looking</p>
            </div>
            <div className="mt-4 space-y-2">
              {deep.closeLooking.map((exercise, ei) => (
                <div key={exercise.prompt} className="border border-ivory/5">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between p-4 text-left"
                    onClick={() => setExerciseOpen(exerciseOpen === ei ? null : ei)}
                  >
                    <span className="text-sm text-ivory">{exercise.prompt}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-gold transition-transform ${
                        exerciseOpen === ei ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {exerciseOpen === ei && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-ivory/5 px-4 pb-4 text-sm leading-relaxed text-beige/90">
                          {exercise.insight}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
