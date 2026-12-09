# Athenæum

A museum of art history you can walk through.

- **The entrance:** a night-time temple facade. Open the bronze doors to go in.
- **The Great Hall:** four wings, with a floor plan of all twelve rooms.
- **The wings:** each holds three rooms, in order from Lascaux to the present.
- **The rooms:** 3D galleries built with three.js. Paintings hang on lit walls with labels. Glide from one to the next with the arrow keys, scroll, swipe or a click, then open **Look closer** for notes, numbered details and things to try. A doorway at the end of each room leads to the next.

The last room, Contemporary, hangs empty frames: art made after 1970 is still in copyright, so its labels describe what would be there.

## Run it

```bash
npm install
npm run dev
```

## Build for GitHub Pages

```bash
PAGES_BASE_PATH=/athenaeum npm run build   # static site in out/
```

## Images

The 63 artworks are public-domain images from Wikimedia Commons, stored in `public/art/` (with small versions in `public/art/thumbs/`). The collection is listed in `src/lib/gallery/works.json`. To fetch or refresh an image:

```bash
node scripts/fetch-art.mjs <id>
```

This updates `src/lib/gallery/credits.json`, and the credits page lists the source and licence of every image.
