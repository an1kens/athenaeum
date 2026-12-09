"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { artImage } from "@/lib/wikimedia";
import type { ImageKey } from "@/lib/data/image-manifest";
import { RemoteImage } from "@/components/shared/remote-image";

const chapters: {
  title: string;
  body: string;
  imageKey: ImageKey;
}[] = [
  {
    title: "You are not memorizing dates.",
    body: "You are learning how humans argued with stone, oil, and light about what matters—love, death, empire, God, the self.",
    imageKey: "lascaux-hall-of-bulls",
  },
  {
    title: "Every masterpiece was once controversial.",
    body: "Impressionists were mocked. Gothic was called barbaric. The shock you feel in a museum is often the echo of that first outrage.",
    imageKey: "monet-impression-sunrise",
  },
  {
    title: "Looking is a skill—and a pleasure.",
    body: "Train your eye like a musician trains ear. Compare. Slow down. Let color teach you before the label does.",
    imageKey: "van-gogh-starry-night",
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
  const scale = useTransform(scrollYProgress, [start, end], [1.08, 1]);

  return (
    <motion.div
      style={{ opacity }}
      className={`${index > 0 ? "absolute inset-0" : "relative"} flex h-full items-center`}
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <RemoteImage
          src={artImage(chapter.imageKey, 1920)}
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/30" />
      </motion.div>

      <motion.div
        style={{ y: index === 0 ? 0 : y }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <div className="max-w-xl rounded-sm border border-ivory/10 bg-charcoal/50 p-8 backdrop-blur-md md:p-10">
          <p className="editorial-caption text-gold">Chapter {index + 1}</p>
          <h2 className="mt-4 font-display text-4xl font-light text-ivory text-on-art md:text-5xl">
            {chapter.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-beige/95">{chapter.body}</p>
        </div>
      </motion.div>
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
      <div className="sticky top-0 h-screen overflow-hidden">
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
      <div className="pointer-events-none absolute bottom-[20vh] left-0 right-0 z-20 flex justify-center">
        <div className="pointer-events-auto">
          <Button asChild size="lg" variant="glass">
            <Link href="/journey">Enter the Timeline</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
