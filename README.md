# Athenæum

An immersive, editorial-style art history learning experience—dark academia meets the museum at night.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **shadcn/ui**-style components (Radix primitives)
- **next/font** — Cormorant Garamond, Source Serif 4, DM Sans

## Getting started

```bash
cd ~/Projects/athenaeum
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
src/
├── app/              # Routes & layouts
├── components/
│   ├── home/         # Landing sections
│   ├── era/          # Era page template
│   ├── artist/       # Artist profiles
│   ├── interactive/  # Compare, train eye, guide
│   ├── journey/      # Chronological curriculum
│   ├── layout/       # Nav, footer, cursor
│   ├── shared/       # Reusable blocks
│   └── ui/           # Design system primitives
└── lib/
    ├── data/         # Eras, artists, exercises (seed content)
    └── types.ts
```

## Features

- Cinematic homepage with parallax hero, animated timeline, featured movements & artists
- 12 chronological era pages with atmosphere, context, artworks, analysis, prompts
- 8 immersive artist profiles
- **Compare Two Paintings** — slider comparison
- **Train Your Eye** — step-by-step looking exercises
- **How to Look at Art** — interactive guide
- Zoomable artworks, skeleton loaders, custom cursor (desktop)
- SEO metadata & static generation for era/artist routes

## Images

Artwork images load from [Wikimedia Commons](https://commons.wikimedia.org) (educational use). Configure additional hosts in `next.config.ts`.

## License

Educational project. Respect museum and Wikimedia attribution for images.
