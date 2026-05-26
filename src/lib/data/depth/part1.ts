import type { EraDepth, EraSlug, ArtworkDeepAnalysis } from "@/lib/types";

export const artworkAnalyses: Record<string, ArtworkDeepAnalysis> = {
  lascaux: {
    composition:
      "Animals overlap in a palimpsest of contours—multiple bison exist in the same pictorial space as if time were compressed. There is no horizon line; the wall itself is the world.",
    lighting:
      "Torchlight would have animated these forms, making pigment seem to breathe. What we see in photographs is static; the original experience was kinetic.",
    colorPsychology:
      "Earth ochres, charcoal blacks, and iron oxide reds speak the language of the cave itself—pigment mined from the earth that surrounds the image.",
    symbolism:
      "The bull may represent fertility, hunting magic, or shamanic transformation. We cannot read prehistoric symbolism with certainty, but we can observe its urgency.",
    gesture:
      "Lines are confident, not tentative—artists knew animal anatomy before they painted it. This is not observation in the modern sense but embodied knowledge.",
    closeLooking: [
      {
        prompt: "Find where one animal's horn passes through another's body. What does this overlapping suggest?",
        insight:
          "Overlapping contours may represent movement through time—an early cinema of the hunt, or multiple hunts layered in one sacred space.",
      },
      {
        prompt: "Look at the scale of animals relative to the cave wall. Who is small here?",
        insight: "Humans are absent or stick-figure tiny. The animal is protagonist; human presence is ritual, not narrative center.",
      },
    ],
    annotations: [
      { x: 45, y: 35, label: "Overlapping contours", detail: "Multiple animals share pictorial space—time compressed into pigment." },
      { x: 60, y: 55, label: "Earth pigments", detail: "Ochre and charcoal bind image to the cave wall itself." },
    ],
  },
  "venus-milo": {
    composition:
      "The S-curve (contrapposto) creates a spiral of weight and release. Missing arms force the viewer to complete the narrative—she becomes a question.",
    lighting:
      "Marble catches Mediterranean light differently than bronze would have; we see her through the lens of her 1820 discovery and Romantic reception.",
    colorPsychology:
      "White marble reads as 'pure' to modern eyes, but Greek sculpture was polychromed—our aesthetic of classical purity is partly an accident of time.",
    symbolism:
      "Identified as Aphrodite/Venus, goddess of love and sea-foam birth. The apple she may have held would reference the Judgment of Paris.",
    perspective:
      "Three-quarter turn invites circumambulation—the statue is designed for 360-degree viewing in the round.",
    closeLooking: [
      {
        prompt: "Imagine her arms restored. How would that change the mystery?",
        insight: "Absence invites projection. Broken sculpture teaches that completion is a viewer's act, not only the artist's.",
      },
    ],
  },
  "gent-altarpiece": {
    composition:
      "Closed wings present Annunciation prophets in grisaille—sculptural illusion on flat panel. Interior (when open) explodes into jewel-like color.",
    lighting:
      "Oil glaze creates luminous depth impossible in tempera. Light seems to emanate from within the panel, not fall upon it.",
    colorPsychology:
      "Ultramarine (from lapis lazuli) signals divine expense—Mary's robe is literally painted with ground semi-precious stone.",
    religiousSymbolism:
      "Every flower, every gesture carries typological meaning—the Ghent Altarpiece is a theological encyclopedia in pigment.",
    patronage:
      "Commissioned by Joost Vijdt and Elisabeth Borluut for St. Bavo's Cathedral—private devotion made public monument.",
    closeLooking: [
      {
        prompt: "Compare the grisaille figures on the closed wings to the painted interior. Why two visual languages?",
        insight: "Stone simulation on the exterior; living color within. The altarpiece performs the transition from law to grace.",
      },
    ],
  },
  "mona-lisa": {
    composition:
      "Pyramidal sitter, low horizon, winding path and bridge in background. Leonardo uses sfumato to dissolve edges—forms breathe into atmosphere.",
    lighting:
      "No harsh chiaroscuro; gentle modeling suggests flesh that absorbs light rather than reflects it.",
    colorPsychology:
      "Earth tones, muted greens, and the famous 'Mona Lisa smile' exist in a zone of deliberate ambiguity.",
    symbolism:
      "Enigmatic smile, folded hands, landscape of the mind—every element has been over-interpreted, which is itself historically significant.",
    perspective:
      "Atmospheric perspective in the background; the sitter's body is more solid than the world behind her.",
    patronage:
      "Likely Lisa Gherardini, wife of Francesco del Giocondo—but Leonardo kept the painting, suggesting it exceeded commission.",
    closeLooking: [
      {
        prompt: "Look at her eyes. Do they follow you, or is that pareidolia?",
        insight: "Sfumato at the eye corners creates unstable focus—the gaze feels alive because it refuses to resolve into a single expression.",
      },
      {
        prompt: "Trace the horizon line behind her. Is she seated indoors or outdoors?",
        insight: "Leonardo deliberately ambiguous—she exists between interior psychology and exterior landscape, between portrait and cosmology.",
      },
    ],
    annotations: [
      { x: 50, y: 38, label: "Sfumato", detail: "Edges dissolve—psychology emerges where contour once declared certainty." },
      { x: 70, y: 60, label: "Landscape", detail: "Winding paths and bridges suggest inner life projected onto nature." },
    ],
  },
  "calling-matthew": {
    composition:
      "Diagonal light cuts across horizontal gamblers. Christ's hand echoes Michelangelo's Adam—grace as creation.",
    lighting:
      "Tenebrism: darkness is not absence but pressure. The beam elects one hand among many.",
    religiousSymbolism:
      "Matthew the tax collector among coins—Christ enters the world of money and corruption.",
    gesture:
      "Christ points; Matthew points to himself in question. The drama lives in hands, not faces.",
    emotionalAtmosphere:
      "A tavern becomes a chapel. The sacred invades the profane without cleaning it first.",
    closeLooking: [
      {
        prompt: "Find Christ's hand. Whose hand does it echo?",
        insight: "Michelangelo's Creation of Adam—Caravaggio quotes high art to sanctify a low tavern.",
      },
    ],
    annotations: [
      { x: 55, y: 45, label: "The beam", detail: "Light falls like a finger pointing at one gambler's hand—grace as spotlight." },
      { x: 35, y: 55, label: "Coins", detail: "Matthew's world of money makes the call to discipleship materially specific." },
    ],
  },
  swing: {
    composition:
      "Triangular arrangement: older patron below, young woman on swing, hidden lover in foliage. Rococo choreography of glance.",
    colorPsychology:
      "Pastel pinks and greens perform innocence while the subject performs seduction.",
    classIndicators:
      "Silk shoes flying off, powdered hair, garden folly—aristocratic leisure as subject and audience.",
    narrative:
      "The hidden lover positioned to look up the skirt; the older man pushes the swing, seemingly oblivious. Desire as theater.",
    closeLooking: [
      {
        prompt: "Follow the direction of every gaze. Who looks at whom?",
        insight: "Three viewers, three complicities—Fragonard maps a social geometry of desire and permission.",
      },
    ],
  },
  "oath-horatii": {
    composition:
      "Three arches frame three brothers and three swords. Women and children collapse on the right—the cost of virtue.",
    lighting:
      "Even, theatrical light—no Caravaggesque mystery. Clarity is the moral argument.",
    symbolism:
      "Roman story of sacrifice for republic—contemporary French revolutionaries saw themselves in togas.",
    gesture:
      "Outstretched arms echo the swords—bodies become geometry of patriotism.",
    patronage:
      "Royal commission before Revolution—David would later vote to guillotine his king.",
    closeLooking: [
      {
        prompt: "Compare the men's rigid arms to the women's collapsing forms. What is David saying about gender and civic virtue?",
        insight: "Men act; women suffer. Neoclassical virtue is gendered—a debate Linda Nochlin would force us to continue.",
      },
    ],
  },
  wanderer: {
    composition:
      "Rückenfigur (figure from behind) placed on central axis. Fog erases the world below—only stance and silhouette remain.",
    space:
      "Foreground rock anchors; middle ground dissolves in vapor; peaks emerge like islands. Scale crushes the individual.",
    emotionalAtmosphere:
      "Sublime terror and exhilaration—Kant's mathematical sublime made visible.",
    symbolism:
      "The wanderer is every viewer. Back turned, he refuses to perform emotion for us.",
    closeLooking: [
      {
        prompt: "You cannot see his face. Who is he?",
        insight: "You are. Friedrich forces identification—the painting is a mirror without reflection.",
      },
      {
        prompt: "Measure figure against sky. What ratio do you feel?",
        insight: "Perhaps 1:20. The sublime requires disproportion—ego dissolves into atmosphere.",
      },
    ],
    annotations: [
      { x: 48, y: 42, label: "Rückenfigur", detail: "Back turned—you supply the identity. Looking is participation." },
      { x: 50, y: 70, label: "Sea of fog", detail: "Nature as protagonist, judge, and unknowable beyond." },
    ],
  },
  "liberty-leading": {
    composition:
      "Liberty on the barricade, flag diagonal, bodies piled below. Delacroix choreographs revolution as allegory.",
    colorPsychology:
      "Red, white, and blue of the tricolor; smoke as grey veil—color theory in service of political fever.",
    symbolism:
      "Liberty as bare-breasted Marianne—revolution wears classical dress and modern rage.",
    narrative:
      "July 1830—not 1789. A barricade, a boy with pistols, a toppled Notre-Dame tower in the background.",
    closeLooking: [
      {
        prompt: "Find the boy with two pistols. How old does he seem?",
        insight: "Revolution consumes youth—Delacroix documents cost as well as glory.",
      },
    ],
  },
  "impression-sunrise": {
    composition:
      "Three horizontal bands—sky, water, boats. Radical simplicity; the title names a sensation, not a place.",
    lighting:
      "Orange sun reflected in violet water—but the sun is the same value as the sky. Brightness is relational.",
    colorPsychology:
      "Complementary orange and violet vibrate at the retina—optical mixing replaces blended pigment.",
    patronage:
      "Painted after Monet's return from England; Le Havre harbor as modern subject.",
    closeLooking: [
      {
        prompt: "Is the sun brighter than the clouds around it?",
        insight: "No—same value. Monet teaches comparative seeing; brightness is relation, not absolute.",
      },
    ],
    annotations: [
      { x: 62, y: 48, label: "The sun", detail: "Same value as clouds—brightness is relational, not absolute." },
      { x: 55, y: 72, label: "Reflection", detail: "Orange and violet vibrate—complementary fire in water." },
    ],
  },
  "water-lilies": {
    composition:
      "No horizon after 1914—surface and depth trade places. Japanese bridge and weeping willow frame immersion.",
    space:
      "All-over composition anticipates Abstract Expressionism—the viewer enters, not observes.",
    emotionalAtmosphere:
      "Grief (wife Alice died 1911), cataracts, war—late works are meditation on impermanence.",
    closeLooking: [
      {
        prompt: "Find the horizon line.",
        insight: "There isn't one. You are inside the pond—immersion replaces landscape.",
      },
    ],
  },
  "starry-night": {
    composition:
      "Cypress flames upward on left; village sleeps in center; sky churns in upper two-thirds. Inner weather dominates.",
    colorPsychology:
      "Cobalt night, chrome yellow stars, green-touched moon—color as emotional fact, not optical report.",
    texture:
      "Impasto ridges catch light physically—pain and ecstasy have texture you could touch.",
    narrative:
      "Painted from memory in Saint-Rémy asylum—not plein air. The village is partly invented.",
    closeLooking: [
      {
        prompt: "Compare stroke direction in sky vs. village.",
        insight: "Sky swirls; village lies in short horizontal ticks—cosmic turbulence vs. domestic shelter.",
      },
    ],
    annotations: [
      { x: 22, y: 55, label: "Cypress", detail: "Vertical urgency bridges earth and sky—death and aspiration." },
      { x: 50, y: 25, label: "Sky", detail: "Swirling strokes as inner weather—not meteorological report." },
    ],
  },
  "mont-sainte-victoire": {
    composition:
      "Mountain built from facets; every brushstroke is both patch of color and brick in architecture of sight.",
    perspective:
      "Multiple viewpoints coexist—table tilts toward you, mountain recedes in planes.",
    symbolism:
      "Mont Sainte-Victoire as Cézanne's obsession—painted dozens of times, like a monk's prayer.",
    closeLooking: [
      {
        prompt: "Follow one brushstroke from foreground to mountain. Does it describe form or build it?",
        insight: "Both—Cézanne's constructive stroke models form without finishing illusion.",
      },
    ],
  },
  demoiselles: {
    composition:
      "Five figures in broken space; masks from African and Iberian art; fruit still life at bottom anchors chaos.",
    perspective:
      "Multiple viewpoints on one face—Cubism begins here. Time and space compressed on flat canvas.",
    symbolism:
      "Brothel scene; masks confront viewer—desire and violence collude.",
    patronage:
      "Colonial appropriation of African masks; brothel subject—patronage and primitivism debates continue.",
    closeLooking: [
      {
        prompt: "Find the figure at lower right. What is she holding?",
        insight: "She parted a curtain and entered history—Picasso's rupture with Renaissance space.",
      },
    ],
  },
  infinity: {
    composition:
      "Mirrors multiply LED pumpkins to infinity—no single focal point. Self obliterates into cosmos.",
    space:
      "Room as installation; body as participant. Kusama's polka dots as obliteration of ego—selfie architecture before Instagram.",
    closeLooking: [
      {
        prompt: "Where does the room end?",
        insight: "It doesn't—the mirror creates infinite regression. You are inside the artwork, not before it.",
      },
    ],
  },
};

