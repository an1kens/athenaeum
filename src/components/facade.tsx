"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

// Deterministic star field so server and client render the same sky.
const stars = Array.from({ length: 90 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const q = (v: number) => Math.round(v * 10) / 10;
  return { x: q(r(1) * 1000), y: q(r(2) * 600), s: q(0.4 + r(3) * 1.1), o: q(0.25 + r(4) * 0.6) };
});

const columns = [230, 320, 410, 590, 680, 770];

export function Facade() {
  const router = useRouter();
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    router.prefetch("/hall/");
  }, [router]);

  const enter = useCallback(() => {
    if (opening) return;
    setOpening(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => router.push("/hall/"), reduce ? 50 : 1900);
  }, [opening, router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") enter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enter]);

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0b0d14]">
      {/* sky */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,#5a3a22_0%,#24202a_38%,#0b0d14_75%)]" />
      <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        {stars.map((st, i) => (
          <circle key={i} cx={st.x} cy={st.y} r={st.s} fill="#f7f3eb" opacity={st.o} />
        ))}
      </svg>
      <div className="absolute right-[8%] top-[17%] h-9 w-9 sm:right-[9%] sm:top-[9%] rounded-full shadow-[inset_-8px_-5px_0_0_#f4ead2] sm:shadow-[inset_-10px_-6px_0_0_#f4ead2] sm:h-16 sm:w-16" aria-hidden />

      {/* words */}
      <div
        className="relative z-10 px-6 pt-8 text-center transition-opacity duration-500 sm:pt-10"
        style={{ opacity: opening ? 0 : 1 }}
      >
        <p className="editorial-caption text-gold">A museum of art history</p>
        <h1 className="mt-3 font-display text-5xl font-light tracking-[0.04em] text-ivory sm:text-6xl">Athenæum</h1>
      </div>

      {/* the building fills whatever room is left between the words */}
      <div className="relative min-h-0 flex-1 [container-type:size]">
        <div
          className="absolute bottom-0 left-1/2 aspect-[1000/510] w-[min(135cqw,196cqh)] sm:w-[min(96cqw,196cqh)]"
          style={{
            transition: "transform 1.5s cubic-bezier(0.7,0,0.84,0) 0.45s",
            transform: opening ? "translate(-50%,0) scale(7)" : "translate(-50%,0)",
            transformOrigin: "50% 70.6%",
          }}
        >
        <svg viewBox="0 150 1000 510" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d9ccb4" />
              <stop offset="1" stopColor="#a89880" />
            </linearGradient>
            <linearGradient id="column" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8f816c" />
              <stop offset="0.35" stopColor="#e6dac4" />
              <stop offset="0.6" stopColor="#cbbda5" />
              <stop offset="1" stopColor="#7d705d" />
            </linearGradient>
            <linearGradient id="cella" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a2420" />
              <stop offset="1" stopColor="#3a2e24" />
            </linearGradient>
            <radialGradient id="doorlight" cx="0.5" cy="0.75" r="0.5">
              <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.7" />
              <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="stepshade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bfb19a" />
              <stop offset="1" stopColor="#8a7d69" />
            </linearGradient>
          </defs>

          {/* back wall */}
          <rect x="195" y="330" width="610" height="272" fill="url(#cella)" />
          <ellipse cx="500" cy="560" rx="220" ry="120" fill="url(#doorlight)" className="door-glow" />
          {/* door surround */}
          <rect x="428" y="408" width="144" height="194" fill="#c9bba2" />
          <rect x="436" y="416" width="128" height="186" fill="#1a1410" />
          <path d="M422 408 h156 l-10 -14 h-136 z" fill="#d9ccb4" />

          {/* columns */}
          {columns.map((x) => (
            <g key={x}>
              <rect x={x - 19} y="338" width="38" height="252" fill="url(#column)" />
              {[-11, -4, 4, 11].map((d) => (
                <line key={d} x1={x + d} y1="342" x2={x + d} y2="588" stroke="#6e624f" strokeOpacity="0.35" strokeWidth="1.2" />
              ))}
              <rect x={x - 26} y="330" width="52" height="9" fill="#e3d7c0" />
              <rect x={x - 23} y="589" width="46" height="8" fill="#cfc2aa" />
            </g>
          ))}

          {/* entablature */}
          <rect x="172" y="300" width="656" height="32" fill="url(#stone)" />
          <text
            x="500"
            y="323"
            textAnchor="middle"
            fill="#5b4f40"
            style={{ fontFamily: "var(--font-cormorant), serif", letterSpacing: "0.55em" }}
            fontSize="21"
            fontWeight="500"
          >
            ATHENÆVM
          </text>
          <rect x="166" y="286" width="668" height="14" fill="#cdbfa6" />
          {Array.from({ length: 56 }, (_, i) => (
            <rect key={i} x={170 + i * 11.8} y="292" width="6" height="7" fill="#a6977e" />
          ))}

          {/* pediment */}
          <path d="M158 286 L500 176 L842 286 Z" fill="#e0d4bc" />
          <path d="M196 278 L500 186 L804 278 Z" fill="#b8a98f" />
          <circle cx="500" cy="242" r="22" fill="none" stroke="#e0d4bc" strokeWidth="3" />
          <path d="M488 248 q12 -24 24 0" fill="none" stroke="#e0d4bc" strokeWidth="2.4" />
          <path d="M150 288 L500 170 L850 288" fill="none" stroke="#efe5d1" strokeWidth="3" />

          {/* steps */}
          <rect x="182" y="597" width="636" height="14" fill="url(#stepshade)" />
          <rect x="160" y="611" width="680" height="15" fill="url(#stepshade)" />
          <rect x="136" y="626" width="728" height="16" fill="url(#stepshade)" />
          <rect x="0" y="642" width="1000" height="58" fill="#15110e" />
          <ellipse cx="500" cy="618" rx="120" ry="20" fill="#ffd9a0" opacity="0.18" className="door-glow" />
        </svg>

        {/* doors: light behind, two bronze leaves that swing in */}
        <button
          type="button"
          onClick={enter}
          aria-label="Open the doors and enter the museum"
          className="group absolute"
          style={{ left: "43.6%", top: "52.16%", width: "12.8%", height: "36.47%", perspective: "600px" }}
        >
          <span
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,#fff4dc_0%,#ffcf8a_45%,#b8743a_100%)] transition-opacity duration-700"
            style={{ opacity: opening ? 1 : 0.85 }}
          />
          {(["left", "right"] as const).map((side) => (
            <span
              key={side}
              className="absolute top-0 h-full w-1/2 border border-[#2b1d10] bg-[linear-gradient(90deg,#4a3420,#6b4a2b_50%,#3e2b1a)] shadow-[inset_0_0_12px_rgba(0,0,0,0.6)] transition-transform duration-[1100ms] ease-[cubic-bezier(0.6,0,0.3,1)] group-hover:brightness-125"
              style={{
                [side]: 0,
                transformOrigin: side,
                transform: opening ? `rotateY(${side === "left" ? 105 : -105}deg)` : "rotateY(0deg)",
              }}
            >
              <span className="absolute inset-x-[16%] top-[8%] h-[36%] border border-[#b8956a]/40" />
              <span className="absolute inset-x-[16%] bottom-[8%] h-[40%] border border-[#b8956a]/40" />
              <span
                className="absolute top-1/2 h-[3%] w-[8%] rounded-full bg-[#d9b67a]"
                style={{ [side === "left" ? "right" : "left"]: "8%" }}
              />
            </span>
          ))}
          <span className="pointer-events-none absolute inset-x-0 top-0 h-full shadow-[0_0_40px_8px_rgba(255,200,130,0.35)] transition-shadow duration-500 group-hover:shadow-[0_0_60px_16px_rgba(255,200,130,0.55)]" />
        </button>
      </div>

      </div>

      <div
        className="relative z-10 flex flex-col items-center gap-4 px-6 pb-8 text-center transition-opacity duration-500 sm:pb-10"
        style={{ opacity: opening ? 0 : 1 }}
      >
        <p className="max-w-md font-display text-lg italic text-beige/90 sm:text-xl">
          Four wings, twelve rooms, from the caves of Lascaux to the present.
        </p>
        <button type="button" onClick={enter} className="btn-gold">
          Enter the museum
        </button>
      </div>

      {/* flash of warm light as you pass through the doors */}
      <div
        className="pointer-events-none absolute inset-0 z-20 bg-[#f3e2c4] transition-opacity duration-500"
        style={{ opacity: opening ? 1 : 0, transitionDelay: opening ? "1.4s" : "0s" }}
      />
    </div>
  );
}
