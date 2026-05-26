import type { Metadata } from "next";
import { GlossaryView } from "@/components/learn/glossary-view";
import { MotifsView } from "@/components/learn/motifs-view";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Symbols, techniques, and terms for reading art with Yale-seminar precision.",
};

export default function GlossaryPage() {
  return (
    <>
      <section className="relative flex min-h-[50vh] items-end grain">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/60" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10">
          <p className="editorial-caption text-gold">Reference</p>
          <h1 className="mt-4 font-display text-5xl font-light text-ivory md:text-7xl">
            Visual vocabulary
          </h1>
          <p className="mt-6 max-w-xl text-lg text-beige/80">
            The language of close looking—from sfumato to institutional critique.
          </p>
        </div>
      </section>
      <GlossaryView />
      <MotifsView />
    </>
  );
}
