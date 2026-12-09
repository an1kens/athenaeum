"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Room, Work } from "@/lib/gallery";
import { artSrc } from "@/lib/gallery";
import { createEngine, type Engine } from "./engine";
import { PaintingDetail } from "./painting-detail";

type RoomInfo = Omit<Room, "wing"> & { wing: { slug: string; numeral: string; name: string } };

export function GalleryRoom({
  room,
  works,
  next,
}: {
  room: RoomInfo;
  works: Work[];
  next: { href: string; kicker: string; title: string; wall: string };
}) {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const [stop, setStop] = useState(0);
  const [moving, setMoving] = useState(false);
  const [entered, setEntered] = useState(false);
  const [detail, setDetail] = useState<number | null>(null);
  const [progress, setProgress] = useState({ loaded: 0, total: works.some((w) => w.hasImage) ? 1 : 0 });
  const [webglFailed, setWebglFailed] = useState(false);

  const n = works.length;
  const doorStop = n + 1;
  const painting = stop >= 1 && stop <= n ? stop - 1 : null;

  // keep the latest callbacks for the engine without rebuilding the scene
  const handlers = useRef<{ pick: (i: number) => void; door: () => void }>({ pick: () => {}, door: () => {} });
  handlers.current.pick = (i) => setDetail(i);
  handlers.current.door = () => router.push(next.href);

  useEffect(() => {
    router.prefetch(next.href);
  }, [router, next.href]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    let e: Engine;
    try {
      e = createEngine(canvas, {
        works: works.map((w) => ({ ...w, src: w.hasImage ? artSrc(w.id) : undefined })),
        wall: room.style.wall,
        frame: room.style.frame,
        light: room.style.light,
        whiteCube: room.slug === "modernism" || room.slug === "contemporary",
        door: { kicker: next.kicker, title: next.title, glow: next.wall },
        reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        onStop: (s, m) => {
          setStop(s);
          setMoving(m);
        },
        onPickPainting: (i) => handlers.current.pick(i),
        onPickDoor: () => handlers.current.door(),
        onProgress: (loaded, total) => setProgress({ loaded, total }),
      });
    } catch {
      setWebglFailed(true);
      return;
    }
    engine.current = e;
    return () => {
      e.dispose();
      engine.current = null;
    };
  }, [room, works, next.kicker, next.title, next.wall]);

  const goTo = useCallback((s: number) => engine.current?.goTo(s), []);

  // Opening a painting's notes walks you to it; stepping through notes walks along.
  const openDetail = useCallback(
    (i: number) => {
      setDetail(i);
      if (stop !== i + 1) goTo(i + 1);
    },
    [goTo, stop],
  );

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    engine.current?.setViewShift(detail !== null && wide ? 220 : 0);
  }, [detail]);

  useEffect(() => {
    if (!entered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea")) return;
      const fwd = ["ArrowRight", "ArrowUp", "d", "w", " "].includes(e.key);
      const backKey = ["ArrowLeft", "ArrowDown", "a", "s"].includes(e.key);
      if (fwd || backKey) {
        e.preventDefault();
        const target = Math.max(0, Math.min(doorStop, stop + (fwd ? 1 : -1)));
        goTo(target);
        if (detail !== null) setDetail(target >= 1 && target <= n ? target - 1 : null);
      } else if (e.key === "Enter") {
        if (painting !== null) setDetail(painting);
        else if (stop === doorStop) router.push(next.href);
      } else if (e.key === "Escape") {
        setDetail(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entered, stop, detail, doorStop, n, painting, goTo, router, next.href]);

  const label =
    stop === 0
      ? "Entrance"
      : stop === doorStop
        ? `Doorway · ${next.kicker}`
        : `${stop} of ${n} · ${works[stop - 1].title}`;

  const loading = progress.loaded < progress.total;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-black" style={{ background: room.style.wall }}>
      <div className="absolute inset-0">
        <canvas ref={canvasRef} className="block h-full w-full touch-none" aria-label={`3D gallery room: ${room.title}`} />
      </div>

      {/* top bar */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-50 flex items-start justify-between gap-4 bg-gradient-to-b from-black/60 to-transparent px-5 pb-10 pt-5 sm:px-8">
        <Link href="/" className="pointer-events-auto font-display text-2xl tracking-[0.06em] text-ivory hover:text-gold">
          Athenæum
        </Link>
        <nav className="editorial-caption pointer-events-auto flex flex-wrap justify-end gap-x-2 text-right text-beige/80">
          <Link href="/hall/" className="hover:text-gold">Great Hall</Link>
          <span className="text-beige/30">/</span>
          <Link href={`/wings/${room.wing.slug}/`} className="hover:text-gold">Wing {room.wing.numeral}</Link>
          <span className="text-beige/30">/</span>
          <span className="text-ivory">{room.title}</span>
        </nav>
      </header>

      {/* walking controls */}
      {entered && (
        <div
          className={`absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/70 to-transparent px-4 pb-5 pt-12 sm:px-8 ${
            detail !== null ? "hidden lg:block lg:right-[440px]" : ""
          }`}
        >
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goTo(stop - 1)}
              disabled={stop === 0}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/25 text-ivory transition hover:border-gold hover:text-gold disabled:opacity-25"
              aria-label="Walk back"
            >
              ←
            </button>
            <div className="min-w-0 flex-1 text-center">
              <p className="truncate font-display text-lg text-ivory sm:text-xl" aria-live="polite">
                {label}
              </p>
              <div className="mt-2 flex justify-center gap-1.5" aria-hidden>
                {Array.from({ length: doorStop + 1 }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    tabIndex={-1}
                    onClick={() => goTo(i)}
                    className={`h-1.5 transition-all ${i === stop ? "w-6 bg-gold" : "w-1.5 bg-ivory/35 hover:bg-ivory/70"}`}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => goTo(stop + 1)}
              disabled={stop === doorStop}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/25 text-ivory transition hover:border-gold hover:text-gold disabled:opacity-25"
              aria-label="Walk on"
            >
              →
            </button>
          </div>
          <div className="mt-4 flex min-h-11 justify-center">
            {painting !== null && !moving && detail === null && (
              <button type="button" onClick={() => openDetail(painting)} className="btn-gold">
                Look closer
              </button>
            )}
            {stop === doorStop && !moving && (
              <Link href={next.href} className="btn-gold">
                {next.href.includes("/rooms/") ? `Enter ${next.title}` : next.title} →
              </Link>
            )}
            {stop === 0 && !moving && (
              <p className="editorial-caption self-center text-beige/70">
                <span className="hidden sm:inline">Arrow keys, scroll or click a painting to walk</span>
                <span className="sm:hidden">Swipe or tap a painting to walk</span>
              </p>
            )}
          </div>
        </div>
      )}

      {detail !== null && (
        <PaintingDetail
          work={works[detail]}
          index={detail}
          total={n}
          onClose={() => setDetail(null)}
          onStep={(d) => {
            const i = Math.max(0, Math.min(n - 1, detail + d));
            setDetail(i);
            goTo(i + 1);
          }}
        />
      )}

      {/* room introduction */}
      <div
        className={`absolute inset-0 z-40 flex items-center justify-center overflow-y-auto bg-black/55 px-5 py-20 backdrop-blur-md transition-opacity duration-700 ${
          entered ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <div className="max-w-2xl text-center">
          <p className="editorial-caption text-gold">
            Wing {room.wing.numeral} · Room {room.number} · {room.period}
          </p>
          <h1 className="mt-4 font-display text-5xl font-light text-ivory sm:text-7xl">{room.title}</h1>
          <p className="mt-1 font-display text-xl italic text-beige/80 sm:text-2xl">{room.subtitle}</p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/90">{room.tagline}</p>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-beige/75">{room.atmosphere}</p>
          <div className="mx-auto mt-6 grid max-w-xl gap-3 text-left text-sm sm:grid-cols-2">
            <div className="border border-ivory/10 p-4">
              <p className="editorial-caption">Before</p>
              <p className="mt-1 text-beige/85">{room.before}</p>
            </div>
            <div className="border border-gold/30 p-4">
              <p className="editorial-caption text-gold">Now</p>
              <p className="mt-1 text-beige/85">{room.after}</p>
            </div>
          </div>
          <button type="button" onClick={() => setEntered(true)} className="btn-gold mt-8" autoFocus>
            {loading ? `Hanging the paintings… ${progress.loaded}/${progress.total}` : "Step inside"}
          </button>
          {room.slug === "contemporary" && (
            <p className="mx-auto mt-5 max-w-md text-sm italic text-beige/60">
              These works are still in copyright. They hang here as small images, credited to the artists, to go with the commentary.
            </p>
          )}
        </div>
      </div>

      {webglFailed && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-charcoal p-6 text-center">
          <div>
            <p className="font-display text-3xl text-ivory">This room needs WebGL</p>
            <p className="mt-3 text-beige/80">Your browser couldn&apos;t start 3D graphics. Try another browser or device.</p>
            <Link href={`/wings/${room.wing.slug}/`} className="btn-outline mt-6">
              Back to Wing {room.wing.numeral}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
