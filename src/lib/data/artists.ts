import { artImage } from "@/lib/wikimedia";
import type { Artist } from "@/lib/types";

export const artists: Artist[] = [
  {
    slug: "leonardo-da-vinci",
    name: "Leonardo da Vinci",
    birthDeath: "1452 – 1519",
    nationality: "Italian (Florentine / Milanese / French court)",
    movement: "High Renaissance",
    eraSlug: "renaissance",
    heroImage:
      artImage("leonardo-self", 1280),
    portraitImage:
      artImage("leonardo-presumed-self", 800),
    tagline: "The mind that drew flight before the wing existed.",
    philosophy:
      "Leonardo believed painting was the supreme science of seeing. He studied optics, anatomy, botany, and hydraulics not beside art but as its foundation. For him, the outline was a lie; truth lived in transitions—smoke, flesh, distance.",
    biography: [
      { year: "1452", event: "Born in Vinci, illegitimate son of a notary" },
      { year: "1482", event: "Moves to Milan; paints The Last Supper later" },
      { year: "1503", event: "Begins Mona Lisa; dissects corpses in Florence" },
      { year: "1516", event: "Invited to France by Francis I; dies at Amboise" },
    ],
    majorWorks: [
      {
        id: "last-supper",
        title: "The Last Supper",
        year: "c. 1495–1498",
        artist: "Leonardo da Vinci",
        image:
          artImage("last-supper", 1280),
        analysis: "Psychological drama frozen before the bite—each apostle is a thesis on shock.",
      },
      {
        id: "vitruvian",
        title: "Vitruvian Man",
        year: "c. 1490",
        artist: "Leonardo da Vinci",
        image:
          artImage("vitruvian-man", 800),
        analysis: "Microcosm inscribed in circle and square—Renaissance unity of art and number.",
      },
    ],
    symbols: [
      { title: "Water", meaning: "Flow, erosion, war machines—Leonardo read rivers like handwriting." },
      { title: "The spiral", meaning: "Growth patterns from shells to hair—nature's mathematics." },
    ],
    influence:
      "From Freud's reading of his dreams to Dan Brown's myths, Leonardo is culture's template for genius. Tech CEOs cite his notebooks; surgeons study his anatomical sheets.",
    quotes: [
      {
        text: "Learning never exhausts the mind.",
        context: "Notebooks",
      },
      {
        text: "Simplicity is the ultimate sophistication.",
        context: "Attributed",
      },
    ],
    visualAnalysis: [
      {
        title: "Sfumato",
        observation: "Layers of translucent glaze abolish hard edges—atmosphere becomes psychology.",
        technique: "Oil on poplar panel",
      },
    ],
    relationships: [
      { name: "Andrea del Verrocchio", relation: "Master in Florence" },
      { name: "Michelangelo", relation: "Rival genius of the High Renaissance" },
      { name: "Renaissance", relation: "Defining era", slug: "renaissance" },
    ],
  },
  {
    slug: "caravaggio",
    name: "Caravaggio",
    birthDeath: "1571 – 1610",
    nationality: "Italian",
    movement: "Baroque",
    eraSlug: "baroque",
    heroImage:
      artImage("calling-of-saint-matthew", 1280),
    portraitImage:
      artImage("caravaggio-portrait-leoni", 800),
    tagline: "He brought saints down to the tavern and light down like judgment.",
    philosophy:
      "Caravaggio painted from models in the street—dirty feet, torn sleeves. Holiness would not be idealized away. Light is not decoration; it is election, often sudden and unfair.",
    biography: [
      { year: "1571", event: "Born Michelangelo Merisi in Caravaggio, Lombardy" },
      { year: "1599", event: "Contarelli Chapel commission establishes Roman fame" },
      { year: "1606", event: "Kills Ranuccio Tomassoni; flees Rome" },
      { year: "1610", event: "Dies feverish on the Tuscan coast, en route to Rome" },
    ],
    majorWorks: [
      {
        id: "judith",
        title: "Judith Beheading Holofernes",
        year: "c. 1599",
        artist: "Caravaggio",
        image:
          artImage("judith-beheading-holofernes", 1280),
        analysis: "Violence without heroism—Judith's face is grim labor, not triumph.",
      },
      {
        id: "basket-fruit",
        title: "Basket of Fruit",
        year: "c. 1599",
        artist: "Caravaggio",
        image:
          artImage("caravaggio-basket-of-fruit", 800),
        analysis: "Still life as memento mori—worm holes, bruised leaves, beauty decaying on time's table.",
      },
    ],
    symbols: [
      { title: "Light beam", meaning: "Divine interruption in profane rooms" },
      { title: "Bare feet", meaning: "Earthly poverty admitted into sacred narrative" },
    ],
    influence:
      "Caravaggisti spread across Europe; cinema's noir inherits his lighting. Contemporary photographers stage tenebrism for fashion and crime drama alike.",
    quotes: [
      { text: "I am always learning." },
      { text: "It is not difficult to paint a picture; it is difficult to paint a good one." },
    ],
    visualAnalysis: [
      {
        title: "Tenebrism",
        observation: "Backgrounds swallow space; figures emerge as if lit by a single candle in a vast barn.",
      },
    ],
    relationships: [
      { name: "Bernini", relation: "Sculptural drama in stone parallels his paint" },
      { name: "Rembrandt", relation: "Northern heir to chiaroscuro psychology" },
      { name: "Baroque", relation: "Era", slug: "baroque" },
    ],
  },
  {
    slug: "caspar-david-friedrich",
    name: "Caspar David Friedrich",
    birthDeath: "1774 – 1840",
    nationality: "German",
    movement: "Romanticism",
    eraSlug: "romanticism",
    heroImage:
      artImage("wanderer-above-sea-of-fog", 1280),
    portraitImage:
      artImage("friedrich-self-portrait", 800),
    tagline: "He painted silence loud enough to hear your own breath.",
    philosophy:
      "Nature is the visible church. Friedrich's figures often face away—not rudeness, but invitation. You complete the landscape with your longing. God is suggested in fog, wreck, and winter bareness rather than doctrine.",
    biography: [
      { year: "1774", event: "Born in Greifswald; childhood trauma of ice rescue shapes psyche" },
      { year: "1808", event: "Tetschen Altar scandal—cross in nature deemed blasphemous by some" },
      { year: "1818", event: "Wanderer above the Sea of Fog" },
      { year: "1840", event: "Dies in Dresden, largely forgotten; rediscovered later" },
    ],
    majorWorks: [
      {
        id: "wanderer-f",
        title: "Wanderer above the Sea of Fog",
        year: "c. 1818",
        artist: "Caspar David Friedrich",
        image:
          artImage("wanderer-above-sea-of-fog", 1280),
        analysis: "Sublime scale reduces empire to mist—you are small, and the smallness feels like freedom.",
      },
      {
        id: "sea-of-ice",
        title: "The Sea of Ice",
        year: "1823–1824",
        artist: "Caspar David Friedrich",
        image:
          artImage("friedrich-sea-of-ice", 1280),
        analysis: "Shipwreck crushed by slabs of ice—nature as cathedral of indifference.",
      },
    ],
    symbols: [
      { title: "Rückenfigur", meaning: "Viewer's proxy, back turned toward infinity" },
      { title: "Ruins & crosses", meaning: "Time's erosion and fragile faith" },
    ],
    influence:
      "German Expressionism, Caspar David Friedrich filters on Instagram, existential cinema landscapes—all inherit his fog.",
    quotes: [
      {
        text: "The painter should paint not only what he sees before him, but also what he sees within him.",
      },
      {
        text: "Close your bodily eye, so that you may see your picture first with the spiritual eye.",
      },
    ],
    visualAnalysis: [
      {
        title: "Horizon placement",
        observation: "Low horizon magnifies sky; man is a dark punctuation on luminous void.",
      },
    ],
    relationships: [
      { name: "Eugène Delacroix", relation: "Contrasting Romantic—color vs. silence" },
      { name: "Romanticism", relation: "Era", slug: "romanticism" },
    ],
  },
  {
    slug: "eugene-delacroix",
    name: "Eugène Delacroix",
    birthDeath: "1798 – 1863",
    nationality: "French",
    movement: "Romanticism",
    eraSlug: "romanticism",
    heroImage:
      artImage("liberty-leading-the-people", 1280),
    portraitImage:
      artImage("delacroix-self-portrait", 800),
    tagline: "Color as revolt, brushstroke as heartbeat.",
    philosophy:
      "Delacroix defended imagination against Ingres's line. He studied Rubens and visited North Africa; exoticism and Orientalism stain his legacy even as his color theory liberated modern painting.",
    biography: [
      { year: "1798", event: "Born near Paris; Charles-François Delacroix rumored as father" },
      { year: "1830", event: "July Revolution inspires Liberty Leading the People" },
      { year: "1832", event: "Moroccan journey fills sketchbooks with light and violence" },
      { year: "1863", event: "Dies in Paris; Baudelaire mourns the passing of Romantic fire" },
    ],
    majorWorks: [
      {
        id: "liberty",
        title: "Liberty Leading the People",
        year: "1830",
        artist: "Eugène Delacroix",
        image:
          artImage("liberty-leading-the-people", 1280),
        analysis: "Allegory sprinting over corpses—revolution as erotic myth and national trauma.",
      },
      {
        id: "death-sardanapalus",
        title: "The Death of Sardanapalus",
        year: "1827",
        artist: "Eugène Delacroix",
        image:
          artImage("death-of-sardanapalus", 1280),
        analysis: "Chaotic diagonal of flesh and jewel—excess and annihilation in one crimson tide.",
      },
    ],
    symbols: [
      { title: "Red & blue", meaning: "Complementary vibration—political heat made optical" },
      { title: "Lion & flag", meaning: "Revolutionary allegory borrowed from classical tropes" },
    ],
    influence:
      "Van Gogh copied his pages; Matisse inherited his color wars. Political posters still quote Liberty's silhouette.",
    quotes: [
      { text: "What moves men of genius is not new ideas, but their obsession with the idea that what has been said is still not enough." },
    ],
    visualAnalysis: [
      {
        title: "Complementary contrast",
        observation: "Orange and blue clash and harmonize—retinal fire before Impressionist theory.",
      },
    ],
    relationships: [
      { name: "Ingres", relation: "Antagonist of line vs. color" },
      { name: "Caspar David Friedrich", relation: "Northern Romantic counterpart" },
      { name: "Romanticism", relation: "Era", slug: "romanticism" },
    ],
  },
  {
    slug: "claude-monet",
    name: "Claude Monet",
    birthDeath: "1840 – 1926",
    nationality: "French",
    movement: "Impressionism",
    eraSlug: "impressionism",
    heroImage:
      artImage("monet-impression-sunrise", 1280),
    portraitImage:
      artImage("monet-nadar-portrait", 800),
    tagline: "He did not paint water lilies—he painted the time it takes to see them.",
    philosophy:
      "Monet pursued the same motif under changing light—haystacks, façades, ponds—not from obsession alone but from belief that truth is temporal. The brushstroke records duration.",
    biography: [
      { year: "1840", event: "Born Oscar-Claude Monet in Paris; grows up in Le Havre" },
      { year: "1874", event: "Impression, Sunrise names the movement in mockery" },
      { year: "1890", event: "Purchases Giverny; builds the garden laboratory" },
      { year: "1926", event: "Dies blind in spirit but rich in legacy at Giverny" },
    ],
    majorWorks: [
      {
        id: "impression-sunrise-m",
        title: "Impression, Sunrise",
        year: "1872",
        artist: "Claude Monet",
        image:
          artImage("monet-impression-sunrise", 1280),
        analysis: "Harbormist and orange sun—sketch aesthetic as manifesto.",
      },
      {
        id: "gare-saint-lazare",
        title: "La Gare Saint-Lazare",
        year: "1877",
        artist: "Claude Monet",
        image:
          artImage("monet-gare-saint-lazare", 1280),
        analysis: "Steam as veil—modernity's breath obscures iron architecture.",
      },
    ],
    symbols: [
      { title: "Water lilies", meaning: "Surface without horizon—meditation and late-life grief" },
      { title: "Japanese bridge", meaning: "Giverny as constructed paradise" },
    ],
    influence:
      "Color photography filters, luxury brand campaigns, mindfulness culture—all borrow Monet's dissolved edges.",
    quotes: [
      { text: "I want to paint the air in which the bridge, the house, the boat are to be found." },
      { text: "Color is my day-long obsession, joy and torment." },
    ],
    visualAnalysis: [
      {
        title: "Series method",
        observation: "Same motif, different hours—time becomes the true subject.",
      },
    ],
    relationships: [
      { name: "Edgar Degas", relation: "Fellow Impressionist, urban vs. garden" },
      { name: "Paul Cézanne", relation: "Post-Impressionist heir who hardened his sensations" },
      { name: "Impressionism", relation: "Era", slug: "impressionism" },
    ],
  },
  {
    slug: "edgar-degas",
    name: "Edgar Degas",
    birthDeath: "1834 – 1917",
    nationality: "French",
    movement: "Impressionism (reluctant member)",
    eraSlug: "impressionism",
    heroImage:
      artImage("degas-ballet-class", 1280),
    portraitImage:
      artImage("degas-self-portrait", 800),
    tagline: "He watched the rehearsal, not the applause.",
    philosophy:
      "Degas rejected plein-air romance; he preferred artificial light, opera glasses, and the off-moment. Drawing from Ingres, he applied classical discipline to modern bodies—dancers, laundresses, brothels.",
    biography: [
      { year: "1834", event: "Born Hilaire-Germain-Edgar De Gas in Paris" },
      { year: "1872", event: "Visits New Orleans relatives; paints cotton office" },
      { year: "1880s", event: "Sculptures of dancers; wax originals found after death" },
      { year: "1917", event: "Dies in Paris; pastels and bronzes redefine modern sculpture" },
    ],
    majorWorks: [
      {
        id: "little-dancer",
        title: "Little Dancer of Fourteen Years",
        year: "1879–1881",
        artist: "Edgar Degas",
        image:
          artImage("degas-little-dancer", 800),
        analysis: "Real hair ribbon, tulle skirt—shock of mixed media; class and gaze collide.",
      },
      {
        id: "absinthe",
        title: "L'Absinthe",
        year: "1875–1876",
        artist: "Edgar Degas",
        image:
          artImage("degas-absinthe", 1280),
        analysis: "Two slumped figures at café table—urban alienation before existentialism had a name.",
      },
    ],
    symbols: [
      { title: "Ballet barre", meaning: "Discipline, child labor, male gaze on girlhood" },
      { title: "Off-center crop", meaning: "Japanese prints and photographic accident as composition" },
    ],
    influence:
      "Fashion photography, rehearsal documentaries, and surveillance aesthetics owe Degas their cropped voyeurism.",
    quotes: [
      { text: "Art is not what you see, but what you make others see." },
      { text: "I would like to be illustrious and unknown." },
    ],
    visualAnalysis: [
      {
        title: "Asymmetric framing",
        observation: "Figures cut by edge—intimacy of glimpse, not posed tableau.",
      },
    ],
    relationships: [
      { name: "Claude Monet", relation: "Impressionist ally, aesthetic opposite" },
      { name: "Mary Cassatt", relation: "Collaborator in printmaking" },
      { name: "Impressionism", relation: "Era", slug: "impressionism" },
    ],
  },
  {
    slug: "vincent-van-gogh",
    name: "Vincent van Gogh",
    birthDeath: "1853 – 1890",
    nationality: "Dutch",
    movement: "Post-Impressionism",
    eraSlug: "post-impressionism",
    heroImage:
      artImage("van-gogh-starry-night", 1280),
    portraitImage:
      artImage("van-gogh-self-portrait", 800),
    tagline: "Yellow as prayer, stroke as pulse.",
    philosophy:
      "Van Gogh sought to console through color. Peasant shoes, sunflowers, night cafés—subjects were moral, not picturesque. He painted fast, thick, and with theological urgency even after faith wavered.",
    biography: [
      { year: "1853", event: "Born in Zundert, Netherlands" },
      { year: "1886", event: "Moves to Paris; discovers Impressionist palette" },
      { year: "1888", event: "Yellow House in Arles; Gauguin visits; ear incident" },
      { year: "1890", event: "Dies from gunshot wound in Auvers-sur-Oise" },
    ],
    majorWorks: [
      {
        id: "starry-night-v",
        title: "The Starry Night",
        year: "1889",
        artist: "Vincent van Gogh",
        image:
          artImage("van-gogh-starry-night", 1280),
        analysis: "Swirling sky from asylum window—observation and hallucination inseparable.",
      },
      {
        id: "sunflowers",
        title: "Sunflowers",
        year: "1888",
        artist: "Vincent van Gogh",
        image:
          artImage("van-gogh-sunflowers", 800),
        analysis: "Yellow on yellow—friendship offered to Gauguin in pigment.",
      },
    ],
    symbols: [
      { title: "Cypress", meaning: "Flame of mourning between earth and heaven" },
      { title: "Yellow", meaning: "Divine warmth, madness, southern sun" },
    ],
    influence:
      "Every dorm poster, Dr. Who episode, and expressionist guitarist cites him. Fashion houses print his brushstrokes on silk.",
    quotes: [
      { text: "I dream my painting, and then I paint my dream." },
      { text: "There is nothing more truly artistic than to love people." },
    ],
    visualAnalysis: [
      {
        title: "Directional stroke",
        observation: "Each form has its own wind—sky curls, field lies flat, cypress spikes.",
      },
    ],
    relationships: [
      { name: "Paul Gauguin", relation: "Brief intense collaboration in Arles" },
      { name: "Paul Cézanne", relation: "Post-Impressionist peer, structural opposite" },
      { name: "Post-Impressionism", relation: "Era", slug: "post-impressionism" },
    ],
  },
  {
    slug: "paul-cezanne",
    name: "Paul Cézanne",
    birthDeath: "1839 – 1906",
    nationality: "French",
    movement: "Post-Impressionism",
    eraSlug: "post-impressionism",
    heroImage:
      artImage("cezanne-mont-sainte-victoire", 1280),
    portraitImage:
      artImage("cezanne-self-portrait", 800),
    tagline: "He taught apples to hold the weight of mountains.",
    philosophy:
      "Cézanne sought to make Impressionism something solid like the art of museums. Reduce nature to cylinder, sphere, cone—yet keep the sensation. Finish by leaving unfinished.",
    biography: [
      { year: "1839", event: "Born in Aix-en-Provence; schoolfriend of Émile Zola" },
      { year: "1861", event: "Studies in Paris; meets Impressionists" },
      { year: "1880s", event: "Withdraws to Provence; paints Mont Sainte-Victoire repeatedly" },
      { year: "1906", event: "Dies after storm exposure; Modernism claims him posthumously" },
    ],
    majorWorks: [
      {
        id: "apples-oranges",
        title: "Still Life with Apples and Oranges",
        year: "c. 1899",
        artist: "Paul Cézanne",
        image:
          artImage("cezanne-apples-oranges", 1280),
        analysis: "Table tilts; cloth folds like geology—domestic objects become tectonic plates.",
      },
      {
        id: "card-players",
        title: "The Card Players",
        year: "1890–1895",
        artist: "Paul Cézanne",
        image:
          artImage("cezanne-card-players", 1280),
        analysis: "Peasant men monumental as kings—quiet epic without narrative climax.",
      },
    ],
    symbols: [
      { title: "Mont Sainte-Victoire", meaning: "Home, permanence, geometric meditation" },
      { title: "Apple", meaning: "Still life as laboratory of form" },
    ],
    influence:
      "Picasso and Braque call him father of Cubism; every designer simplifying shape to essence quotes his tables.",
    quotes: [
      { text: "I seek in nature the cylinder, the sphere, and the cone." },
      { text: "With an apple I will astonish Paris." },
    ],
    visualAnalysis: [
      {
        title: "Faceted modulation",
        observation: "Patches of color model volume without smooth illusion—honest flat canvas.",
      },
    ],
    relationships: [
      { name: "Vincent van Gogh", relation: "Emotional opposite, shared era" },
      { name: "Claude Monet", relation: "Impressionist precursor he surpassed structurally" },
      { name: "Post-Impressionism", relation: "Era", slug: "post-impressionism" },
    ],
  },
];

export function getArtist(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}
