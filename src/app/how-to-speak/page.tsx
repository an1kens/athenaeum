import type { Metadata } from "next";
import { GuideView } from "@/components/learn/guide-view";
import { speakAboutArtGuide } from "@/lib/data/guides";

export const metadata: Metadata = {
  title: "How to Speak About Art",
  description:
    "Tutorial-style precision—comparisons, thesis, ambiguity, and visual evidence.",
};

export default function HowToSpeakPage() {
  return (
    <>
      <section className="relative flex min-h-[50vh] items-end grain">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/60" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10">
          <p className="editorial-caption text-gold">Practice</p>
          <h1 className="mt-4 font-display text-5xl font-light text-ivory md:text-7xl">
            Speak with sophistication
          </h1>
          <p className="mt-6 max-w-xl text-lg text-beige/80">
            Oxford tutorial tone: evidence, comparison, and intellectual confidence without pretension.
          </p>
        </div>
      </section>
      <GuideView
        title="Elite discussion"
        subtitle="Replace 'I like it' with arguments the eye can verify."
        sections={speakAboutArtGuide}
      />
    </>
  );
}
