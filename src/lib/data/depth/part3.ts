import type { EraDepth, EraSlug } from "@/lib/types";

export const eraDepthPart3: Partial<Record<EraSlug, EraDepth>> = {
  impressionism: {
    historicalAtmosphere: {
      narrative:
        "Leave the studio. Carry easels to Argenteuil. Watch water shatter sky into trembling chips of color. Haussmann's boulevards cut Paris into light and leisure. The eye is faster than the outline; photography frees painting from reportage—and painting answers with immediacy.",
      fears: [
        "War (1870 Franco-Prussian), loss of empire, economic insecurity for artists",
        "Salon rejection—career death",
        "Modern life's alienation beneath surface pleasure",
      ],
      worships: [
        "Light, moment, sensation, bourgeois leisure",
        "The retina as truth—what you see before you know",
        "Independent exhibition as artistic freedom",
      ],
      beauty:
        "Broken color, unfinished surface, everyday subject—beauty in vibration, not finish.",
      ordinaryLife:
        "Café culture, suburban weekends, railroad day trips, department stores emerging.",
      eliteLife:
        "Bourgeois collectors; opera and ballet as subjects; Impressionists mostly middle-class, not aristocratic.",
      politicalTensions:
        "Commune memory; republic vs. monarchy; gender roles in public leisure.",
      technologicalDevelopments:
        "Photography, railroad, synthetic pigments, paint tubes—en plein air becomes practical.",
      urbanLife:
        "Haussmann's Paris—wide boulevards, gaslight, flaneur, spectacle of modernity.",
      classStructure:
        "Leisure class painted; working bodies (laundresses, dancers) as subjects often without agency.",
    },
    philosophicalContext: {
      narrative:
        "Empiricism made sensuous: what if truth is only the vibration of light on the retina? Baudelaire's flaneur walks the city; Zola theorizes naturalism. Impressionism is philosophy of sensation before it is a style.",
      thinkers: [
        { name: "Ernest Renan / positivism", idea: "Observable fact as knowledge", impact: "Painting trusts eye over narrative" },
        { name: "Charles Baudelaire", idea: "Modernité—beauty of transient", impact: "Painter of modern life as ideal" },
        { name: "Émile Zola", idea: "Naturalism in literature", impact: "Champions Manet; art as social document" },
      ],
      intellectualShift:
        "From finished Salon narrative to broken brushwork, everyday subject, optical mixture—series and atmosphere over object.",
    },
    comparisons: [
      {
        title: "Impressionism vs. Academic painting",
        comparison: "Sketch and sensation vs. finish and history.",
        worldviewDifference: "Academic: eternal myth. Impressionist: transient modernity.",
      },
      {
        title: "Monet vs. Manet",
        comparison: "Atmospheric dissolution vs. flat confrontation and social irony.",
        worldviewDifference: "Monet: nature as vibration. Manet: society as provocation.",
      },
    ],
    culturalConnections: {
      narrative:
        "Impressionist palette lives in every smartphone filter, lifestyle photography, and 'soft focus' luxury ad. Japanese ukiyo-e influence persists in graphic design cropping. Giverny is pilgrimage tourism.",
      connections: [
        { domain: "Photography", description: "Pleasure in blur, bokeh, golden hour—Impressionist inheritance" },
        { domain: "Fashion", description: "Parasols, boating, pastel leisure—Ralph Lauren campaigns" },
        { domain: "Music", description: "Debussy translates broken color into sound" },
        { domain: "Advertising", description: "Light over product—perfume at sunrise" },
      ],
      modernLegacy:
        "Instagram aesthetic IS Impressionism democratized—moment, light, leisure, unfinished chic.",
    },
    seminar: {
      historiansDebate: [
        "Did Impressionism liberate women artists or ghettoize 'feminine' subjects?",
        "Is unfinishedness honesty or a new kind of chic?",
        "Can Impressionism exist without modern urban capitalism?",
      ],
      multipleInterpretations: [
        { reading: "Impressionism as bourgeois leisure ideology", scholar: "T.J. Clark (The Painting of Modern Life)" },
        { reading: "Optical science made art", scholar: "Technical art history" },
        { reading: "Japanese prints as formal revolution", scholar: "Global art history" },
      ],
      contemporaryReception:
        "Critics mocked 'Impression' as sloppy; public gradually adored light and familiarity.",
      criticalResponse: {
        loved: "By 1890s, collectors; American museums buy Giverny.",
        hated: "Academy: unfinished, vulgar, feminine, no drawing.",
      },
      modernReinterpretations: [
        "Morisot and Cassatt—Impressionism as gendered space",
        "Degas and the male gaze on ballet",
        "Impressionism and colonial world fairs",
      ],
      genderClassPoliticalReadings: [
        "Women Impressionists: access to domestic modernity vs. exclusion from café culture.",
        "Degas: observer of labor (laundresses) vs. voyeur of dancers.",
        "Haussmannization: boulevard as class spectacle.",
      ],
    },
    reading: [
      { title: "The Painting of Modern Life", author: "T.J. Clark", type: "essay", description: "Definitive Marxist reading of Manet and modernity." },
      { title: "Letter to Theo on color", author: "Vincent van Gogh", type: "primary", description: "Bridge to Post-Impressionism." },
      { title: "Impressionism: Revenge of the Nice", type: "documentary", description: "Ways of Seeing episode—Berger on class." },
      { title: "Monet's Water Lilies", type: "museum", description: "Orangerie installation context." },
    ],
    essays: [
      {
        prompt: "Can Impressionism exist without modern urban capitalism?",
        thesisExamples: [
          "Impressionism required both the railroad (access to leisure landscapes) and Haussmann's boulevard (spectacle of class display)—it is pictorial form of bourgeois modernity, not neutral sensation.",
          "Without synthetic pigments and paint tubes, en plein air would remain exception; without Salon rejection, no independent exhibition—Impressionism is institutionally modern.",
        ],
        visualEvidence: "Analyze Impression Sunrise alongside Haussmann boulevard photography; discuss subject, finish, and display.",
      },
    ],
    emotionalArc: "Modern life and perception—they painted not things, but the time it takes to see them.",
    influences: [
      { name: "Japanese ukiyo-e", relation: "Cropping and flat color" },
      { name: "Photography", relation: "Liberation from reportage" },
      { name: "Post-Impressionist structure", relation: "Reaction to dissolution" },
    ],
    eliteQuestions: [
      "Can Impressionism exist without modern urban capitalism?",
      "Is unfinishedness honesty or a new kind of chic?",
      "How did Japanese prints teach them to crop and flatten?",
    ],
  },
  "post-impressionism": {
    historicalAtmosphere: {
      narrative:
        "After the shimmer, the mind returns. Cézanne tilts the table. Van Gogh turns night into heartbeat. Gauguin flees to color myth. Seurat builds Sunday with dots of logic. The studio door closes—not to reject the sun, but to rebuild the world.",
      fears: [
        "Madness, poverty, obscurity—Van Gogh's arc",
        "Loss of faith in progress after war and anarchist violence",
        "Colonial guilt beneath primitivist fantasy",
      ],
      worships: [
        "Personal vision, symbolic color, structural truth",
        "Peasant authenticity, spiritual otherness",
        "Art as belief system, not report",
      ],
      beauty:
        "Color as emotion and structure; impasto as feeling; geometry beneath sensation.",
      ordinaryLife:
        "Peasant and worker subjects gain dignity; Sunday leisure analyzed scientifically (Seurat) or spiritually (Gauguin).",
      eliteLife:
        "Dealer system emerging (Vollard); collectors begin to buy 'difficult' work.",
      politicalTensions:
        "Anarchist circles; colonial Tahiti; class in stroke and subject.",
      technologicalDevelopments:
        "Color theory (Chevreul), photography influencing composition, Eiffel Tower as modern fact.",
      urbanLife:
        "Paris as art capital; Arles as dreamed south; Pont-Aven as escape.",
      classStructure:
        "Artist as bohemian outsider; bourgeois Sunday on the island of La Grande Jatte.",
    },
    philosophicalContext: {
      narrative:
        "Symbolism, psychology, formalism—art need not copy, it must construct meaning. Nietzsche declares God dead; Freud opens the unconscious; painting becomes map of mind.",
      thinkers: [
        { name: "Arthur Schopenhauer", idea: "Will and representation", impact: "Van Gogh's tortured vitality; art as will made visible" },
        { name: "Charles Henry / Chevreul", idea: "Color theory and emotion", impact: "Neo-Impressionist science; Van Gogh's complementary fire" },
        { name: "Friedrich Nietzsche", idea: "Death of God; Dionysian art", impact: "Gauguin's primitivist spiritual search" },
      ],
      intellectualShift:
        "From capturing fleeting perception to personal vision, symbolic color, structural analysis—painting as belief system.",
    },
    comparisons: [
      {
        title: "Van Gogh vs. Cézanne",
        comparison: "Impasto emotion vs. constructive stroke.",
        worldviewDifference: "Van Gogh: inner weather. Cézanne: architecture of sight.",
      },
      {
        title: "Seurat vs. Gauguin",
        comparison: "Scientific dot vs. mythic color.",
        worldviewDifference: "Seurat: society as optical fact. Gauguin: escape as spiritual fiction.",
      },
    ],
    culturalConnections: {
      narrative:
        "Van Gogh's starry night is most reproduced emotional wallpaper; Cézanne's apples taught every modernist. Post-Impressionist color theory lives in design school and therapy art discourse.",
      connections: [
        { domain: "Cinema", description: "Loving Vincent; color as psychology in film" },
        { domain: "Psychology", description: "Van Gogh and mental illness discourse—ethical viewing debates" },
        { domain: "Advertising", description: "Bold complementary color in branding" },
        { domain: "Literature", description: "Symbolist poetry parallel—Rimbaud, Mallarmé" },
      ],
      modernLegacy:
        "Every 'express yourself' art class cites Van Gogh; every design grid cites Cézanne.",
    },
    seminar: {
      historiansDebate: [
        "Does knowing Van Gogh's illness change ethical viewing?",
        "Is Cézanne 'father of modern art' or heir of Poussin's order?",
        "Gauguin in Tahiti: genius or colonial predator?",
      ],
      multipleInterpretations: [
        { reading: "Cézanne as structural modernist", scholar: "Clement Greenberg lineage" },
        { reading: "Van Gogh as religious painter", scholar: "Spiritual readings" },
        { reading: "Gauguin as colonial fantasy", scholar: "Postcolonial critique" },
      ],
      contemporaryReception:
        "Van Gogh sold one painting; Cézanne largely ignored until retrospective; Seurat shocked with dots.",
      criticalResponse: {
        loved: "1906 Cézanne retrospective catalyzes Cubism; Van Gogh legend grows.",
        hated: "Academy: mad, childish, wrong color.",
      },
      modernReinterpretations: [
        "Ethical tourism around Van Gogh asylum",
        "Gauguin reassessed in #MeToo and decolonial discourse",
        "Seurat as class analyst of leisure",
      ],
      genderClassPoliticalReadings: [
        "Gauguin's Tahitian girls—colonial gaze and abuse.",
        "Seurat's Sunday: bourgeois leisure as geometric specimen.",
        "Van Gogh's peasants—dignity or romanticization?",
      ],
    },
    reading: [
      { title: "Letters to Theo", author: "Vincent van Gogh", type: "primary", description: "Art theory in intimate voice." },
      { title: "Cézanne's Doubt", author: "Maurice Merleau-Ponty", type: "essay", description: "Philosophy of perception." },
      { title: "The Art of Paul Gauguin", type: "museum", description: "National Gallery—read wall text critically." },
      { title: "Simon Schama's Power of Art: Van Gogh", type: "documentary", description: "Biography and ethics." },
    ],
    essays: [
      {
        prompt: "Starry Night: landscape, portrait of mind, or religious icon?",
        thesisExamples: [
          "Starry Night refuses genre—it is landscape as self-portrait without face, cypress as flame of aspiration, village asleep while cosmos churns.",
          "Van Gogh's night sky is theological without church—color as prayer after faith's collapse.",
        ],
        visualEvidence: "Analyze cypress, stroke direction, village scale; compare to Wheatfield with Crows.",
      },
    ],
    emotionalArc: "Vision after the moment—they kept the light but demanded that painting think again.",
    influences: [
      { name: "Impressionist light", relation: "Point of departure" },
      { name: "Japanese prints", relation: "Flat color and outline" },
      { name: "Cubism and Fauvism", relation: "Direct heirs" },
    ],
    eliteQuestions: [
      "What makes a painting feel psychologically modern?",
      "Does knowing Van Gogh's illness change ethical viewing?",
      "Is Cézanne father of modern art or last classical landscapist?",
    ],
  },
  modernism: {
    historicalAtmosphere: {
      narrative:
        "Cubism shatters the apple; Dada spits in the salon; Surrealism mines sleep; two world wars rewrite who may speak. Museums argue; manifestos multiply. Make it new—and make it honest that the old world shattered.",
      fears: [
        "Total war, genocide, nuclear annihilation",
        "Loss of meaning, alienation, mass society",
        "Art market co-opting avant-garde",
      ],
      worships: [
        "Innovation, authenticity, rupture, manifesto",
        "Machine, speed, primitive (problematically), unconscious",
        "Art as inquiry into its own materials",
      ],
      beauty:
        "Fragment, collage, abstraction—beauty redefined or rejected; 'ugly' as honest.",
      ordinaryLife:
        "Trench, factory, suburb, protest—modernism often elite but engages mass media.",
      eliteLife:
        "Salon cubists, Bauhaus, expatriate Paris, New York after 1945.",
      politicalTensions:
        "Revolution, fascism, Stalinism, decolonization—art aligned and purged.",
      technologicalDevelopments:
        "Assembly line, radio, cinema, airplane—speed and fragmentation as form.",
      urbanLife:
        "Metropolis as subject—Berlin, Paris, New York; skyscraper and slum.",
      classStructure:
        "Avant-garde vs. bourgeois public; later, Abstract Expressionism and CIA (debated).",
    },
    philosophicalContext: {
      narrative:
        "Marx diagnoses alienation; Freud maps unconscious; Nietzsche's hammer still echoes. Phenomenology, existentialism, structuralism—each finds a modernist counterpart. Art tests philosophy by making it visible.",
      thinkers: [
        { name: "Karl Marx", idea: "Alienation under capitalism", impact: "Social realism; critique of art market" },
        { name: "Sigmund Freud", idea: "Unconscious drives", impact: "Surrealism; dream imagery" },
        { name: "Friedrich Nietzsche", idea: "Death of God; perspectivism", impact: "Expressionism; fragmentation as truth" },
      ],
      intellectualShift:
        "From subject + recognizable world + single viewpoint to collage, abstraction, appropriation—art as inquiry into its own materials.",
    },
    comparisons: [
      {
        title: "Cubism vs. Futurism",
        comparison: "Static multi-view vs. dynamic speed.",
        worldviewDifference: "Cubism: analyze object. Futurism: glorify war and machine.",
      },
      {
        title: "Abstract Expressionism vs. Pop",
        comparison: "Inner gesture vs. mass media image.",
        worldviewDifference: "High modernist heroism vs. postmodern irony.",
      },
    ],
    culturalConnections: {
      narrative:
        "Modernist grid lives in UI design, minimalist interiors, and gallery white cube. Picasso's fragmentation is every photo collage app. Bauhaus is Apple; Duchamp is meme culture.",
      connections: [
        { domain: "Architecture", description: "Bauhaus, Le Corbusier—glass box offices" },
        { domain: "Advertising", description: "Montage, bold type—Constructivist legacy" },
        { domain: "Cinema", description: "Eisenstein montage; Godard rupture" },
        { domain: "Fashion", description: "Chanel modern woman; punk before punk" },
      ],
      modernLegacy:
        "You live in modernist space—the white wall, the sans-serif, the grid. Postmodernism reacted; never fully escaped.",
    },
    seminar: {
      historiansDebate: [
        "Can formal innovation be separated from colonial appropriation in Primitivism?",
        "Was modernism utopian or complicit with catastrophe?",
        "Did CIA promote Abstract Expressionism as Cold War weapon?",
      ],
      multipleInterpretations: [
        { reading: "Modernism as progressive formal evolution", scholar: "Clement Greenberg" },
        { reading: "Avant-garde and capitalism dialectic", scholar: "Peter Bürger" },
        { reading: "Primitivism as colonial violence", scholar: "Postcolonial studies" },
      ],
      contemporaryReception:
        "Demoiselles shocked; Fountain scandalized; Pollock divided—'my child could do that.'",
      criticalResponse: {
        loved: "Critics and collectors after initial shock; museums canonize.",
        hated: "Hitler's degenerate art; Stalinist socialist realism; popular mockery.",
      },
      modernReinterpretations: [
        "Feminist critique of macho Abstract Expressionism",
        "Hilma af Klint—spiritual abstraction before male canon",
        "Decolonizing modernism—global modernisms plural",
      ],
      genderClassPoliticalReadings: [
        "Les Demoiselles: colonial masks and brothel—race and gender violence.",
        "Kahlo's body politics vs. male surrealist fantasy.",
        "Bauhaus women routed to weaving.",
      ],
    },
    reading: [
      { title: "The Work of Art in the Age of Mechanical Reproduction", author: "Walter Benjamin", type: "essay", description: "Aura, politics, reproduction." },
      { title: "Avant-Garde and Kitsch", author: "Clement Greenberg", type: "essay", description: "High/low modernist split." },
      { title: "The Originality of the Avant-Garde", author: "Rosalind Krauss", type: "essay", description: "Postmodern critique of modernist myth." },
      { title: "The Shock of the New", type: "documentary", description: "Hughes on modernism narrative." },
    ],
    essays: [
      {
        prompt: "Why does modernity produce artistic fragmentation?",
        thesisExamples: [
          "Cubism's multi-viewpoint registers a world where single authority—church, king, perspective—no longer holds after Einstein, Freud, and world war.",
          "Fragmentation is not stylistic caprice but epistemological honesty: the whole cannot be shown from one place.",
        ],
        visualEvidence: "Analyze Demoiselles faceting; compare to Renaissance single viewpoint.",
      },
    ],
    emotionalArc: "Fragmentation and alienation—the old world shatters, and art makes honesty of the pieces.",
    influences: [
      { name: "Cézanne's structure", relation: "Cubist starting point" },
      { name: "African and Oceanic sculpture", relation: "Formal inspiration (contested)" },
      { name: "Postmodern pluralism", relation: "Reaction and succession" },
    ],
    eliteQuestions: [
      "Why does modernity produce artistic fragmentation?",
      "Was modernism utopian or complicit with catastrophe?",
      "Can formal innovation be separated from colonial appropriation?",
    ],
  },
  contemporary: {
    historicalAtmosphere: {
      narrative:
        "Art is global, digital, participatory, sometimes a meme, sometimes a monument torn down. Museums decolonize walls; artists work in VR and on border fences. No single style—only relentless conversation about who gets to be seen.",
      fears: [
        "Climate collapse, algorithmic control, authoritarianism",
        "Art market reducing everything to asset class",
        "Censorship, culture wars, funding cuts",
      ],
      worships: [
        "Identity, visibility, participation, critique",
        "Fluidity, hybridity, intersectionality",
        "Experience over object—in some quarters",
      ],
      beauty:
        "Plural—no canon; beauty contested, reclaimed, rejected, or ironized.",
      ordinaryLife:
        "Social media as daily exhibition; protest as performance; biennial tourism.",
      eliteLife:
        "Mega-collectors, art fairs, celebrity artists—oligarchic extremes alongside activist art.",
      politicalTensions:
        "Decolonization, #MeToo, BLM, Palestine, climate—art as battlefield and bridge.",
      technologicalDevelopments:
        "Internet, AI, NFT (faded?), VR, global shipping of biennials.",
      urbanLife:
        "Global cities linked by fairs; refugee camps as sites of witness.",
      classStructure:
        "Extreme inequality; who can afford to be an artist; who enters museums.",
    },
    philosophicalContext: {
      narrative:
        "Postmodernism dissolves master narratives; Foucault analyzes power/knowledge; Butler theorizes gender performance. Contemporary art is philosophy in real time—messy, contested, unfinished.",
      thinkers: [
        { name: "Jean-François Lyotard", idea: "Postmodern incredulity toward metanarratives", impact: "Plural styles; no single progress story" },
        { name: "Michel Foucault", idea: "Power/knowledge; institutions shape truth", impact: "Institutional critique; museum as subject" },
        { name: "Judith Butler", idea: "Gender as performance", impact: "Identity art; body as political text" },
      ],
      intellectualShift:
        "From avant-garde shock within Western centers to networked plurality, new media, and institutional critique as genre.",
    },
    comparisons: [
      {
        title: "Contemporary vs. Modernism",
        comparison: "Plural identity vs. formal rupture; critique of institutions vs. critique of representation.",
        worldviewDifference: "Modernism: make it new. Contemporary: who is 'it' for?",
      },
      {
        title: "Participation vs. Object",
        comparison: "Kusama immersion vs. painting's return.",
        worldviewDifference: "Experience economy vs. slow looking revival.",
      },
    ],
    culturalConnections: {
      narrative:
        "Contemporary art bleeds into fashion (Kaws, Murakami), celebrity (Kardashian at Art Basel), and TikTok museum trends. Biennial aesthetic influences interior design and album covers.",
      connections: [
        { domain: "Social media", description: "Instagrammable installations; art as backdrop" },
        { domain: "Fashion", description: "Collaborations—Louis Vuitton, Balenciaga" },
        { domain: "Cinema", description: "Documentary biennial culture; artist as character" },
        { domain: "Activism", description: "Protest signs as aesthetic; art in streets" },
      ],
      modernLegacy:
        "You are living the legacy—every museum visit is contemporary if the question is who belongs on the wall.",
    },
    seminar: {
      historiansDebate: [
        "Is contemporary art democratic or oligarchic?",
        "Can 'global contemporary' escape Western art market centers?",
        "Is AI authorship the end of artist or new medium?",
      ],
      multipleInterpretations: [
        { reading: "Contemporary as post-1989 global turn", scholar: "World art history" },
        { reading: "Relational aesthetics—art as social form", scholar: "Nicolas Bourriaud" },
        { reading: "Market cynicism vs. genuine activism", scholar: "Ben Davis" },
      ],
      contemporaryReception:
        "By definition immediate—viral, scandalous, or ignored until history rewrites.",
      criticalResponse: {
        loved: "Collectors, influencers, some public moved to tears or action.",
        hated: "Culture warriors, 'my kid could do that' perennial, leftist critique of market.",
      },
      modernReinterpretations: [
        "Decolonizing museums—restitution and rehang",
        "Digital art after NFT boom and bust",
        "Climate art and eco-grief installations",
      ],
      genderClassPoliticalReadings: [
        "Kara Walker—race and history silhouette.",
        "Marshall's Black figure in art history gaps.",
        "Ai Weiwei—state power and dissident visibility.",
      ],
    },
    reading: [
      { title: "Ways of Seeing", author: "John Berger", type: "essay", description: "Still essential for reproduction and class." },
      { title: "Why Have There Been No Great Women Artists?", author: "Linda Nochlin", type: "essay", description: "Institutional critique foundation." },
      { title: "Art of the Everyday", type: "documentary", description: "Biennial and market exposés." },
      { title: "Relational Aesthetics", author: "Nicolas Bourriaud", type: "essay", description: "Participation theory." },
    ],
    essays: [
      {
        prompt: "Define 'contemporary' without using the word 'now'.",
        thesisExamples: [
          "Contemporary art is work that assumes plural authorship, global circulation, and institutional self-awareness—art that knows it will be seen on a phone and in a biennial within months.",
          "Contemporary marks art made after the collapse of a single Western avant-garde narrative—when 'new' no longer means one direction.",
        ],
        visualEvidence: "Compare Kusama installation to traditional painting hang; analyze viewer role, documentation, market.",
      },
    ],
    emotionalArc: "Identity, media, and instability—no single style, only the open question of who gets to be seen.",
    influences: [
      { name: "Conceptual art", relation: "Idea over object" },
      { name: "Identity politics", relation: "Subject matter revolution" },
      { name: "Internet culture", relation: "Speed and meme" },
    ],
    eliteQuestions: [
      "Is contemporary art democratic or oligarchic?",
      "What survives when everything is documented and shared?",
      "Can museums decolonize without returning objects?",
    ],
  },
};
