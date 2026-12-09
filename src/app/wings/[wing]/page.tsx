import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchDoor, TopBar } from "@/components/museum";
import { getWing, roomCover, rooms, thumbSrc, wings, worksIn } from "@/lib/gallery";

export function generateStaticParams() {
  return wings.map((w) => ({ wing: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ wing: string }> }): Promise<Metadata> {
  const wing = getWing((await params).wing);
  return { title: wing ? `Wing ${wing.numeral}: ${wing.name}` : "Wing" };
}

export default async function WingPage({ params }: { params: Promise<{ wing: string }> }) {
  const wing = getWing((await params).wing);
  if (!wing) notFound();
  const i = wings.indexOf(wing);
  const prev = wings[i - 1];
  const next = wings[i + 1];

  return (
    <div className="marble min-h-screen">
      <TopBar trail={[{ label: "Great Hall", href: "/hall/" }, { label: `Wing ${wing.numeral}` }]} />

      <section className="mx-auto max-w-6xl px-5 pb-12 pt-6 text-center sm:px-10 sm:pt-10">
        <p className="editorial-caption text-gold">
          Wing {wing.numeral} · {wing.period}
        </p>
        <h1 className="mt-4 font-display text-4xl font-light text-ivory sm:text-6xl">{wing.name}</h1>
        <p className="mx-auto mt-5 max-w-xl text-beige/80">{wing.intro}</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 pb-20 sm:grid-cols-3 sm:gap-8 sm:px-10">
        {wing.rooms.map((slug) => {
          const room = rooms.find((r) => r.slug === slug)!;
          const works = worksIn(slug);
          const cover = roomCover(slug);
          return (
            <ArchDoor
              key={slug}
              href={`/rooms/${slug}/`}
              image={cover ? thumbSrc(cover) : undefined}
              label={`Room ${room.number}: ${room.title}`}
              className="mx-auto w-full max-w-[340px]"
            >
              <div className="mt-5 text-center">
                <p className="editorial-caption text-gold">
                  Room {room.number} · {room.period}
                </p>
                <h2 className="mt-2 font-display text-3xl text-ivory transition-colors group-hover:text-gold">{room.title}</h2>
                <p className="font-display text-lg italic text-beige/70">{room.subtitle}</p>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-beige/75">{room.tagline}</p>
                <div className="mt-4 flex justify-center gap-1.5" aria-hidden>
                  {works.map((w) =>
                    w.hasImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={w.id} src={thumbSrc(w.id)} alt="" loading="lazy" className="h-9 w-9 object-cover opacity-80" />
                    ) : (
                      <span key={w.id} className="h-9 w-9 border-2 border-[#cfcac0]/60" />
                    ),
                  )}
                </div>
                <p className="editorial-caption mt-4 text-ivory/80 group-hover:text-gold">
                  Enter room · {works.length} works →
                </p>
              </div>
            </ArchDoor>
          );
        })}
      </section>

      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-t border-ivory/10 px-5 py-8 sm:px-10">
        {prev ? (
          <Link href={`/wings/${prev.slug}/`} className="editorial-caption hover:text-gold">
            ← Wing {prev.numeral}: {prev.name}
          </Link>
        ) : (
          <Link href="/hall/" className="editorial-caption hover:text-gold">
            ← Great Hall
          </Link>
        )}
        {next ? (
          <Link href={`/wings/${next.slug}/`} className="editorial-caption text-right hover:text-gold">
            Wing {next.numeral}: {next.name} →
          </Link>
        ) : (
          <Link href="/hall/" className="editorial-caption hover:text-gold">
            Great Hall →
          </Link>
        )}
      </nav>
    </div>
  );
}
