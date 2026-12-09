import Link from "next/link";
import { rooms, wings } from "@/lib/gallery";

const W = 124;
const H = 62;
const STEP = 70;
const C = 350;

// Wings radiate from the rotunda clockwise: I north, II east, III south, IV west.
const arms = [
  { dx: 0, dy: -1, label: { x: C + 78, y: 120, anchor: "start" } },
  { dx: 1, dy: 0, label: { x: 624, y: C - 46, anchor: "middle" } },
  { dx: 0, dy: 1, label: { x: C - 78, y: 590, anchor: "end" } },
  { dx: -1, dy: 0, label: { x: 76, y: C + 56, anchor: "middle" } },
] as const;

export function FloorPlan() {
  return (
    <svg viewBox="-160 40 1020 620" className="mx-auto mt-10 w-full max-w-[820px]" role="img" aria-label="Floor plan of the museum">
      <circle cx={C} cy={C} r="72" fill="#2a231d" stroke="#b8956a" strokeOpacity="0.6" />
      <text x={C} y={C - 4} textAnchor="middle" className="fill-ivory font-display" fontSize="20">
        Great Hall
      </text>
      <text x={C} y={C + 18} textAnchor="middle" className="fill-beige/60 font-sans" fontSize="9" letterSpacing="2">
        YOU ARE HERE
      </text>
      {wings.map((wing, wi) => {
        const arm = arms[wi];
        return (
          <g key={wing.slug}>
            <text
              x={arm.label.x}
              y={arm.label.y}
              textAnchor={arm.label.anchor}
              className="fill-gold font-sans"
              fontSize="10"
              letterSpacing="2.5"
            >
              {`WING ${wing.numeral}`}
            </text>
            {wing.rooms.map((slug, ri) => {
              const room = rooms.find((r) => r.slug === slug)!;
              const horizontal = arm.dx !== 0;
              const reach = 72 + 10 + (horizontal ? W / 2 : H / 2) + ri * (horizontal ? W + 6 : STEP);
              const cx = C + arm.dx * reach;
              const cy = C + arm.dy * reach;
              return (
                <Link key={slug} href={`/rooms/${slug}/`} aria-label={`Room ${room.number}: ${room.title}`} className="group">
                  <rect
                    x={cx - W / 2}
                    y={cy - H / 2}
                    width={W}
                    height={H}
                    fill={room.style.wall}
                    stroke="#b8956a"
                    strokeOpacity="0.35"
                    className="transition-[stroke-opacity] duration-300 group-hover:[stroke-opacity:1]"
                    style={{ filter: "saturate(0.8)" }}
                  />
                  <rect x={cx - W / 2} y={cy - H / 2} width={W} height={H} fill="#000" className="opacity-35 transition-opacity duration-300 group-hover:opacity-0" />
                  <text x={cx} y={cy - 6} textAnchor="middle" fontSize="9" letterSpacing="2" className="fill-beige/70 font-sans">
                    {`ROOM ${room.number}`}
                  </text>
                  <text
                    x={cx}
                    y={cy + 13}
                    textAnchor="middle"
                    fontSize={room.title.length > 14 ? 13 : 16}
                    className={`font-display ${room.slug === "modernism" || room.slug === "contemporary" ? "fill-charcoal" : "fill-ivory"}`}
                  >
                    {room.title}
                  </text>
                </Link>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
