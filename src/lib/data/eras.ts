import { artImage } from "@/lib/wikimedia";
import type { ImageKey } from "@/lib/data/image-manifest";
import type { Era } from "@/lib/types";
import { getEraDepth, mergeArtworkAnalysis } from "@/lib/data/depth";

function aw(
  id: string,
  title: string,
  year: string,
  artist: string,
  key: ImageKey,
  analysis: string
) {
  return {
    id,
    title,
    year,
    artist,
    image: artImage(key, 800),
    analysis,
  };
}

const baseEras: Omit<Era, "depth">[] = [
  {
    slug: "ancient-world",
    title: "Ancient World",
    subtitle: "The Birth of Image",
    period: "c. 30,000 BCE – 500 CE",
    heroImage:
      artImage("lascaux-hall-of-bulls", 1280),
    mood: "Sacred darkness, firelight, stone",
    tagline: "When humans first learned that a mark could outlive a voice.",
    atmosphere:
      "Imagine caves humming with breath and pigment. The world is small—tribe, river, sky—but the urge to make meaning is already vast. Art is ritual before it is decoration: a bison on limestone is prayer, memory, and power at once.",
    philosophy:
      "Pre-Socratic thought will come later; here, philosophy is myth made visible. Egyptian ka and ba, Mesopotamian kingship, Cycladic abstraction—each culture encodes its cosmos in form.",
    politics:
      "Pharaohs and priest-kings commission monuments that declare eternity. War and empire spread styles from Assyria to Persia; art becomes diplomacy cast in gold.",
    religion:
      "Temples and tombs dominate. Gods are anthropomorphic, terrifying, merciful. The afterlife is architected—pyramids, urns, frescoes meant to feed the dead.",
    architecture:
      "Ziggurats, hypostyle halls, post-and-lintel temples. Proportion is cosmic order, not mere comfort.",
    fashion:
      "Linen pleats, beaded collars, armored bronze—dress signals rank before language does.",
    music:
      "Lyres from Ur, ritual drums; rhythm accompanies procession and sacrifice.",
    literature:
      "Epic of Gilgamesh, Homer (later classical reception)—stories that paintings will retell for millennia.",
    whatChanged: {
      before: "Art as survival magic in caves and portable idols.",
      after: "Monumental state art—canons of proportion, hieroglyphic narrative, civic religion.",
    },
    whyItMattered:
      "Every later tradition stands on these foundations: the human figure as ideal, narrative in sequence, art as immortality.",
    artists: ["Unknown cave painters", "Phidias (classical bridge)", "Egyptian master sculptors"],
    artworks: [
      aw(
        "lascaux",
        "Hall of Bulls",
        "c. 17,000 BCE",
        "Unknown",
        "lascaux-hall-of-bulls",
        "Overlapping contours suggest movement through time—an early cinema of the hunt."
      ),
      aw(
        "narmer-palette",
        "Narmer Palette",
        "c. 3100 BCE",
        "Unknown",
        "narmer-palette",
        "Registers of conquest and ritual—one of the earliest pictorial histories of kingship."
      ),
      aw(
        "great-sphinx",
        "Great Sphinx of Giza",
        "c. 2558 BCE",
        "Unknown",
        "great-sphinx",
        "Colossal hybrid of lion and pharaoh—scale itself becomes theology."
      ),
    ],
    visualAnalysis: [
      {
        title: "Contour & Memory",
        observation: "Lines are confident, not tentative—knowledge of the animal precedes the mark.",
      },
    ],
    discussionQuestions: [
      "Is prehistoric art 'anonymous' or collective authorship?",
      "How does scale change meaning between cave wall and palace relief?",
    ],
    essayPrompts: [
      "Compare Lascaux to Egyptian tomb painting as technologies of eternity.",
    ],
    quote: {
      text: "The oldest stories are told with the hand before they are told with the tongue.",
      attribution: "Athenaeum editorial",
    },
    timelineEvents: [
      { year: "c. 30,000 BCE", event: "Cave painting traditions flourish in Europe" },
      { year: "c. 2560 BCE", event: "Great Pyramid of Giza completed" },
      { year: "c. 447 BCE", event: "Parthenon construction begins in Athens" },
    ],
  },
  {
    slug: "classical-antiquity",
    title: "Classical Antiquity",
    subtitle: "Measure & Mind",
    period: "c. 500 BCE – 400 CE",
    heroImage:
      artImage("venus-de-milo", 800),
    mood: "Marble light, symposium debate, open sea",
    tagline: "Beauty as rational order—and the quarrel over how flesh should think.",
    atmosphere:
      "Athens smells of olive oil and dust; Rome will smell of iron and law. Statues breathe through contrapposto; vases teach mythology at the dinner table.",
    philosophy: "Plato banishes painters yet needs images; Aristotle analyzes mimesis. Stoic dignity meets sensuous Aphrodite.",
    politics: "Democracy and empire alternate; triumphal arches narrate conquest.",
    religion: "Olympian gods humanized; mystery cults offer private ecstasy.",
    architecture: "Orders—Doric severity, Ionic grace, Corinthian flourish. The dome waits in Roman concrete.",
    fashion: "Chitons and togas map citizenship and virtue.",
    music: "Modes theorized; theater unites poetry, dance, and mask.",
    literature: "Tragedy, epic, history—visual art quotes these scripts endlessly.",
    whatChanged: {
      before: "Sacred monumentality tied to throne and tomb.",
      after: "Idealized humanism, naturalistic observation, public civic art.",
    },
    whyItMattered: "The Renaissance will call this rebirth; modern museums will call it standard.",
    artists: ["Phidias", "Polykleitos", "Apelles (legend)", "Praxiteles"],
    artworks: [
      aw(
        "venus-milo",
        "Venus de Milo",
        "c. 130 BCE",
        "Alexandros of Antioch",
        "venus-de-milo",
        "S-curve rhythm; missing arms invite the viewer to complete narrative."
      ),
      aw(
        "parthenon",
        "The Parthenon",
        "447 BCE",
        "Ictinus & Callicrates",
        "parthenon-west",
        "Doric order as civic mathematics—architecture teaches proportion before painting does."
      ),
      aw(
        "vitruvian-man",
        "Vitruvian Man",
        "c. 1490",
        "Leonardo da Vinci (after classical ideals)",
        "vitruvian-man",
        "Circle and square map the body to cosmos—human measure becomes universal law."
      ),
    ],
    visualAnalysis: [
      { title: "Contrapposto", observation: "Weight shift animates stone into lived body." },
    ],
    discussionQuestions: ["Did Greek polychromy change our idea of 'classical' purity?"],
    essayPrompts: ["Roman copies as preservation or betrayal of Greek originals?"],
    quote: {
      text: "The human body became the measure of the cosmos.",
      attribution: "Athenaeum editorial",
    },
    timelineEvents: [
      { year: "447 BCE", event: "Parthenon sculptures" },
      { year: "150 CE", event: "Pantheon dedicated in Rome" },
    ],
  },
  {
    slug: "medieval",
    title: "Medieval",
    subtitle: "Light Through Stone",
    period: "c. 500 – 1400 CE",
    heroImage:
      artImage("ghent-altarpiece-closed", 1280),
    mood: "Incense, parchment, rose window",
    tagline: "When heaven was taught in gold leaf and geometry pointed toward God.",
    atmosphere:
      "Cathedrals rise like prayers in stone. Illuminated manuscripts keep knowledge luminous in cloisters. The world is hierarchical—but mysticism glows at the edges.",
    philosophy: "Scholasticism reconciles faith and reason; art serves theology first.",
    politics: "Feudal bonds, crusades, rising communes.",
    religion: "Christianity shapes iconography; Islamic pattern and Byzantine gold coexist in dialogue.",
    architecture: "Romanesque mass gives way to Gothic verticality—weight seems to ascend.",
    fashion: "Sumptuary laws; heraldry worn on fabric.",
    music: "Gregorian chant to polyphony at Notre-Dame.",
    literature: "Dante, troubadours, mystery plays.",
    whatChanged: {
      before: "Classical naturalism as civic ideal.",
      after: "Spiritual symbolism, flattened gold grounds, narrative cycles for the illiterate pious.",
    },
    whyItMattered: "Perspective and humanism will rebel—but medieval abstraction trains the eye to read symbol.",
    artists: ["Giotto", "Hildegard of Bingen (vision)", "Anonymous illuminators"],
    artworks: [
      aw(
        "gent-altarpiece",
        "Ghent Altarpiece (exterior)",
        "1432",
        "Jan van Eyck",
        "ghent-altarpiece-closed",
        "Oil glaze achieves jewel-like verisimilitude—medieval devotion meets optical modernity."
      ),
      aw(
        "last-supper",
        "The Last Supper",
        "c. 1495–1498",
        "Leonardo da Vinci",
        "last-supper",
        "Fresco drama at the threshold of Renaissance psychology—gesture becomes argument."
      ),
      aw(
        "creation-adam",
        "Creation of Adam",
        "1512",
        "Michelangelo",
        "michelangelo-creation-adam",
        "Sacred charge between fingers—medieval awe carried into muscular humanism."
      ),
    ],
    visualAnalysis: [
      { title: "Gold Ground", observation: "Denies recession to privilege sacred presence over room." },
    ],
    discussionQuestions: ["Is medieval art 'anti-realist' or another realism of spirit?"],
    essayPrompts: ["Trace the Gothic cathedral as encyclopedia in stone."],
    quote: {
      text: "Color was theology made visible.",
      attribution: "Athenaeum editorial",
    },
    timelineEvents: [
      { year: "1140", event: "Abbot Suger renovates Saint-Denis" },
      { year: "1305", event: "Giotto's Arena Chapel frescoes" },
    ],
  },
  {
    slug: "renaissance",
    title: "Renaissance",
    subtitle: "Rebirth of the Eye",
    period: "c. 1400 – 1600",
    heroImage:
      artImage("mona-lisa", 800),
    mood: "Perspectival air, printing press, princely courts",
    tagline: "Human dignity returns to the center of the frame—and mathematics learns to blush.",
    atmosphere:
      "Florence hums with workshops. Mirrors, anatomy, and algebra enter the painter's craft. Art becomes science of vision and theater of power.",
    philosophy: "Neoplatonism, civic humanism, individual genius.",
    politics: "Medici, Sforza, papal patronage—beauty as statecraft.",
    religion: "Reformation pressures icon; Counter-Reformation answers with drama.",
    architecture: "Brunelleschi's dome, Palladian harmony.",
    fashion: "Velvet, slashed sleeves, portraiture of the self.",
    music: "Polyphonic masses; madrigals mirror pictorial harmony.",
    literature: "Petrarch, Castiglione's Courtier—artists rise in social rank.",
    whatChanged: {
      before: "Symbolic hierarchy and gold eternity.",
      after: "Linear perspective, anatomical study, individual authorship celebrated.",
    },
    whyItMattered: "The modern artist-as-genius is born; observation becomes moral duty.",
    artists: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Botticelli"],
    artworks: [
      aw(
        "mona-lisa",
        "Mona Lisa",
        "c. 1503–1519",
        "Leonardo da Vinci",
        "mona-lisa",
        "Sfumato dissolves edges—psychology emerges where contour once declared certainty."
      ),
      aw(
        "vitruvian-man",
        "Vitruvian Man",
        "c. 1490",
        "Leonardo da Vinci",
        "vitruvian-man",
        "Proportion as science—drawing and anatomy fuse into a new artist-intellectual."
      ),
      aw(
        "creation-adam",
        "Creation of Adam",
        "1512",
        "Michelangelo",
        "michelangelo-creation-adam",
        "The body as theological argument—muscle and spirit share one breath."
      ),
      aw(
        "last-supper",
        "The Last Supper",
        "c. 1495–1498",
        "Leonardo da Vinci",
        "last-supper",
        "Perspective stages revelation—each apostle reacts like a separate psychology."
      ),
    ],
    visualAnalysis: [
      { title: "Perspective", observation: "Orthogonals train the viewer to stand as sovereign observer." },
    ],
    discussionQuestions: ["Is Renaissance perspective a window or a weapon of ideology?"],
    essayPrompts: ["Leonardo's notebooks: art and science as one discipline?"],
    quote: {
      text: "Painting is a thing which humors the judgment of every viewer.",
      attribution: "Leonardo da Vinci",
    },
    timelineEvents: [
      { year: "1435", event: "Alberti's De pictura codifies perspective" },
      { year: "1504", event: "Michelangelo's David installed in Florence" },
    ],
    featured: true,
  },
  {
    slug: "baroque",
    title: "Baroque",
    subtitle: "Theater of the Soul",
    period: "c. 1600 – 1750",
    heroImage:
      artImage("calling-of-saint-matthew", 1280),
    mood: "Chiaroscuro, opera, imperial ambition",
    tagline: "Art stops whispering and begins to seize you by the wrist.",
    atmosphere:
      "Churches become stages; light falls like divine verdict. Emotion is public, bodies twist in space, illusions break walls.",
    philosophy: "Doubt and spectacle—Descartes thinks, Bernini moves stone to tears.",
    politics: "Absolutism, Counter-Reformation propaganda.",
    religion: "Ecstasy, martyrdom, conversion narratives.",
    architecture: "Borromini curves; Versailles multiplies power in gilt.",
    fashion: "Absurd magnificence—wigs, lace, armor of silk.",
    music: "Bach's fugues, Handel's oratorio—counterpoint as cosmic order.",
    literature: "Metaphysical poetry, Cervantes—reality bends.",
    whatChanged: {
      before: "Renaissance balance and ideal calm.",
      after: "Diagonal energy, tenebrism, immersion—viewer inside the scene.",
    },
    whyItMattered: "Cinema's grammar of light and cut begins here.",
    artists: ["Caravaggio", "Bernini", "Rembrandt", "Velázquez"],
    artworks: [
      aw(
        "calling-matthew",
        "The Calling of Saint Matthew",
        "1599–1600",
        "Caravaggio",
        "calling-of-saint-matthew",
        "A beam of light chooses one dirty hand among many—grace as spotlight."
      ),
      aw(
        "judith-holofernes",
        "Judith Beheading Holofernes",
        "c. 1598–1599",
        "Caravaggio",
        "judith-beheading-holofernes",
        "Violence lit like theater—virtue and horror share the same chiaroscuro."
      ),
      aw(
        "caravaggio-fruit",
        "Basket of Fruit",
        "c. 1595",
        "Caravaggio",
        "caravaggio-basket-of-fruit",
        "Still life with decay—Baroque honesty about time written into bruised skin."
      ),
      aw(
        "caravaggio-portrait",
        "Portrait of Caravaggio",
        "c. 1621",
        "Ottavio Leoni",
        "caravaggio-portrait-leoni",
        "The outlaw genius as face—reputation becomes part of the medium."
      ),
    ],
    visualAnalysis: [
      { title: "Tenebrism", observation: "Darkness is not absence but pressure around revelation." },
    ],
    discussionQuestions: ["Does Baroque emotion manipulate faith or deepen it?"],
    essayPrompts: ["Compare Caravaggio and Rembrandt as painters of inner life."],
    quote: {
      text: "I bury my index finger in the flesh.",
      attribution: "Caravaggio (attributed temperament)",
    },
    timelineEvents: [
      { year: "1600", event: "Caravaggio's Roman commissions" },
      { year: "1642", event: "Rembrandt's Night Watch" },
    ],
    featured: true,
  },
  {
    slug: "rococo",
    title: "Rococo",
    subtitle: "Porcelain & Pleasure",
    period: "c. 1715 – 1770",
    heroImage:
      artImage("boucher-toilet-of-venus", 1280),
    mood: "Pastel boudoir, garden fête, wit",
    tagline: "After thunder, a sigh—art turns to intimacy, flirtation, and delicate hunger.",
    atmosphere:
      "Salons sparkle; myth is playful; nature is arranged for delight. Critics will call it frivolous—lovers will call it truth.",
    philosophy: "Sensualism, Enlightenment reason growing impatient with ornament.",
    politics: "Ancien régime luxury before revolution.",
    religion: "Secular myth replaces altar drama in private rooms.",
    architecture: "Hotel particulier, asymmetrical scrolls.",
    fashion: "Panniers, powder, pastoral masquerade.",
    music: "Harpsichord suites—grace notes as social code.",
    literature: "Voltaire's irony; libertine memoirs.",
    whatChanged: {
      before: "Baroque grandeur and spiritual combat.",
      after: "Intimate scale, pastel palette, aristocratic leisure as subject.",
    },
    whyItMattered: "Modern fashion illustration and interior design owe debts to Rococo line.",
    artists: ["François Boucher", "Jean-Honoré Fragonard", "Antoine Watteau"],
    artworks: [
      aw(
        "swing",
        "The Swing",
        "1767",
        "Jean-Honoré Fragonard",
        "fragonard-the-swing",
        "Glance and voyeurism choreographed in foliage—desire as game with rules."
      ),
      aw(
        "boucher-venus",
        "The Toilet of Venus",
        "1751",
        "François Boucher",
        "boucher-toilet-of-venus",
        "Porcelain flesh and silk myth—pleasure painted as harmless paradise."
      ),
      aw(
        "liberty-leading",
        "Liberty Leading the People",
        "1830",
        "Eugène Delacroix",
        "liberty-leading-the-people",
        "Rococo charm gives way to Romantic storm—desire learns politics."
      ),
    ],
    visualAnalysis: [
      { title: "S-curve", observation: "Rococo line ripples like silk; composition seduces more than commands." },
    ],
    discussionQuestions: ["Is Rococo escapism or honest depiction of a class's inner life?"],
    essayPrompts: ["Rococo as prelude to revolution's hatred of aristocratic art."],
    quote: {
      text: "Nature itself is less varied than the styles of a single artist.",
      attribution: "Denis Diderot on Boucher",
    },
    timelineEvents: [
      { year: "1721", event: "Watteau's fêtes galantes mature" },
      { year: "1750", event: "Salon criticism turns moral against Rococo" },
    ],
  },
  {
    slug: "neoclassicism",
    title: "Neoclassicism",
    subtitle: "Virtue in Marble",
    period: "c. 1750 – 1830",
    heroImage:
      artImage("david-tennis-court-oath", 1280),
    mood: "Republican gravity, excavated Rome, cold dawn",
    tagline: "Revolution wanted heroes who looked like statues—and statues that looked like law.",
    atmosphere:
      "Pompeii rises from ash; painters dress contemporary events in togas. Clarity replaces fluff; the body is moral diagram.",
    philosophy: "Enlightenment universalism; Winckelmann's noble simplicity.",
    politics: "American and French revolutions; empire borrows Roman costume.",
    religion: "Civic cult; martyrs of republic replace saints.",
    architecture: "Pantheon echoes, White House porticos.",
    fashion: "Empire waist, Roman sandals—politics worn on the body.",
    music: "Haydn's order; Beethoven begins to strain the form.",
    literature: "Corneille's stoicism returns; Goethe travels Italy.",
    whatChanged: {
      before: "Rococo privacy and sensual curve.",
      after: "Archaeological correctness, moral narrative, stripped composition.",
    },
    whyItMattered: "Public art learns to instruct citizens; museums institutionalize the classical canon.",
    artists: ["Jacques-Louis David", "Jean-Auguste-Dominique Ingres", "Antonio Canova"],
    artworks: [
      aw(
        "oath-horatii",
        "Oath of the Horatii",
        "1784",
        "Jacques-Louis David",
        "david-oath-horatii",
        "Three arches, three brothers, three swords—patriotism as geometry."
      ),
      aw(
        "tennis-court-oath",
        "The Tennis Court Oath",
        "1791",
        "Jacques-Louis David",
        "david-tennis-court-oath",
        "History staged as frieze—revolution writes itself in Roman costume."
      ),
      aw(
        "wanderer",
        "Wanderer above the Sea of Fog",
        "c. 1818",
        "Caspar David Friedrich",
        "wanderer-above-sea-of-fog",
        "Neoclassical clarity dissolves into Romantic solitude—the lone citizen before nature."
      ),
    ],
    visualAnalysis: [
      { title: "Frieze composition", observation: "Figures align like relief sculpture—time paused for lesson." },
    ],
    discussionQuestions: ["Can revolutionary art ever escape propaganda?"],
    essayPrompts: ["David's career from republic to emperor: integrity or survival?"],
    quote: {
      text: "The arts are in their decadence when they cease to serve virtue.",
      attribution: "Jacques-Louis David",
    },
    timelineEvents: [
      { year: "1748", event: "Pompeii excavation intensifies" },
      { year: "1784", event: "Oath of the Horatii exhibited" },
    ],
  },
  {
    slug: "romanticism",
    title: "Romanticism",
    subtitle: "The Sublime Storm",
    period: "c. 1800 – 1850",
    heroImage:
      artImage("wanderer-above-sea-of-fog", 1280),
    mood: "Wind, ruin, longing, volcanic ash",
    tagline: "When the heart refused to be a diagram—and landscape became a mirror for the soul.",
    atmosphere:
      "Walk alone on a cliff. Hear Wagner before he exists. The past is melancholy; the future is terrifying and holy. Nature is not backdrop—it is protagonist, judge, lover.",
    philosophy:
      "Kant's sublime, Hegel's spirit, Byron's defiant subjectivity. Feeling is knowledge; ruins teach more than classrooms.",
    politics:
      "Revolutions fail and inspire; nationalism paints epics; abolition and empire argue in the same galleries.",
    religion:
      "Pantheistic awe; Gothic revival as spiritual nostalgia; the artist as secular prophet.",
    architecture:
      "Neo-Gothic spires; faux ruins in gardens—architecture performs feeling.",
    fashion:
      "Byronic collar, wild hair, military epaulettes on poets.",
    music:
      "Beethoven's storm, Schubert's lieder, Chopin's nocturne—sound becomes interior weather.",
    literature:
      "Wordsworth's daffodils, Mary Shelley's lightning, Goethe's Faust—painting listens and answers.",
    whatChanged: {
      before: "Neoclassical clarity and civic instruction.",
      after: "Subjective experience, turbulent nature, color as emotion, the lone figure before infinity.",
    },
    whyItMattered:
      "Modern consciousness—therapy, environmental awe, the autobiographical artist—begins in Romanticism's weather.",
    artists: [
      "Caspar David Friedrich",
      "Eugène Delacroix",
      "J.M.W. Turner",
      "Théodore Géricault",
    ],
    artworks: [
      aw(
        "wanderer",
        "Wanderer above the Sea of Fog",
        "c. 1818",
        "Caspar David Friedrich",
        "wanderer-above-sea-of-fog",
        "Back turned, we project ourselves into the coat. Fog erases the world—identity is only stance and silhouette."
      ),
      aw(
        "liberty-leading",
        "Liberty Leading the People",
        "1830",
        "Eugène Delacroix",
        "liberty-leading-the-people",
        "Allegory runs through gun smoke—romantic history painting where revolution wears bare breasts and bayonets."
      ),
      aw(
        "death-sardanapalus",
        "The Death of Sardanapalus",
        "1827",
        "Eugène Delacroix",
        "death-of-sardanapalus",
        "Orientalist fever and catastrophe—color as delirium, not decoration."
      ),
      aw(
        "friedrich-sea-of-ice",
        "The Sea of Ice",
        "1823–1824",
        "Caspar David Friedrich",
        "friedrich-sea-of-ice",
        "Shipwreck frozen into altar—nature as sublime judge without human witness."
      ),
    ],
    visualAnalysis: [
      {
        title: "The Rückenfigur",
        observation:
          "Friedrich's figure from behind makes you the wanderer—looking is participation, not consumption.",
        technique: "Compositional empathy",
      },
      {
        title: "Chromatic storm",
        observation:
          "Delacroix's reds and blues vibrate optically—color theory in service of political fever.",
      },
    ],
    discussionQuestions: [
      "Is the sublime a real experience of nature or a cultural performance?",
      "Can Romantic nationalism be separated from later xenophobia?",
      "Why does Friedrich's silence feel louder than Delacroix's cannon?",
    ],
    essayPrompts: [
      "Compare Turner's dissolution of form to Friedrich's crystalline silhouette.",
      "Write a diary entry from the figure in Wanderer above the Sea of Fog.",
      "Romanticism and climate grief: new sublime for the Anthropocene?",
    ],
    quote: {
      text: "The painter should paint not only what he sees before him, but also what he sees within him.",
      attribution: "Caspar David Friedrich",
    },
    timelineEvents: [
      { year: "1818", event: "Wanderer above the Sea of Fog" },
      { year: "1830", event: "July Revolution inspires Delacroix" },
      { year: "1840", event: "Turner's late seascapes shock the Academy" },
    ],
    featured: true,
    immersive: true,
  },
  {
    slug: "impressionism",
    title: "Impressionism",
    subtitle: "The Moment in Light",
    period: "c. 1860 – 1886",
    heroImage:
      artImage("monet-impression-sunrise", 1280),
    mood: "River mist, café chatter, plein air sun on the neck",
    tagline: "They painted not things, but the time it takes to see them.",
    atmosphere:
      "Leave the studio. Carry easels to Argenteuil. Watch water shatter sky into trembling chips of color. The city is leisure—boaters, ballerinas, gaslight on wet pavement. The eye is faster than the outline.",
    philosophy:
      "Empiricism made sensuous—what if truth is only the vibration of light on the retina? Photography frees painting from reportage; painting answers with immediacy.",
    politics:
      "Haussmann's boulevards, bourgeois weekends, the Salon rejected—Impressionists exhibit independently (1874).",
    religion:
      "Secular enchantment: cathedral façades at every hour become spiritual without doctrine.",
    architecture:
      "Iron and glass of train stations; modern life as subject.",
    fashion:
      "Bonnets, bustles, parasols—fashion is modernity's moving sculpture.",
    music:
      "Debussy will translate this into sound; Satie's gymnopédies feel like grey afternoon.",
    literature:
      "Zola's naturalism; Proust will remember Monet in memory's amber.",
    whatChanged: {
      before: "Finished surfaces, historical narrative, studio brown.",
      after: "Broken brushwork, everyday subject, optical mixture, series and atmosphere over object.",
    },
    whyItMattered:
      "The door to abstraction opens—if light is the subject, form can dissolve. Every smartphone photo filter owes a debt here.",
    artists: ["Claude Monet", "Edgar Degas", "Berthe Morisot", "Pierre-Auguste Renoir"],
    artworks: [
      aw(
        "impression-sunrise",
        "Impression, Sunrise",
        "1872",
        "Claude Monet",
        "monet-impression-sunrise",
        "Orange sun reflected in violet water—naming a movement with a sketch that refuses finish."
      ),
      aw(
        "water-lilies",
        "Water Lilies",
        "1919",
        "Claude Monet",
        "monet-water-lilies-1906",
        "Surface and depth trade places—no horizon, only immersion. Grief and cataracts tint the late works."
      ),
      aw(
        "gare-saint-lazare",
        "Arrival of the Normandy Train",
        "1877",
        "Claude Monet",
        "monet-gare-saint-lazare",
        "Steam and iron dissolve into light—modern life as vibrating atmosphere."
      ),
      aw(
        "degas-ballet",
        "The Ballet Class",
        "c. 1874",
        "Edgar Degas",
        "degas-ballet-class",
        "Off-center cropping and rehearsal fatigue—modern vision treats the body as fact, not ideal."
      ),
      aw(
        "degas-absinthe",
        "L'Absinthe",
        "1875–1876",
        "Edgar Degas",
        "degas-absinthe",
        "Café isolation staged like a stage set—leisure reveals alienation."
      ),
    ],
    visualAnalysis: [
      {
        title: "Optical mixing",
        observation:
          "Separate strokes of blue and orange vibrate at a distance—the retina blends what the brush refuses to.",
        technique: "Broken color",
      },
      {
        title: "Shadow as color",
        observation:
          "Violets in tree trunks, blues in skin—shadow is not grey but complementary fire.",
      },
    ],
    discussionQuestions: [
      "Did Impressionism liberate women artists or ghettoize 'feminine' subjects?",
      "Is unfinishedness honesty or a new kind of chic?",
      "How did Japanese prints teach them to crop and flatten?",
    ],
    essayPrompts: [
      "Monet's series as meditation on time—compare to Buddhist impermanence.",
      "Degas: modernist observer or cruel voyeur?",
    ],
    quote: {
      text: "I want to paint the air in which the bridge, the house, the boat are to be found.",
      attribution: "Claude Monet",
    },
    timelineEvents: [
      { year: "1863", event: "Salon des Refusés includes Manet's Déjeuner" },
      { year: "1874", event: "First Impressionist exhibition" },
      { year: "1890", event: "Monet buys property at Giverny" },
    ],
    featured: true,
    immersive: true,
  },
  {
    slug: "post-impressionism",
    title: "Post-Impressionism",
    subtitle: "Vision After the Moment",
    period: "c. 1886 – 1905",
    heroImage:
      artImage("van-gogh-starry-night", 1280),
    mood: "Star pulse, Provençal heat, structured dream",
    tagline: "They kept the light but demanded that painting think again.",
    atmosphere:
      "After the shimmer, the mind returns. Cézanne tilts the table. Van Gogh turns night into heartbeat. Gauguin flees to color myth. Seurat builds Sunday with dots of logic. The studio door closes—not to reject the sun, but to rebuild the world.",
    philosophy:
      "Symbolism, psychology, formalism—art need not copy, it must construct meaning.",
    politics:
      "Anarchist circles, colonial escape, the tragedy of the peasant and the worker painted with new dignity.",
    religion:
      "Van Gogh's yellow Christ; Gauguin's spiritual primitivism—faith and doubt painted thick.",
    architecture:
      "Eiffel Tower as modern fact; Cézanne's cylinders describe a world that architects will modernize.",
    fashion:
      "Arlésienne headdress, bourgeois Sunday—class visible in stroke.",
    music:
      "Late Romantic rupture—Mahler's scale matches their ambition.",
    literature:
      "Symbolist poetry; Rimbaud's disorder; letters between artists as sacred texts.",
    whatChanged: {
      before: "Capturing fleeting perception in open air.",
      after: "Personal vision, symbolic color, structural analysis—painting as belief system.",
    },
    whyItMattered:
      "Cubism, Fauvism, Expressionism all claim lineage here. The 20th century's wars of form begin in these solitary rooms.",
    artists: ["Vincent van Gogh", "Paul Cézanne", "Paul Gauguin", "Georges Seurat"],
    artworks: [
      aw(
        "starry-night",
        "The Starry Night",
        "1889",
        "Vincent van Gogh",
        "van-gogh-starry-night",
        "Cypress flames upward; village sleeps; sky churns like living tissue—painted from memory in the asylum, not plein air."
      ),
      aw(
        "mont-sainte-victoire",
        "Mont Sainte-Victoire",
        "1904",
        "Paul Cézanne",
        "cezanne-mont-sainte-victoire",
        "Mountain built from facets—every brushstroke is both patch of color and brick in architecture of sight."
      ),
      aw(
        "sunflowers",
        "Sunflowers",
        "1888",
        "Vincent van Gogh",
        "van-gogh-sunflowers",
        "Yellow as emotional temperature—still life becomes self-portrait without a face."
      ),
      aw(
        "cezanne-apples",
        "Still Life with Apples and Oranges",
        "c. 1895–1900",
        "Paul Cézanne",
        "cezanne-apples-oranges",
        "Table tilted toward vision—objects teach the painter how to build a world."
      ),
      aw(
        "card-players",
        "The Card Players",
        "1894–1895",
        "Paul Cézanne",
        "cezanne-card-players",
        "Peasant bodies as monuments—quiet geometry before Cubism."
      ),
    ],
    visualAnalysis: [
      {
        title: "Impasto as emotion",
        observation:
          "Van Gogh's ridges catch light physically—pain and ecstasy have texture you could touch.",
      },
      {
        title: "Constructive stroke",
        observation:
          "Cézanne's parallel marks model form without finishing illusion—truth to process, not snapshot.",
      },
    ],
    discussionQuestions: [
      "Does knowing Van Gogh's illness change ethical viewing?",
      "Is Cézanne 'father of modern art' or heir of Poussin's order?",
    ],
    essayPrompts: [
      "Starry Night: landscape, portrait of mind, or religious icon?",
      "Seurat's science vs. Gauguin's myth—two futures of painting.",
    ],
    quote: {
      text: "I dream my painting, and then I paint my dream.",
      attribution: "Vincent van Gogh",
    },
    timelineEvents: [
      { year: "1888", event: "Van Gogh and Gauguin in Arles" },
      { year: "1889", event: "Starry Night painted at Saint-Rémy" },
      { year: "1906", event: "Cézanne dies; retrospective influence explodes" },
    ],
    featured: true,
    immersive: true,
  },
  {
    slug: "modernism",
    title: "Modernism",
    subtitle: "The Fragmented Century",
    period: "c. 1905 – 1970",
    heroImage:
      artImage("picasso-demoiselles-detail", 800),
    mood: "Factory horn, manifesto, trench mud, jazz",
    tagline: "Make it new—and make it honest that the old world had shattered.",
    atmosphere:
      "Cubism shatters the apple; Dada spits in the salon; Surrealism mines sleep; Abstract Expressionism scales the wall. Museums argue; wars rewrite who may speak.",
    philosophy: "Phenomenology, Marx, Freud, existentialism—art tests each.",
    politics: "Two world wars, revolution, decolonization struggles.",
    religion: "Sacred returns as symbol, icon, or blasphemy.",
    architecture: "Bauhaus, International Style—living as machine for living.",
    fashion: "Chanel's modern woman, punk before punk.",
    music: "Stravinsky's riot, Schoenberg's twelve tones.",
    literature: "Kafka, Woolf, Beckett—language breaks.",
    whatChanged: {
      before: "Subject + recognizable world + single viewpoint.",
      after: "Collage, abstraction, appropriation, art as inquiry into its own materials.",
    },
    whyItMattered: "Contemporary art's permission slip is signed here.",
    artists: ["Pablo Picasso", "Hilma af Klint", "Kazimir Malevich", "Frida Kahlo"],
    artworks: [
      aw(
        "guernica",
        "Guernica",
        "1937",
        "Pablo Picasso",
        "guernica",
        "Monochrome scream—war translated into fractured bodies and electric light."
      ),
      aw(
        "starry-night",
        "The Starry Night",
        "1889",
        "Vincent van Gogh",
        "van-gogh-starry-night",
        "Expressionist inheritance—inner weather painted as public fact."
      ),
      aw(
        "mont-sainte-victoire",
        "Mont Sainte-Victoire",
        "1904",
        "Paul Cézanne",
        "cezanne-mont-sainte-victoire",
        "Cubism's ancestor—form analyzed until the rectangle takes over."
      ),
      aw(
        "creation-adam",
        "Creation of Adam",
        "1512",
        "Michelangelo",
        "michelangelo-creation-adam",
        "The canon shattered and reassembled—modernism argues with every masterpiece it quotes."
      ),
    ],
    visualAnalysis: [
      { title: "Faceting", observation: "Multiple angles coexist—time and space compressed on flat canvas." },
    ],
    discussionQuestions: ["Can formal innovation be separated from colonial appropriation in Primitivism?"],
    essayPrompts: ["Was modernism utopian or complicit with catastrophe?"],
    quote: {
      text: "Every act of creation is first an act of destruction.",
      attribution: "Pablo Picasso",
    },
    timelineEvents: [
      { year: "1907", event: "Les Demoiselles d'Avignon" },
      { year: "1917", event: "Duchamp's Fountain" },
      { year: "1947", event: "Pollock's drip paintings" },
    ],
  },
  {
    slug: "contemporary",
    title: "Contemporary",
    subtitle: "The Open Question",
    period: "c. 1970 – present",
    heroImage:
      artImage("yayoi-kusama", 1280),
    mood: "Screen glow, biennial flight, protest in the plaza",
    tagline: "No single style—only relentless conversation about who gets to be seen.",
    atmosphere:
      "Art is global, digital, participatory, sometimes a meme, sometimes a monument torn down. Museums decolonize walls; artists work in VR and on border fences.",
    philosophy: "Postmodern pluralism, identity politics, ecological ethics.",
    politics: "Visibility for marginalized voices; market extremes; activism as medium.",
    religion: "Spiritual eclecticism; critique of institutions.",
    architecture: "Starchitecture, refugee camps, sustainable retrofit.",
    fashion: "Gender fluid runways; art/fashion collaborations.",
    music: "Sampling, Afrobeats, ambient—sound as installation.",
    literature: " autofiction, global anglophone novels—narrative hybrid.",
    whatChanged: {
      before: "Avant-garde shock within Western centers.",
      after: "Networked plurality, new media, institutional critique as genre.",
    },
    whyItMattered: "You are living inside this chapter—your gaze completes it.",
    artists: ["Yayoi Kusama", "Kerry James Marshall", "Ai Weiwei", "Kara Walker"],
    artworks: [
      aw(
        "infinity",
        "Infinity Mirror Rooms",
        "1965–present",
        "Yayoi Kusama",
        "yayoi-kusama",
        "Selfie architecture—obliteration of self into dotted cosmos."
      ),
      aw(
        "guernica",
        "Guernica",
        "1937",
        "Pablo Picasso",
        "guernica",
        "Still the benchmark for art that answers atrocity—museums keep it contemporary by keeping it urgent."
      ),
      aw(
        "water-lilies",
        "Water Lilies",
        "1919",
        "Claude Monet",
        "monet-water-lilies-1906",
        "Installation scale before the term—environment as painting, painting as environment."
      ),
      aw(
        "starry-night",
        "The Starry Night",
        "1889",
        "Vincent van Gogh",
        "van-gogh-starry-night",
        "The most reproduced feeling on Earth—contemporary life lives inside older images."
      ),
    ],
    visualAnalysis: [
      { title: "Participation", observation: "Viewer becomes co-author—experience over object." },
    ],
    discussionQuestions: ["Is contemporary art democratic or oligarchic?"],
    essayPrompts: ["Define 'contemporary' without using the word 'now'."],
    quote: {
      text: "Our earth is only one polka dot among a million stars.",
      attribution: "Yayoi Kusama",
    },
    timelineEvents: [
      { year: "1989", event: "Fall of Berlin Wall reshapes global art exchange" },
      { year: "2020", event: "Pandemic accelerates digital exhibition" },
    ],
  },
];

export const eras: Era[] = baseEras.map((era) => ({
  ...era,
  depth: getEraDepth(era.slug),
  artworks: mergeArtworkAnalysis(era.artworks),
}));

export function getEra(slug: string): Era | undefined {
  return eras.find((e) => e.slug === slug);
}

export function getAdjacentEras(slug: string): {
  prev?: Era;
  next?: Era;
} {
  const i = eras.findIndex((e) => e.slug === slug);
  return {
    prev: i > 0 ? eras[i - 1] : undefined,
    next: i < eras.length - 1 ? eras[i + 1] : undefined,
  };
}
