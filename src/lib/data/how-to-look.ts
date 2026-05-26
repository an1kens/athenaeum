export interface LookGuideStep {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  tip: string;
}

export const howToLookSteps: LookGuideStep[] = [
  {
    id: "slow",
    title: "Arrive Slowly",
    subtitle: "The first ten seconds",
    body:
      "Before labels and dates, let the work fill your peripheral vision. Step back until the whole composition breathes. Notice what your body does—lean in, exhale, look away? That reaction is data. Elite looking begins with physiology, not facts.",
    tip: "Try standing at three distances: far, middle, close. Each distance reveals a different painting.",
  },
  {
    id: "light",
    title: "Follow the Light",
    subtitle: "Where does your eye land first?",
    body:
      "Highlights are arguments. Caravaggio's beam elects a saint; Monet's sun dissolves into mist. Track the brightest value, then the darkest—painters compose with value before color. Chiaroscuro is not technique alone; it is theology, politics, and psychology.",
    tip: "Squint. Color noise falls away and the value structure appears like an X-ray.",
  },
  {
    id: "line",
    title: "Trace Movement",
    subtitle: "Lines that are not drawn",
    body:
      "Arms point, gazes connect, horizons anchor. Baroque diagonals pull you into drama; Cézanne's facets tilt the table toward you. Follow edges as if reading a sentence. Composition is syntax.",
    tip: "Use your finger in the air to trace the longest line through the work—often it is the story.",
  },
  {
    id: "color",
    title: "Name the Temperature",
    subtitle: "Warm, cool, and the lie of shadow",
    body:
      "Impressionists taught that shadow is blue and violet, not grey. Van Gogh's night is not black but cobalt and chrome yellow. Ask: what emotion does this palette perform? Color psychology is historical—ultramarine meant divine expense; industrial pigments meant modern streets.",
    tip: "Identify one color you did not expect in skin, trees, or stone—that surprise is often mastery.",
  },
  {
    id: "surface",
    title: "Read the Surface",
    subtitle: "How was this made?",
    body:
      "Smooth glaze whispers; impasto shouts. Delacroix's energy lives in visible stroke; Ingres hides the hand. Surface tells you time—hours, days, revisions, urgency. Patronage often demands finish or permits sketch.",
    tip: "Imagine the sound of the brush—dry drag, wet slap, knife scrape.",
  },
  {
    id: "symbol",
    title: "Decode Symbolism",
    subtitle: "Panofsky's question",
    body:
      "A dog can mean fidelity; a skull, vanitas; a mirror, vanity or truth. Medieval and Renaissance works are dense with code. But do not symbol-hunt without evidence—not every lily is Mary; sometimes a pipe is a pipe. Context confirms.",
    tip: "Ask: would the first audience have read this symbol without a label?",
  },
  {
    id: "patron",
    title: "Follow the Money",
    subtitle: "Patronage signals",
    body:
      "Who paid shapes what you see—Medici, pope, republic, dealer, collector. Size, subject, and flattery are patronage signals. David's Horatii instructed revolutionaries; Fragonard's Swing flattered aristocrats. Class indicators are in dress, setting, and who is centered.",
    tip: "One question: who is large, who is small, who is absent?",
  },
  {
    id: "compare",
    title: "Think in Pairs",
    subtitle: "Comparative analysis",
    body:
      "Meaning lives in relation. Compare how light works in Caravaggio and Friedrich. Renaissance vs. Medieval is not dates—it is worldview. Use 'whereas' in your sentences. Comparison reveals ideology, not just style.",
    tip: "Pick one similarity and one difference before you speak.",
  },
  {
    id: "context",
    title: "Let History Whisper",
    subtitle: "After looking, not before",
    body:
      "Politics, religion, and patronage shaped what you see—but the canvas also outlived its maker's intentions. Context deepens; it should not replace your eyes. Seminar tone holds ambiguity: 'one interpretation is...' beats 'this means...'",
    tip: "Ask one question: what would shock its first audience? Shock is a time machine.",
  },
  {
    id: "thesis",
    title: "Build an Argument",
    subtitle: "Essay mind",
    body:
      "A thesis is a claim that could be wrong, supported by visual evidence. 'Friedrich's Rückenfigur makes the viewer complicit in sublime erasure of labor' is better than 'I like the fog.' End conversations with a question, not a period.",
    tip: "Thesis = claim + stakes + proof from the canvas.",
  },
];
