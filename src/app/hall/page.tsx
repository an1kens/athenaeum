import Link from "next/link";
import type { Metadata } from "next";
import { ArchDoor, TopBar } from "@/components/museum";
import { FloorPlan } from "@/components/floor-plan";
import { rooms, thumbSrc, wings } from "@/lib/gallery";

export const metadata: Metadata = { title: "The Great Hall" };

export default function Hall() {
  return (
    <div className="marble min-h-screen">
      <TopBar trail={[{ label: "Great Hall" }]} />

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-6 text-center sm:px-10 sm:pt-10">
        <p className="editorial-caption text-gold">The Great Hall</p>
        <h1 className="mt-4 font-display text-4xl font-light text-ivory sm:text-6xl">Choose a wing</h1>
        <p className="mx-auto mt-5 max-w-xl text-beige/80">
          Four doorways lead off the hall. Each wing holds three rooms, hung in order, so you can walk the whole of art
          history from the first cave painting to the empty frames of today.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-x-5 gap-y-12 px-5 pb-20 sm:px-10 lg:grid-cols-4 lg:gap-8">
        {wings.map((w) => (
          <ArchDoor key={w.slug} href={`/wings/${w.slug}/`} image={thumbSrc(w.cover)} label={`Wing ${w.numeral}: ${w.name}`}>
            <div className="mt-5 text-center">
              <p className="editorial-caption text-gold">Wing {w.numeral}</p>
              <h2 className="mt-2 font-display text-2xl leading-tight text-ivory transition-colors group-hover:text-gold sm:text-[1.7rem]">
                {w.name}
              </h2>
              <p className="mt-1 text-sm text-beige/60">{w.period}</p>
              <p className="mt-3 hidden text-sm leading-relaxed text-beige/75 sm:block">
                {w.rooms.map((r) => rooms.find((x) => x.slug === r)!.title).join(" · ")}
              </p>
            </div>
          </ArchDoor>
        ))}
      </section>

      <section className="border-t border-ivory/10 bg-black/20 px-5 py-16 sm:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="editorial-caption text-gold">Floor plan</p>
            <h2 className="mt-3 font-display text-3xl font-light text-ivory">Or go straight to a room</h2>
          </div>
          <FloorPlan />
        </div>
      </section>

      <footer className="px-5 py-8 text-center sm:px-10">
        <Link href="/credits/" className="editorial-caption hover:text-gold">
          Image credits
        </Link>
      </footer>
    </div>
  );
}
