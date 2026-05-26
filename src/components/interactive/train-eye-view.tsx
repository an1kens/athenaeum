"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { trainEyeExercises } from "@/lib/data/train-eye";
import { ArtworkImage } from "@/components/shared/artwork-image";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export function TrainEyeView() {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const exercise = trainEyeExercises[exerciseIndex];
  const step = exercise.steps[stepIndex];

  const nextStep = () => {
    setRevealed(false);
    if (stepIndex < exercise.steps.length - 1) {
      setStepIndex(stepIndex + 1);
    } else if (exerciseIndex < trainEyeExercises.length - 1) {
      setExerciseIndex(exerciseIndex + 1);
      setStepIndex(0);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 pt-32 lg:px-10">
      <SectionHeading
        eyebrow="Practice"
        title="Train your eye"
        description="Identify movements from visual clues—composition, light, stroke, patronage. Prompt first, revelation second."
      />
      {exercise.movementGuess && (
        <p className="editorial-caption mt-4 text-beige/60">
          Movement drill · guess before you reveal
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {trainEyeExercises.map((ex, i) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => {
              setExerciseIndex(i);
              setStepIndex(0);
              setRevealed(false);
            }}
            className={`editorial-caption border px-3 py-1.5 ${
              i === exerciseIndex ? "border-gold text-gold" : "border-ivory/20 text-ivory/50"
            }`}
          >
            {ex.title}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden">
          <ArtworkImage src={exercise.image} alt={exercise.title} />
          {step.hotspot && revealed && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute z-10"
              style={{
                left: `${step.hotspot.x}%`,
                top: `${step.hotspot.y}%`,
              }}
            >
              <span className="flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-gold/20" />
              <span className="editorial-caption absolute left-1/2 top-10 -translate-x-1/2 whitespace-nowrap text-gold">
                {step.hotspot.label}
              </span>
            </motion.div>
          )}
        </div>

        <div>
          <p className="editorial-caption">
            {exercise.artist} · {exercise.year}
          </p>
          <h3 className="mt-2 font-display text-3xl text-ivory">{exercise.title}</h3>
          <p className="editorial-caption mt-6 text-gold">
            Step {stepIndex + 1} of {exercise.steps.length}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${exerciseIndex}-${stepIndex}-prompt`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="mt-6"
            >
              <p className="text-xl leading-relaxed text-ivory">{step.prompt}</p>
            </motion.div>
          </AnimatePresence>

          {revealed ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-8 text-lg leading-relaxed text-beige/90"
            >
              {step.reveal}
            </motion.p>
          ) : (
            <Button className="mt-8" onClick={() => setRevealed(true)}>
              Reveal insight
            </Button>
          )}

          {revealed && (
            <Button variant="outline" className="mt-6" onClick={nextStep}>
              {stepIndex < exercise.steps.length - 1 ||
              exerciseIndex < trainEyeExercises.length - 1
                ? "Continue"
                : "Complete"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
