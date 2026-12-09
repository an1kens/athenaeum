/**
 * One-time / occasional script: resolves Wikimedia Commons file titles to
 * stable direct upload URLs. Run: node scripts/build-image-manifest.mjs
 */
import { writeFileSync } from "fs";

/** Logical key → exact Commons File: page title (without "File:" prefix) */
const FILES = {
  "lascaux-hall-of-bulls": "Lascaux painting.jpg",
  "great-sphinx": "Great Sphinx of Giza - 20080716a.jpg",
  "narmer-palette": "Narmer Palette.jpg",
  "parthenon-west": "Parthenon from west.jpg",
  "guernica": "Guernica.jpg",
  "venus-de-milo": "Venus de Milo Louvre Ma399 n4.jpg",
  "ghent-altarpiece-closed": "Ghent Altarpiece (closed, after restoration).jpg",
  "mona-lisa": "Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg",
  "last-supper": "The Last Supper - Leonardo Da Vinci - High Resolution 32x16.jpg",
  "vitruvian-man": "Da Vinci Vitruve Luc Viatour.jpg",
  "leonardo-self": "Leonardo self.jpg",
  "leonardo-presumed-self": "Leonardo da Vinci - presumed self-portrait - WGA12798.jpg",
  "calling-of-saint-matthew": "The Calling of Saint Matthew-Caravaggo (1599-1600).jpg",
  "caravaggio-portrait-leoni": "Bild-Ottavio Leoni, Caravaggio.jpg",
  "judith-beheading-holofernes": "Caravaggio Judith Beheading Holofernes.jpg",
  "caravaggio-basket-of-fruit": "Basket of Fruit-Caravaggio (c.1595)FXD.jpg",
  "fragonard-the-swing": "Jean-Honoré Fragonard - The Swing - Google Art Project.jpg",
  "boucher-toilet-of-venus": "WLA metmuseum The Toilet of Venus by Francois Boucher 1751.jpg",
  "david-oath-horatii": "Jacques-Louis David, Le Serment des Horaces.jpg",
  "david-tennis-court-oath": "Serment du Jeu de Paume - Jacques-Louis David.jpg",
  "wanderer-above-sea-of-fog":
    "Caspar David Friedrich - Wanderer above the sea of fog.jpg",
  "friedrich-self-portrait":
    "Caspar David Friedrich - Self-Portrait - WGA08291.jpg",
  "friedrich-sea-of-ice": "Caspar David Friedrich - Das Eismeer - Hamburger Kunsthalle - 02.jpg",
  "liberty-leading-the-people":
    "Eugène Delacroix - La liberté guidant le peuple.jpg",
  "delacroix-self-portrait":
    "Autoportrait - Eugène Delacroix - Musée du Louvre Peintures RF 25.jpg",
  "death-of-sardanapalus": "Eugène Delacroix - La Mort de Sardanapale.jpg",
  "monet-impression-sunrise": "Monet - Impression, Sunrise.jpg",
  "monet-nadar-portrait": "Claude Monet 1899 Nadar crop.jpg",
  "monet-gare-saint-lazare":
    "Claude Monet - Arrival of the Normandy Train, Gare Saint-Lazare - Google Art Project.jpg",
  "monet-water-lilies-1906": "Claude Monet - Water Lilies - 1906, Ryerson.jpg",
  "degas-ballet-class": "Edgar Degas - The Ballet Class - Google Art Project.jpg",
  "degas-self-portrait": "Edgar Degas self portrait 1855.jpeg",
  "degas-little-dancer":
    "Edgar Degas - Little Dancer of Fourteen Years - Google Art Project.jpg",
  "degas-absinthe": "Edgar Degas - In a Café (L'Absinthe) - Google Art Project.jpg",
  "van-gogh-starry-night": "Van Gogh - Starry Night - Google Art Project.jpg",
  "van-gogh-self-portrait":
    "Vincent van Gogh - Self-Portrait - Google Art Project (454045).jpg",
  "van-gogh-sunflowers": "Vincent Willem van Gogh 127.jpg",
  "cezanne-mont-sainte-victoire":
    "Mont Sainte-Victoire with Large Pine, by Paul Cézanne.jpg",
  "cezanne-self-portrait": "Paul Cézanne - Self-Portrait - Google Art Project.jpg",
  "cezanne-apples-oranges":
    "Nature morte aux pommes et aux oranges, par Paul Cézanne.jpg",
  "cezanne-card-players": "Card Players-Paul Cezanne.jpg",
  "michelangelo-creation-adam": "Michelangelo - Creation of Adam (cropped).jpg",
  "picasso-demoiselles": "Les Demoiselles d'Avignon.jpg",
  "picasso-demoiselles-detail":
    "Pablo Picasso, Les Demoiselles d'Avignon (detail).jpg",
  "yayoi-kusama": "Yayoi Kusama Obliteration Room.jpg",
};

async function resolveFileUrl(title, attempt = 0) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    `File:${title}`
  )}&prop=imageinfo&iiprop=url&format=json&redirects=1`;

  const res = await fetch(api, {
    headers: { "User-Agent": "athenaeum/1.0 (educational art history site)" },
  });
  if (res.status === 429 && attempt < 4) {
    await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
    return resolveFileUrl(title, attempt + 1);
  }
  if (!res.ok) throw new Error(`API ${res.status} for ${title}`);
  const json = await res.json();
  const page = Object.values(json.query.pages)[0];
  if (page.missing !== undefined) return null;
  return page.imageinfo?.[0]?.url ?? null;
}

function thumbUrl(directUrl, width) {
  try {
    const match = directUrl.match(
      /upload\.wikimedia\.org\/wikipedia\/commons\/([a-f0-9])\/([a-f0-9]{2})\/([^?]+)/i
    );
    if (!match) return directUrl;
    const [, hash1, hash2, file] = match;
    return `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash1}/${hash2}/${file}/${width}px-${file}`;
  } catch {
    return directUrl;
  }
}

const manifest = {};
const missing = [];

for (const [key, title] of Object.entries(FILES)) {
  await new Promise((r) => setTimeout(r, 900));
  try {
    const direct = await resolveFileUrl(title);
    if (!direct) {
      missing.push({ key, title });
      continue;
    }
    manifest[key] = {
      title,
      direct,
    };
    console.log(`✓ ${key}`);
  } catch (e) {
    missing.push({ key, title, error: String(e) });
    console.log(`✗ ${key}: ${e.message}`);
  }
}

const out = `/* AUTO-GENERATED by scripts/build-image-manifest.mjs — do not hand-edit URLs */\nexport const imageManifest = ${JSON.stringify(manifest, null, 2)} as const;\nexport type ImageKey = keyof typeof imageManifest;\n`;

writeFileSync("src/lib/data/image-manifest.ts", out);
console.log("\nWrote src/lib/data/image-manifest.ts");
if (missing.length) {
  console.log("Missing:", missing);
  process.exit(1);
}
