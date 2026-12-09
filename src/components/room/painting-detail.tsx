"use client";

import { useEffect, useRef, useState } from "react";
import type { Work } from "@/lib/gallery";
import { artSrc, thumbSrc } from "@/lib/gallery";

const deepFields: [keyof NonNullable<Work["deep"]>, string][] = [
  ["composition", "Composition"],
  ["lighting", "Light"],
  ["colorPsychology", "Colour"],
  ["gesture", "Gesture"],
  ["symbolism", "Symbols"],
  ["religiousSymbolism", "Faith"],
  ["perspective", "Space"],
  ["texture", "Surface"],
  ["emotionalAtmosphere", "Mood"],
  ["patronage", "Who paid for it"],
];

export function PaintingDetail({
  work,
  index,
  total,
  onClose,
  onStep,
}: {
  work: Work;
  index: number;
  total: number;
  onClose: () => void;
  onStep: (d: number) => void;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActive(null);
    setRevealed(new Set());
    scroller.current?.scrollTo({ top: 0 });
  }, [work.id]);

  const deep = work.deep;
  const notes = deep ? deepFields.filter(([k]) => typeof deep[k] === "string" && deep[k]) : [];

  return (
    <aside
      aria-label={`About ${work.title}`}
      className="pointer-events-auto absolute inset-x-0 bottom-0 z-30 flex max-h-[78dvh] flex-col border-t border-ivory/10 bg-[#161311]/95 backdrop-blur-xl lg:bottom-0 lg:top-[68px] lg:left-auto lg:right-0 lg:max-h-none lg:w-[440px] lg:border-l lg:border-t-0"
    >
      <div className="flex items-center justify-between gap-3 border-b border-ivory/10 px-5 py-3">
        <p className="editorial-caption">
          Work {index + 1} of {total}
        </p>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onStep(-1)} disabled={index === 0} className="px-3 py-1 text-beige/80 hover:text-gold disabled:opacity-30" aria-label="Previous work">
            ←
          </button>
          <button type="button" onClick={() => onStep(1)} disabled={index === total - 1} className="px-3 py-1 text-beige/80 hover:text-gold disabled:opacity-30" aria-label="Next work">
            →
          </button>
          <button type="button" onClick={onClose} className="editorial-caption ml-2 border border-ivory/20 px-3 py-1.5 hover:border-gold hover:text-gold">
            Close
          </button>
        </div>
      </div>

      <div ref={scroller} className="overflow-y-auto px-5 pb-10 pt-5">
        {work.hasImage ? (
          <figure className="relative mx-auto w-fit bg-black/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={artSrc(work.id)}
              alt={work.title}
              className="block max-h-[46vh] w-auto max-w-full"
              style={{ backgroundImage: `url(${thumbSrc(work.id)})`, backgroundSize: "cover" }}
            />
            {deep?.annotations?.map((a, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(active === i ? null : i)}
                className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-sans text-xs transition ${
                  active === i ? "border-gold bg-gold text-charcoal" : "border-ivory/80 bg-black/55 text-ivory hover:bg-gold hover:text-charcoal"
                }`}
                style={{ left: `${a.x}%`, top: `${a.y}%` }}
                aria-label={a.label}
              >
                {i + 1}
              </button>
            ))}
          </figure>
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center bg-[linear-gradient(180deg,#f2f0eb,#dcd8cf)]">
            <p className="max-w-[16rem] text-center font-display text-lg italic text-charcoal/70">
              Still in copyright, so the frame stays empty. Imagine it from the description below.
            </p>
          </div>
        )}

        {deep?.annotations && active !== null && (
          <div className="mt-3 border-l-2 border-gold pl-4">
            <p className="font-display text-lg text-ivory">{deep.annotations[active].label}</p>
            <p className="text-sm leading-relaxed text-beige/85">{deep.annotations[active].detail}</p>
          </div>
        )}
        {deep?.annotations && active === null && (
          <p className="mt-3 text-sm italic text-beige/60">Tap the numbers on the painting to look closer.</p>
        )}

        <h2 className="mt-6 font-display text-3xl leading-tight text-ivory">{work.title}</h2>
        <p className="mt-1 text-beige">
          {work.artist} · {work.year}
        </p>
        <p className="editorial-caption mt-2">{work.medium}</p>
        <p className="mt-5 leading-relaxed text-ivory/90">{work.note}</p>

        {deep?.closeLooking && deep.closeLooking.length > 0 && (
          <section className="mt-8">
            <p className="editorial-caption text-gold">Try this</p>
            <ul className="mt-3 space-y-3">
              {deep.closeLooking.map((c, i) => (
                <li key={i} className="border border-ivory/10 p-4">
                  <p className="font-display text-lg leading-snug text-ivory">{c.prompt}</p>
                  {revealed.has(i) ? (
                    <p className="mt-2 text-sm leading-relaxed text-beige/85">{c.insight}</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealed(new Set(revealed).add(i))}
                      className="editorial-caption mt-3 text-gold hover:text-ivory"
                    >
                      Look, then reveal
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {notes.length > 0 && (
          <section className="mt-8 space-y-4">
            <p className="editorial-caption text-gold">Reading the picture</p>
            {notes.map(([k, label]) => (
              <div key={k}>
                <p className="font-display text-lg text-ivory">{label}</p>
                <p className="text-sm leading-relaxed text-beige/85">{deep![k] as string}</p>
              </div>
            ))}
          </section>
        )}

        {work.credit && (
          <p className="mt-10 text-xs leading-relaxed text-beige/50">
            {work.credit.fairUse && <>{work.credit.author}. </>}
            Image:{" "}
            <a href={work.credit.page} target="_blank" rel="noreferrer" className="underline hover:text-gold">
              {work.credit.page.includes("commons.") ? "Wikimedia Commons" : "Wikipedia"}
            </a>
            {" · "}
            {work.credit.license}
          </p>
        )}
      </div>
    </aside>
  );
}
