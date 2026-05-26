import type { Metadata } from "next";
import { ScholarsView } from "@/components/learn/scholars-view";

export const metadata: Metadata = {
  title: "Scholarship",
  description:
    "Art historians and theorists—Vasari, Panofsky, Berger, Nochlin, and how to read them.",
};

export default function ScholarshipPage() {
  return (
    <>
      <section className="relative flex min-h-[50vh] items-end grain">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/60" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10">
          <p className="editorial-caption text-gold">Reading & theory</p>
          <h1 className="mt-4 font-display text-5xl font-light text-ivory md:text-7xl">
            The scholars
          </h1>
          <p className="mt-6 max-w-xl text-lg text-beige/80">
            Who taught us how to argue about images—and what they got right and wrong.
          </p>
        </div>
      </section>
      <ScholarsView />
    </>
  );
}
