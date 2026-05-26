import type { Metadata } from "next";
import { GuideView } from "@/components/learn/guide-view";
import { museumGuide } from "@/lib/data/guides";

export const metadata: Metadata = {
  title: "Museum Guide",
  description:
    "How to visit a museum like an art historian—Courtauld-style close looking.",
};

export default function MuseumGuidePage() {
  return (
    <>
      <section className="relative flex min-h-[50vh] items-end grain">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/60" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10">
          <p className="editorial-caption text-gold">Practice</p>
          <h1 className="mt-4 font-display text-5xl font-light text-ivory md:text-7xl">
            Visit like a historian
          </h1>
          <p className="mt-6 max-w-xl text-lg text-beige/80">
            Slow looking, strategic rooms, and the five-minute method that changes everything.
          </p>
        </div>
      </section>
      <GuideView
        title="The museum visit"
        subtitle="From preparation to memory—train the eye in situ."
        sections={museumGuide}
      />
    </>
  );
}
