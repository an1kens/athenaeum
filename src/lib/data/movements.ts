import { artImage } from "@/lib/wikimedia";
import type { ImageKey } from "@/lib/data/image-manifest";
import type { Movement } from "@/lib/types";

export const featuredMovements: Movement[] = [
  {
    slug: "high-renaissance",
    title: "High Renaissance",
    eraSlug: "renaissance",
    description:
      "Leonardo, Michelangelo, Raphael—harmony of mind and hand at its mythic peak.",
    image:
      artImage("michelangelo-creation-adam", 1280),
  },
  {
    slug: "tenebrism",
    title: "Tenebrism",
    eraSlug: "baroque",
    description: "Caravaggio's lightning in painted darkness—cinema before film.",
    image:
      artImage("calling-of-saint-matthew", 800),
  },
  {
    slug: "sublime-landscape",
    title: "The Sublime",
    eraSlug: "romanticism",
    description: "Friedrich and Turner—nature as terror, ecstasy, and mirror.",
    image:
      artImage("wanderer-above-sea-of-fog", 800),
  },
  {
    slug: "plein-air",
    title: "Plein Air",
    eraSlug: "impressionism",
    description: "Painting time itself in open air—light as the true subject.",
    image:
      artImage("monet-impression-sunrise", 800),
  },
  {
    slug: "symbolic-color",
    title: "Symbolic Color",
    eraSlug: "post-impressionism",
    description: "Van Gogh and Gauguin—pigment charged with inner life.",
    image:
      artImage("van-gogh-starry-night", 800),
  },
  {
    slug: "cubist-roots",
    title: "Structural Vision",
    eraSlug: "post-impressionism",
    description: "Cézanne's facets—geometry learned from apples and mountains.",
    image:
      artImage("cezanne-mont-sainte-victoire", 800),
  },
];

export const immersiveQuotes: {
  text: string;
  attribution: string;
  era: string;
  imageKey: ImageKey;
}[] = [
  {
    text: "The only time I feel alive is when I'm painting.",
    attribution: "Vincent van Gogh",
    era: "post-impressionism",
    imageKey: "van-gogh-starry-night",
  },
  {
    text: "A work of art which did not begin in emotion is not art.",
    attribution: "Paul Cézanne",
    era: "post-impressionism",
    imageKey: "cezanne-mont-sainte-victoire",
  },
  {
    text: "I shut my eyes in order to see.",
    attribution: "Paul Gauguin",
    era: "post-impressionism",
    imageKey: "van-gogh-sunflowers",
  },
  {
    text: "The true work of art is but a shadow of the divine perfection.",
    attribution: "Michelangelo",
    era: "renaissance",
    imageKey: "michelangelo-creation-adam",
  },
  {
    text: "Color! What a deep and mysterious language.",
    attribution: "Eugène Delacroix",
    era: "romanticism",
    imageKey: "liberty-leading-the-people",
  },
];
