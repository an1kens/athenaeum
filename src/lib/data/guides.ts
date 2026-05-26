export interface GuideSection {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  tips: string[];
}

export const museumGuide: GuideSection[] = [
  {
    id: "before",
    title: "Before You Enter",
    subtitle: "Preparation is looking",
    body:
      "Read one era on Athenæum before you go. Bring a single question—not 'what do I like?' but 'what would shock the first audience?' Museums reward slow looking, not collection completion.",
    tips: [
      "Book timed entry; fatigue begins at hour two",
      "Leave headphones off for your first pass—sound shapes attention",
      "Check which works are on view; not everything travels from storage",
    ],
  },
  {
    id: "first-room",
    title: "The First Room",
    subtitle: "Resist the checklist",
    body:
      "Do not photograph everything immediately. Choose three works maximum for deep looking. Stand at the distance the composition demands—Baroque close, Rothko far.",
    tips: [
      "Read wall text after looking, not before",
      "Sit if you can—museums are exhausting by design",
      "Notice lighting: many Old Masters were lit by candle, not LED",
    ],
  },
  {
    id: "close-looking",
    title: "Five Minutes on One Painting",
    subtitle: "Courtauld method",
    body:
      "Minute one: whole image, no labels. Minute two: brightest and darkest values. Minute three: trace the longest line. Minute four: one unexpected color. Minute five: what would shock its first viewers?",
    tips: [
      "Squint to see value structure",
      "Step left and right—Baroque diagonals move",
      "Ask where your eye rests last, not first",
    ],
  },
  {
    id: "context",
    title: "Context Without Erasure",
    subtitle: "History whispers after the eye",
    body:
      "Patronage, religion, class, and gender shaped what you see. Context deepens; it should not replace your eyes. If wall text and painting disagree, trust the painting's contradictions.",
    tips: [
      "Who paid? Who is absent from the frame?",
      "Compare a work to its contemporary neighbor in the room",
      "Gift shop is optional; memory is not",
    ],
  },
  {
    id: "after",
    title: "After the Visit",
    subtitle: "Looking continues",
    body:
      "Write three sentences without googling: what you saw, what surprised you, what you still do not understand. Return to one reproduction tomorrow—museum memory lies; the work does not.",
    tips: [
      "Sketch from memory—even badly",
      "Read one primary source from the era's reading list",
      "Teach someone one thing you learned",
    ],
  },
];

export const speakAboutArtGuide: GuideSection[] = [
  {
    id: "precision",
    title: "Precision Over Impression",
    subtitle: "Replace 'I like it' with evidence",
    body:
      "Elite discussion names what the eye can verify: value structure, temperature, composition, gesture, patronage. 'Beautiful' is not wrong—it is incomplete. Follow beauty with because.",
    tips: [
      "Instead of 'powerful,' try 'the diagonal pulls my eye to the martyr's hand'",
      "Name one color you did not expect",
      "Distinguish subject from treatment",
    ],
  },
  {
    id: "comparison",
    title: "Think in Comparisons",
    subtitle: "Meaning lives in relation",
    body:
      "Renaissance vs. Medieval is not just dates—it is worldview. Compare how light works in Caravaggio and Friedrich. Comparison reveals ideology, not just style.",
    tips: [
      "Use 'whereas' in every serious sentence",
      "Compare within 50 years before across centuries",
      "Pair one similarity and one difference minimum",
    ],
  },
  {
    id: "ambiguity",
    title: "Hold Ambiguity",
    subtitle: "Seminar tone",
    body:
      "Historians debate; you should too. 'One interpretation is...' beats 'This means...' unless symbolism is documented. Intellectual confidence includes admitting uncertainty.",
    tips: [
      "Cite scholars when you can: 'Nochlin argues...'",
      "Offer multiple readings, then your judgment",
      "Ask questions that provoke, not quiz",
    ],
  },
  {
    id: "politics",
    title: "Politics Without Slogans",
    subtitle: "Class, gender, empire",
    body:
      "Who is in the frame? Who paid? Who is excluded? Gender, class, and colonialism are not 'political takes'—they are historical facts that shaped production and reception.",
    tips: [
      "Horatii: men act, women weep—name it",
      "Primitivism: formal innovation and colonial violence can coexist",
      "Avoid presentism; do not moralize without evidence",
    ],
  },
  {
    id: "thesis",
    title: "Build a Thesis",
    subtitle: "Essay mind in conversation",
    body:
      "A thesis is a claim that could be wrong: 'Friedrich's Rückenfigur makes the viewer complicit in sublime erasure of labor.' Support with visual evidence. Invite disagreement.",
    tips: [
      "Thesis = claim + stakes + visual proof",
      "One painting, one argument, five minutes",
      "End with a question, not a period",
    ],
  },
];

export const recurringMotifs = [
  { motif: "The female nude", thread: "Venus → Olympia → contemporary reclamation" },
  { motif: "Light as theology", thread: "Gold ground → Caravaggio → Impressionist cathedral series" },
  { motif: "The wanderer", thread: "Odysseus → Friedrich → contemporary migration imagery" },
  { motif: "Still life", thread: "Vanitas → Dutch prosperity → Cézanne's apples → commodity critique" },
  { motif: "Mirror and gaze", thread: "Arnolfini → Velázquez Las Meninas → selfie culture" },
  { motif: "War and trauma", thread: "Assyrian reliefs → Goya → Guernica → contemporary witness art" },
];
