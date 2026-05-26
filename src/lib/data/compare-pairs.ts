import { artImage } from "@/lib/wikimedia";
import type { Artwork } from "@/lib/types";

export interface ComparePair {
  id: string;
  title: string;
  theme: string;
  worldviewDifference: string;
  left: Artwork;
  right: Artwork;
  prompts: string[];
}

export const comparePairs: ComparePair[] = [
  {
    id: "medieval-renaissance",
    title: "Medieval vs. Renaissance",
    theme: "Gold eternity vs. perspectival air",
    worldviewDifference:
      "Medieval art denies recession to privilege sacred presence; Renaissance perspective makes the viewer a sovereign observer of measurable space.",
    left: {
      id: "gent-compare",
      title: "Ghent Altarpiece (exterior)",
      year: "1432",
      artist: "Jan van Eyck",
      image: artImage("ghent-altarpiece-closed", 800),
      analysis: "Oil glaze and grisaille—devotion meets optical precision within sacred frame.",
    },
    right: {
      id: "mona-compare",
      title: "Mona Lisa",
      year: "c. 1503–1519",
      artist: "Leonardo da Vinci",
      image: artImage("mona-lisa", 800),
      analysis: "Sfumato and atmospheric perspective—the human psyche in measurable space.",
    },
    prompts: [
      "Where is your eye allowed to travel in each work?",
      "Which painting asks you to believe in God, and which in the human observer?",
    ],
  },
  {
    id: "neoclassic-romantic",
    title: "Neoclassicism vs. Romanticism",
    theme: "Virtue as geometry vs. emotion as storm",
    worldviewDifference:
      "David instructs citizens through frozen moral diagram; Friedrich makes you feel infinity through fog and silence.",
    left: {
      id: "horatii-c",
      title: "Oath of the Horatii",
      year: "1784",
      artist: "Jacques-Louis David",
      image: artImage("david-oath-horatii", 800),
      analysis: "Three arches, three swords—patriotism as geometry.",
    },
    right: {
      id: "wanderer-c",
      title: "Wanderer above the Sea of Fog",
      year: "c. 1818",
      artist: "Caspar David Friedrich",
      image: artImage("wanderer-above-sea-of-fog", 800),
      analysis: "No lesson, only stance—identity as silhouette before void.",
    },
    prompts: [
      "Which painting tells you what to do, and which tells you what to feel?",
      "How does each work use the human body—as diagram or as question?",
    ],
  },
  {
    id: "academic-impression",
    title: "Academic vs. Impressionism",
    theme: "Finish and history vs. sensation and modern life",
    worldviewDifference:
      "Salon painting preserves myth and polished surface; Monet dissolves ships into the time it takes to see them.",
    left: {
      id: "liberty-acad",
      title: "Liberty Leading the People",
      year: "1830",
      artist: "Eugène Delacroix",
      image: artImage("liberty-leading-the-people", 800),
      analysis: "History as opera—allegory, finish, public narrative.",
    },
    right: {
      id: "sunrise-acad",
      title: "Impression, Sunrise",
      year: "1872",
      artist: "Claude Monet",
      image: artImage("monet-impression-sunrise", 800),
      analysis: "Sketch as finished work—modernity refuses myth.",
    },
    prompts: [
      "Which painting trusts narrative, and which trusts the retina?",
      "Can Impressionism exist without Haussmann's boulevard and bourgeois leisure?",
    ],
  },
  {
    id: "monet-degas",
    title: "Monet vs. Degas",
    theme: "Plein air dissolution vs. urban interior",
    worldviewDifference:
      "Monet dissolves the world into light and water; Degas observes modern bodies with clinical, sometimes cruel precision—sensation vs. social anatomy.",
    left: {
      id: "gare-monet",
      title: "Gare Saint-Lazare",
      year: "1877",
      artist: "Claude Monet",
      image: artImage("monet-gare-saint-lazare", 800),
      analysis: "Steam and iron—modernity as atmosphere, not narrative.",
    },
    right: {
      id: "absinthe-degas",
      title: "L'Absinthe",
      year: "1876",
      artist: "Edgar Degas",
      image: artImage("degas-absinthe", 800),
      analysis: "Flat, isolated drinkers—modern alienation without sublime fog.",
    },
    prompts: [
      "Who owns the gaze in each painting?",
      "Does Degas document modern life or colonize it with bourgeois judgment?",
    ],
  },
  {
    id: "vangogh-cezanne",
    title: "Van Gogh vs. Cézanne",
    theme: "Inner weather vs. architecture of sight",
    worldviewDifference:
      "Van Gogh paints what he feels; Cézanne paints what he knows—emotion vs. structure, both after Impressionism.",
    left: {
      id: "starry-vg",
      title: "The Starry Night",
      year: "1889",
      artist: "Vincent van Gogh",
      image: artImage("van-gogh-starry-night", 800),
      analysis: "Cosmos as heartbeat—impasto as physical emotion.",
    },
    right: {
      id: "mont-cez",
      title: "Mont Sainte-Victoire",
      year: "1904",
      artist: "Paul Cézanne",
      image: artImage("cezanne-mont-sainte-victoire", 800),
      analysis: "Mountain as geology of vision—patient facets.",
    },
    prompts: [
      "Which painting is more 'honest'—and is honesty the right criterion?",
      "How does each artist use stroke direction as argument?",
    ],
  },
  {
    id: "baroque-rococo",
    title: "Baroque vs. Rococo",
    theme: "Thunder vs. sigh",
    worldviewDifference:
      "Caravaggio's beam elects a soul in a tavern; Fragonard's swing choreographs desire as aristocratic game.",
    left: {
      id: "calling-b",
      title: "The Calling of Saint Matthew",
      year: "1599–1600",
      artist: "Caravaggio",
      image: artImage("calling-of-saint-matthew", 800),
      analysis: "Sacred light in profane space—grace as spotlight.",
    },
    right: {
      id: "swing-r",
      title: "The Swing",
      year: "1767",
      artist: "Jean-Honoré Fragonard",
      image: artImage("fragonard-the-swing", 800),
      analysis: "Desire as pastel theater—no salvation, only permission.",
    },
    prompts: [
      "Which work takes religion seriously, and which takes pleasure seriously?",
      "How does scale of moral stakes differ between the two?",
    ],
  },
  {
    id: "light-dark",
    title: "Election of Light",
    theme: "How divine presence is staged",
    worldviewDifference:
      "Baroque light chooses one hand among gamblers; Romantic fog makes everyone small—election vs. ambient sublime.",
    left: {
      id: "calling",
      title: "The Calling of Saint Matthew",
      year: "1599–1600",
      artist: "Caravaggio",
      image: artImage("calling-of-saint-matthew", 800),
      analysis: "Light falls like a finger pointing at one gambler's hand.",
    },
    right: {
      id: "wanderer-c2",
      title: "Wanderer above the Sea of Fog",
      year: "c. 1818",
      artist: "Caspar David Friedrich",
      image: artImage("wanderer-above-sea-of-fog", 800),
      analysis: "No beam—only diffuse fog; the sublime is ambient, not selective.",
    },
    prompts: [
      "Which painting makes you feel chosen—and which makes you feel small?",
      "Compare how bodies react to light.",
    ],
  },
  {
    id: "moment-structure",
    title: "Moment vs. Structure",
    theme: "Impressionist sensation and Post-Impressionist belief",
    worldviewDifference:
      "Monet captures the seconds of seeing; Cézanne builds what the mind knows about the mountain over years.",
    left: {
      id: "sunrise",
      title: "Impression, Sunrise",
      year: "1872",
      artist: "Claude Monet",
      image: artImage("monet-impression-sunrise", 800),
      analysis: "Atmosphere dissolves ships into vibration.",
    },
    right: {
      id: "mont-cezanne",
      title: "Mont Sainte-Victoire",
      year: "1904",
      artist: "Paul Cézanne",
      image: artImage("cezanne-mont-sainte-victoire", 800),
      analysis: "Mountain built from patient facets—time slowed to geology.",
    },
    prompts: [
      "Which painting trusts your eye more—and which trusts your mind?",
    ],
  },
];
