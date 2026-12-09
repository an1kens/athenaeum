import worksJson from "./works.json";
import creditsJson from "./credits.json";
import { eras } from "@/lib/data/eras";
import { artworkAnalyses } from "@/lib/data/depth";
import type { ArtworkDeepAnalysis, EraSlug } from "@/lib/types";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const artSrc = (id: string) => `${BASE_PATH}/art/${id}.jpg`;
export const thumbSrc = (id: string) => `${BASE_PATH}/art/thumbs/${id}.jpg`;

type Credit = { file: string; page: string; author: string; license: string; width: number; height: number; fairUse?: boolean };
const credits = creditsJson as Record<string, Credit>;

export interface Work {
  id: string;
  era: EraSlug;
  title: string;
  artist: string;
  year: string;
  medium: string;
  note: string;
  /** width / height of the image; empty frames use their own shape */
  aspect: number;
  hasImage: boolean;
  credit?: { file: string; page: string; author: string; license: string; fairUse?: boolean };
  deep?: ArtworkDeepAnalysis;
}

/** Still in copyright: shown small, credited, next to commentary (fair use). */
const contemporary: Omit<Work, "era" | "hasImage" | "aspect">[] = [
  { id: "kusama-infinity", title: "Infinity Mirror Room: Fireflies", artist: "Yayoi Kusama", year: "2005", medium: "Mirrors, LED lights, water", note: "Its full title is You Who Are Getting Obliterated in the Dancing Swarm of Fireflies. Step inside and the room disappears: mirrors turn a few hundred lights into an endless field. Kusama has built these rooms since 1965, and the queues to spend under a minute in one are now part of the work." },
  { id: "dinner-party", title: "The Dinner Party", artist: "Judy Chicago", year: "1974–1979", medium: "Ceramic, porcelain, textile", note: "A triangular banquet table set for 39 women from history, each with an embroidered runner and a hand-painted plate. It was mocked, then toured the world, and is now permanently installed at the Brooklyn Museum." },
  { id: "basquiat-skull", title: "Untitled (Skull)", artist: "Jean-Michel Basquiat", year: "1981", medium: "Acrylic and oilstick on canvas", note: "A head that is also an X-ray, a mask and a map of nerves. Basquiat went from graffiti on SoHo walls to the centre of the art market in two years, and was dead at 27." },
  { id: "sunflower-seeds", title: "Sunflower Seeds", artist: "Ai Weiwei", year: "2010", medium: "100 million hand-painted porcelain seeds", note: "Each seed was made and painted by hand in Jingdezhen. Poured across the floor of Tate Modern, they read as a single grey landscape until you kneel and see every seed is different, like a population." },
  { id: "artist-is-present", title: "The Artist Is Present", artist: "Marina Abramović", year: "2010", medium: "Performance, 736 hours", note: "For three months at MoMA, Abramović sat in silence and met the eyes of anyone who sat opposite her. Many people cried. The work exists only in the memory of those who were there, and in photographs." },
  { id: "love-in-the-bin", title: "Love Is in the Bin", artist: "Banksy", year: "2018", medium: "Spray paint and acrylic on canvas, shredder", note: "Seconds after selling at auction for £1 million, Girl with Balloon slid halfway through a shredder hidden in its frame. The half-destroyed painting was renamed and resold three years later for £18.6 million." },
];

const allWorks: Work[] = [
  ...[
    ...(worksJson as Omit<Work, "aspect" | "hasImage">[]),
    ...contemporary.map((w) => ({ ...w, era: "contemporary" as EraSlug })),
  ].map((w) => {
    const c = credits[w.id];
    return {
      ...w,
      era: w.era as EraSlug,
      aspect: c ? c.width / c.height : 1.3,
      hasImage: Boolean(c),
      credit: c ? { file: c.file, page: c.page, author: c.author, license: c.license, fairUse: c.fairUse } : undefined,
      deep: artworkAnalyses[w.id],
    };
  }),
];

export interface Wing {
  slug: string;
  numeral: string;
  name: string;
  period: string;
  intro: string;
  rooms: EraSlug[];
  /** painting shown inside the wing's doorway in the Great Hall */
  cover: string;
}

