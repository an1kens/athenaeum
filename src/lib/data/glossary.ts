import type { GlossaryEntry } from "@/lib/types";

export const glossaryEntries: GlossaryEntry[] = [
  {
    term: "Sfumato",
    definition:
      "Leonardo's technique of soft, smoky transitions between tones and colors, dissolving hard edges so form seems to emerge from atmosphere rather than contour.",
    era: "renaissance",
    relatedTerms: ["Chiaroscuro", "Atmospheric perspective"],
  },
  {
    term: "Chiaroscuro",
    definition:
      "The dramatic contrast of light and dark used to model form and create emotional intensity—mastered by Caravaggio and the Baroque.",
    era: "baroque",
    relatedTerms: ["Tenebrism", "Sfumato"],
  },
  {
    term: "Tenebrism",
    definition:
      "Extreme chiaroscuro where darkness dominates the composition and light appears as a selective, almost violent revelation.",
    era: "baroque",
  },
  {
    term: "Contrapposto",
    definition:
      "Weight shift in the standing figure—hip and shoulders counterbalance—creating naturalistic movement in sculpture and painting.",
    era: "classical-antiquity",
    relatedTerms: ["S-curve"],
  },
  {
    term: "Linear perspective",
    definition:
      "Mathematical system for representing three-dimensional space on a flat surface using a vanishing point and orthogonals—Renaissance revolution in seeing.",
    era: "renaissance",
  },
  {
    term: "Atmospheric perspective",
    definition:
      "Depth suggested by decreasing contrast, softening edges, and bluing distant forms—air itself becomes visible.",
    era: "renaissance",
  },
  {
    term: "Iconography",
    definition:
      "The study of symbols, motifs, and subjects in art—reading paintings as texts with culturally specific vocabulary.",
    era: "medieval",
  },
  {
    term: "Gold ground",
    definition:
      "Medieval and Byzantine use of gold leaf behind figures to deny recession and signal sacred presence rather than earthly space.",
    era: "medieval",
  },
  {
    term: "Sublime",
    definition:
      "Kant's category for experience that overwhelms reason—terror and exhilaration before vast nature; Friedrich's fog, Turner's storms.",
    era: "romanticism",
  },
  {
    term: "Rückenfigur",
    definition:
      "Figure seen from behind, inviting the viewer to occupy their position—Friedrich's wanderer makes looking participatory.",
    era: "romanticism",
  },
  {
    term: "En plein air",
    definition:
      "Painting outdoors, directly before the motif—enabled by portable tubes and central to Impressionist practice.",
    era: "impressionism",
  },
  {
    term: "Broken color",
    definition:
      "Applying separate strokes of pure hue so the eye mixes them optically at a distance—Impressionist alternative to blended pigment.",
    era: "impressionism",
  },
  {
    term: "Impasto",
    definition:
      "Thick application of paint leaving visible texture—Van Gogh's ridges make emotion physically present on the surface.",
    era: "post-impressionism",
  },
  {
    term: "Faceting",
    definition:
      "Breaking forms into geometric planes viewed from multiple angles—Cubism's analytical method.",
    era: "modernism",
  },
  {
    term: "Collage",
    definition:
      "Assembling fragments of reality (newspaper, wallpaper, photograph) into art—modern acknowledgment that images are already mediated.",
    era: "modernism",
  },
  {
    term: "Institutional critique",
    definition:
      "Art that examines museums, markets, and galleries as power structures—contemporary genre from Hans Haacke to Fred Wilson.",
    era: "contemporary",
  },
  {
    term: "Patronage",
    definition:
      "Who pays shapes what is painted—Medici, papacy, Salon, dealer, collector. Reading art requires reading money and power.",
  },
  {
    term: "Mimesis",
    definition:
      "Imitation or representation of reality—Aristotle's defense of art as moral education through likeness.",
    era: "classical-antiquity",
  },
  {
    term: "Neoclassicism",
    definition:
      "Revival of Greco-Roman form and civic virtue after archaeological discovery—David's straight lines and togas.",
    era: "neoclassicism",
  },
  {
    term: "Primitivism",
    definition:
      "Modernist appropriation of non-Western art forms—formally revolutionary and colonially complicit; requires critical reading.",
    era: "modernism",
  },
];

export function getGlossaryByLetter(): Record<string, GlossaryEntry[]> {
  const grouped: Record<string, GlossaryEntry[]> = {};
  for (const entry of glossaryEntries) {
    const letter = entry.term[0].toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(entry);
  }
  return grouped;
}
