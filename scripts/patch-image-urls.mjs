import { readFileSync, writeFileSync } from "fs";

const files = [
  "src/lib/data/eras.ts",
  "src/lib/data/artists.ts",
  "src/lib/data/movements.ts",
  "src/lib/data/compare-pairs.ts",
  "src/lib/data/train-eye.ts",
  "src/components/home/hero.tsx",
  "src/components/journey/journey-view.tsx",
];

const rules = [
  ["Lascaux_painting", "lascaux-hall-of-bulls"],
  ["Venus_de_Milo", "venus-de-milo"],
  ["Ghent_Altarpiece", "ghent-altarpiece-closed"],
  ["Mona_Lisa", "mona-lisa"],
  ["%C3%9Altima_Cena", "last-supper"],
  ["Vitruve", "vitruvian-man"],
  ["Leonardo_self.jpg", "leonardo-self"],
  ["presumed_self-portrait", "leonardo-presumed-self"],
  ["La_vocazione_di_San_Matteo", "calling-of-saint-matthew"],
  ["Bild-Ottavio_Leoni", "caravaggio-portrait-leoni"],
  ["Judith_Beheading", "judith-beheading-holofernes"],
  ["Basket_of_Fruit", "caravaggio-basket-of-fruit"],
  ["The_Swing", "fragonard-the-swing"],
  ["Toilet_of_Venus", "boucher-toilet-of-venus"],
  ["Serment_des_Horaces", "david-oath-horatii"],
  ["Serment_du_Jeu_de_Paume", "david-tennis-court-oath"],
  ["Wanderer_above_the_sea_of_fog", "wanderer-above-sea-of-fog"],
  ["self-portrait%2C_1800", "friedrich-self-portrait"],
  ["Das_Eismeer", "friedrich-sea-of-ice"],
  ["La_libert%C3%A9_guidant", "liberty-leading-the-people"],
  ["Autoportrait_%C3%A0_37", "delacroix-self-portrait"],
  ["Sardanapale", "death-of-sardanapalus"],
  ["Monet_-_Impression", "monet-impression-sunrise"],
  ["Claude_Monet_-_Impression", "monet-impression-sunrise"],
  ["Nadar_crop", "monet-nadar-portrait"],
  ["Gare_Saint-Lazare", "monet-gare-saint-lazare"],
  ["Water_Lilies_-_1906", "monet-water-lilies-1906"],
  ["Ballet_Class", "degas-ballet-class"],
  ["Degas_self_portrait", "degas-self-portrait"],
  ["Little_Dancer", "degas-little-dancer"],
  ["L%27Absinthe", "degas-absinthe"],
  ["Van_Gogh_-_Starry_Night_-_Google", "van-gogh-starry-night"],
  ["Vincent_van_Gogh_-_Starry_Night_-_Google", "van-gogh-starry-night"],
  ["The_starry_night_%281889%29", "van-gogh-starry-night"],
  ["Self-Portrait_-_Google_Art_Project_%28454045%29", "van-gogh-self-portrait"],
  ["Vincent_Willem_van_Gogh_127", "van-gogh-sunflowers"],
  ["Mont_Sainte-Victoire", "cezanne-mont-sainte-victoire"],
  ["C%C3%A9zanne_-_Self-portrait", "cezanne-self-portrait"],
  ["Apples_and_Oranges", "cezanne-apples-oranges"],
  ["Card_Players", "cezanne-card-players"],
  ["Creation_of_Adam", "michelangelo-creation-adam"],
  ["Les_Demoiselles_d%27Avignon_%28detail%29", "picasso-demoiselles-detail"],
  ["Les_Demoiselles_d%27Avignon.jpg", "picasso-demoiselles"],
  ["Yayoi_Kusama", "yayoi-kusama"],
];

function widthForLine(line) {
  if (line.includes("1920px")) return 1920;
  if (line.includes("800px")) return 800;
  return 1280;
}

for (const file of files) {
  let content = readFileSync(file, "utf8");
  if (!content.includes("upload.wikimedia.org")) {
    console.log("skip (no wikimedia)", file);
    continue;
  }

  if (!content.includes('from "@/lib/wikimedia"')) {
    if (file.includes("/data/")) {
      content = content.replace(
        /^import type /m,
        'import { artImage } from "@/lib/wikimedia";\nimport type '
      );
      if (!content.includes('from "@/lib/wikimedia"')) {
        content = content.replace(
          /^import /m,
          'import { artImage } from "@/lib/wikimedia";\nimport '
        );
      }
    } else {
      content = content.replace(
        /"use client";\n\n/,
        '"use client";\n\nimport { artImage } from "@/lib/wikimedia";\n'
      );
    }
  }

  const lines = content.split("\n");
  let patched = 0;
  const out = lines.map((line) => {
    if (!line.includes("upload.wikimedia.org")) return line;
    for (const [needle, key] of rules) {
      if (line.includes(needle)) {
        const w = widthForLine(line);
        const next = line.replace(
          /"https:\/\/upload\.wikimedia\.org[^"]*"/,
          `artImage("${key}", ${w})`
        );
        if (next !== line) patched++;
        return next;
      }
    }
    console.warn("unmatched line in", file, ":", line.trim().slice(0, 80));
    return line;
  });

  writeFileSync(file, out.join("\n"));
  console.log(`patched ${file}: ${patched} lines`);
}