export const eraDepthPart1: Partial<Record<EraSlug, EraDepth>> = {
  "ancient-world": {
    historicalAtmosphere: {
      narrative:
        "Walk into a cave at Lascaux. The air is cold, damp, and sacred. Your torch throws shadows that make the bison seem to breathe. Outside, the world is small—a tribe, a river, a sky that might flood or withhold rain. Inside, humans have learned that a mark can outlive a voice. This is not decoration. This is prayer cast in ochre.",
      fears: [
        "Starvation, flood, predation—the animal that feeds you can also kill you",
        "Death without memory; the terror of being forgotten",
        "Chaos beyond the ordered cosmos of king and priest",
      ],
      worships: [
        "Fertility, the hunt, celestial cycles, divine kingship",
        "The afterlife as architected permanence—pyramids, tombs, urns",
        "The animal as sacred intermediary between human and divine",
      ],
      beauty:
        "Symmetry, repetition, ideal proportion—beauty is cosmic order made visible. Egyptian canon: the body as diagram of eternity.",
      ordinaryLife:
        "Farmers, potters, weavers—life tied to Nile flood, harvest, and ritual calendar. Most people never saw the monuments they built.",
      eliteLife:
        "Pharaoh as god-king; priests as keepers of cosmic order; tomb art as insurance for eternity.",
      politicalTensions:
        "Empire against empire—Assyria, Persia, Egypt. War spreads styles; art becomes diplomacy cast in gold.",
      technologicalDevelopments:
        "Bronze, iron, writing, the wheel, monumental architecture—technology enables permanence.",
      urbanLife:
        "Thebes, Babylon, Athens emerging—cities as centers of cult, trade, and power.",
      classStructure:
        "Rigid hierarchy: god-king, priest, scribe, artisan, peasant, slave. Art marks rank before language does.",
    },
    philosophicalContext: {
      narrative:
        "Before Plato, philosophy is myth made visible. Egyptian ka and ba, Mesopotamian kingship, Cycladic abstraction—each culture encodes its cosmos in form. Art does not illustrate philosophy; it is philosophy, cast in stone and pigment.",
      thinkers: [
        { name: "Plato (later reception)", idea: "Banishes painters from the ideal republic", impact: "Yet his cave allegory depends on images—Western art theory begins in paradox" },
        { name: "Pre-Socratic cosmology", idea: "Order (kosmos) underlying chaos", impact: "Geometric proportion in Greek temple and Egyptian grid" },
        { name: "Egyptian theology", idea: "Ma'at—cosmic balance and truth", impact: "Frontal, rigid figures as eternal presence, not momentary gesture" },
      ],
      intellectualShift:
        "From art as survival magic in caves to art as state religion and immortality technology—humanity learns that image can govern the dead and intimidate the living.",
    },
    comparisons: [
      {
        title: "Cave vs. Palace",
        comparison: "Lascaux's overlapping animals vs. Egyptian tomb hierarchy—both seek eternity, one through accumulation, one through canon.",
        worldviewDifference: "Prehistoric: time compressed, no single author. Egyptian: eternal order, divine king as axis.",
      },
      {
        title: "Ancient vs. Medieval",
        comparison: "Both use art for the dead and the divine; medieval Christianity inherits and transforms pagan monumentality.",
        worldviewDifference: "Ancient: many gods, civic and royal cult. Medieval: one God, art as theology for the illiterate.",
      },
    ],
    culturalConnections: {
      narrative:
        "Ancient proportion still governs fashion photography (golden ratio face), luxury branding (Roman laurel, Egyptian gold), and film spectacle (Gladiator, Cleopatra). When a perfume ad uses marble and drapery, it invokes classical beauty as timeless authority.",
      connections: [
        { domain: "Architecture", description: "Greek orders, Roman arches—the grammar of banks, courthouses, and museums" },
        { domain: "Fashion", description: "Dior's New Look, Valentino's drapery—classical body as luxury ideal" },
        { domain: "Cinema", description: "Epic film from Griffith to Scott—ancient world as spectacle template" },
        { domain: "Luxury brands", description: "Versace medusa, Bulgari serpent—myth as marketing" },
      ],
      modernLegacy:
        "Every 'timeless' luxury campaign borrows ancient authority. The Parthenon marbles debate is still live—who owns civilization's image?",
    },
    seminar: {
      historiansDebate: [
        "Is prehistoric art 'anonymous' or collective authorship—a modern category imposed on pre-individual cultures?",
        "Did Egyptian artists innovate within strict canon, or does our 'canon' erase their agency?",
        "How much of 'classical' beauty is Roman copy, not Greek original?",
      ],
      multipleInterpretations: [
        { reading: "Shamanic trance—cave art as portal to animal spirits", scholar: "David Lewis-Williams" },
        { reading: "Hunting magic—images as technology of success", scholar: "Traditional ethnography" },
        { reading: "Art as early cinema—movement through overlapping contours", scholar: "Athenaeum synthesis" },
      ],
      contemporaryReception:
        "Ancient viewers lived inside these images—temples, tombs, processions. We see fragments in museums, divorced from ritual context.",
      criticalResponse: {
        loved: "Winckelmann and the Enlightenment worshipped 'noble simplicity'—inventing classical purity.",
        hated: "Romantics found ancient restraint cold; Modernists rejected mimesis entirely.",
      },
      modernReinterpretations: [
        "Feminist reclamation of ancient goddesses and priestesses",
        "Decolonizing museums—return of Parthenon marbles, Benin bronzes",
        "Indigenous artists reclaiming 'primitive' label as strength",
      ],
      genderClassPoliticalReadings: [
        "Who built the pyramids? Art history long erased labor—only pharaohs and gods were visible.",
        "Women in ancient art: goddess, queen, or property—rarely artist.",
        "Empire art as propaganda—Assyrian reliefs as terror broadcast.",
      ],
    },
    reading: [
      { title: "The Epic of Gilgamesh", type: "primary", description: "Humanity's oldest story—mortality, friendship, the flood." },
      { title: "Plato, Republic (Book X)", type: "primary", description: "Why painters are banished—and why we still need them." },
      { title: "Ways of Seeing", author: "John Berger", type: "essay", description: "How reproduction changed the meaning of ancient nudes." },
      { title: "The Parthenon Marbles", type: "documentary", description: "BBC/NYT coverage of repatriation debate." },
    ],
    essays: [
      {
        prompt: "Compare Lascaux to Egyptian tomb painting as technologies of eternity.",
        thesisExamples: [
          "While Lascaux compresses time through overlapping animal contours, Egyptian tomb painting freezes time through canonical frontality—both refuse the mortality they address.",
          "Prehistoric and Egyptian art share a goal—outliving the body—but diverge in authorship: collective ritual versus state-sponsored immortality.",
        ],
        visualEvidence: "Contrast overlapping bison at Lascaux with rigid tomb figures; analyze scale, overlap, and viewer position.",
      },
    ],
    emotionalArc: "Order and divinity—humanity discovers that image can outlive flesh and govern the cosmos.",
    influences: [
      { name: "Mesopotamian cylinder seals", relation: "Narrative in sequence" },
      { name: "Egyptian tomb tradition", relation: "Art for the afterlife" },
      { name: "Greek naturalism", relation: "Body as measure of cosmos" },
    ],
    eliteQuestions: [
      "If art began as ritual, when did it become 'art'—and is that distinction itself modern?",
      "How does scale change meaning between cave wall and palace relief?",
      "Can we read prehistoric symbolism without imposing our categories?",
    ],
  },
  "classical-antiquity": {
    historicalAtmosphere: {
      narrative:
        "Athens smells of olive oil, dust, and symposium debate. Rome will smell of iron and law. Statues breathe through contrapposto; vases teach mythology at the dinner table. Beauty is rational order—and the quarrel over how flesh should think has begun.",
      fears: [
        "Hubris—transgression against the gods",
        "Barbarian invasion, civil war, tyranny",
        "Death without kleos (glory)—Homer's terror",
      ],
      worships: [
        "Arete—excellence in body and mind",
        "The polis, the emperor, the Olympic ideal",
        "Rational proportion as divine harmony",
      ],
      beauty:
        "Symmetry, proportion, contrapposto—the body as microcosm. Polykleitos's canon: mathematics made flesh.",
      ordinaryLife:
        "Farmers, slaves, artisans, merchants—most never saw the Parthenon up close. Drama and vase painting brought myth home.",
      eliteLife:
        "Symposium, gymnasium, patronage of sculptors and playwrights. Wealth displayed through villas, mosaics, and portrait busts.",
      politicalTensions:
        "Democracy and empire alternate; Athens vs. Sparta; Republic becomes Empire. Triumphal arches narrate conquest.",
      technologicalDevelopments:
        "Concrete, aqueduct, road, warship—Roman engineering enables empire; Greek geometry enables vision.",
      urbanLife:
        "The agora, the forum, the bath—public space as theater of citizenship and display.",
      classStructure:
        "Citizen, metic, slave—freedom and bondage visible in who is portrayed and how.",
    },
    philosophicalContext: {
      narrative:
        "Plato banishes painters from the ideal republic—yet his cave allegory is itself an image. Aristotle analyzes mimesis as moral education. Stoic dignity meets sensuous Aphrodite. Classical art lives in the tension between ideal and flesh.",
      thinkers: [
        { name: "Plato", idea: "Art as imitation of imitation—thrice removed from truth", impact: "Western suspicion of illusion begins; yet Neoplatonism will redeem image" },
        { name: "Aristotle", idea: "Mimesis as catharsis and learning", impact: "Art educates emotion—foundation for Renaissance humanism" },
        { name: "Vitruvius", idea: "Proportion in architecture and body", impact: "Da Vinci's Vitruvian Man; classical measure persists" },
      ],
      intellectualShift:
        "From sacred monumentality tied to throne and tomb to idealized humanism, naturalistic observation, and public civic art—the human body becomes the measure of the cosmos.",
    },
    comparisons: [
      {
        title: "Greek vs. Roman",
        comparison: "Greek idealism vs. Roman verism—youthful gods vs. wrinkled senators.",
        worldviewDifference: "Greek: eternal ideal. Roman: power through particularity and realism.",
      },
      {
        title: "Classical vs. Renaissance",
        comparison: "Both worship proportion; Renaissance adds perspective and individual genius.",
        worldviewDifference: "Classical: civic and religious ideal. Renaissance: human dignity as scientific project.",
      },
    ],
    culturalConnections: {
      narrative:
        "Classical proportion governs Western architecture (capitals on every courthouse), fashion (column dresses, laurel crowns at galas), and film (300, Troy). When Apple stores use glass and minimal geometry, they invoke classical clarity.",
      connections: [
        { domain: "Architecture", description: "White House, British Museum, neo-classical banks worldwide" },
        { domain: "Fashion", description: "Column dresses, gladiator sandals, Medusa logos" },
        { domain: "Literature", description: "Joyce, Eliot, Pound—all cite classical myth as structure" },
        { domain: "Photography", description: "Classical nude as template for fashion and editorial body ideals" },
      ],
      modernLegacy:
        "Museum neoclassical architecture tells you: this is serious, eternal, authoritative. Classical beauty still sells insurance and law.",
    },
    seminar: {
      historiansDebate: [
        "Did Greek polychromy change our idea of 'classical' purity?",
        "Roman copies: preservation or betrayal of Greek originals?",
        "Was the Parthenon marble always white, or have we whitewashed antiquity?",
      ],
      multipleInterpretations: [
        { reading: "Classical art as civic education", scholar: "Johann Joachim Winckelmann" },
        { reading: "Ancient art as colonial loot", scholar: "Contemporary repatriation movement" },
        { reading: "Polychromy restores ancient vitality", scholar: "Vinzenz Brinkmann" },
      ],
      contemporaryReception:
        "Greeks saw painted temples and statues; Romans copied and collected. Both lived among images as daily pedagogy.",
      criticalResponse: {
        loved: "Enlightenment and Neoclassicism worshipped 'noble simplicity and quiet grandeur.'",
        hated: "Romantics found classical restraint cold; Modernists rejected mimesis.",
      },
      modernReinterpretations: [
        "Feminist critique of classical nude as male gaze template",
        "Queer readings of Greek symposium and vase painting",
        "Decolonizing the ' cradle of civilization' narrative",
      ],
      genderClassPoliticalReadings: [
        "Kouros figures as elite male ideal—who is excluded from the canon?",
        "Roman verism: power through aged, wrinkled realism of male patrons.",
        "Slaves and labor invisible in classical art—who built the temples?",
      ],
    },
    reading: [
      { title: "The Iliad", author: "Homer", type: "primary", description: "Kleos, mortality, and the warrior body." },
      { title: "Plato, Republic Book X", type: "primary", description: "The case against painting." },
      { title: "Aristotle, Poetics", type: "primary", description: "Mimesis and catharsis." },
      { title: "The History of Ancient Art", author: "Johann Joachim Winckelmann", type: "critic", description: "Invented 'classical' as category." },
    ],
    essays: [
      {
        prompt: "Roman copies as preservation or betrayal of Greek originals?",
        thesisExamples: [
          "Roman copying preserved forms that would otherwise be lost, yet transformed them into decorative commodities—preservation and betrayal are the same act.",
          "Without Roman copies, our 'Greek' canon would be fragments; the copy is not secondary but constitutive of classical art history.",
        ],
        visualEvidence: "Compare Roman copy of Doryphoros to surviving fragments; discuss material, context, and display.",
      },
    ],
    emotionalArc: "Measure and mind—the human body becomes the cosmos's ruler, and beauty becomes rational order.",
    influences: [
      { name: "Egyptian grid and frontality", relation: "Formal inheritance" },
      { name: "Renaissance humanism", relation: "Rebirth of classical measure" },
      { name: "Neoclassicism", relation: "Archaeological revival" },
    ],
    eliteQuestions: [
      "Did Greek polychromy change our idea of 'classical' purity?",
      "Is contrapposto a scientific discovery or a cultural performance of freedom?",
      "How did empire shape what we call 'Greek' art?",
    ],
  },
  "medieval": {
    historicalAtmosphere: {
      narrative:
        "Incense, parchment, rose window. Cathedrals rise like prayers in stone. The world is hierarchical—lord, vassal, priest, peasant—but mysticism glows at the edges. Heaven is taught in gold leaf; geometry points toward God.",
      fears: [
        "Hell, plague, famine, divine judgment",
        "Heresy, excommunication, the Antichrist",
        "Death without salvation—Danse Macabre",
      ],
      worships: [
        "Christ, Mary, saints, relics",
        "The Church as gatekeeper of eternity",
        "Light as divine substance—Gothic verticality",
      ],
      beauty:
        "Gold, blue (ultramarine), symmetry pointing upward—beauty as theology, not pleasure alone.",
      ordinaryLife:
        "Peasant labor, feudal obligation, pilgrimage, local cult. Most people never left their village; art came to them in church.",
      eliteLife:
        "Courts, monasteries, bishoprics—illuminated manuscripts, tapestry, castle architecture.",
      politicalTensions:
        "Pope vs. emperor, crusades, rising communes, Hundred Years' War.",
      technologicalDevelopments:
        "Gothic engineering (flying buttress), windmill, compass, paper—knowledge preserved in scriptoria.",
      urbanLife:
        "Cathedral cities—Chartres, Paris, Florence emerging. Market and church as centers.",
      classStructure:
        "Three estates: those who pray, fight, and work. Sumptuary laws regulate display.",
    },
    philosophicalContext: {
      narrative:
        "Scholasticism reconciles faith and reason—Aquinas reads Aristotle through Christianity. Art serves theology first: every color, gesture, and gold ground is legible to the literate in symbols.",
      thinkers: [
        { name: "Augustine", idea: "Images as pedagogical, not idolatrous, if rightly used", impact: "Justification for religious art in Christianity" },
        { name: "Thomas Aquinas", idea: "Faith and reason as compatible", impact: "Intellectual framework for Gothic synthesis" },
        { name: "Abbot Suger", idea: "Lux continua—light as divine presence", impact: "Saint-Denis as first Gothic; stained glass as theology" },
      ],
      intellectualShift:
        "From classical naturalism as civic ideal to spiritual symbolism, flattened gold grounds, and narrative cycles for the illiterate pious—art becomes scripture in pigment.",
    },
    comparisons: [
      {
        title: "Medieval vs. Renaissance",
        comparison: "Gold ground and flat hierarchy vs. perspective and human center.",
        worldviewDifference: "Medieval: God as measure. Renaissance: man as measure.",
      },
      {
        title: "Byzantine vs. Gothic",
        comparison: "Static icon and gold vs. vertical ascent and light.",
        worldviewDifference: "Byzantine: eternal presence. Gothic: journey toward transcendence.",
      },
    ],
    culturalConnections: {
      narrative:
        "Medieval aesthetics haunt fantasy (Game of Thrones), Gothic revival architecture (universities, churches), and fashion (Alexander McQueen's ecclesiastical silhouettes). Tumblr 'dark academia' is medieval longing in modern dress.",
      connections: [
        { domain: "Architecture", description: "Notre-Dame, Chartres—Gothic as spiritual technology" },
        { domain: "Literature", description: "Dante, Malory—narrative structure for fantasy" },
        { domain: "Music", description: "Gregorian chant to polyphony—sacred soundscape" },
        { domain: "Fashion", description: "Hooded cloaks, ecclesiastical silhouettes on runways" },
      ],
      modernLegacy:
        "Gothic revival = seriousness, tradition, university. Dark academia Pinterest boards are secular medievalism.",
    },
    seminar: {
      historiansDebate: [
        "Is medieval art 'anti-realist' or another realism—that of spirit?",
        "Did Gothic verticality express urban pride or pure theology?",
        "How Islamic pattern and Byzantine gold shaped 'Western' medieval?",
      ],
      multipleInterpretations: [
        { reading: "Art as theology for the illiterate", scholar: "Traditional iconography" },
        { reading: "Gothic as bourgeois urban self-assertion", scholar: "Marxist art history" },
        { reading: "Medieval abstraction trains symbolic reading", scholar: "Erwin Panofsky" },
      ],
      contemporaryReception:
        "Medieval viewers read symbols fluently—every lily, every blue, every gesture was legible.",
      criticalResponse: {
        loved: "Romantics and Pre-Raphaelites reclaimed medieval sincerity against industrial ugliness.",
        hated: "Renaissance humanists called Gothic 'barbaric' (the insult that named an era).",
      },
      modernReinterpretations: [
        "Feminist recovery of Hildegard, Clare, and women mystics as visual thinkers",
        "Medievalism in white nationalism—critique of toxic appropriation",
        "Global medieval—Islamic, Byzantine, Celtic interconnections",
      ],
      genderClassPoliticalReadings: [
        "Mary as intercessor—female power within patriarchal theology.",
        "Peasant life invisible in elite manuscript and cathedral commission.",
        "Crusade imagery: sacred violence painted as virtue.",
      ],
    },
    reading: [
      { title: "The Divine Comedy", author: "Dante", type: "primary", description: "Vision, hell, and cosmic order." },
      { title: "Studies in Iconology", author: "Erwin Panofsky", type: "essay", description: "How to read medieval symbolism." },
      { title: "The Name of the Rose", author: "Umberto Eco", type: "essay", description: "Medieval mind as detective story." },
      { title: "Art of the Western World: A White Garment of Churches", type: "documentary", description: "Romanesque and Gothic survey." },
    ],
    essays: [
      {
        prompt: "Trace the Gothic cathedral as encyclopedia in stone.",
        thesisExamples: [
          "Chartres is not decoration but exegesis—every portal, window, and vault teaches theology to a largely illiterate populace.",
          "Gothic verticality performs ascension: the body enters at ground level and the eye is trained upward toward divine light.",
        ],
        visualEvidence: "Analyze west portal sculpture, rose window geometry, and nave elevation at Chartres or Notre-Dame.",
      },
    ],
    emotionalArc: "Light through stone—heaven made visible, and the world ordered toward God.",
    influences: [
      { name: "Byzantine icon tradition", relation: "Gold and sacred presence" },
      { name: "Islamic pattern and geometry", relation: "Cross-cultural ornament" },
      { name: "Renaissance perspective", relation: "Rebellion against flat hierarchy" },
    ],
    eliteQuestions: [
      "Is medieval art 'anti-realist' or another realism of spirit?",
      "Why did Renaissance artists call Gothic barbaric—and what were they rejecting?",
      "How did pilgrimage shape the visual culture of the age?",
    ],
  },
};
