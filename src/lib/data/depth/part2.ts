import type { EraDepth, EraSlug } from "@/lib/types";

export const eraDepthPart2: Partial<Record<EraSlug, EraDepth>> = {
  renaissance: {
    historicalAtmosphere: {
      narrative:
        "Florence hums with workshops—the smell of linseed oil, crushed lapis, and ambition. Mirrors, anatomy, and algebra enter the painter's craft. The Medici bankroll beauty; the printing press spreads ideas faster than plague. Art becomes science of vision and theater of power.",
      fears: [
        "Hell and heresy—but also civic shame, political exile, plague",
        "Loss of patronage; workshop failure",
        "Turkish invasion; fall of Constantinople (1453) sending Greek scholars west",
      ],
      worships: [
        "Human dignity, individual genius, classical antiquity",
        "The eye as sovereign—perspective as worldview",
        "Patron saints of arts: Medici, Sforza, papal Rome",
      ],
      beauty:
        "Harmony, proportion, sfumato, classical nude revived—beauty as rational and sensuous simultaneously.",
      ordinaryLife:
        "Artisans, wool workers, confraternities—Florence and Bruges as commercial republics. Processions and chapels bring art to streets.",
      eliteLife:
        "Princely courts, humanist salons, villa life. Portraiture emerges as self-display. Collecting antiquities as status.",
      politicalTensions:
        "City-republic vs. monarchy; papal corruption; Savonarola's bonfire of vanities; Reformation looming.",
      technologicalDevelopments:
        "Oil paint, printing press, linear perspective, anatomical dissection, gunpowder warfare.",
      urbanLife:
        "Florence, Venice, Rome, Bruges—cathedral domes, canals, piazzas as stages of civic pride.",
      classStructure:
        "Merchant oligarchs rise; artists gain social rank from craftsman to genius. Women largely excluded from workshop.",
    },
    philosophicalContext: {
      narrative:
        "Neoplatonism at Lorenzo de' Medici's court teaches that earthly beauty leads to divine beauty. Alberti codifies perspective as moral geometry. The Renaissance does not reject Christianity—it reinvents humanity within it.",
      thinkers: [
        { name: "Marsilio Ficino", idea: "Platonic love—beauty as ladder to divine", impact: "Botticelli's Venus; spiritualized eroticism" },
        { name: "Leon Battista Alberti", idea: "De pictura—perspective as rational foundation", impact: "The window as sovereign viewpoint; modern observer born" },
        { name: "Michelangelo (via Vasari)", idea: "Art releases the figure trapped in stone", impact: "Artist as demiurge; genius as divine channel" },
      ],
      intellectualShift:
        "From symbolic hierarchy and gold eternity to linear perspective, anatomical study, and individual authorship celebrated—the modern artist-as-genius is born.",
    },
    comparisons: [
      {
        title: "Renaissance vs. Medieval",
        comparison: "Gold ground and flat symbol vs. atmospheric perspective and anatomical flesh.",
        worldviewDifference: "Medieval: God as center. Renaissance: human as measure, God reframed.",
      },
      {
        title: "Northern vs. Italian Renaissance",
        comparison: "Van Eyck's oil glaze and domestic detail vs. Florentine disegno and ideal nude.",
        worldviewDifference: "Northern: optical truth in surface. Italian: ideal form and classical revival.",
      },
    ],
    culturalConnections: {
      narrative:
        "Renaissance proportion still governs fashion photography, luxury watch ads (Vitruvian geometry), and film composition (Kubrick's one-point perspective). 'Renaissance man' remains shorthand for elite versatility.",
      connections: [
        { domain: "Architecture", description: "Brunelleschi's dome, Palladian villas—suburban McMansions borrow loosely" },
        { domain: "Literature", description: "Shakespeare's classical references; Castiglione's Courtier shapes elite manners" },
        { domain: "Fashion", description: "Slashed sleeves, velvet, portraiture as Instagram ancestor" },
        { domain: "Cinema", description: "Composition lessons from Renaissance balance—Anderson, Kubrick" },
      ],
      modernLegacy:
        "Every 'timeless' portrait campaign cites Leonardo. The Mona Lisa is the most reproduced face on earth—Renaissance authorship meets meme.",
    },
    seminar: {
      historiansDebate: [
        "Is Renaissance perspective a window or a weapon of ideology?",
        "Did humanism elevate man or merely elite man?",
        "Was the Renaissance 'rebirth' or invention of 19th-century historians?",
      ],
      multipleInterpretations: [
        { reading: "Perspective as bourgeois individualism", scholar: "Norman Bryson" },
        { reading: "Renaissance as continuity with medieval, not rupture", scholar: "James Beck" },
        { reading: "Art as courtly power display", scholar: "Stephen Greenblatt" },
      ],
      contemporaryReception:
        "Contemporaries saw innovation—Michelangelo's David as republican symbol; Leonardo's sfumato as witchcraft to some.",
      criticalResponse: {
        loved: "Vasari invented the Renaissance as progress narrative; Burckhardt romanticized it.",
        hated: "Savonarola burned 'vanities'; Reformers attacked idolatry.",
      },
      modernReinterpretations: [
        "Feminist recovery of Artemisia Gentileschi, Sofonisba Anguissola",
        "Queer readings of Donatello, Leonardo",
        "Global Renaissance—trade routes, Ottoman influence, African presence in Venice",
      ],
      genderClassPoliticalReadings: [
        "Female nude as male patron pleasure—Linda Nochlin's 'Why Have There Been No Great Women Artists?'",
        "Workshop system: genius at top, anonymous labor below.",
        "Medici art as bank legitimacy—beauty launders power.",
      ],
    },
    reading: [
      { title: "De pictura", author: "Leon Battista Alberti", type: "primary", description: "Perspective codified." },
      { title: "Lives of the Artists", author: "Giorgio Vasari", type: "primary", description: "Invented art history as biography." },
      { title: "The Civilization of the Renaissance in Italy", author: "Jacob Burckhardt", type: "essay", description: "Classic (and contested) synthesis." },
      { title: "The Agony and the Ecstasy", type: "documentary", description: "Michelangelo dramatized—popular entry point." },
    ],
    essays: [
      {
        prompt: "Leonardo's notebooks: art and science as one discipline?",
        thesisExamples: [
          "Leonardo's anatomical studies and pictorial sfumato share a method—knowledge through observation that dissolves certainty into atmosphere.",
          "The notebooks reveal not dual mastery but a single epistemology: the eye as instrument of both art and science.",
        ],
        visualEvidence: "Compare Vitruvian Man to Mona Lisa's sfumato; analyze notebook drawings of water and anatomy.",
      },
    ],
    emotionalArc: "Rediscovery of humanity—dignity returns to the center of the frame, and mathematics learns to blush.",
    influences: [
      { name: "Classical antiquity", relation: "Measure and myth revived" },
      { name: "Medieval devotional tradition", relation: "Oil technique and altarpiece" },
      { name: "Baroque drama", relation: "Renaissance calm shattered" },
    ],
    eliteQuestions: [
      "Is Renaissance perspective a window or a weapon of ideology?",
      "Can humanism be separated from its exclusion of women and peasants?",
      "Why did Florence produce so much genius in one century—is that even the right question?",
    ],
  },
  baroque: {
    historicalAtmosphere: {
      narrative:
        "Churches become stages; light falls like divine verdict. Rome under Bernini and Caravaggio seizes the body. Versailles multiplies power in gilt. After Reformation fracture, art must win souls back—or intimidate rivals.",
      fears: [
        "Eternal damnation; Protestant heresy",
        "Political chaos—Thirty Years' War",
        "Death, plague, infant mortality",
      ],
      worships: [
        "Ecstasy, martyrdom, conversion, absolutist monarch",
        "Theater as truth—illusion that moves the soul",
        "Counter-Reformation Catholic triumph",
      ],
      beauty:
        "Drama, movement, chiaroscuro—beauty that seizes the body, not merely pleases the eye.",
      ordinaryLife:
        "Peasant labor unchanged; urban poor in growing capitals. Processions, missions, public spectacle bring baroque to streets.",
      eliteLife:
        "Absolutist courts—Louis XIV, Philip IV, papal Rome. Opera, ballet, palace as total artwork.",
      politicalTensions:
        "Catholic vs. Protestant; absolutism vs. republic; colonial expansion.",
      technologicalDevelopments:
        "Telescope, microscope, print—new vision of cosmos; stage machinery for church and court.",
      urbanLife:
        "Rome rebuilt; Paris radiates from Versailles; Amsterdam bourgeois prosperity.",
      classStructure:
        "Aristocracy and clergy dominate patronage; Dutch middle class buys genre and still life.",
    },
    philosophicalContext: {
      narrative:
        "Descartes doubts everything in a stove-heated room; Bernini makes stone weep. Baroque art answers doubt with spectacle—if the eye can be fooled, the soul can be moved.",
      thinkers: [
        { name: "René Descartes", idea: "Mind-body split; certainty through reason", impact: "Baroque compensates with overwhelming sensuous proof" },
        { name: "Ignatius of Loyola", idea: "Spiritual Exercises—visual meditation", impact: "Counter-Reformation pedagogy shapes altarpiece drama" },
        { name: "Galileo", idea: "New cosmology", impact: "Heaven reimagined; earthly drama intensified" },
      ],
      intellectualShift:
        "From Renaissance balance and ideal calm to diagonal energy, tenebrism, and immersion—the viewer inside the scene.",
    },
    comparisons: [
      {
        title: "Baroque vs. Renaissance",
        comparison: "Calm ideal geometry vs. diagonal thrust and tenebrism.",
        worldviewDifference: "Renaissance: human measure. Baroque: divine intervention in messy world.",
      },
      {
        title: "Baroque vs. Rococo",
        comparison: "Spiritual combat and imperial power vs. intimate pleasure.",
        worldviewDifference: "Baroque: thunder. Rococo: sigh.",
      },
    ],
    culturalConnections: {
      narrative:
        "Baroque chiaroscuro is cinema's grammar—film noir, Caravaggio lighting in fashion editorials, Beyoncé's 'Apeshit' at the Louvre. Opera never left baroque DNA.",
      connections: [
        { domain: "Cinema", description: "Caravaggio lighting in film noir and music videos" },
        { domain: "Music", description: "Bach, Handel—baroque structure in pop counterpoint" },
        { domain: "Fashion", description: "Drama, excess, lace—McQueen's baroque sensibility" },
        { domain: "Architecture", description: "Borromini curves; Vegas as baroque for masses" },
      ],
      modernLegacy:
        "Every dramatic spotlight on a face cites Caravaggio. Baroque never ended—it became entertainment.",
    },
    seminar: {
      historiansDebate: [
        "Does Baroque emotion manipulate faith or deepen it?",
        "Is Bernini's Ecstasy of Saint Teresa erotic or sacred—or deliberately both?",
        "Dutch 'protestant' realism vs. Catholic spectacle: one modernity or two?",
      ],
      multipleInterpretations: [
        { reading: "Baroque as Counter-Reformation propaganda", scholar: "Traditional Catholic scholarship" },
        { reading: "Dutch genre as bourgeois moral instruction", scholar: "Svetlana Alpers" },
        { reading: "Caravaggio as queer outsider", scholar: "Recent biographical criticism" },
      ],
      contemporaryReception:
        "Caravaggio shocked with dirty feet and street models; Bernini's Rome was total theater.",
      criticalResponse: {
        loved: "Romantics reclaimed Caravaggio's darkness; film directors worship his light.",
        hated: "Neoclassicists found Baroque excessive, irrational, corrupt.",
      },
      modernReinterpretations: [
        "Feminist readings of Teresa's ecstasy—agency or patriarchal spectacle?",
        "Colonial baroque—Latin American syncretism",
        "Caravaggio and contemporary photography—Nan Goldin, Crewdson",
      ],
      genderClassPoliticalReadings: [
        "Female saints as ecstasy and martyrdom—who controls the body?",
        "Velázquez's Las Meninas—class, gaze, and royal self-display.",
        "Rembrandt's Night Watch—bourgeois militia as republican identity.",
      ],
    },
    reading: [
      { title: "Spiritual Exercises", author: "Ignatius of Loyola", type: "primary", description: "Visual meditation as pedagogy." },
      { title: "The Calling of Saint Matthew", type: "museum", description: "Contini-Bonacossi Room, San Luigi dei Francesi, Rome." },
      { title: "Rembrandt's Eyes", author: "Simon Schama", type: "essay", description: "Biography as visual intelligence." },
      { title: "Art of the Western World: Realms of Light", type: "documentary", description: "Baroque survey." },
    ],
    essays: [
      {
        prompt: "Compare Caravaggio and Rembrandt as painters of inner life.",
        thesisExamples: [
          "Caravaggio stages inner life as public drama under selective light; Rembrandt excavates interiority through accumulated glaze—both invent modern psychological portraiture by opposite means.",
          "Where Caravaggio elects one hand in a tavern, Rembrandt finds infinity in an aged face—grace as spotlight versus grace as patience.",
        ],
        visualEvidence: "Compare Calling of Saint Matthew to late self-portraits; analyze light source, gesture, and surface.",
      },
    ],
    emotionalArc: "Spectacle and power—art stops whispering and seizes you by the wrist.",
    influences: [
      { name: "Michelangelo's terribilità", relation: "Drama and body" },
      { name: "Counter-Reformation theology", relation: "Didactic spectacle" },
      { name: "Rococo intimacy", relation: "Reaction to grandeur" },
    ],
    eliteQuestions: [
      "Does Baroque emotion manipulate faith or deepen it?",
      "Why does cinema cite Caravaggio more than any other painter?",
      "Can Rembrandt's bourgeois commissions be separated from Dutch republican identity?",
    ],
  },
  rococo: {
    historicalAtmosphere: {
      narrative:
        "After thunder, a sigh. Salons sparkle with wit; myth is playful; nature is arranged for delight. Critics call it frivolous—lovers call it honest about pleasure. Revolution is decades away, but hunger is already painted in pastel.",
      fears: [
        "Hidden beneath pleasure: bankruptcy of state, bread riots to come",
        "Moral condemnation from philosophes",
        "Loss of aristocratic privilege (unspoken but approaching)",
      ],
      worships: [
        "Pleasure, wit, sensuality, pastoral fantasy",
        "Privacy, intimacy, the boudoir",
        "Nature as garden, not wilderness",
      ],
      beauty:
        "Pastel, curve, asymmetry, porcelain refinement—beauty as flirtation, not command.",
      ordinaryLife:
        "Peasant misery largely invisible in art; urban artisans supply luxury trades.",
      eliteLife:
        "Salons, masked balls, mistresses, chinoiserie cabinets—aristocratic leisure as full-time occupation.",
      politicalTensions:
        "Enlightenment reason vs. ancien régime; philosophes vs. court; America will rebel, France will follow.",
      technologicalDevelopments:
        "Porcelain, clockmaking, encyclopedia project—reason and ornament coexist uneasily.",
      urbanLife:
        "Parisian hôtels particuliers; Versailles as gilded cage; London coffeehouses as Enlightenment counterpoint.",
      classStructure:
        "Aristocracy at apex; rising bourgeoisie buys culture secondhand; peasants fund it all.",
    },
    philosophicalContext: {
      narrative:
        "Voltaire mocks Boucher; Diderot demands moral painting. Rococo is the last gasp of aristocratic visual culture before reason and revolution demand virtue in togas.",
      thinkers: [
        { name: "Denis Diderot", idea: "Salon criticism—art must moralize", impact: "Rococo condemned as corrupt; sets stage for Neoclassicism" },
        { name: "Voltaire", idea: "Reason against superstition and privilege", impact: "Intellectual atmosphere that will guillotine Rococo patrons" },
        { name: "Jean-Jacques Rousseau", idea: "Natural virtue vs. artificial society", impact: "Pastoral Rococo read as lie; nature must be authentic, not staged" },
      ],
      intellectualShift:
        "From Baroque grandeur and spiritual combat to intimate scale, pastel palette, and aristocratic leisure as subject—pleasure before the fall.",
    },
    comparisons: [
      {
        title: "Rococo vs. Baroque",
        comparison: "Public sacred drama vs. private erotic game.",
        worldviewDifference: "Baroque: soul at stake. Rococo: glance and permission.",
      },
      {
        title: "Rococo vs. Neoclassicism",
        comparison: "Curved pastel seduction vs. straight-line republican virtue.",
        worldviewDifference: "Rococo: pleasure as truth. Neoclassicism: virtue as geometry.",
      },
    ],
    culturalConnections: {
      narrative:
        "Rococo curves live in interior design (scroll legs, pastel palettes), fashion illustration, and wedding photography. Pinterest 'soft girl' aesthetic is Rococo longing without aristocracy.",
      connections: [
        { domain: "Interior design", description: "Pastel boudoir, gilt scroll, chinoiserie revival" },
        { domain: "Fashion", description: "Marie Antoinette campaigns; pastel, bow, fête galante" },
        { domain: "Literature", description: "Libertine memoirs; Dangerous Liaisons" },
        { domain: "Advertising", description: "Luxury as playful desire—perfume as Rococo" },
      ],
      modernLegacy:
        "Rococo is the ancestor of 'pretty' internet aesthetics—soft, curved, escapist. Revolution tried to kill it; capitalism revived it as marketing.",
    },
    seminar: {
      historiansDebate: [
        "Is Rococo escapism or honest depiction of a class's inner life?",
        "Did women participate in salon culture as agents or ornaments?",
        "Was Rococo feminized—and is that insult gendered?",
      ],
      multipleInterpretations: [
        { reading: "Rococo as aristocratic decadence before fall", scholar: "Revolutionary narrative" },
        { reading: "Rococo as sophisticated visual pleasure", scholar: "Formalist recovery" },
        { reading: "Fragonard's Swing as feminist nightmare", scholar: "Gender studies" },
      ],
      contemporaryReception:
        "Salon critics increasingly moral; Diderot attacked Boucher. Patrons loved intimacy; philosophes hated frivolity.",
      criticalResponse: {
        loved: "19th-century collectors; modern interior designers.",
        hated: "Diderot, David, revolutionaries—Rococo as crime of privilege.",
      },
      modernReinterpretations: [
        "Feminist re-readings of salon hostesses as intellectual brokers",
        "Rococo and queer intimacy—private spaces, coded glances",
        "Marie Antoinette and fashion politics",
      ],
      genderClassPoliticalReadings: [
        "The Swing: voyeurism as male privilege choreographed in paint.",
        "Pastoral masquerade: aristocrats playing peasant—class as costume.",
        "Women painters (Vigée Le Brun) navigating portrait and power.",
      ],
    },
    reading: [
      { title: "Salon reviews of 1765", author: "Denis Diderot", type: "primary", description: "Moral criticism of Rococo." },
      { title: "The Progress of Love", type: "museum", description: "Fragonard cycle, Frick Collection." },
      { title: "Dangerous Liaisons", author: "Choderlos de Laclos", type: "primary", description: "Rococo society as knife fight in silk." },
    ],
    essays: [
      {
        prompt: "Rococo as prelude to revolution's hatred of aristocratic art.",
        thesisExamples: [
          "Rococo's privatized pleasure made public virtue impossible to perform—David's Horatii answered a culture that had forgotten civic sacrifice.",
          "Revolution did not reject beauty—it rejected beauty without moral geometry; Rococo became scapegoat for systemic inequality.",
        ],
        visualEvidence: "Compare Fragonard's Swing to David's Oath of the Horatii—curve vs. line, private vs. public.",
      },
    ],
    emotionalArc: "Porcelain and pleasure—after thunder, a sigh before the storm returns.",
    influences: [
      { name: "Baroque ornament", relation: "Curves intensified" },
      { name: "Watteau's fête galante", relation: "Melancholy pleasure" },
      { name: "Neoclassical virtue", relation: "Reaction and rejection" },
    ],
    eliteQuestions: [
      "Is Rococo escapism or honest depiction of a class's inner life?",
      "Can pleasure be a serious subject—or is seriousness always moral?",
      "Why did revolutionaries hate Fragonard but keep his paintings?",
    ],
  },
  neoclassicism: {
    historicalAtmosphere: {
      narrative:
        "Pompeii rises from ash; painters dress contemporary events in togas. Clarity replaces fluff; the body is moral diagram. Revolution wants heroes who look like statues—and statues that look like law.",
      fears: [
        "Terror, guillotine, imperial betrayal",
        "Loss of classical republic to tyranny",
        "Enlightenment reason failing in blood",
      ],
      worships: [
        "Roman republic, stoic virtue, archaeological truth",
        "Reason, universal rights, civic sacrifice",
        "Winckelmann's 'noble simplicity'",
      ],
      beauty:
        "Line over color, frieze composition, moral clarity—beauty as instruction.",
      ordinaryLife:
        "Revolutionary crowds, bread riots, war—public art speaks to citizens, not only elites.",
      eliteLife:
        "Empire borrows Roman costume; collecting antiquities; salon politics.",
      politicalTensions:
        "Revolution vs. monarchy; republic vs. empire; American independence as parallel.",
      technologicalDevelopments:
        "Archaeology, engraving, hot-air balloon—excavation and ascent as metaphors.",
      urbanLife:
        "Paris transformed; Washington D.C. planned as classical capital.",
      classStructure:
        "Citizen ideal vs. slave reality ( Haiti revolution invisible in Salon); gendered virtue.",
    },
    philosophicalContext: {
      narrative:
        "Winckelmann discovers 'Greek' nobility in Roman copies. Kant defines aesthetic judgment. David paints revolution, then serves Napoleon—virtue and survival collide.",
      thinkers: [
        { name: "Johann Joachim Winckelmann", idea: "Noble simplicity and quiet grandeur", impact: "Invented classical art history as progressive narrative" },
        { name: "Immanuel Kant", idea: "Aesthetic judgment as disinterested", impact: "Art as autonomous realm—foundation for modern criticism" },
        { name: "Jacques-Louis David", idea: "Art must serve virtue", impact: "Painting as civic pedagogy and propaganda" },
      ],
      intellectualShift:
        "From Rococo privacy and sensual curve to archaeological correctness, moral narrative, and stripped composition—public art instructs citizens.",
    },
    comparisons: [
      {
        title: "Neoclassicism vs. Romanticism",
        comparison: "Virtue as geometry vs. emotion as storm.",
        worldviewDifference: "Neoclassical: civic diagram. Romantic: subjective infinity.",
      },
      {
        title: "Neoclassicism vs. Rococo",
        comparison: "Straight line and toga vs. pastel curve and boudoir.",
        worldviewDifference: "Public virtue vs. private pleasure.",
      },
    ],
    culturalConnections: {
      narrative:
        "Neoclassical porticos on banks, courthouses, and museums signal authority. 'Quiet luxury' and minimalist tailoring cite classical restraint without togas.",
      connections: [
        { domain: "Architecture", description: "Capitol, British Museum, Panthéon—democracy in columns" },
        { domain: "Fashion", description: "Empire waist, minimal drape—Revolution on the body" },
        { domain: "Politics", description: "Revolutionary iconography—Marianne, fasces, toga" },
        { domain: "Advertising", description: "Classical column as trust signal in finance" },
      ],
      modernLegacy:
        "Every institution that wants gravitas builds columns. Neoclassicism never left—it became branding.",
    },
    seminar: {
      historiansDebate: [
        "Can revolutionary art ever escape propaganda?",
        "David: integrity or survival when serving Napoleon?",
        "Did Neoclassicism erase color—and women—from history?",
      ],
      multipleInterpretations: [
        { reading: "Neoclassicism as bourgeois revolution visualized", scholar: "T.J. Clark" },
        { reading: "Ingres as line vs. Delacroix as color—battle begins", scholar: "Traditional academy narrative" },
        { reading: "Archaeology invents 'ancient' as modern need", scholar: "Postmodern critique" },
      ],
      contemporaryReception:
        "Horatii shocked with Roman dress and republican sacrifice; empire later reused the same visual language.",
      criticalResponse: {
        loved: "Revolutionaries and empire alike; museums institutionalize the canon.",
        hated: "Romantics found it cold; Modernists rejected narrative.",
      },
      modernReinterpretations: [
        "David's Marat as revolutionary icon and propaganda template",
        "Feminist critique of gendered virtue in Horatii",
        "Neoclassicism in postcolonial capitals—imitation and assertion",
      ],
      genderClassPoliticalReadings: [
        "Horatii: men act, women weep—civic virtue is gendered.",
        "Slave revolt in Haiti contemporaneous but invisible in Paris Salon.",
        "Empire waist fashion: classical reference on female body under Napoleon.",
      ],
    },
    reading: [
      { title: "History of Ancient Art", author: "Winckelmann", type: "primary", description: "Invented art history." },
      { title: "Critique of Judgment", author: "Kant", type: "primary", description: "Aesthetic theory foundation." },
      { title: "The Oath of the Horatii", type: "museum", description: "Louvre—read in situ context." },
    ],
    essays: [
      {
        prompt: "David's career from republic to emperor: integrity or survival?",
        thesisExamples: [
          "David's shift from Horatii to Napoleon coronation traces not personal hypocrisy but the impossibility of revolutionary art surviving revolution's own Thermidor.",
          "David embodied Neoclassicism's contradiction: virtue as universal diagram deployed by successive regimes to legitimize power.",
        ],
        visualEvidence: "Compare Oath of the Horatii to Coronation of Napoleon—composition, dress, viewer address.",
      },
    ],
    emotionalArc: "Virtue in marble—revolution demands heroes who look like law, then law becomes empire.",
    influences: [
      { name: "Archaeological Pompeii", relation: "Visual source" },
      { name: "Roman republican rhetoric", relation: "Political costume" },
      { name: "Romantic rebellion", relation: "Reaction to cold virtue" },
    ],
    eliteQuestions: [
      "Can revolutionary art ever escape propaganda?",
      "Why does Neoclassicism persist in architecture of power?",
      "Is Ingres the last Neoclassicist or the first modern?",
    ],
  },
  romanticism: {
    historicalAtmosphere: {
      narrative:
        "Walk alone on a cliff. Hear Wagner before he exists. The past is melancholy; the future is terrifying and holy. Nature is not backdrop—it is protagonist, judge, lover. Industrial smoke rises on the horizon; the soul refuses to be a diagram.",
      fears: [
        "Industrial alienation, urban squalor, loss of nature",
        "Revolution's failure and terror",
        "Meaninglessness after Enlightenment demystification",
      ],
      worships: [
        "Sublime nature, individual genius, national epic",
        "Medieval past, folk culture, emotional truth",
        "The artist as prophet and outsider",
      ],
      beauty:
        "Storm, ruin, mist, color as emotion—beauty that overwhelms and terrifies.",
      ordinaryLife:
        "Factory labor begins; Luddite resistance; rural displacement. Romantic art often ignores the factory in favor of cliff.",
      eliteLife:
        "Byron's celebrity; salon poets; Grand Tour extended to Alps and ruins.",
      politicalTensions:
        "Revolution, nationalism, abolition, colonial expansion—all argued in galleries.",
      technologicalDevelopments:
        "Steam engine, railroad, early photography—modernity accelerates; Romantics flee or confront.",
      urbanLife:
        "London, Paris grow filthy and magnificent; Gothic revival as spiritual nostalgia in stone.",
      classStructure:
        "Industrial bourgeoisie rises; working class visible in Gericault's Raft; art market expands.",
    },
    philosophicalContext: {
      narrative:
        "Kant's sublime names what reason cannot contain. Hegel makes spirit history's engine. Byron dies for Greece. Romanticism is philosophy felt in weather.",
      thinkers: [
        { name: "Immanuel Kant", idea: "Mathematical and dynamical sublime", impact: "Friedrich's fog and Turner's storms as aesthetic category" },
        { name: "Georg Wilhelm Friedrich Hegel", idea: "Spirit unfolds in history", impact: "History painting as world-spirit visible" },
        { name: "Jean-Jacques Rousseau", idea: "Authentic feeling vs. corrupt society", impact: "Nature as moral teacher; artist as authentic self" },
      ],
      intellectualShift:
        "From Neoclassical clarity and civic instruction to subjective experience, turbulent nature, color as emotion—the lone figure before infinity.",
    },
    comparisons: [
      {
        title: "Romanticism vs. Neoclassicism",
        comparison: "Storm and mist vs. straight line and toga.",
        worldviewDifference: "Feeling vs. virtue; subjective vs. civic diagram.",
      },
      {
        title: "Friedrich vs. Delacroix",
        comparison: "Silent solitude vs. public revolutionary fever.",
        worldviewDifference: "Inner sublime vs. collective history painting.",
      },
    ],
    culturalConnections: {
      narrative:
        "Romantic sublime powers tourism (Grand Tour Instagram), environmental imagery (National Geographic), and film scores. Gothic revival is Romanticism in architecture; dark academia is Romanticism in Pinterest.",
      connections: [
        { domain: "Music", description: "Beethoven to Wagner—Romantic scale in pop ballads" },
        { domain: "Literature", description: "Frankenstein, Wuthering Heights—Romantic DNA in genre fiction" },
        { domain: "Cinema", description: "Landscape as character—Malick, Herzog" },
        { domain: "Fashion", description: "Byronic collar, storm photography as editorial mood" },
      ],
      modernLegacy:
        "Every perfume ad with cliff and wind cites Friedrich. Climate grief reactivates sublime terror.",
    },
    seminar: {
      historiansDebate: [
        "Is the sublime real experience or cultural performance?",
        "Can Romantic nationalism be separated from later xenophobia?",
        "Why does Friedrich's silence feel louder than Delacroix's cannon?",
      ],
      multipleInterpretations: [
        { reading: "Romanticism as response to industrialization", scholar: "Social art history" },
        { reading: "Sublime as masculine encounter with nature", scholar: "Feminist critique" },
        { reading: "Turner's late work as proto-abstraction", scholar: "Formalism" },
      ],
      contemporaryReception:
        "Turner's late works shocked; Constable's hay wain won prizes; Delacroix defended color against Ingres.",
      criticalResponse: {
        loved: "Victorians worshipped Turner and Pre-Raphaelite medievalism.",
        hated: "Academy conservatives; later Modernists rejected narrative.",
      },
      modernReinterpretations: [
        "Romantic landscape and climate crisis sublime",
        "Colonial Romanticism—Orientalism as exotic projection",
        "Feminist recovery of Romantic women writers and artists",
      ],
      genderClassPoliticalReadings: [
        "Liberty Leading the People: bare-breasted allegory and male revolutionaries.",
        "Raft of the Medusa: class abandonment as scandal.",
        "Friedrich's wanderer: masculine solitude as universal?",
      ],
    },
    reading: [
      { title: "Critique of Judgment (Sublime)", author: "Kant", type: "primary", description: "Theoretical foundation of sublime." },
      { title: "Preface to Lyrical Ballads", author: "Wordsworth", type: "primary", description: "Poetry as emotion recollected." },
      { title: "The Romantic Revolution", author: "Tim Blanning", type: "essay", description: "Contextual synthesis." },
      { title: "Simon Schama's Power of Art: Turner", type: "documentary", description: "Late Turner as rupture." },
    ],
    essays: [
      {
        prompt: "Why does Romanticism emerge precisely when industrialization accelerates?",
        thesisExamples: [
          "Romanticism did not reject modernity—it aestheticized nostalgia for pre-industrial wholeness as industrialization made that wholeness impossible to live.",
          "The sublime names what the factory cannot contain: experience that exceeds rational measure, purchased by those who could afford cliffs over coal.",
        ],
        visualEvidence: "Compare Friedrich's Wanderer to contemporary industrial engravings; analyze scale, figure, atmosphere.",
      },
    ],
    emotionalArc: "Emotion and rebellion—the heart refuses the diagram as smoke rises from the factories.",
    influences: [
      { name: "Neoclassical restraint", relation: "What Romanticism rejects" },
      { name: "Medieval revival", relation: "Spiritual nostalgia" },
      { name: "Impressionist light", relation: "Nature revisited without storm" },
    ],
    eliteQuestions: [
      "Why does Romanticism emerge precisely when industrialization accelerates?",
      "Is the sublime a real experience of nature or a cultural performance?",
      "Can Romantic nationalism be separated from later xenophobia?",
    ],
  },
};
