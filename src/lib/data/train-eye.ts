import { artImage } from "@/lib/wikimedia";

export interface TrainEyeExercise {
  id: string;
  title: string;
  image: string;
  artist: string;
  year: string;
  eraSlug?: string;
  movementGuess?: string;
  steps: {
    prompt: string;
    reveal: string;
    hotspot?: { x: number; y: number; label: string };
  }[];
}

export const trainEyeExercises: TrainEyeExercise[] = [
  {
    id: "monet-bridge",
    title: "Read the Mist",
    image: artImage("monet-impression-sunrise", 1280),
    artist: "Claude Monet",
    year: "1872",
    eraSlug: "impressionism",
    movementGuess: "Impressionism",
    steps: [
      {
        prompt: "Find the sun. Is it brighter than the sky around it?",
        reveal:
          "Surprisingly, the sun is the same value as the clouds—brightness is relational, not absolute. Monet teaches comparative seeing.",
        hotspot: { x: 62, y: 48, label: "Sun" },
      },
      {
        prompt: "Track the orange reflection in the water. What color sits beside it?",
        reveal:
          "Violet and blue break beside orange—complementary vibration is Impressionism's secret grammar.",
        hotspot: { x: 55, y: 72, label: "Reflection" },
      },
      {
        prompt: "Squint until details vanish. What shapes remain?",
        reveal:
          "Three horizontal bands—sky, water, boats. Composition is simple; sensation is complex.",
      },
    ],
  },
  {
    id: "van-gogh-starry",
    title: "Follow the Stroke",
    image: artImage("van-gogh-starry-night", 1280),
    artist: "Vincent van Gogh",
    year: "1889",
    eraSlug: "post-impressionism",
    movementGuess: "Post-Impressionism",
    steps: [
      {
        prompt: "Start at the cypress on the left. Which direction does its flame pull your eye?",
        reveal:
          "The cypress bridges earth and sky—vertical urgency against horizontal village calm.",
        hotspot: { x: 22, y: 55, label: "Cypress" },
      },
      {
        prompt: "Compare stroke direction in sky vs. village.",
        reveal:
          "Sky swirls; village lies in short horizontal ticks—inner weather vs. domestic shelter.",
      },
    ],
  },
  {
    id: "friedrich-wanderer",
    title: "Stand Behind the Figure",
    image: artImage("wanderer-above-sea-of-fog", 1280),
    artist: "Caspar David Friedrich",
    year: "c. 1818",
    eraSlug: "romanticism",
    movementGuess: "Romanticism",
    steps: [
      {
        prompt: "You see the wanderer's back. Where is his face?",
        reveal:
          "Hidden—Friedrich forces you to supply identity. The painting is a mirror without reflection.",
        hotspot: { x: 48, y: 42, label: "Rückenfigur" },
      },
      {
        prompt: "How much canvas is fog vs. figure?",
        reveal:
          "The sublime requires scale—tiny man, vast uncertainty. Ego dissolves into atmosphere.",
      },
    ],
  },
  {
    id: "caravaggio-calling",
    title: "Follow the Beam",
    image: artImage("calling-of-saint-matthew", 1280),
    artist: "Caravaggio",
    year: "1599–1600",
    eraSlug: "baroque",
    movementGuess: "Baroque",
    steps: [
      {
        prompt: "Where does the light land first?",
        reveal:
          "On Matthew's hand—not his face. Baroque grace enters through the body, not the sermon.",
        hotspot: { x: 55, y: 45, label: "Light" },
      },
      {
        prompt: "Count the figures in shadow. Why so many?",
        reveal:
          "Darkness is pressure—only the elect are lit. Tenebrism makes light moral, not decorative.",
      },
      {
        prompt: "Find Christ's hand. What Renaissance fresco does it quote?",
        reveal:
          "Michelangelo's Creation of Adam—Caravaggio brings sacred gesture into a tavern.",
      },
    ],
  },
  {
    id: "david-horatii",
    title: "Read the Geometry",
    image: artImage("david-oath-horatii", 1280),
    artist: "Jacques-Louis David",
    year: "1784",
    eraSlug: "neoclassicism",
    movementGuess: "Neoclassicism",
    steps: [
      {
        prompt: "How many arches? How many swords? How many brothers?",
        reveal:
          "Three-three-three—patriotism as countable geometry. Neoclassicism instructs through repetition.",
        hotspot: { x: 50, y: 35, label: "Arches" },
      },
      {
        prompt: "Look at the women on the right. What are they doing?",
        reveal:
          "Collapsing—David assigns civic virtue to men and suffering to women. Gender is political in the composition.",
      },
    ],
  },
  {
    id: "gent-altarpiece",
    title: "Spot the Sacred Expense",
    image: artImage("ghent-altarpiece-closed", 1280),
    artist: "Jan van Eyck",
    year: "1432",
    eraSlug: "medieval",
    movementGuess: "Northern Renaissance / Late Medieval",
    steps: [
      {
        prompt: "Find the most expensive color in the painting.",
        reveal:
          "Ultramarine blue—from ground lapis lazuli. Mary's robe is literally semi-precious stone.",
      },
      {
        prompt: "Why are the outer wings in grey?",
        reveal:
          "Grisaille simulates sculpture—stone saints guard living color within. Two visual languages: law outside, grace inside.",
      },
    ],
  },
  {
    id: "cezanne-mont",
    title: "Build the Mountain",
    image: artImage("cezanne-mont-sainte-victoire", 1280),
    artist: "Paul Cézanne",
    year: "1904",
    eraSlug: "post-impressionism",
    movementGuess: "Post-Impressionism → Cubist ancestor",
    steps: [
      {
        prompt: "Follow one brushstroke. Does it describe or construct the form?",
        reveal:
          "Both—Cézanne's constructive stroke is facet and observation at once. Cubism waits here.",
      },
      {
        prompt: "Is there a single viewpoint?",
        reveal:
          "No—slight shifts across the surface. The mountain is known over time, not captured in an instant.",
      },
    ],
  },
  {
    id: "fragonard-swing",
    title: "Map the Glances",
    image: artImage("fragonard-the-swing", 1280),
    artist: "Jean-Honoré Fragonard",
    year: "1767",
    eraSlug: "rococo",
    movementGuess: "Rococo",
    steps: [
      {
        prompt: "Who looks at whom? Draw a triangle of gazes.",
        reveal:
          "Patron below, lover hidden in foliage, woman on swing—desire as choreographed theater with rules.",
        hotspot: { x: 50, y: 40, label: "Gaze" },
      },
      {
        prompt: "What class is being performed?",
        reveal:
          "Aristocratic leisure—pastoral costume, garden folly, silk shoes flying. Rococo paints privilege as natural.",
      },
    ],
  },
];
