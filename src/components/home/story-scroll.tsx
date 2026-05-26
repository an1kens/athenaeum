"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const chapters = [
  {
    title: "You are not memorizing dates.",
    body: "You are learning how humans argued with stone, oil, and light about what matters—love, death, empire, God, the self.",
  },
  {
    title: "Every masterpiece was once controversial.",
    body: "Impressionists were mocked. Gothic was called barbaric. The shock you feel in a museum is often the echo of that first outrage.",
  },
  {
    title: "Looking is a skill—and a pleasure.",
    body: "Train your eye like a musician trains ear. Compare. Slow down. Let color teach you before the label does.",
  },
];

function StoryChapter({
  index,
  total,
  chapter,
  scrollYProgress,
}: {
  index: number;
  total: number;
  chapter: (typeof chapters)[0];
  scrollYProgress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.15, end - 0.15, end],
    [0, 1, 1, 0]
  );
  const y = useTransform(scrollYProgress, [start, end], [40, -40]);

  return (
    <motion.div
      style={{ opacity, y: index === 0 ? 0 : y }}
      className={`${index > 0 ? "absolute inset-x-6 lg:inset-x-10" : ""} max-w-xl`}
    >
      <p className="editorial-caption text-gold">Chapter {index + 1}</p>
      <h2 className="mt-4 font-display text-4xl font-light text-ivory md:text-5xl">
        {chapter.title}
      </h2>
      <p className="mt-6 text-lg leading-relaxed text-beige/90">{chapter.body}</p>
    </motion.div>
  );
}

export function StoryScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
          {chapters.map((chapter, i) => (
            <StoryChapter
              key={chapter.title}
              index={i}
              total={chapters.length}
              chapter={chapter}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-[20vh] left-0 right-0 flex justify-center">
        <div className="pointer-events-auto">
          <Button asChild size="lg" variant="glass">
            <Link href="/journey">Enter the Timeline</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