export const wings: Wing[] = [
  {
    slug: "ancient",
    numeral: "I",
    name: "The Ancient Halls",
    period: "c. 17,000 BCE – 1432",
    intro: "Cave walls, tombs, temples and churches. For most of history, images were not decoration: they were magic, power, memory and prayer.",
    rooms: ["ancient-world", "classical-antiquity", "medieval"],
    cover: "nefertiti",
  },
  {
    slug: "rebirth",
    numeral: "II",
    name: "The Rebirth Galleries",
    period: "1434 – 1770",
    intro: "Painters rediscover the human body, learn perspective, then turn light into drama, and finally into pleasure.",
    rooms: ["renaissance", "baroque", "rococo"],
    cover: "mona-lisa",
  },
  {
    slug: "revolution",
    numeral: "III",
    name: "The Revolution Rooms",
    period: "1784 – 1906",
    intro: "Republics, empires, barricades and railways. Art takes sides, then leaves the studio to paint the light outdoors.",
    rooms: ["neoclassicism", "romanticism", "impressionism"],
    cover: "liberty-leading",
  },
  {
    slug: "modern",
    numeral: "IV",
    name: "The Modern Wing",
    period: "1884 – today",
    intro: "Colour breaks free of the thing it describes, the picture becomes a flat surface, and in the end the question is what art even is.",
    rooms: ["post-impressionism", "modernism", "contemporary"],
    cover: "starry-night",
  },
];

/** Gallery wall colours per room, from earthy to the white cube. */
const roomStyle: Record<EraSlug, { wall: string; frame: string; light: number }> = {
  "ancient-world": { wall: "#5b4433", frame: "#2a1d14", light: 1 },
  "classical-antiquity": { wall: "#3f4b53", frame: "#1d2226", light: 1 },
  medieval: { wall: "#283252", frame: "#b08a4a", light: 1 },
  renaissance: { wall: "#2d4a3d", frame: "#b8955f", light: 1 },
  baroque: { wall: "#5c1e24", frame: "#b38b52", light: 0.9 },
  rococo: { wall: "#5f7873", frame: "#c8a86a", light: 1.1 },
  neoclassicism: { wall: "#384a60", frame: "#a88a55", light: 1 },
  romanticism: { wall: "#36353f", frame: "#8c7149", light: 0.9 },
  impressionism: { wall: "#7d857b", frame: "#c2a774", light: 1.15 },
  "post-impressionism": { wall: "#26355a", frame: "#b79a62", light: 1 },
  modernism: { wall: "#dcd8cf", frame: "#1c1a18", light: 1.25 },
  contemporary: { wall: "#e9e7e2", frame: "#2b2724", light: 0.85 },
};

export interface Room {
  slug: EraSlug;
  number: number;
  title: string;
  subtitle: string;
  period: string;
  tagline: string;
  atmosphere: string;
  before: string;
  after: string;
  quote: { text: string; attribution: string };
  wing: Wing;
  style: (typeof roomStyle)[EraSlug];
}

const roomOrder: EraSlug[] = wings.flatMap((w) => w.rooms);

export const rooms: Room[] = roomOrder.map((slug, i) => {
  const era = eras.find((e) => e.slug === slug)!;
  return {
    slug,
    number: i + 1,
    title: era.title,
    subtitle: era.subtitle,
    period: era.period,
    tagline: era.tagline,
    atmosphere: era.atmosphere,
    before: era.whatChanged.before,
    after: era.whatChanged.after,
    quote: era.quote,
    wing: wings.find((w) => w.rooms.includes(slug))!,
    style: roomStyle[slug],
  };
});

export const getWing = (slug: string) => wings.find((w) => w.slug === slug);
export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);
export const worksIn = (slug: EraSlug) => allWorks.filter((w) => w.era === slug);
export const nextRoom = (slug: EraSlug) => rooms[roomOrder.indexOf(slug) + 1];
export const imagedWorks = () => allWorks.filter((w) => w.hasImage);

/** A room's representative painting, used on doorways. */
export const roomCover = (slug: EraSlug) => {
  const preferred: Partial<Record<EraSlug, string>> = {
    "ancient-world": "lascaux",
    "classical-antiquity": "venus-milo",
    medieval: "giotto-lamentation",
    renaissance: "birth-of-venus",
    baroque: "calling-matthew",
    rococo: "swing",
    neoclassicism: "oath-horatii",
    romanticism: "wanderer",
    impressionism: "impression-sunrise",
    "post-impressionism": "starry-night",
    modernism: "the-kiss",
    contemporary: "kusama-infinity",
  };
  return preferred[slug];
};
