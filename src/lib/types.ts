export type EraSlug =
  | "ancient-world"
  | "classical-antiquity"
  | "medieval"
  | "renaissance"
  | "baroque"
  | "rococo"
  | "neoclassicism"
  | "romanticism"
  | "impressionism"
  | "post-impressionism"
  | "modernism"
  | "contemporary";

export type ArtistSlug =
  | "leonardo-da-vinci"
  | "claude-monet"
  | "vincent-van-gogh"
  | "caravaggio"
  | "caspar-david-friedrich"
  | "eugene-delacroix"
  | "edgar-degas"
  | "paul-cezanne";

export interface Artwork {
  id: string;
  title: string;
  year: string;
  artist: string;
  image: string;
  medium?: string;
  analysis?: string;
  dimensions?: string;
  deepAnalysis?: ArtworkDeepAnalysis;
}

export interface VisualAnalysisCard {
  title: string;
  observation: string;
  technique?: string;
}

export interface HistoricalAtmosphere {
  narrative: string;
  fears: string[];
  worships: string[];
  beauty: string;
  ordinaryLife: string;
  eliteLife: string;
  politicalTensions: string;
  technologicalDevelopments: string;
  urbanLife: string;
  classStructure: string;
}

export interface PhilosophicalThinker {
  name: string;
  idea: string;
  impact: string;
}

export interface PhilosophicalContext {
  narrative: string;
  thinkers: PhilosophicalThinker[];
  intellectualShift: string;
}

export interface CloseLookingExercise {
  prompt: string;
  insight: string;
}

export interface ArtworkAnnotation {
  x: number;
  y: number;
  label: string;
  detail: string;
}

export interface ArtworkDeepAnalysis {
  composition?: string;
  lighting?: string;
  colorPsychology?: string;
  symbolism?: string;
  perspective?: string;
  gesture?: string;
  texture?: string;
  space?: string;
  narrative?: string;
  emotionalAtmosphere?: string;
  patronage?: string;
  classIndicators?: string;
  religiousSymbolism?: string;
  mythological?: string;
  closeLooking?: CloseLookingExercise[];
  annotations?: ArtworkAnnotation[];
}

export interface ComparativeAnalysis {
  title: string;
  comparison: string;
  worldviewDifference: string;
}

export interface CulturalConnection {
  domain: string;
  description: string;
}

export interface CulturalConnections {
  narrative: string;
  connections: CulturalConnection[];
  modernLegacy: string;
}

export interface InterpretationReading {
  reading: string;
  scholar?: string;
}

export interface SeminarInterpretation {
  historiansDebate: string[];
  multipleInterpretations: InterpretationReading[];
  contemporaryReception: string;
  criticalResponse: { loved: string; hated: string };
  modernReinterpretations: string[];
  genderClassPoliticalReadings: string[];
}

export interface ReadingItem {
  title: string;
  author?: string;
  type: "primary" | "critic" | "essay" | "documentary" | "museum";
  description: string;
}

export interface EssayPrompt {
  prompt: string;
  thesisExamples: string[];
  visualEvidence: string;
}

export interface InfluenceNode {
  name: string;
  relation: string;
}

export interface EraDepth {
  historicalAtmosphere: HistoricalAtmosphere;
  philosophicalContext: PhilosophicalContext;
  comparisons: ComparativeAnalysis[];
  culturalConnections: CulturalConnections;
  seminar: SeminarInterpretation;
  reading: ReadingItem[];
  essays: EssayPrompt[];
  emotionalArc: string;
  influences: InfluenceNode[];
  eliteQuestions: string[];
}

export interface Era {
  slug: EraSlug;
  title: string;
  subtitle: string;
  period: string;
  heroImage: string;
  mood: string;
  tagline: string;
  atmosphere: string;
  philosophy: string;
  politics: string;
  religion: string;
  architecture: string;
  fashion: string;
  music: string;
  literature: string;
  whatChanged: { before: string; after: string };
  whyItMattered: string;
  artists: string[];
  artworks: Artwork[];
  visualAnalysis: VisualAnalysisCard[];
  discussionQuestions: string[];
  essayPrompts: string[];
  quote: { text: string; attribution: string };
  timelineEvents: { year: string; event: string }[];
  featured?: boolean;
  immersive?: boolean;
  depth: EraDepth;
}

export interface Artist {
  slug: ArtistSlug;
  name: string;
  birthDeath: string;
  nationality: string;
  movement: string;
  eraSlug: EraSlug;
  heroImage: string;
  portraitImage: string;
  tagline: string;
  philosophy: string;
  biography: { year: string; event: string }[];
  majorWorks: Artwork[];
  symbols: { title: string; meaning: string }[];
  influence: string;
  quotes: { text: string; context?: string }[];
  visualAnalysis: VisualAnalysisCard[];
  relationships: { name: string; relation: string; slug?: ArtistSlug | EraSlug }[];
}

export interface Movement {
  slug: string;
  title: string;
  eraSlug: EraSlug;
  description: string;
  image: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  era?: EraSlug;
  relatedTerms?: string[];
}

export interface Scholar {
  name: string;
  dates: string;
  field: string;
  contribution: string;
  keyWork?: string;
  excerpt?: string;
  eras: EraSlug[];
}
