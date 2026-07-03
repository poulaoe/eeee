// =============================================
// BANQUE FINALE COMPLÈTE — PATHO NEUROLOGIE V4
// Ch.1 → T.22 — 284 QCM + 12 QC
// Tous chapitres • Options rééquilibrées
// Bonne réponse en position variable (A/B/C/D)
// =============================================

window.PATHO_BANK = [
  // =============================================
  // BANQUE FINALE COMPLÈTE — PATHO NEUROLOGIE
  // Ch.1 → T.22 — 216 QCM + 12 QC
  // Options rééquilibrées, bonne réponse variable
  // =============================================

  // ===== CH.3 — COGNITIF & NEUROPSYCHOLOGIQUE =====
  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Laquelle de ces affirmations sur l'aphasie de BROCA est FAUSSE ?",
    opts: [
      "L'émission est non fluide et laborieuse",
      "La compréhension orale est généralement préservée",
      "La répétition est perturbée",
      "L'émission est fluide et paraphasique",
    ],
    a: 3,
    e: "Dans l'aphasie de Broca, l'émission est NON FLUIDE et laborieuse. L'émission fluide et paraphasique est caractéristique de Wernicke. Broca = zone motrice du langage, hémisphère gauche.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Laquelle de ces affirmations sur l'aphasie de WERNICKE est FAUSSE ?",
    opts: [
      "L'émission est fluide mais paraphasique",
      "La compréhension orale est préservée",
      "La répétition est perturbée",
      "Elle est dite aphasie sensitive primaire",
    ],
    a: 1,
    e: "Dans Wernicke, la COMPRÉHENSION est ALTÉRÉE. L'émission est fluide mais paraphasique. On l'appelle aphasie sensitive car la zone de Wernicke est sensorielle.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "L'agnosie se définit comme :",
    opts: [
      "L'incapacité à réaliser des gestes appris malgré l'intégrité motrice",
      "L'incapacité à identifier des objets malgré des fonctions sensitives intactes",
      "Un trouble du langage avec émission non fluide et laborieuse",
      "Une perturbation de l'attention pour les stimuli du côté controlatéral",
    ],
    a: 1,
    e: "Agnosie = incapacité à RECONNAÎTRE malgré des systèmes sensitifs intacts. Lésion des zones d'association sensorielles. À distinguer de l'apraxie et de l'aphasie.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Laquelle de ces affirmations sur l'apraxie est FAUSSE ?",
    opts: [
      "C'est une incapacité à réaliser des gestes appris malgré des fonctions motrices intactes",
      "Elle indique une lésion des zones d'association motrices ou de planification",
      "Elle est toujours bilatérale et symétrique quelle que soit la localisation",
      "On la distingue de la paralysie qui implique un déficit moteur",
    ],
    a: 2,
    e: "L'apraxie peut être unilatérale ou bilatérale selon la lésion. Une lésion hémisphérique gauche donne souvent une apraxie bilatérale car l'hémisphère gauche coordonne les deux côtés pour les gestes appris.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "vraie",
    q: "Laquelle de ces affirmations sur le maintien de la conscience est VRAIE ?",
    opts: [
      "Il dépend uniquement de l'intégrité du cortex pariétal gauche",
      "Il nécessite l'intégrité du SRAA pour le niveau de vigilance ET des deux hémisphères pour le contenu",
      "Il est assuré exclusivement par le lobe frontal gauche",
      "Il ne peut être évalué que par IRM fonctionnelle",
    ],
    a: 1,
    e: "La conscience nécessite 2 composantes : le NIVEAU DE VIGILANCE (SRAA, tronc cérébral) et le CONTENU (deux hémisphères). Une lésion du tronc peut abolir la vigilance même avec des hémisphères intacts.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Concernant la négligence spatiale unilatérale, laquelle est FAUSSE ?",
    opts: [
      "Elle survient généralement lors d'une lésion de l'hémisphère non dominant",
      "Elle se traduit par un déficit d'attention pour les stimuli du côté controlatéral",
      "L'anosognosie est une variante où le patient ne reconnaît pas son propre déficit",
      "Elle survient uniquement lors de lésions frontales gauches",
    ],
    a: 3,
    e: "La négligence spatiale survient lors de lésions de l'HÉMISPHÈRE NON DOMINANT, généralement droit. Le patient ignore toute réalité du côté controlatéral gauche.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "L'anosognosie se définit comme :",
    opts: [
      "L'incapacité à reconnaître les objets malgré une vision intacte",
      "Le fait que le patient ne reconnaît pas son propre déficit neurologique",
      "L'incapacité à nommer les objets avec les autres composantes préservées",
      "Une extinction visuelle bilatérale lors de stimulations simultanées",
    ],
    a: 1,
    e: "Anosognosie = le patient ne reconnaît pas son propre déficit neurologique. Variante de la négligence. Lésion de l'hémisphère non dominant. À distinguer de l'asomatognosie où le patient ne reconnaît pas le côté opposé de son corps.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "vraie",
    q: "Concernant l'aphasie nominale, laquelle est VRAIE ?",
    opts: [
      "Elle est caractérisée par une émission non fluide et une compréhension altérée",
      "Elle se manifeste par une perte isolée de la capacité à nommer les objets",
      "Elle touche la répétition de manière sélective avec compréhension préservée",
      "Elle est due à une lésion du faisceau arqué",
    ],
    a: 1,
    e: "Aphasie NOMINALE = perte isolée de la capacité à NOMMER les objets. Toutes les autres composantes (émission, compréhension, répétition) restent intactes. C'est la forme d'aphasie la plus légère.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Dans le syndrome frontal, lequel de ces signes est FAUX ?",
    opts: [
      "Troubles du comportement et de la personnalité",
      "Réflexes primitifs de succion et de préhension",
      "Incontinence sphinctérienne",
      "Hyperkinésie et accélération du temps de réaction",
    ],
    a: 3,
    e: "Le syndrome frontal se caractérise par une HYPOKINÉSIE, aboulie et apragmatisme. Les signes classiques sont troubles du comportement, réflexes primitifs, incontinence, déficit attentionnel.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "L'aphasie globale se caractérise par :",
    opts: [
      "Une perte sélective de la répétition avec émission préservée",
      "Une perte totale de l'expression ET de la compréhension du langage",
      "Une émission fluide paraphasique avec compréhension altérée",
      "Une perte isolée de la capacité à nommer les objets",
    ],
    a: 1,
    e: "Aphasie GLOBALE = perte de l'EXPRESSION ET de la COMPRÉHENSION du langage. C'est la forme la plus sévère. À distinguer de Broca (expression seule) et de Wernicke (compréhension surtout).",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Dans l'aphasie de conduction, laquelle est FAUSSE ?",
    opts: [
      "L'émission est fluide et paraphasique",
      "La compréhension orale est préservée",
      "La répétition est impossible",
      "L'émission est non fluide avec agrammatisme",
    ],
    a: 3,
    e: "L'aphasie de CONDUCTION a une émission FLUIDE, une compréhension PRÉSERVÉE et une répétition IMPOSSIBLE. L'émission non fluide avec agrammatisme est caractéristique de l'aphasie de BROCA.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "L'apraxie constructive est principalement associée à des lésions de :",
    opts: [
      "L'hémisphère gauche dans l'aire de Broca",
      "Les régions occipito-pariétales droites",
      "Le cervelet bilatéralement",
      "Le tronc cérébral au niveau du mésencéphale",
    ],
    a: 1,
    e: "L'apraxie constructive a une forte composante visuospatiale. Elle est liée aux lésions occipitales et pariétales postérieures, prédominant dans l'hémisphère DROIT.",
  },

  // ===== CH.4 — TONUS & MOUVEMENT =====
  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "fausse",
    q: "Concernant le PREMIER motoneurone, laquelle est FAUSSE ?",
    opts: [
      "Il provoque une paralysie spasmodique",
      "Le signe de Babinski est positif",
      "Les réflexes myotatiques profonds sont exaltés",
      "Il entraîne fasciculations et amyotrophie marquée",
    ],
    a: 3,
    e: "Fasciculations et amyotrophie MARQUÉE = syndrome du 2e MN. Le 1er MN donne une amyotrophie légère par désuétude, sans fasciculations. 1er MN = 'tout est trop' ; 2e MN = 'tout est absent'.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "vraie",
    q: "Laquelle de ces affirmations sur la spasticité est VRAIE ?",
    opts: [
      "Elle est due à une lésion du 2e MN et donne le signe de la roue dentée",
      "Elle est une hypertonie pyramidale avec signe de la lame de canif",
      "Elle touche principalement les muscles fléchisseurs des membres inférieurs",
      "Elle est associée à une aréflexie et une paralysie flasque",
    ],
    a: 1,
    e: "Spasticité = hypertonie PYRAMIDALE (1er MN), signe de la lame de canif, vitesse-dépendante. Plus intense dans les extenseurs au MI et les fléchisseurs au MS. La roue dentée = extrapyramidal.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "La paraplégie se définit comme :",
    opts: [
      "La paralysie d'un seul membre par atteinte d'un nerf périphérique",
      "La paralysie d'un hémicorps par syndrome pyramidal",
      "La paralysie des deux membres inférieurs par syndrome médullaire thoraco-lombaire",
      "La paralysie des quatre membres par syndrome médullaire supra-cervical",
    ],
    a: 2,
    e: "Paraplégie = 2 membres inférieurs = lésion médullaire THORACO-LOMBAIRE. Tétraplégie = 4 membres = lésion SUPRA-CERVICALE. Hémiplégie = hémicorps = syndrome pyramidal central.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "fausse",
    q: "Concernant la syncynie dans le syndrome pyramidal, laquelle est FAUSSE ?",
    opts: [
      "C'est une contraction involontaire lors d'un mouvement volontaire d'un autre groupe",
      "Elle s'observe chez les patients hémiplégiques ou hémiparétiques",
      "Elle témoigne d'une lésion du faisceau pyramidal",
      "Elle est un signe du 2e motoneurone inférieur",
    ],
    a: 3,
    e: "La syncynie est un signe du PREMIER motoneurone (syndrome pyramidal), observée chez les hémiplégiques. Le clonus aussi est un signe du 1er MN. Les fasciculations = 2e MN.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "Le clonus se définit comme :",
    opts: [
      "Une contraction musculaire volontaire inhibée par une douleur aiguë",
      "Une série de contractions rapides et réflexes après étirement soudain, signe d'une lésion pyramidale",
      "Une faiblesse musculaire focale due à une atteinte du 2e motoneurone",
      "Une hyperextension involontaire du genou lors de la marche",
    ],
    a: 1,
    e: "Clonus = série de contractions rapides et réflexes après étirement SOUDAIN. Témoigne d'une lésion du FAISCEAU PYRAMIDAL (1er MN). Signe du syndrome pyramidal, comme Babinski.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "fausse",
    q: "La SLA (sclérose latérale amyotrophique) est une pathologie du :",
    opts: [
      "2e motoneurone exclusivement avec paralysie flasque",
      "1er motoneurone exclusivement avec spasticité",
      "1er et 2e motoneurone simultanément",
      "Système cérébelleux uniquement",
    ],
    a: 2,
    e: "La SLA atteint le 1er ET LE 2e MOTONEURONE simultanément. Elle combine signes centraux et périphériques. La SLP = 1er MN seul ; la poliomyélite = 2e MN seul.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "vraie",
    q: "L'athétose est classée parmi les troubles :",
    opts: [
      "Hypokinétiques du système extrapyramidal comme Parkinson",
      "Hyperkinétiques avec mouvements lents et sinueux des extrémités distales",
      "Pyramidaux avec spasticité et hyperréflexie",
      "Cérébelleux avec dysmétrie et ataxie",
    ],
    a: 1,
    e: "ATHÉTOSE = trouble HYPERKINÉTIQUE extrapyramidal : mouvements lents et sinueux des extrémités distales. Les troubles hyperkinétiques incluent : tremblements, dystonie, chorée, ballisme, myoclonies, athétose.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "La différence clinique entre spasticité et rigidité extrapyramidale est :",
    opts: [
      "La spasticité est indépendante de la vitesse du mouvement passif",
      "La spasticité est vitesse-dépendante, la rigidité est constante quelle que soit la vitesse",
      "Les deux sont identiques et nécessitent le même traitement",
      "La rigidité prédomine exclusivement dans les extenseurs des membres inférieurs",
    ],
    a: 1,
    e: "SPASTICITÉ (pyramidale) = VITESSE-DÉPENDANTE, signe de la lame de canif. RIGIDITÉ (extrapyramidale) = CONSTANTE quelle que soit la vitesse, signe de la roue dentée ou tuyau de plomb. Distinction clinique fondamentale.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "Le syndrome de Brown-Séquard (hémisection médullaire) se caractérise par :",
    opts: [
      "Une perte motrice et sensitive complète bilatérale sous le niveau lésé",
      "Une perte motrice et proprioceptive ipsilatérale avec perte douleur/température controlatérale",
      "Une perte sélective de la proprioception des deux membres inférieurs",
      "Une paralysie flasque bilatérale avec aréflexie",
    ],
    a: 1,
    e: "Brown-Séquard : IPSILATÉRAL = perte motrice + perte proprioception/vibrations. CONTROLATÉRAL = perte douleur/température. Le faisceau spinothalamique croise, les cordons postérieurs ne croisent pas.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "vraie",
    q: "Concernant les aspects positifs de la spasticité en clinique, lequel est VRAI ?",
    opts: [
      "Elle améliore toujours la coordination des mouvements fins",
      "Elle peut aider à la stabilité debout/assise et prévenir l'atrophie musculaire",
      "Elle supprime définitivement la douleur neuropathique",
      "Elle remplace totalement la force musculaire perdue",
    ],
    a: 1,
    e: "Aspects POSITIFS de la spasticité : stabilité debout/assise, prévention atrophie musculaire, amélioration retour veineux, aide à tousser. Aspects négatifs : réduit mobilité, limite AVD, contractures, douleur, escarres.",
  },

  // ===== CH.5 — DYSKINÉSIES =====
  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "Dans le système extrapyramidal, quel neurotransmetteur INHIBE le noyau strié ?",
    opts: ["Acétylcholine", "GABA", "Dopamine", "Glutamate"],
    a: 2,
    e: "Dopamine = INHIBE le noyau strié. Acétylcholine = ACTIVE l'intensification des mouvements corticaux. Déséquilibre DA/ACh → troubles extrapyramidaux. Dans Parkinson : ↓ DA → hyperactivité ACh relative.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "fausse",
    q: "Laquelle de ces affirmations sur la maladie de Huntington est FAUSSE ?",
    opts: [
      "C'est une maladie neurodégénérative à hérédité autosomique dominante",
      "Elle se manifeste typiquement entre 35 et 44 ans",
      "Elle entraîne des mouvements involontaires de type chorée",
      "Elle est plus fréquente chez les personnes d'ascendance asiatique",
    ],
    a: 3,
    e: "Huntington est plus fréquente chez les personnes d'ascendance EUROPÉENNE OCCIDENTALE. Hérédité autosomique dominante avec phénomènes d'anticipation. Première maladie génétique des troubles hyperkinétiques.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "vraie",
    q: "Laquelle de ces affirmations sur la chorée est VRAIE ?",
    opts: [
      "Elle est due à un excès d'inhibition du noyau strié par la dopamine",
      "Elle est un trouble hypokinétique du système extrapyramidal",
      "C'est un trouble hyperkinétique dû à une inhibition moindre de l'ACh ou un excès de DA",
      "Elle se manifeste exclusivement par des mouvements rythmiques des extrémités",
    ],
    a: 2,
    e: "Chorée = trouble HYPERKINÉTIQUE : mouvements anormaux rapides, involontaires, irréguliers. Dû à inhibition moindre ACh du strié ou excès DA. Peut toucher n'importe quel segment.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "Les dyskinésies tardives sont caractérisées par :",
    opts: [
      "Des épisodes brefs de mouvements chorée-dystoniques paroxystiques",
      "Des mouvements répétitifs stéréotypés liés à l'utilisation prolongée de neuroleptiques",
      "Une rigidité extrapyramidale progressive dans les deux hémicorps",
      "Un tremblement au repos disparaissant lors du mouvement",
    ],
    a: 1,
    e: "Dyskinésies tardives = mouvements répétitifs stéréotypés liés à l'utilisation prolongée de NEUROLEPTIQUES. Exemples : mâcher, tirer la langue, cligner des yeux, mouvements rapides des extrémités.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "fausse",
    q: "Concernant la dystonie, laquelle est FAUSSE ?",
    opts: [
      "Elle se manifeste par des contractions musculaires involontaires avec des postures inhabituelles",
      "Elle peut entraîner des extensions forcées ou des torsions autour d'une articulation",
      "C'est un trouble hyperkinétique du système extrapyramidal",
      "Elle entraîne un relâchement musculaire complet avec hypotonie sévère",
    ],
    a: 3,
    e: "La dystonie produit des contractions INVOLONTAIRES avec postures très inhabituelles. C'est un trouble hyperkinétique. Un relâchement musculaire complet avec hypotonie = hypotonie, pas dystonie.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "Le ballisme se caractérise par :",
    opts: [
      "Des mouvements fins, rythmiques et de faible amplitude au repos",
      "Des mouvements brusques, amples et involontaires semblables à des jets de membres",
      "Des contractions musculaires soutenues maintenant des postures anormales",
      "Des secousses musculaires brèves, soudaines et non rythmiques",
    ],
    a: 1,
    e: "Ballisme = mouvements brusques, amples, involontaires ressemblant à des jets violents des membres. L'hémiballisme est souvent causé par une lésion du noyau subthalamique controlatéral.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "vraie",
    q: "La myoclonie se distingue du tremblement car :",
    opts: [
      "La myoclonie est une oscillation régulière et rythmique continue",
      "La myoclonie est une contraction brusque, brève et involontaire non rythmique",
      "La myoclonie est toujours pathologique contrairement au tremblement",
      "La myoclonie prédomine au repos et disparaît au mouvement",
    ],
    a: 1,
    e: "Myoclonie = contraction brusque, brève et involontaire. Peut être physiologique comme les sursauts à l'endormissement. Tremblement = oscillation rythmique continue. L'irrégularité et la brièveté distinguent la myoclonie du tremblement.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "fausse",
    q: "Concernant le tremblement essentiel, laquelle est FAUSSE ?",
    opts: [
      "C'est le tremblement le plus fréquent dans la population générale",
      "Il est postural et cinétique, aggravé lors des tâches manuelles précises",
      "Il disparaît au repos comme le tremblement parkinsonien",
      "Il touche fréquemment les mains, parfois la tête ou la voix",
    ],
    a: 2,
    e: "Tremblement essentiel = POSTURAL/CINÉTIQUE, aggravé lors des tâches. Il est PRÉSENT au repos aussi, contrairement au tremblement parkinsonien qui DISPARAÎT au repos. C'est le plus fréquent dans la population générale.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "La maladie de Huntington est transmise de façon :",
    opts: [
      "Autosomique récessive avec pénétrance variable",
      "Autosomique dominante avec phénomènes d'anticipation",
      "Récessive liée au chromosome X",
      "Mitochondriale par la mère uniquement",
    ],
    a: 1,
    e: "Huntington = hérédité AUTOSOMIQUE DOMINANTE avec phénomènes d'ANTICIPATION, liée à l'expansion des répétitions CAG. Début typique entre 35 et 44 ans. Plus fréquente chez les personnes d'ascendance européenne occidentale.",
  },

  // ===== CH.6 — MALADIE DE PARKINSON =====
  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "fausse",
    q: "Laquelle de ces affirmations sur la maladie de Parkinson est FAUSSE ?",
    opts: [
      "C'est la 2e maladie neurodégénérative la plus fréquente après Alzheimer",
      "Le tremblement au repos disparaît pendant le mouvement et le sommeil",
      "Elle est plus fréquente chez les femmes que les hommes",
      "Elle débute typiquement entre 50 et 60 ans",
    ],
    a: 2,
    e: "Parkinson est plus fréquente chez les HOMMES. Elle résulte d'une mort des cellules dopaminergiques de la substance noire avec dépôts d'alpha-synucléine (corps de Lewy). Cause primaire inconnue.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "direct",
    q: "Le tremblement parkinsonien se distingue du tremblement cérébelleux car :",
    opts: [
      "Le tremblement parkinsonien est d'intention, aggravé lors des mouvements fins",
      "Le tremblement parkinsonien est au repos et disparaît au mouvement et au sommeil",
      "Les deux sont identiques en fréquence et en topographie initiale",
      "Le tremblement parkinsonien est toujours bilatéral et symétrique dès le début",
    ],
    a: 1,
    e: "Tremblement parkinsonien = AU REPOS, disparaît au mouvement et au sommeil, asymétrique au début, distal. Tremblement cérébelleux = D'INTENTION, aggravé lors du mouvement précis.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "vraie",
    q: "Parmi les symptômes non moteurs de Parkinson, lequel est VRAI ?",
    opts: [
      "Hyperolfaction et hypersensibilité aux odeurs",
      "Hypertension artérielle orthostatique permanente",
      "Anosmie, constipation, troubles du sommeil et dépression",
      "Hyperactivité intestinale et diarrhée chronique",
    ],
    a: 2,
    e: "Symptômes non moteurs de Parkinson : ANOSMIE (perte de l'odorat, souvent précoce), constipation (hypomotilité intestinale), HYPOTENSION orthostatique, troubles du sommeil, dépression, troubles cognitifs tardifs.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "vraie",
    q: "L'hypomimie dans la maladie de Parkinson correspond à :",
    opts: [
      "Une paralysie faciale périphérique avec asymétrie du visage",
      "Un visage inexpressif dit masque de poker avec absence de clignement des yeux",
      "Un spasme hémifacial involontaire unilatéral",
      "Une rigidité des muscles masticateurs empêchant l'ouverture de la bouche",
    ],
    a: 1,
    e: "Hypomimie = réduction des mouvements involontaires du visage. Le visage est inexpressif comme un masque de poker, sans clignement des yeux. C'est une manifestation de la bradykinésie de Parkinson.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "fausse",
    q: "Parmi les symptômes non moteurs de Parkinson, lequel est FAUX ?",
    opts: [
      "L'anosmie est souvent un symptôme précoce",
      "L'hypotension orthostatique fait partie de la dysautonomie",
      "La constipation est fréquente",
      "L'hyperkinésie et l'hyperréflexie sont des symptômes classiques",
    ],
    a: 3,
    e: "Hyperkinésie et hyperréflexie sont des signes du 1er motoneurone (syndrome pyramidal), pas de Parkinson. Les symptômes non moteurs de Parkinson incluent anosmie, constipation, hypotension orthostatique, troubles du sommeil et dépression.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "vraie",
    q: "L'anosmie dans la maladie de Parkinson est importante car :",
    opts: [
      "Elle est toujours bilatérale et soudaine, permettant un diagnostic précoce aisé",
      "Elle peut précéder les symptômes moteurs de plusieurs années",
      "Elle n'apparaît qu'aux stades avancés et sévères de la maladie",
      "Elle est causée par la rigidité des muscles olfactifs",
    ],
    a: 1,
    e: "L'ANOSMIE est un symptôme PRÉ-MOTEUR de Parkinson, pouvant précéder les symptômes moteurs de plusieurs années (stades 1-2 de Braak). C'est un signe précoce important pour le diagnostic prémoteur.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "fausse",
    q: "Concernant les parkinsonismes atypiques, laquelle est FAUSSE ?",
    opts: [
      "La paralysie supranucléaire progressive est un parkinsonisme atypique",
      "Les parkinsonismes atypiques répondent généralement mal au traitement dopaminergique",
      "L'atrophie multisystématisée est un autre parkinsonisme atypique",
      "Tous les syndromes parkinsoniens répondent parfaitement et durablement à la dopamine",
    ],
    a: 3,
    e: "Les parkinsonismes ATYPIQUES répondent MAL à la dopamine. C'est un critère diagnostique important : une bonne réponse oriente vers la maladie de Parkinson idiopathique. Ils ont un pronostic plus sévère.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "direct",
    q: "La dysautonomie parkinsonienne peut inclure :",
    opts: [
      "Hypertension artérielle permanente et tachycardie de repos",
      "Hypotension orthostatique et hypomotilité intestinale",
      "Hypotension orthostatique et hyperactivité intestinale avec diarrhée",
      "Bradycardie permanente et hyperhydrose isolée",
    ],
    a: 1,
    e: "Dysautonomie parkinsonienne : hypotension orthostatique (pas hypertension), constipation (hypomotilité intestinale), sialorrhée, dysfonction sexuelle et troubles vésicaux. Ces symptômes non moteurs précèdent parfois les symptômes moteurs.",
  },

  // ===== CH.7 — LÉSION MÉDULLAIRE =====
  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "fausse",
    q: "Concernant le syndrome centromédullaire, laquelle est FAUSSE ?",
    opts: [
      "C'est la lésion médullaire incomplète la plus fréquente",
      "Il est classiquement provoqué par une hyperextension cervicale",
      "Il affecte davantage les membres supérieurs que les membres inférieurs",
      "Il entraîne une perte complète de toutes les fonctions sous le niveau lésé",
    ],
    a: 3,
    e: "Le syndrome centromédullaire est INCOMPLET, avec meilleur pronostic des syndromes médullaires. La préservation sacrée est souvent conservée et une récupération est possible, surtout chez le jeune.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "vraie",
    q: "Dans le syndrome de Brown-Séquard, la perte de sensibilité à la douleur et à la température est :",
    opts: [
      "Ipsilatérale à la lésion car le faisceau spinothalamique ne croise pas",
      "Controlatérale à la lésion car le faisceau spinothalamique croise dans la moelle",
      "Bilatérale et symétrique car les deux cordons postérieurs sont atteints",
      "Absente car la sensibilité thermoalgésique est préservée dans toutes les hémisections",
    ],
    a: 1,
    e: "Brown-Séquard : le faisceau spinothalamique croise 2-3 étages au-dessus → perte douleur/température CONTROLATÉRALE. Les cordons postérieurs ne croisent pas → perte proprioception/vibrations IPSILATÉRALE.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "fausse",
    q: "Concernant le syndrome médullaire POSTÉRIEUR, laquelle est FAUSSE ?",
    opts: [
      "Il résulte d'une atteinte des cordons postérieurs",
      "Il entraîne une perte de la proprioception et des vibrations",
      "La motricité et la sensibilité à la douleur sont préservées",
      "Il entraîne une perte motrice complète et une analgésie",
    ],
    a: 3,
    e: "Syndrome médullaire POSTÉRIEUR = atteinte des cordons postérieurs uniquement. La MOTRICITÉ et la sensibilité THERMOALGÉSIQUE sont PRÉSERVÉES. Perte motrice et analgésie = syndrome ANTÉRIEUR.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "direct",
    q: "La préservation sacrée dans une lésion médullaire incomplète signifie :",
    opts: [
      "La motricité des membres supérieurs est préservée",
      "La sensibilité thermo-algésique et/ou la motricité des segments sacrés sont conservées",
      "Les fonctions sphinctériennes sont entièrement préservées sans séquelles",
      "La lésion est localisée uniquement au niveau sacré",
    ],
    a: 1,
    e: "Préservation SACRÉE = conservation de la sensibilité thermo-algésique et/ou motricité des segments sacrés (périanal, périnée) malgré la lésion. C'est un critère d'incomplétude selon la classification ASIA.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "vraie",
    q: "Le syndrome de la queue de cheval se distingue du syndrome du cône médullaire car :",
    opts: [
      "Il donne une paraplégie spastique avec hyperréflexie car c'est une lésion centrale",
      "Il donne une paralysie flasque avec aréflexie car il atteint les racines périphériques",
      "Il est toujours complet sans possibilité de récupération",
      "Il préserve systématiquement les fonctions sphinctériennes",
    ],
    a: 1,
    e: "Queue de cheval = atteinte des RACINES PÉRIPHÉRIQUES → paralysie FLASQUE + ARÉFLEXIE + troubles sensitifs en selle + troubles sphinctériens. Meilleur potentiel de récupération car les racines périphériques se régénèrent.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "direct",
    q: "Le syndrome médullaire ANTÉRIEUR préserve sélectivement :",
    opts: [
      "La motricité et la sensibilité à la douleur sous-lésionnelle",
      "La proprioception, les vibrations et le toucher léger par les cordons postérieurs",
      "Toutes les fonctions motrices et sensitives uniformément",
      "Uniquement les fonctions sphinctériennes sacrées",
    ],
    a: 1,
    e: "Syndrome médullaire ANTÉRIEUR = perte motrice + perte douleur/température. Les CORDONS POSTÉRIEURS sont préservés → proprioception, vibration, toucher léger intacts. C'est le type d'infarctus médullaire le plus courant.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "fausse",
    q: "Concernant l'étiologie de la lésion médullaire, laquelle est FAUSSE ?",
    opts: [
      "La hernie discale peut comprimer la moelle épinière",
      "La sclérose en plaques peut causer une lésion médullaire",
      "La carence en vitamine B12 peut entraîner une dégénérescence médullaire",
      "Toutes les lésions médullaires sont d'origine traumatique",
    ],
    a: 3,
    e: "Les lésions médullaires peuvent être extrinsèques (hernie discale, tumeur, abcès) ou intrinsèques (SEP, infarctus, myélite, carence B12). Les causes traumatiques ne sont qu'une partie des étiologies.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "fausse",
    q: "Le choc spinal survenant immédiatement après une lésion médullaire se caractérise par :",
    opts: [
      "Une flaccidité et aréflexie transitoire même dans les lésions complètes",
      "Une durée variable de quelques jours à semaines",
      "Une spasticité et hyperréflexie immédiate dès les premières minutes",
      "Sa durée ne préjuge pas du déficit définitif",
    ],
    a: 2,
    e: "Choc spinal = FLACCIDITÉ + ARÉFLEXIE TRANSITOIRE (pas de spasticité immédiate). Dure de quelques jours à semaines. Après le choc → apparition progressive de la spasticité. Ne pas conclure trop tôt sur le pronostic.",
  },

  // ===== T.8 — EXPLORATION NEUROLOGIQUE =====
  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "fausse",
    q: "Concernant les nerfs crâniens, laquelle est FAUSSE ?",
    opts: [
      "NC VII (facial) : muscles mimiques et stapédien",
      "NC VIII (acoustique) : audition et équilibre",
      "NC V (trijumeau) : sensibilité face et motricité masticatrice",
      "NC XI (accessoire spinal) : mouvements oculaires latéraux",
    ],
    a: 3,
    e: "NC XI (accessoire spinal) = muscles trapèze et sterno-cléido-mastoïdien. Les mouvements oculaires LATÉRAUX = NC VI (abducens). Confusion fréquente NC VI/XI à l'examen.",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "direct",
    q: "L'ordre d'exploration des fonctions corticales supérieures commence par :",
    opts: [
      "Langage, puis mémoire, puis praxies",
      "Conscience, attention, comportement, orientation",
      "Réflexes myotatiques, puis réflexes cutanés, puis coordination",
      "Gnosie, praxies, fonctions frontales",
    ],
    a: 1,
    e: "Ordre : 1-Conscience, 2-Attention, 3-Comportement, 4-Orientation ×3, 5-Mémoire, 6-Langage, 7-Praxies, 8-Gnosie, 9-Tests frontaux. On explore du plus global au plus spécifique.",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "fausse",
    q: "Concernant le réflexe cornéen (arc V-VII), laquelle est FAUSSE ?",
    opts: [
      "Il est provoqué par la stimulation de la cornée",
      "Il provoque un clignement bilatéral des paupières",
      "La réponse est uniquement ipsilatérale côté stimulé",
      "Il sert à évaluer l'intégrité des NC V et VII",
    ],
    a: 2,
    e: "Le réflexe cornéen provoque un clignement BILATÉRAL (réponse directe + consensuelle = œil opposé). C'est son caractère bilatéral qui permet de tester séparément la voie afférente (V) et efférente (VII).",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "vraie",
    q: "Le nerf crânien XI (accessoire spinal) est un nerf moteur pur innervant :",
    opts: [
      "Les muscles oculomoteurs",
      "Le sterno-cléido-mastoïdien et la moitié supérieure du trapèze",
      "Les muscles de la mimique faciale et le muscle stapédien",
      "Les muscles de la déglutition et le voile du palais",
    ],
    a: 1,
    e: "NC XI (accessoire spinal) = nerf moteur pur innervant le STERNO-CLÉIDO-MASTOÏDIEN et la ½ supérieure du TRAPÈZE. Évaluation : résistance à l'élévation des épaules et à la rotation céphalique.",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "direct",
    q: "Les tests doigt-nez et talon-genou évaluent :",
    opts: [
      "La force musculaire des membres",
      "La coordination et la dysmétrie cérébelleuse",
      "La sensibilité tactile superficielle",
      "Les réflexes myotatiques profonds",
    ],
    a: 1,
    e: "Doigt-nez (MS) et talon-genou (MI) = évaluation de la COORDINATION et DYSMÉTRIE. Positifs = ataxie cérébelleuse. À différencier du Romberg (proprioception) et des réflexes (MN).",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "vraie",
    q: "La paralysie faciale CENTRALE (AVC) se distingue de la périphérique (Bell) car :",
    opts: [
      "La paralysie centrale touche tout le visage y compris le front du même côté",
      "La paralysie centrale épargne le front, la périphérique touche tout le visage homolatéral",
      "Les deux ont la même présentation clinique et le même traitement",
      "La paralysie centrale est toujours bilatérale",
    ],
    a: 1,
    e: "Paralysie faciale CENTRALE (AVC) = épargne le front (représentation bilatérale corticale). Paralysie PÉRIPHÉRIQUE (Bell) = tout le visage homolatéral atteint incluant le front (lésion du NC VII lui-même). Distinction fondamentale en urgence.",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "fausse",
    q: "Concernant les réflexes ostéo-tendineux (ROT), laquelle est FAUSSE ?",
    opts: [
      "Les ROT sont exaltés en cas de lésion du 1er motoneurone",
      "Les ROT sont abolis en cas de lésion du 2e motoneurone",
      "Les ROT sont évalués avec un marteau réflexe en tenant le membre détendu",
      "Les ROT abolis signent toujours une atteinte du 1er motoneurone",
    ],
    a: 3,
    e: "ROT ABOLIS = atteinte du 2e MN (périphérique) ou de l'arc réflexe lui-même. ROT EXALTÉS = atteinte du 1er MN (central). Les ROT abolis signent le 2e MN, PAS le 1er MN. Confusion classique et piège fréquent.",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "vraie",
    q: "Le test de Romberg est positif quand :",
    opts: [
      "Le patient perd l'équilibre yeux ouverts, indépendamment de la fermeture des yeux",
      "Le patient perd l'équilibre yeux fermés mais pas yeux ouverts",
      "Le patient ressent des vertiges sans déséquilibre réel",
      "Le patient présente une ataxie identique yeux ouverts et fermés",
    ],
    a: 1,
    e: "Romberg POSITIF = perte d'équilibre yeux FERMÉS mais PAS yeux ouverts. Le patient compense sa déficience proprioceptive par la vision. Perte d'équilibre yeux OUVERTS = atteinte CÉRÉBELLEUSE (non améliorée par les yeux).",
  },

  // ===== CH.9 — TROUBLES SENSORIELS & SNP =====
  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "direct",
    q: "Les cordons postérieurs de la moelle épinière transmettent :",
    opts: [
      "La douleur et la température via fibres C non myélinisées",
      "La proprioception et les vibrations via fibres A myélinisées",
      "Le toucher superficiel uniquement via fibres B",
      "La sensibilité thermique croisée contralatérale",
    ],
    a: 1,
    e: "Cordons postérieurs = proprioception et vibrations via fibres A MYÉLINISÉES. La douleur et la température = faisceau spinothalamique antéro-latéral, croisé. Tester proprioception = yeux fermés, distal → proximal.",
  },

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "fausse",
    q: "Lors de l'exploration de la batistésie (proprioception), laquelle est FAUSSE ?",
    opts: [
      "On montre d'abord comment procéder avec les yeux ouverts",
      "On répète ensuite les yeux fermés dans un ordre aléatoire",
      "L'exploration se fait de distal vers proximal",
      "On doit appliquer une forte pression tactile pour que le patient ressente le mouvement",
    ],
    a: 3,
    e: "L'exploration de la batistésie doit ÉVITER d'apporter une sensation tactile supplémentaire. On mobilise l'articulation en tenant les bords latéraux pour ne pas induire de sensation tactile parasite.",
  },

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "fausse",
    q: "Concernant l'exploration de la palesthésie (vibrations), laquelle est FAUSSE ?",
    opts: [
      "On utilise un diapason appliqué sur les reliefs osseux",
      "On teste de distal vers proximal",
      "Les vibrations empruntent les cordons postérieurs de la moelle",
      "Les vibrations sont véhiculées par des fibres C non myélinisées",
    ],
    a: 3,
    e: "Les VIBRATIONS sont véhiculées par des fibres de TYPE A MYÉLINISÉES via les CORDONS POSTÉRIEURS. Les fibres C non myélinisées véhiculent la DOULEUR et la TEMPÉRATURE via le faisceau spinothalamique. Confusion classique et piège fréquent.",
  },

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "direct",
    q: "Dans les neuropathies périphériques, les dysesthésies apparaissent initialement :",
    opts: [
      "Au niveau proximal des membres de manière asymétrique",
      "Au niveau distal des membres de manière symétrique en gant ou chaussette",
      "Uniquement du côté droit par prédilection anatomique",
      "Dans les zones rachidiennes avant les extrémités",
    ],
    a: 1,
    e: "Neuropathies périphériques : dysesthésies distales et symétriques au début, s'étendant de façon centripète. Distribution en gant ou chaussette. L'atteinte proprioceptive entraîne une ataxie sensorielle.",
  },

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "vraie",
    q: "L'ataxie sensorielle dans les neuropathies périphériques est causée par :",
    opts: [
      "Une atteinte cérébelleuse directe",
      "L'atteinte de la composante proprioceptive, aggravée par la fermeture des yeux",
      "Un déficit visuel associé à la neuropathie",
      "Une atteinte des muscles paravertébraux",
    ],
    a: 1,
    e: "Ataxie SENSORIELLE = instabilité de marche due à l'atteinte PROPRIOCEPTIVE. Aggravée par la fermeture des yeux (Romberg positif). Plus prononcée que le déficit moteur pur. À distinguer de l'ataxie cérébelleuse.",
  },

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "direct",
    q: "Le syndrome de Horner se manifeste par la triade :",
    opts: [
      "Ptôsis, hyperhydrose et mydriase unilatéraux",
      "Ptôsis, myosis et énophtalmie unilatéraux par atteinte du sympathique cervical",
      "Diplopie, nystagmus et ataxie par atteinte du tronc cérébral",
      "Ptôsis bilatéral et ophtalmoplégie par atteinte du NC III",
    ],
    a: 1,
    e: "Syndrome de HORNER = ptôsis + myosis + énophtalmie unilatéraux. Dû à une interruption du système sympathique cervical. Causes : tumeur de Pancoast, dissection carotidienne, lésion médullaire cervicale.",
  },

  // ===== CH.10 — PATIENT ONCOLOGIQUE =====
  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "fausse",
    q: "Laquelle de ces distinctions est FAUSSE ?",
    opts: [
      "Une tumeur peut être bénigne ou maligne",
      "Le cancer est une croissance infiltrante de certaines tumeurs malignes",
      "La néoplasie désigne une altération de la prolifération, différenciation et survie cellulaires",
      "Toute tumeur est nécessairement maligne",
    ],
    a: 3,
    e: "Tumeur = phénomène macroscopique d'augmentation de taille, sans préjuger de sa nature. Cancer = croissance infiltrante maligne. Néoplasie = terme le plus précis couvrant prolifération, différenciation et survie altérées.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "direct",
    q: "Le syndrome paranéoplasique se définit comme :",
    opts: [
      "L'ensemble des métastases dans les organes à distance",
      "Des manifestations dans des organes distants sans rapport avec des métastases",
      "La récidive tumorale après traitement chirurgical complet",
      "La toxicité systémique des traitements de chimiothérapie",
    ],
    a: 1,
    e: "Syndrome paranéoplasique = manifestations à distance de la tumeur SANS relation avec des métastases (mécanisme immuno-médié ou sécrétoire). Types : neuromusculaires, endocriniens, hématologiques.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "fausse",
    q: "Concernant le syndrome de Lambert-Eaton, laquelle est FAUSSE ?",
    opts: [
      "C'est un syndrome paranéoplasique neuromusculaire",
      "Il est dû à des anticorps contre les canaux calciques présynaptiques",
      "Il se distingue de la myasthénie par une faiblesse qui s'améliore temporairement à l'effort",
      "Il est identique à la myasthénie grave dans ses mécanismes et son traitement",
    ],
    a: 3,
    e: "Lambert-Eaton et myasthénie grave ont des MÉCANISMES DIFFÉRENTS. Lambert-Eaton = anticorps anti-canaux calciques présynaptiques → faiblesse qui s'AMÉLIORE à l'effort. Myasthénie = anticorps anti-récepteurs ACh post-synaptiques → faiblesse qui s'AGGRAVE à l'effort.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "vraie",
    q: "Les voies de dissémination des métastases sont :",
    opts: [
      "Uniquement hématogène via la circulation sanguine",
      "Hématogène, lymphatique et transcellulaire",
      "Hématogène et lymphatique uniquement",
      "Uniquement par contiguïté directe avec la tumeur primitive",
    ],
    a: 1,
    e: "3 voies de métastases : HÉMATOGÈNE (artères/veines), LYMPHATIQUE (ganglions), TRANSCELLULAIRE (plèvre, péritoine, péricarde). La localisation des métastases dépend du tropisme des cellules tumorales.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "fausse",
    q: "Parmi les facteurs exogènes cancérigènes physiques, lequel N'est PAS classiquement cité ?",
    opts: [
      "Rayonnements ionisants X et gamma",
      "Rayonnements ultraviolets",
      "Lumière visible de 400 à 700 nm",
      "Irradiation par neutrons",
    ],
    a: 2,
    e: "La lumière visible de 400-700 nm n'est pas cancérigène. Les UV (en dehors du spectre visible) le sont et provoquent des mélanomes. Les rayonnements ionisants (X, gamma, neutrons) sont cancérigènes par induction de mutations ADN.",
  },

  // ===== CH.12 — GUILLAIN-BARRÉ =====
  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "direct",
    q: "La forme AIDP du SGB se caractérise par :",
    opts: [
      "Une atteinte axonale grave peu fréquente en Europe",
      "La forme la plus courante en Europe avec atteinte démyélinisante",
      "La triade ataxie, aréflexie et ophtalmoplégie",
      "Une atteinte axonale motrice et sensorielle combinée",
    ],
    a: 1,
    e: "AIDP (polyneuropathie inflammatoire démyélinisante aiguë) = la plus FRÉQUENTE en Europe, atteinte MYÉLINE. AMAN = axonale motrice. AMSAN = axonale motrice + sensorielle. Miller-Fisher = ataxie + aréflexie + ophtalmoplégie.",
  },

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "fausse",
    q: "Concernant la physiopathologie du SGB, laquelle est FAUSSE ?",
    opts: [
      "C'est une réponse auto-immune dirigée contre la myéline ou l'axone",
      "Le système immunitaire produit des anticorps qui attaquent les composants du nerf",
      "La guérison dépend de la régénération des fibres nerveuses",
      "C'est une maladie dégénérative progressive du motoneurone central",
    ],
    a: 3,
    e: "Le SGB est une maladie AUTO-IMMUNE AIGUË du SNP, pas du motoneurone central. Le pronostic dépend de la régénération des fibres. La SLA est la maladie dégénérative du motoneurone (1er et 2e MN).",
  },

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "vraie",
    q: "La triade clinique orientant vers un SGB est :",
    opts: [
      "Rigidité, tremblement au repos et bradykinésie",
      "Faiblesse progressive ascendante, aréflexie généralisée et progression rapide",
      "Spasticité, Babinski positif et hyperréflexie",
      "Ataxie cérébelleuse, nystagmus et dysarthrie",
    ],
    a: 1,
    e: "SGB = faiblesse progressive ASCENDANTE + ARÉFLEXIE GÉNÉRALISÉE + progression rapide. À différencier de la myélite transverse, SEP, myasthénie grave. Diagnostic essentiellement clinique.",
  },

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "direct",
    q: "La complication la plus grave du SGB est :",
    opts: [
      "La perte de sensibilité tactile aux membres inférieurs",
      "La paralysie respiratoire par atteinte des muscles respiratoires",
      "La constipation sévère par atteinte du système nerveux autonome",
      "La perte des réflexes ostéo-tendineux",
    ],
    a: 1,
    e: "PARALYSIE RESPIRATOIRE = complication la plus GRAVE du SGB. Surveillance de la CAPACITÉ VITALE essentielle. L'atteinte autonome (arythmies, instabilité tensionnelle) est aussi dangereuse. D'où la surveillance en réanimation.",
  },

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "fausse",
    q: "Parmi ces pathologies, laquelle N'est PAS un diagnostic différentiel classique du SGB ?",
    opts: [
      "La myélite transverse",
      "La sclérose en plaques",
      "La myasthénie grave",
      "La maladie de Parkinson",
    ],
    a: 3,
    e: "Parkinson (troubles hypokinétiques extrapyramidaux) n'est PAS un DD du SGB. Les DD classiques du SGB sont : myélite transverse, SEP (poussée), myasthénie grave, botulisme. Tous partagent une faiblesse musculaire mais avec des mécanismes différents.",
  },

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "vraie",
    q: "Dans le SGB, la paralysie respiratoire peut survenir car :",
    opts: [
      "Le SGB touche exclusivement les muscles des membres et jamais le tronc",
      "La faiblesse ascendante peut atteindre les muscles intercostaux et le diaphragme",
      "C'est un effet secondaire systématique des immunoglobulines",
      "Le SGB provoque une compression médullaire cervicale",
    ],
    a: 1,
    e: "SGB : la faiblesse ASCENDANTE peut atteindre les muscles INTERCOSTAUX et le DIAPHRAGME → insuffisance respiratoire aiguë, urgence vitale. C'est la principale cause de décès dans le SGB. La surveillance de la capacité vitale est donc cruciale.",
  },

  // ===== CH.13 — PATIENT GÉRIATRIQUE =====
  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "fausse",
    q: "Laquelle de ces affirmations sur la sarcopénie est FAUSSE ?",
    opts: [
      "C'est une perte progressive de masse et force musculaire liée à l'âge",
      "Elle peut être prévenue et améliorée par l'exercice physique régulier",
      "Elle survient uniquement après 80 ans et ne touche que les membres inférieurs",
      "Elle contribue au syndrome de fragilité du patient gériatrique",
    ],
    a: 2,
    e: "La sarcopénie commence dès 40-50 ans et touche TOUS les groupes musculaires. Elle est un axe d'intervention majeur du kiné en gériatrie via le renforcement musculaire et l'exercice aérobie.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "Le vieillissement du SNC se caractérise notamment par :",
    opts: [
      "Une augmentation de la synthèse d'acétylcholine compensatrice",
      "Une perte de 30 à 40% des neurones corticaux avec diminution de la synthèse d'ACh",
      "Une hypertrophie compensatrice des neurones restants sans perte de fonction",
      "Une augmentation de la plasticité synaptique après 65 ans",
    ],
    a: 1,
    e: "Vieillissement SNC : perte de 30-40% des neurones corticaux + ↓ synthèse ACh. D'où la prudence avec les anticholinergiques chez la personne âgée. Le sommeil se fragmente, les réflexes ralentissent, la marche se modifie.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "fausse",
    q: "Concernant le délirium chez la personne âgée, laquelle est FAUSSE ?",
    opts: [
      "C'est un trouble aigu de la conscience avec fluctuation",
      "Il peut être déclenché par une infection, un médicament ou une déshydratation",
      "Il est toujours d'installation progressive sur plusieurs semaines",
      "Il doit être distingué de la démence qui est un trouble chronique",
    ],
    a: 2,
    e: "Le délirium est un trouble AIGU (heures-jours) et FLUCTUANT. Il peut être causé par infection, médicaments, déshydratation. Chez le vieillard, il est souvent la première manifestation d'une pathologie aiguë intercurrente.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "vraie",
    q: "Le syndrome de fragilité chez la personne âgée se caractérise par :",
    opts: [
      "Une démence obligatoire associée à une perte de mobilité",
      "Une vulnérabilité accrue aux facteurs de stress avec risque de décompensation pour des agressions minimes",
      "Une hypertension artérielle chronique avec insuffisance cardiaque",
      "Une perte de poids uniquement sans autres manifestations",
    ],
    a: 1,
    e: "Fragilité = VULNÉRABILITÉ ACCRUE aux facteurs de stress. Même une agression minime peut entraîner une décompensation grave. Lié à la perte de RÉSERVE FONCTIONNELLE. Le kiné joue un rôle clé dans la prévention par l'exercice.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "fausse",
    q: "Concernant les chutes chez la personne âgée, laquelle est FAUSSE ?",
    opts: [
      "Elles constituent la première cause de mortalité accidentelle chez la personne âgée",
      "La peur de tomber peut entraîner une restriction des activités et aggraver le déconditionnement",
      "Le kinésithérapeute peut intervenir pour améliorer l'équilibre et prévenir les chutes",
      "Les chutes sont inévitables et aucune intervention préventive n'est efficace",
    ],
    a: 3,
    e: "Les chutes sont ÉVITABLES. Les interventions kinésithérapeutiques (renforcement, équilibre, marche, évaluation environnementale) ont démontré une efficacité dans la réduction des chutes chez la personne âgée.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "Le délirium chez la personne âgée se distingue de la démence principalement par :",
    opts: [
      "Son installation progressive sur plusieurs mois",
      "Son installation aiguë, son caractère fluctuant et sa réversibilité potentielle",
      "Sa prévalence uniquement après 90 ans",
      "Son association exclusive avec la maladie d'Alzheimer",
    ],
    a: 1,
    e: "DÉLIRIUM = AIGU (heures-jours), FLUCTUANT, souvent RÉVERSIBLE si cause traitée. DÉMENCE = CHRONIQUE, progressive, irréversible. Chez la personne âgée, le délirium peut être la première manifestation d'une pathologie aiguë.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "vraie",
    q: "La polypharmacie chez la personne âgée est définie comme :",
    opts: [
      "La prise de 2 médicaments ou plus par jour",
      "La prise d'au moins 5 médicaments simultanément augmentant le risque d'interactions et d'EIM",
      "La prescription de médicaments uniquement par voie orale",
      "La résistance aux médicaments par accumulation hépatique",
    ],
    a: 1,
    e: "Polypharmacie = prise d'au moins 5 médicaments simultanément. Risques : interactions médicamenteuses, effets indésirables accumulés, chutes, non-observance. Population à haut risque d'EIM graves car ↓ clairance rénale et hépatique.",
  },

  // ===== CH.14 — DÉMENCES & ALZHEIMER =====
  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "vraie",
    q: "Laquelle de ces affirmations sur la DCL (détérioration cognitive légère) est VRAIE ?",
    opts: [
      "Elle remplit tous les critères diagnostiques d'une démence avérée",
      "Elle se définit par une perte de mémoire avec cognition générale et AVQ préservées",
      "Elle évolue toujours et sans exception vers Alzheimer",
      "Elle ne nécessite aucun suivi car réversible dans tous les cas",
    ],
    a: 1,
    e: "DCL = perte mémoire + cognition générale NORMALE + AVQ NORMALES + PAS de démence. Évolution incertaine : règle des tiers (1/3 évolue vers démence, 1/3 stable, 1/3 s'améliore). Nécessite un suivi régulier.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "fausse",
    q: "Concernant le diagnostic de démence, laquelle est FAUSSE ?",
    opts: [
      "Le MMSE est un test cognitif : un score inférieur à 24/30 indique une détérioration",
      "Le diagnostic est essentiellement clinique avec examen neurocognitif",
      "Il faut toujours inclure la famille dans l'entretien pour recouper les informations",
      "Un MMSE normal exclut formellement tout diagnostic de démence",
    ],
    a: 3,
    e: "Un MMSE NORMAL n'exclut pas la démence légère ou les démences non-amnésiques comme les démences frontales. Le MMSE est peu spécifique pour les démences débutantes. D'autres tests sont nécessaires pour un diagnostic précis.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "direct",
    q: "La démence vasculaire se distingue d'Alzheimer principalement par :",
    opts: [
      "Une évolution progressive et insidieuse sans événements déclenchants",
      "Une évolution en marche d'escalier avec des phases stables entre événements vasculaires",
      "Une atteinte exclusive de la mémoire épisodique",
      "Une fréquence plus élevée chez les femmes de moins de 60 ans",
    ],
    a: 1,
    e: "Démence VASCULAIRE = lésions vasculaires cérébrales → évolution en MARCHES D'ESCALIER avec phases stables. ALZHEIMER = évolution CONTINUE et PROGRESSIVE. La démence vasculaire est associée aux facteurs de risque cardiovasculaires.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "fausse",
    q: "Concernant le bilan de démence, laquelle est FAUSSE ?",
    opts: [
      "Le MMSE est un test cognitif global",
      "Le test de l'horloge évalue les fonctions visuo-spatiales et exécutives",
      "Il faut inclure la famille dans l'entretien pour recouper les informations",
      "Un scanner ou une IRM est inutile car le diagnostic est purement clinique",
    ],
    a: 3,
    e: "L'imagerie (CT ou IRM) est INDISPENSABLE dans le bilan de démence pour exclure d'autres causes (tumeur, hématome, hydrocéphalie, démence vasculaire). Elle permet d'éliminer les causes traitables.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "vraie",
    q: "Le SPECT cérébral dans la maladie d'Alzheimer montre typiquement :",
    opts: [
      "Un hypermétabolisme frontal bilatéral",
      "Un hypométabolisme dans les régions temporale et pariétale",
      "Un hypermétabolisme généralisé sans topographie particulière",
      "Un hypométabolisme exclusivement des ganglions de la base",
    ],
    a: 1,
    e: "Dans Alzheimer, le SPECT montre un hypométabolisme dans les régions TEMPORALE et PARIÉTALE, reflétant la dégénérescence des zones d'association impliquées dans la mémoire épisodique et les fonctions cognitives supérieures.",
  },

  // ===== CH.15 — BASES PHYSIO NEURO PÉDIATRIQUE =====
  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "fausse",
    q: "Concernant le développement neurologique de l'enfant, laquelle est FAUSSE ?",
    opts: [
      "Le développement est séquentiel : céphalo-caudal et proximo-distal",
      "Le système nerveux est plastique et peut se réorganiser surtout aux stades précoces",
      "Le développement moteur, sensoriel, cognitif et émotionnel sont interdépendants",
      "Le développement neurologique est identique chez tous les enfants au même âge",
    ],
    a: 3,
    e: "Le développement est INDIVIDUEL : chaque enfant a son propre rythme avec des fourchettes normales de variabilité. L'affirmer identique serait faux ; c'est une caractéristique fondamentale du développement normal.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "La migration neuronale se produit principalement entre :",
    opts: [
      "La conception et la 8e semaine de gestation",
      "La 12e et la 24e semaine de gestation",
      "La 28e semaine de gestation et la naissance",
      "Les 6 premiers mois de vie post-natale",
    ],
    a: 1,
    e: "Migration neuronale = 12e-24e semaine de gestation. Les neurones migrent de la zone ventriculaire vers le cortex, guidés par cellules gliales radiales. Les altérations entraînent lysencéphalie et hétérotopies.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "vraie",
    q: "La plasticité du système nerveux pédiatrique signifie que :",
    opts: [
      "Le cerveau de l'enfant est plus fragile et ne peut pas compenser les lésions",
      "Le système nerveux peut s'adapter, se réorganiser et compenser les lésions, surtout aux stades précoces",
      "La plasticité disparaît définitivement après 3 ans",
      "La plasticité est uniquement présente dans le cervelet",
    ],
    a: 1,
    e: "Plasticité = capacité du SN à s'adapter, se réorganiser et compenser les lésions, particulièrement aux stades précoces. C'est le fondement de la rééducation précoce en neuropédiatrie.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "Le réflexe de Moro chez le nourrisson est un réflexe :",
    opts: [
      "Acquis après 6 mois de vie, indiquant une bonne maturation corticale",
      "Archaïque présent dès la naissance, normalement disparu avant 3-6 mois",
      "Pathologique à tout âge, indiquant une lésion du 1er motoneurone",
      "Exclusivement présent chez le prématuré avant 32 semaines",
    ],
    a: 1,
    e: "Réflexe de MORO = réflexe ARCHAÏQUE présent dès la naissance. Normalement DISPARU avant 3-6 mois. Sa persistance après 6 mois = signe d'une atteinte neurologique comme la PCI. Indicateur clé du développement neurologique.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "fausse",
    q: "Concernant la myélinisation du système nerveux, laquelle est FAUSSE ?",
    opts: [
      "Elle commence avant la naissance et se poursuit plusieurs années",
      "Elle suit un ordre cranio-caudal et proximo-distal",
      "Elle améliore la vitesse de conduction nerveuse",
      "Elle est complète et définitive dès la naissance",
    ],
    a: 3,
    e: "La myélinisation N'est PAS complète à la naissance. Elle débute in utero et continue plusieurs années, voire jusqu'à la 3e décennie pour certains faisceaux frontaux. C'est pourquoi le Babinski est normal chez le nourrisson.",
  },

  // ===== T.11 — SCLÉROSE EN PLAQUES =====
  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "fausse",
    q: "Concernant l'épidémiologie de la SEP, laquelle est FAUSSE ?",
    opts: [
      "Elle touche préférentiellement les jeunes adultes entre 20 et 30 ans",
      "Le ratio femmes/hommes est d'environ 3:1",
      "Elle est plus fréquente dans les pays à climat chaud proches de l'équateur",
      "C'est la 2e cause d'invalidité neurologique chez les jeunes après les traumatismes",
    ],
    a: 2,
    e: "SEP = plus fréquente dans les pays FROIDS, loin de l'équateur (gradient latitudinal). Carence en vitamine D et race blanche sont des facteurs. Plus fréquente en Europe du Nord.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "direct",
    q: "La névrite optique rétrobulbaire dans la SEP se caractérise par :",
    opts: [
      "Une perte visuelle bilatérale symétrique et indolore",
      "Une perte visuelle unilatérale subaiguë avec douleur lors des mouvements oculaires",
      "Une perte visuelle permanente et totale dès la première poussée",
      "Une atteinte exclusivement du champ visuel périphérique",
    ],
    a: 1,
    e: "Névrite optique SEP = perte visuelle UNILATÉRALE subaiguë + douleur lors des mouvements oculaires + scotome central. Représente 36% des premières manifestations. Récupération partielle ou totale en quelques semaines.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "vraie",
    q: "L'activité de la SEP est définie par :",
    opts: [
      "Uniquement par le score EDSS et la durée de la maladie",
      "Par les poussées cliniques et l'activité observée à l'IRM",
      "Par le nombre de plaques visibles uniquement à l'IRM T1",
      "Par la vitesse de progression du handicap moteur",
    ],
    a: 1,
    e: "Depuis 2015, l'activité SEP = poussées + activité IRM (lésions prenant le contraste au gadolinium). C'est un facteur déterminant pour les décisions thérapeutiques.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "fausse",
    q: "Concernant la physiopathologie de la SEP, laquelle est FAUSSE ?",
    opts: [
      "C'est une maladie auto-immune démyélinisante du SNC",
      "Les lymphocytes T attaquent la myéline",
      "La démyélinisation ralentit ou bloque la conduction nerveuse",
      "La SEP atteint exclusivement le système nerveux périphérique",
    ],
    a: 3,
    e: "SEP = maladie auto-immune démyélinisante du SYSTÈME NERVEUX CENTRAL uniquement (cerveau, moelle épinière, nerf optique). Le SNP n'est PAS atteint. Les nerfs périphériques = SGB, neuropathies périphériques.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "direct",
    q: "La forme progressive primaire de la SEP se caractérise par :",
    opts: [
      "Des poussées fréquentes avec récupération complète entre chaque épisode",
      "Une progression continue du handicap dès le début sans poussées distinctes",
      "Des poussées initiales suivies d'une progression secondaire",
      "Une atteinte exclusive du nerf optique avec poussées répétées",
    ],
    a: 1,
    e: "SEP PROGRESSIVE PRIMAIRE = PROGRESSION CONTINUE du handicap DÈS LE DÉBUT, sans poussées distinctes. Plus fréquente chez les personnes de plus de 40 ans avec atteinte médullaire. Différent de la forme RR et SP.",
  },

  // ===== T.16 — PARALYSIE CÉRÉBRALE INFANTILE =====
  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "direct",
    q: "Les facteurs PÉRINATAUX de la PCI incluent :",
    opts: [
      "Infections congénitales comme la toxoplasmose et le CMV",
      "Méningite néonatale et traumatisme crânien postnatal",
      "Hypoxie pendant l'accouchement, prématurité et traumatisme obstétrique",
      "Malformations congénitales et troubles génétiques",
    ],
    a: 2,
    e: "PÉRINATAUX = autour de la naissance : hypoxie per-partum, prématurité, traumatisme obstétrique. PRÉNATAUX = avant : infections congénitales, malformations, génétique. POSTNATAUX = après : méningite, traumatisme crânien, AVC néonatal.",
  },

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "vraie",
    q: "La forme ATAXIQUE de la PCI se caractérise par :",
    opts: [
      "Des mouvements involontaires interférant avec les gestes volontaires et tonus fluctuant",
      "Un déséquilibre, une démarche instable, une dysmétrie et des tremblements lors de mouvements fins",
      "Une spasticité bilatérale touchant surtout les membres inférieurs",
      "Une paralysie flasque unilatérale avec amyotrophie",
    ],
    a: 1,
    e: "PCI ataxique = lésion cérébelleuse : déséquilibre + démarche instable + dysmétrie + tremblements lors des mouvements fins. À distinguer de la forme dyskinétique (mouvements involontaires + tonus fluctuant).",
  },

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "direct",
    q: "La forme DYSKINÉTIQUE de la PCI se caractérise par :",
    opts: [
      "Une spasticité bilatérale avec hyperréflexie et Babinski positif",
      "Des mouvements involontaires avec tonus fluctuant par atteinte des ganglions de la base",
      "Une démarche ataxique et une dysmétrie par atteinte cérébelleuse",
      "Une paralysie flasque par atteinte des voies périphériques",
    ],
    a: 1,
    e: "PCI DYSKINÉTIQUE = atteinte des GANGLIONS DE LA BASE → mouvements INVOLONTAIRES (choréo-athétose) + tonus FLUCTUANT. Différent de la forme SPASTIQUE (pyramidale, hypertonie constante) et ATAXIQUE (cérébelleuse).",
  },

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "fausse",
    q: "Concernant la forme SPASTIQUE de la PCI, laquelle est FAUSSE ?",
    opts: [
      "Elle est la forme la plus fréquente de PCI",
      "Elle est due à une lésion du système pyramidal",
      "Elle se manifeste par une hypertonie et une hyperréflexie",
      "Elle est caractérisée par un tonus musculaire fluctuant",
    ],
    a: 3,
    e: "Tonus FLUCTUANT + mouvements INVOLONTAIRES = forme DYSKINÉTIQUE de la PCI (atteinte des ganglions de la base). La forme SPASTIQUE = hypertonie CONSTANTE + hyperréflexie + Babinski. La spastique est la plus fréquente.",
  },

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "direct",
    q: "La diplégie spastique dans la PCI touche préférentiellement :",
    opts: [
      "Les membres supérieurs plus que les membres inférieurs",
      "Les membres inférieurs principalement",
      "Les quatre membres de façon égale",
      "Uniquement les muscles faciaux et oculaires",
    ],
    a: 1,
    e: "Diplégie spastique = PCI spastique touchant PRINCIPALEMENT les MEMBRES INFÉRIEURS. Fréquente chez le PRÉMATURÉ par leucomalacie périventriculaire (les fibres corticospinales pour les MI passent au niveau périventriculaire).",
  },

  // ===== CH.17 — PCI & PRÉMATURITÉ =====
  {
    ch: "Ch.17",
    label: "PCI & Prématurité",
    type: "vraie",
    q: "Parmi les complications neurologiques du prématuré grave, laquelle est la plus courante ?",
    opts: [
      "Les malformations cardiaques congénitales",
      "Les hémorragies sévères et les lésions kystiques de la substance blanche",
      "Les maladies auto-immunes du SNP",
      "Les troubles métaboliques thyroïdiens néonataux",
    ],
    a: 1,
    e: "Prématuré grave : hémorragies sévères + lésions kystiques substance blanche + crises convulsives + encéphalopathie hypoxique-ischémique. Ces 4 complications affectent développement moteur, sensoriel et cognitif.",
  },

  {
    ch: "Ch.17",
    label: "PCI & Prématurité",
    type: "fausse",
    q: "Concernant les complications neurologiques du prématuré, laquelle est FAUSSE ?",
    opts: [
      "Les hémorragies intraventriculaires sont fréquentes chez le grand prématuré",
      "La leucomalacie périventriculaire est une lésion kystique de la substance blanche",
      "Les lésions neurologiques du prématuré ne peuvent jamais influencer le développement moteur",
      "L'encéphalopathie hypoxique-ischémique peut survenir même sans prématurité",
    ],
    a: 2,
    e: "Les lésions neurologiques du prématuré PEUVENT et AFFECTENT le développement moteur, sensoriel et cognitif. C'est précisément pourquoi la prise en charge kinésithérapique précoce est fondamentale.",
  },

  {
    ch: "Ch.17",
    label: "PCI & Prématurité",
    type: "direct",
    q: "La leucomalacie périventriculaire chez le prématuré correspond à :",
    opts: [
      "Une hémorragie dans les ventricules cérébraux",
      "Des lésions kystiques de la substance blanche périventriculaire par ischémie",
      "Une malformation du corps calleux d'origine génétique",
      "Une tumeur bénigne du plexus choroïde",
    ],
    a: 1,
    e: "Leucomalacie périventriculaire = lésions kystiques de la substance blanche périventriculaire. Mécanisme : ischémie des zones périventriculaires chez le prématuré. Conséquences : diplégie spastique, troubles cognitifs.",
  },

  {
    ch: "Ch.17",
    label: "PCI & Prématurité",
    type: "fausse",
    q: "Concernant la prise en charge du prématuré, laquelle est FAUSSE ?",
    opts: [
      "La kinésithérapie précoce est justifiée par la plasticité maximale du SN aux stades précoces",
      "Les soins de développement visent à reproduire un environnement proche du milieu intra-utérin",
      "La stimulation multisensorielle est toujours bénéfique quelle que soit l'intensité",
      "La surveillance régulière des complications neurologiques est essentielle",
    ],
    a: 2,
    e: "La stimulation multisensorielle EXCESSIVE ou mal adaptée peut être nuisible chez le prématuré en provoquant un stress et une instabilité hémodynamique. Les soins de développement doivent être adaptés à la tolérance de chaque enfant.",
  },

  // ===== T.18 — TSA / TDAH / HANDICAP / DYS =====
  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "fausse",
    q: "Laquelle de ces affirmations sur le TSA est FAUSSE ?",
    opts: [
      "Les enfants TSA peuvent présenter une hyper ou hyposensibilité aux stimuli",
      "L'hypotonie et les difficultés motrices fines et globales sont fréquentes",
      "La marche sur la pointe des pieds est classiquement associée au TSA",
      "Le TSA est principalement causé par un déficit en dopamine identique à Parkinson",
    ],
    a: 3,
    e: "Le TSA n'est PAS causé par un déficit dopaminergique. C'est un trouble neurodéveloppemental complexe, multifactoriel (génétique + environnemental). Le lier au manque de dopamine comme Parkinson est une confusion erronée.",
  },

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "direct",
    q: "Le TDAH est un trouble neurobiologique caractérisé par la triade :",
    opts: [
      "Hypotonie, fasciculations et faiblesse musculaire progressive",
      "Hyperactivité, impulsivité et difficultés d'attention",
      "Dyslexie, dyscalculie et dysgraphie combinées",
      "Spasticité, Babinski et hyperréflexie",
    ],
    a: 1,
    e: "TDAH = trouble NEUROBIOLOGIQUE et NEURODÉVELOPPEMENTAL : HYPERACTIVITÉ + IMPULSIVITÉ + DIFFICULTÉS D'ATTENTION. Diagnostiqué généralement pendant l'enfance mais peut persister à l'âge adulte.",
  },

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "vraie",
    q: "La dyspraxie relève directement du kinésithérapeute car :",
    opts: [
      "Elle n'implique que des difficultés scolaires sans composante motrice",
      "Elle touche la coordination motrice, la motricité fine, la planification et l'organisation du mouvement",
      "Elle est uniquement diagnostiquée par un bilan orthophonique",
      "Elle guérit spontanément à l'adolescence sans prise en charge",
    ],
    a: 1,
    e: "Dyspraxie = trouble de la coordination motrice, motricité fine, planification et organisation du geste. C'est un trouble des compétences non verbales qui relève DIRECTEMENT du kiné pour la rééducation.",
  },

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "fausse",
    q: "Concernant les troubles DYS, laquelle est FAUSSE ?",
    opts: [
      "La dyslexie affecte principalement la lecture",
      "La dyscalculie concerne les mathématiques",
      "La dyspraxie touche la coordination motrice et la planification du geste",
      "Les dys sont causés exclusivement par un manque de travail scolaire",
    ],
    a: 3,
    e: "Les DYS sont des troubles NEUROBIOLOGIQUES spécifiques des apprentissages affectant des enfants à INTELLIGENCE NORMALE. Ils ne sont pas causés par un manque de travail. Dyslexie = lecture, Dyscalculie = maths, Dyspraxie = coordination motrice.",
  },

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "direct",
    q: "Le trouble du spectre autistique implique des difficultés dans 2 domaines centraux :",
    opts: [
      "Motricité grossière et coordination fine uniquement",
      "Communication et interaction sociale ET comportements répétitifs et intérêts restreints",
      "Lecture, écriture et mathématiques exclusivement",
      "Mémoire à court terme et vitesse de traitement uniquement",
    ],
    a: 1,
    e: "TSA = 2 domaines centraux (DSM-5) : 1. COMMUNICATION + INTERACTION SOCIALE 2. COMPORTEMENTS RÉPÉTITIFS + INTÉRÊTS RESTREINTS. S'y ajoutent souvent des particularités sensorielles et motrices.",
  },

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "vraie",
    q: "La dyspraxie se caractérise principalement par :",
    opts: [
      "Un trouble exclusif de la lecture et de l'écriture",
      "Un trouble de la coordination motrice, de la motricité fine ",
      "Un déficit du calcul et de la compréhension des nombres",
      "Un trouble du langage oral avec difficultés d'articulation",
    ],
    a: 1,
    e: "Dyspraxie = trouble des compétences non verbales : coordination motrice + motricité fine + planification + organisation du geste. Bon langage de base mais difficultés en perception spatiale et concepts abstraits.",
  },

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "fausse",
    q: "Concernant les manifestations motrices du TSA, laquelle est FAUSSE ?",
    opts: [
      "La marche sur la pointe des pieds est liée à une hypersensibilité plantaire ou une raideur posturale",
      "L'hypotonie est fréquente chez les enfants TSA",
      "La raideur posturale peut être observée",
      "L'hyperkinésie avec mouvements excessifs et rapides est le signe moteur principal du TSA",
    ],
    a: 3,
    e: "Dans le TSA, les signes moteurs classiques sont hypotonie, raideur posturale, marche sur la pointe des pieds, difficultés motrices fines et globales, balancement, battement des bras. L'hyperkinésie excessive n'est PAS le signe moteur principal.",
  },

  // ===== T.19 — MALADIES NEUROMUSCULAIRES PÉDIATRIQUES =====
  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "fausse",
    q: "Laquelle de ces affirmations sur l'AME est FAUSSE ?",
    opts: [
      "Elle entraîne une faiblesse musculaire progressive par atteinte du 2e motoneurone",
      "Elle peut toucher les muscles respiratoires",
      "Elle est classée parmi les maladies neuromusculaires pédiatriques",
      "Elle affecte uniquement les muscles des membres supérieurs",
    ],
    a: 3,
    e: "L'AME entraîne une faiblesse DIFFUSE : membres, tronc ET muscles RESPIRATOIRES. L'atteinte respiratoire est souvent la complication la plus grave. Elle n'est pas limitée aux membres supérieurs.",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "direct",
    q: "La myasthénie gravis auto-immune est causée par :",
    opts: [
      "Une mutation génétique de la dystrophine entraînant la dégénérescence musculaire",
      "Des anticorps anti-récepteurs d'acétylcholine à la jonction neuromusculaire",
      "Un déficit en dopamine au niveau des ganglions de la base",
      "Une démyélinisation des fibres nerveuses périphériques",
    ],
    a: 1,
    e: "Myasthénie gravis auto-immune = anticorps anti-récepteurs ACh à la JNM → blocage de la transmission neuromusculaire → faiblesse fluctuante. La forme congénitale est NON auto-immune. Différent de Duchenne (dystrophine).",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "vraie",
    q: "La myopathie de Duchenne est caractérisée par :",
    opts: [
      "Une atteinte auto-immune de la jonction neuromusculaire",
      "Une atteinte des neurones moteurs périphériques avec fasciculations",
      "Une dystrophie musculaire progressive liée au chromosome X touchant principalement les garçons",
      "Une polyneuropathie symétrique avec atteinte sensitive prédominante",
    ],
    a: 2,
    e: "Duchenne = DYSTROPHIE MUSCULAIRE liée au chromosome X (gène de la DYSTROPHINE), touche quasi-exclusivement les GARÇONS. Faiblesse progressive proximale, pseudohypertrophie des mollets, atteinte cardiaque et respiratoire évolutive.",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "fausse",
    q: "La myopathie de Duchenne touche :",
    opts: [
      "Principalement les filles par transmission autosomique dominante",
      "Quasi-exclusivement les garçons par transmission liée au chromosome X",
      "Les deux sexes de façon égale",
      "Uniquement les enfants de moins de 2 ans avec guérison spontanée",
    ],
    a: 1,
    e: "Duchenne = GARÇONS quasi-exclusivement (gène DYSTROPHINE sur chromosome X, transmission récessive liée à l'X). Pas de guérison spontanée — évolution progressive avec atteinte cardiorespiratoire.",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "vraie",
    q: "La dermatomyosite juvénile se distingue de la polymyosite par :",
    opts: [
      "Une faiblesse musculaire distale avec aréflexie ostéo-tendineuse",
      "Un érythème héliotrope des paupières et des papules de Gottron sur les doigts absents dans la polymyosite",
      "Une atteinte des neurones moteurs périphériques avec fasciculations",
      "Une pseudohypertrophie des mollets et signe de Gowers",
    ],
    a: 1,
    e: "Dermatomyosite = polymyosite + signes CUTANÉS pathognomoniques : érythème HÉLIOTROPE des paupières + papules de GOTTRON sur les doigts. Sans ces signes = polymyosite pure. Les deux ont une faiblesse PROXIMALE d'origine inflammatoire.",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "vraie",
    q: "La myasthénie gravis pédiatrique auto-immune se distingue de la forme congénitale car :",
    opts: [
      "La forme congénitale est auto-immune et la plus fréquente chez les adolescents",
      "La forme auto-immune a des anticorps anti-AChR, la forme congénitale est NON auto-immune et rare",
      "Elle est toujours héréditaire avec transmission autosomique récessive",
      "Elle est causée par une mutation du gène de la dystrophine",
    ],
    a: 1,
    e: "Myasthénie gravis pédiatrique : forme AUTO-IMMUNE (anti-récepteurs ACh) = plus fréquente chez les adolescents. Forme CONGÉNITALE = NON auto-immune, rare, due à mutations des protéines de la jonction neuromusculaire.",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "fausse",
    q: "Concernant la myasthénie gravis auto-immune, laquelle est FAUSSE ?",
    opts: [
      "La faiblesse est fluctuante, aggravée par l'effort et améliorée par le repos",
      "La forme auto-immune est plus fréquente chez les adolescents",
      "Elle est causée par des anticorps anti-récepteurs ACh à la jonction neuromusculaire",
      "Elle est identique en mécanisme à la myopathie de Duchenne",
    ],
    a: 3,
    e: "Myasthénie gravis et Duchenne ont des mécanismes TOTALEMENT DIFFÉRENTS. Myasthénie = anticorps anti-récepteurs ACh → trouble de la transmission neuromusculaire. Duchenne = mutation de la DYSTROPHINE → dystrophie musculaire (dégénérescence structurale).",
  },

  // ===== T.20 — MYÉLOMÉNINGOCÈLE =====
  {
    ch: "T.20",
    label: "Myéloméningocèle & Lésion Méd. Inf.",
    type: "direct",
    q: "Le spina bifida occulta se distingue du myéloméningocèle car :",
    opts: [
      "Il contient du tissu neural hernié à travers un défaut osseux",
      "Il est associé à une paralysie complète des membres inférieurs",
      "C'est une anomalie osseuse minime, généralement asymptomatique, sans protrusion méningée",
      "Il nécessite toujours une chirurgie urgente à la naissance",
    ],
    a: 2,
    e: "Spina bifida occulta = anomalie osseuse minime, généralement ASYMPTOMATIQUE, sans protrusion méningée ni tissu neural. Peut se manifester par stigmates cutanés comme une fossette, touffe de poils ou lipome.",
  },

  {
    ch: "T.20",
    label: "Myéloméningocèle & Lésion Méd. Inf.",
    type: "fausse",
    q: "Concernant le myéloméningocèle, laquelle est FAUSSE ?",
    opts: [
      "C'est une forme de spina bifida avec protrusion de la moelle et des méninges",
      "Il peut entraîner des déficits moteurs et sensitifs selon le niveau de la lésion",
      "Il est souvent associé à des troubles sphinctériens",
      "Il n'est jamais associé à d'autres malformations neurologiques",
    ],
    a: 3,
    e: "Le myéloméningocèle est FRÉQUEMMENT associé à d'autres malformations, notamment la malformation d'Arnold-Chiari (herniation du cervelet dans le foramen magnum) et l'hydrocéphalie.",
  },

  {
    ch: "T.20",
    label: "Myéloméningocèle & Lésion Méd. Inf.",
    type: "vraie",
    q: "L'hydrocéphalie dans la myéloméningocèle est causée par :",
    opts: [
      "Un excès de production du LCR par les plexus choroïdes",
      "Un défaut de résorption du LCR lié à la malformation d'Arnold-Chiari II",
      "Une hémorragie intraventriculaire post-chirurgicale",
      "Une malformation des artères cérébrales antérieures",
    ],
    a: 1,
    e: "Hydrocéphalie dans la MMC = DÉFAUT DE RÉSORPTION du LCR lié à la MALFORMATION D'ARNOLD-CHIARI II (herniation du cervelet dans le foramen magnum → obstruction des voies de circulation du LCR). Traitement = shunt ventriculo-péritonéal.",
  },

  {
    ch: "T.20",
    label: "Myéloméningocèle & Lésion Méd. Inf.",
    type: "direct",
    q: "Pratiquement tous les enfants atteints de myéloméningocèle présentent :",
    opts: [
      "Une hydrocéphalie nécessitant un shunt immédiat",
      "Une vessie neurogène avec risque de lésion rénale à long terme",
      "Une paralysie complète et permanente de tous les membres",
      "Une déficience intellectuelle sévère dans 100% des cas",
    ],
    a: 1,
    e: "Myéloméningocèle → VESSIE NEUROGÈNE avec risque de LÉSION RÉNALE par reflux vésico-urétéral. Traitement : cathétérisme intermittent propre. Historiquement, l'insuffisance rénale était la 1ère cause de décès.",
  },

  {
    ch: "T.20",
    label: "Myéloméningocèle & Lésion Méd. Inf.",
    type: "fausse",
    q: "Laquelle est FAUSSE concernant les malformations associées au myéloméningocèle ?",
    opts: [
      "Le myéloméningocèle est souvent associé à la malformation d'Arnold-Chiari",
      "L'hydrocéphalie est fréquemment associée au myéloméningocèle",
      "La malformation d'Arnold-Chiari implique une herniation du cervelet dans le foramen magnum",
      "Le myéloméningocèle n'est jamais associé à d'autres malformations du système nerveux",
    ],
    a: 3,
    e: "Le myéloméningocèle est FRÉQUEMMENT associé à la malformation d'Arnold-Chiari ET à l'hydrocéphalie. Ces associations influencent le traitement et le pronostic.",
  },

  // ===== T.21 — PHARMACOLOGIE =====
  {
    ch: "T.21",
    label: "Pharmacologie & Pharmacovigilance",
    type: "fausse",
    q: "Concernant le rôle du kinésithérapeute en pharmacologie, laquelle est FAUSSE ?",
    opts: [
      "Il peut appliquer des médicaments par sonophorèse ou iontophorèse sur ordonnance",
      "Il doit coordonner ses séances avec les moments d'effet optimal du traitement",
      "Il peut prescrire et modifier les traitements médicamenteux de façon autonome",
      "Il peut appliquer des produits homéopathiques par massothérapie si justifié",
    ],
    a: 2,
    e: "Le kinésithérapeute NE PRESCRIT PAS et ne modifie PAS les traitements médicamenteux. Il peut APPLIQUER des médicaments (sonophorèse/iontophorèse) sur ORDONNANCE et coordonner ses séances avec les pics d'efficacité.",
  },

  {
    ch: "T.21",
    label: "Pharmacologie & Pharmacovigilance",
    type: "direct",
    q: "Un médicament est défini comme :",
    opts: [
      "Tout principe actif pur extrait d'une plante médicinale",
      "Une préparation contenant un ou plusieurs principes actifs, prête à être administrée",
      "Toute substance ayant un effet thérapeutique, y compris les compléments alimentaires",
      "Uniquement les substances synthétiques produites en laboratoire",
    ],
    a: 1,
    e: "Médicament = préparation contenant PRINCIPES ACTIFS + EXCIPIENTS, prête à être administrée (forme galénique : sirop, comprimé, crème...). À distinguer du principe actif seul (pharmacodynamique).",
  },

  {
    ch: "T.21",
    label: "Pharmacologie & Pharmacovigilance",
    type: "vraie",
    q: "Un médicament nécessite une forme galénique car :",
    opts: [
      "Le principe actif seul est suffisant pour être administré directement",
      "Le médicament ne peut pas être administré comme simple mélange sans forme galénique",
      "La forme galénique est facultative pour les médicaments injectables",
      "Les excipients sont des principes actifs ajoutés pour renforcer l'effet",
    ],
    a: 1,
    e: "Un médicament NE PEUT PAS être administré comme simple mélange principe actif + excipient. Il nécessite une FORME GALÉNIQUE (comprimé, sirop, injectable...). Cette forme conditionne la biodisponibilité et la libération correcte du principe actif.",
  },

  {
    ch: "T.21",
    label: "Pharmacologie & Pharmacovigilance",
    type: "fausse",
    q: "Concernant la pharmacovigilance, laquelle est FAUSSE ?",
    opts: [
      "Elle surveille les effets indésirables des médicaments après leur mise sur le marché",
      "Le kinésithérapeute doit signaler les effets indésirables observés chez ses patients",
      "Elle inclut les signalements des professionnels de santé et des patients",
      "La pharmacovigilance n'est utile que pendant les essais cliniques avant la mise sur le marché",
    ],
    a: 3,
    e: "La pharmacovigilance est SURTOUT utile APRÈS la mise sur le marché (phase IV). Les effets indésirables RARES et INATTENDUS ne sont souvent détectés qu'en post-commercialisation avec des millions de patients.",
  },

  {
    ch: "T.21",
    label: "Pharmacologie & Pharmacovigilance",
    type: "direct",
    q: "La forme galénique d'un médicament est :",
    opts: [
      "Le principe actif pur isolé",
      "La préparation finale permettant l'administration au patient",
      "L'excipient seul, sans principe actif",
      "Le conditionnement extérieur comme la boîte et la notice",
    ],
    a: 1,
    e: "Forme GALÉNIQUE = forme FINALE du médicament prête à être administrée : comprimé, sirop, aérosol, pommade, injectable... Contient PRINCIPE ACTIF + EXCIPIENTS dans une forme posologique. Obligatoire pour permettre l'administration correcte.",
  },

  // ===== T.22 — PHARMACOCINÉTIQUE =====
  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "direct",
    q: "La biodisponibilité (F) d'un médicament correspond à :",
    opts: [
      "La vitesse d'élimination hépatique en première passe",
      "La proportion de médicament atteignant la circulation sanguine par rapport à la dose administrée",
      "La quantité totale de médicament fixée aux protéines plasmatiques",
      "Le temps nécessaire pour que la concentration plasmatique atteigne son maximum",
    ],
    a: 1,
    e: "Biodisponibilité F = dose absorbée / dose administrée (0-100%). Voie IV = 100% par définition. La voie orale est diminuée par le premier passage hépatique. Le kiné peut modifier F par massage, chaleur ou ultrasons.",
  },

  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "fausse",
    q: "Laquelle de ces affirmations sur la pharmacodynamique est FAUSSE ?",
    opts: [
      "Un agoniste se fixe sur un récepteur et produit un effet biologique",
      "Un antagoniste bloque un récepteur sans produire d'effet propre",
      "Plus la constante Kd est faible, plus l'affinité pour le récepteur est élevée",
      "Un médicament antagoniste produit toujours un effet plus puissant qu'un agoniste",
    ],
    a: 3,
    e: "Un antagoniste BLOQUE le récepteur SANS effet propre. Il ne produit pas d'effet plus puissant que l'agoniste. Plus le Kd est FAIBLE, plus l'affinité est ÉLEVÉE (concentration plus faible nécessaire).",
  },

  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "vraie",
    q: "Parmi les interventions du kinésithérapeute pouvant modifier la pharmacocinétique, laquelle est VRAIE ?",
    opts: [
      "Le massage n'a aucun effet sur la distribution du médicament",
      "L'application de chaleur peut accélérer l'absorption locale d'un médicament en augmentant la circulation",
      "L'exercice physique est toujours contre-indiqué pendant un traitement médicamenteux",
      "Les ultrasons thérapeutiques n'influencent jamais la perméabilité tissulaire",
    ],
    a: 1,
    e: "CHALEUR → vasodilatation → augmentation de la circulation locale → accélère l'absorption. Important pour les patchs cutanés : chaleur + patch = absorption accrue et risque de surdosage. Massage, exercice et ultrasons peuvent aussi modifier la pharmacocinétique.",
  },

  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "direct",
    q: "La pharmacodynamique étudie :",
    opts: [
      "Ce que le corps fait au médicament",
      "Ce que le médicament fait au corps",
      "Uniquement la durée d'action des médicaments dans l'organisme",
      "La voie d'administration optimale pour chaque médicament",
    ],
    a: 1,
    e: "PHARMACODYNAMIQUE = ce que le MÉDICAMENT fait au CORPS : mécanismes d'action, effets thérapeutiques et indésirables, relations dose-effet, agonistes/antagonistes. PHARMACOCINÉTIQUE (ADME) = ce que le CORPS fait au MÉDICAMENT.",
  },

  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "fausse",
    q: "Un médicament agoniste partiel se distingue d'un agoniste complet car :",
    opts: [
      "L'agoniste complet produit l'effet maximal sur un récepteur",
      "L'agoniste partiel peut produire un effet plus élevé que l'agoniste complet sur le même récepteur",
      "L'agoniste complet a un Kd plus élevé que l'agoniste partiel",
      "L'agoniste partiel n'a aucun effet sur les récepteurs pharmacologiques",
    ],
    a: 1,
    e: "L'agoniste PARTIEL ne peut PAS produire un effet plus élevé que l'agoniste COMPLET. L'agoniste partiel produit un effet maximal INFÉRIEUR, même à concentrations saturantes. Kd faible = affinité élevée.",
  },

  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "vraie",
    q: "La chaleur appliquée sur la peau peut modifier la pharmacocinétique d'un médicament en :",
    opts: [
      "Diminuant la circulation locale et ralentissant l'absorption",
      "Provoquant une vasodilatation locale qui accélère l'absorption du médicament",
      "N'ayant aucun effet sur la pharmacocinétique dans tous les cas",
      "Activant uniquement le premier passage hépatique",
    ],
    a: 1,
    e: "CHALEUR → vasodilatation → augmentation de la circulation locale → accélère l'absorption. Appliquer une chaleur sur un patch peut augmenter l'absorption et provoquer un surdosage. Le kiné doit en être conscient lors des applications de chaleur.",
  },

  ,
  // =============================================
  // CHAPITRE 1 — BASES PHYSIOLOGIQUES NEUROLOGIE
  // Anatomie + voies motrices + voies sensitives
  // =============================================

  // ===== ANATOMIE GÉNÉRALE =====

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Dans le cerveau, la position de la substance grise et de la substance blanche est :",
    opts: [
      "Substance blanche en externe, substance grise en interne",
      "Substance grise en externe (cortex) et substance blanche en interne",
      "Identique à la moelle épinière avec la substance grise en central",
      "Elles sont mélangées sans organisation distincte",
    ],
    a: 1,
    e: "Dans le CERVEAU : substance GRISE en EXTERNE (cortex) + substance BLANCHE en INTERNE. C'est l'INVERSE de la MOELLE ÉPINIÈRE où la substance grise est centrale (forme de H) et la substance blanche est périphérique.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "fausse",
    q: "Concernant la substance grise et la substance blanche, laquelle est FAUSSE ?",
    opts: [
      "La substance grise est constituée des corps cellulaires et dendrites des neurones",
      "La substance blanche est constituée de faisceaux d'axones myélinisés",
      "Dans la moelle épinière, la substance blanche est en périphérie et la grise en central",
      "Dans le cerveau, la substance grise est en interne et la blanche en externe",
    ],
    a: 3,
    e: "Dans le CERVEAU, la substance GRISE est en EXTERNE (cortex) et la BLANCHE en INTERNE — c'est l'INVERSE de la moelle épinière. Confondre cette organisation est une erreur classique.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Le télencéphale est constitué de :",
    opts: [
      "Mésencéphale, pont et bulbe rachidien",
      "Hémisphères cérébraux, noyaux basaux et système limbique",
      "Thalamus, hypothalamus et épiphyse",
      "Cervelet et ses connexions avec le tronc cérébral",
    ],
    a: 1,
    e: "TÉLENCÉPHALE = hémisphères cérébraux + noyaux basaux + système limbique. DIENCÉPHALE = thalamus, hypothalamus, épiphyse, subthalamus. TRONC CÉRÉBRAL = mésencéphale + pont + bulbe rachidien.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "vraie",
    q: "La dominance cérébrale est située dans l'hémisphère gauche chez :",
    opts: [
      "100% des personnes car la gauche est toujours dominante pour le langage",
      "95% des droitiers et 50% des gauchers",
      "50% des droitiers et 95% des gauchers",
      "Uniquement chez les personnes droitières",
    ],
    a: 1,
    e: "Dominance cérébrale (hémisphère GAUCHE dominant pour le langage) : 95% des DROITIERS et 50% des GAUCHERS. L'hémisphère DOMINANT est supérieur pour le LANGAGE et l'AUDITION ; le NON-DOMINANT est supérieur pour la PERCEPTION SPATIALE et VISUELLE.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Le thalamus joue le rôle de :",
    opts: [
      "Centre de production du LCR et de régulation de la pression intracrânienne",
      "Relais de toutes les informations sensorielles sauf l'olfaction vers le cortex cérébral",
      "Centre de coordination des mouvements involontaires du système extrapyramidal",
      "Régulation des fonctions vitales comme le rythme cardiaque et la respiration",
    ],
    a: 1,
    e: "THALAMUS (diencéphale) = RELAIS de TOUTES les informations sensorielles SAUF L'OLFACTION vers le cortex cérébral. Il reçoit les afférences sensitives et les transmet au cortex pariétal. La régulation des fonctions vitales = bulbe rachidien.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "fausse",
    q: "Concernant le bulbe rachidien, laquelle est FAUSSE ?",
    opts: [
      "Il fait partie du tronc cérébral",
      "Il régule les fonctions vitales : rythme cardiaque, respiration et pression artérielle",
      "La décussation des pyramides se fait au niveau du bulbe rachidien",
      "Il est le siège principal de la production de dopamine",
    ],
    a: 3,
    e: "La production de DOPAMINE principale se fait dans la SUBSTANCE NOIRE (mésencéphale), pas dans le bulbe. Le bulbe rachidien = fonctions VITALES (rythme cardiaque, respiration, PA) + décussation des pyramides (80% des fibres cortico-spinales croisent ici).",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "vraie",
    q: "Les ganglions de la base (noyaux basaux) font partie du :",
    opts: [
      "Système pyramidal qui contrôle les mouvements volontaires précis",
      "Système extrapyramidal impliqué dans le contrôle des mouvements involontaires et posturaux",
      "Système limbique impliqué dans les émotions et la mémoire",
      "Système sensitif transmettant la proprioception au cortex pariétal",
    ],
    a: 1,
    e: "Les ganglions de la base (striatum, globus pallidus, substance noire, noyau subthalamique) font partie du SYSTÈME EXTRAPYRAMIDAL. Ils contrôlent début, amplitude et vitesse des mouvements. Leurs lésions → Parkinson, chorée, hémiballisme, TOC.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Le système limbique (amygdale, hippocampe, cortex cingulaire) est responsable de :",
    opts: [
      "La coordination des mouvements fins et de l'équilibre",
      "Les instincts primaires, le contrôle émotionnel et la mémoire",
      "La sensibilité thermique et douloureuse du corps",
      "Les fonctions exécutives, la personnalité et le comportement",
    ],
    a: 1,
    e: "Système LIMBIQUE = instincts PRIMAIRES + contrôle ÉMOTIONNEL + circuit de la MÉMOIRE. Il est situé dans la partie mésiale (interne) du lobe temporal (amygdale, hippocampe). Les FONCTIONS EXÉCUTIVES et la personnalité = lobe FRONTAL (zone préfrontale).",
  },

  // ===== NERFS CRÂNIENS =====

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Parmi les 12 paires de nerfs crâniens, lesquels sont purement MOTEURS ?",
    opts: [
      "I, II et VIII",
      "III, IV, VI, XI et XII",
      "V, VII, IX et X",
      "Tous les nerfs crâniens sont mixtes",
    ],
    a: 1,
    e: "NC purement MOTEURS : III (oculomoteur), IV (trochléaire), VI (abducens), XI (accessoire spinal), XII (hypoglosse). NC purement SENSITIFS : I (olfactif), II (optique), VIII (acoustico-vestibulaire). NC MIXTES : V, VII, IX, X.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "fausse",
    q: "Concernant les nerfs crâniens, laquelle est FAUSSE ?",
    opts: [
      "Les NC I et II sont des prolongements du télencéphale et du diencéphale",
      "Les 10 autres NC proviennent du tronc cérébral",
      "Les NC III, VII, IX et X transportent des fibres parasympathiques",
      "Tous les nerfs crâniens ont une innervation motrice corticale uniquement controlatérale",
    ],
    a: 3,
    e: "Tous les NC ont une innervation motrice corticale BILATÉRALE sauf le VII INFÉRIEUR (uniquement controlatéral). C'est pourquoi une lésion corticobulbaire unilatérale donne une FAIBLESSE FACIALE INFÉRIEURE controlatérale mais épargne le front.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "vraie",
    q: "Une lésion corticobulbaire UNILATÉRALE entraîne :",
    opts: [
      "Une paralysie faciale complète ipsilatérale avec atteinte du front",
      "Une faiblesse faciale inférieure controlatérale avec épargne du front",
      "Une paralysie pseudobulbaire avec dysarthrie et dysphagie bilatérale",
      "Une ophtalmoplégie interne avec mydriase",
    ],
    a: 1,
    e: "Lésion corticobulbaire UNILATÉRALE → FAIBLESSE FACIALE INFÉRIEURE CONTROLATÉRALE (le front est épargné car il a une représentation bilatérale). Lésion BILATÉRALE (paralysie pseudobulbaire) → faiblesse faciale bilatérale + dysarthrie + dysphagie + labilité émotionnelle.",
  },

  // ===== VOIE PYRAMIDALE =====

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "La décussation pyramidale (croisement des fibres motrices) se fait au niveau :",
    opts: [
      "Du cortex moteur primaire (aire 4)",
      "Du bulbe rachidien",
      "Du pont (protubérance)",
      "De la moelle épinière cervicale",
    ],
    a: 1,
    e: "La DÉCUSSATION PYRAMIDALE se fait au niveau du BULBE RACHIDIEN (pyramides bulbaires). 80% des fibres traversent du côté opposé → tractus corticospinal LATÉRAL. 20% ne se croisent pas → tractus corticospinal DIRECT (ventral), qui croisera plus bas.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "vraie",
    q: "Concernant le trajet du 1er motoneurone (voie pyramidale), lequel est CORRECT ?",
    opts: [
      "Cortex moteur → capsule externe → pont → sans décussation → moelle épinière",
      "Cortex moteur (aire 4) → capsule interne → mésencéphale → pont → bulbe (décussation) → tractus corticospinal latéral",
      "Cortex sensitif → thalamus → capsule interne → corne antérieure",
      "Cortex moteur → corps calleux → décussation cervicale → plaque motrice",
    ],
    a: 1,
    e: "Trajet du 1er MN : CORTEX MOTEUR (aire 4) → CAPSULE INTERNE → MÉSENCÉPHALE → PONT (effilochement) → BULBE (décussation des pyramides pour 80%) → TRACTUS CORTICOSPINAL LATÉRAL dans la moelle → CORNE ANTÉRIEURE (synapse avec le 2e MN).",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "fausse",
    q: "Concernant la voie pyramidale, laquelle est FAUSSE ?",
    opts: [
      "Elle est formée de 2 neurones en chaîne (1er et 2e MN)",
      "Le 1er MN naît dans le cortex moteur primaire (aire 4)",
      "L'acétylcholine est le neurotransmetteur à la jonction neuromusculaire du 2e MN",
      "La spasticité résulte d'une lésion du 2e motoneurone qui lève l'inhibition",
    ],
    a: 3,
    e: "La SPASTICITÉ résulte d'une lésion du 1er MN (PAS du 2e). Le 1er MN exerce normalement une INHIBITION sur le tonus du 2e MN. Sa lésion LÈVE cette inhibition → le 2e MN est libéré → SPASTICITÉ + hyperréflexie. Lésion du 2e MN → paralysie FLASQUE.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Le neurotransmetteur utilisé par le 2e motoneurone à la jonction neuromusculaire est :",
    opts: ["La dopamine", "La sérotonine", "L'acétylcholine", "Le GABA"],
    a: 2,
    e: "Le 2e MN utilise l'ACÉTYLCHOLINE (ACh) à la JONCTION NEUROMUSCULAIRE pour déclencher la contraction musculaire. L'ACh est libérée lors d'une augmentation du calcium intracellulaire à l'arrivée de l'influx nerveux.",
  },

  // ===== VOIES SENSITIVES =====

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "La voie spinothalamique transmet :",
    opts: [
      "La proprioception et les vibrations via les fibres A myélinisées",
      "La douleur et la température via les fibres C et Aδ, croisée contralatéralement",
      "Le toucher discriminatoire et l'épicritique via les cordons postérieurs",
      "La sensibilité vibratoire et positionnelle via le faisceau cunéiforme",
    ],
    a: 1,
    e: "Voie SPINOTHALAMIQUE : DOULEUR + TEMPÉRATURE via fibres C (non myélinisées) et Aδ (petites myélinisées). Croise dans la commissure blanche antérieure → monte du côté CONTROLATÉRAL. Lésion → anesthésie thermoalgésique CONTROLATÉRALE sous la lésion.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "vraie",
    q: "La voie des cordons postérieurs se croise au niveau :",
    opts: [
      "De la commissure blanche antérieure de la moelle épinière",
      "Du bulbe rachidien (noyaux de Goll et Burdach)",
      "Du mésencéphale (tectum)",
      "Du cortex pariétal somatosensoriel",
    ],
    a: 1,
    e: "Voie des cordons postérieurs : monte IPSILATÉRALE dans la moelle → croise au BULBE RACHIDIEN (noyaux gracile/Goll et cunéiforme/Burdach) → forme le lemnisque médian → synapse au THALAMUS → cortex pariétal. Transmet proprioception, vibrations, épicritique.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "fausse",
    q: "Concernant les voies sensitives, laquelle est FAUSSE ?",
    opts: [
      "La voie spinothalamique transmet la douleur et la température",
      "Les cordons postérieurs transmettent la proprioception et les vibrations",
      "La voie spinothalamique croise dans la commissure blanche antérieure de la moelle",
      "Les deux voies sensitives se croisent au même niveau dans la moelle épinière",
    ],
    a: 3,
    e: "Les deux voies se croisent à des NIVEAUX DIFFÉRENTS : voie SPINOTHALAMIQUE croise dans la MOELLE (commissure blanche antérieure). Voie des CORDONS POSTÉRIEURS croise au BULBE (noyaux de Goll et Burdach). Cette différence explique les tableaux dissociés des syndromes médullaires.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Une lésion de la voie spinothalamique produit une perte de sensibilité à la douleur et à la température :",
    opts: [
      "Ipsilatérale car la voie ne croise pas",
      "Controlatérale en dessous de la lésion car la voie croise dans la moelle",
      "Bilatérale car la voie innerve les deux côtés simultanément",
      "Au niveau de la lésion uniquement sans extension vers le bas",
    ],
    a: 1,
    e: "Voie spinothalamique = croise dans la moelle → lésion produit une perte CONTROLATÉRALE. Voie des cordons postérieurs = croise au bulbe → lésion produit une perte IPSILATÉRALE (si lésion sous le bulbe). C'est ce qui explique le tableau de Brown-Séquard.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "vraie",
    q: "La sensibilité épicritique (discriminatoire) emprunte :",
    opts: [
      "Le faisceau spinothalamique latéral via les fibres C non myélinisées",
      "Les cordons postérieurs via les grandes fibres A-bêta myélinisées",
      "Le faisceau spinothalamique antérieur via les fibres A-delta",
      "Le système extralemniscal via le thalamus antérieur",
    ],
    a: 1,
    e: "Sensibilité ÉPICRITIQUE (fine, discriminatoire) + PROPRIOCEPTION + VIBRATIONS = cordons POSTÉRIEURS via grandes fibres A-BÊTA myélinisées. Ces fibres montent IPSILATÉRALEMENT dans la moelle, croisent au BULBE, synapsent au THALAMUS (noyau postéro-ventral) → cortex pariétal.",
  },

  // ===== SYNDROMES NEUROLOGIQUES =====

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "Les syndromes neurologiques sont classifiés de deux façons :",
    opts: [
      "Aigus et chroniques selon l'évolution temporelle",
      "Sémiologiques (selon les signes prédominants) et topographiques (selon la structure anatomique atteinte)",
      "Centraux et périphériques selon la localisation",
      "Moteurs et sensitifs selon les systèmes touchés",
    ],
    a: 1,
    e: "Classification des syndromes neurologiques : SÉMIOLOGIQUES (classés selon les signes ou symptômes prédominants : moteurs, sensitifs, coordination) et TOPOGRAPHIQUES (classés selon la structure anatomique altérée : cortical, sous-cortical, médullaire, périphérique).",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "fausse",
    q: "Concernant l'ataxie, laquelle est FAUSSE ?",
    opts: [
      "C'est un manque de contrôle musculaire ou de coordination des mouvements volontaires",
      "Elle peut se manifester lors de la marche ou lors du ramassage d'objets",
      "L'ataxie cérébelleuse s'aggrave en fermant les yeux comme l'ataxie sensorielle",
      "L'ataxie sensorielle s'aggrave en fermant les yeux car elle dépend de la proprioception",
    ],
    a: 2,
    e: "L'ataxie CÉRÉBELLEUSE est présente yeux ouverts et FERMÉS (elle ne dépend pas de la vision). L'ataxie SENSORIELLE s'aggrave en FERMANT LES YEUX (Romberg positif) car le patient compense son déficit proprioceptif par la vision. Distinction fondamentale.",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "direct",
    q: "L'ophtalmoplégie externe se distingue de l'interne car :",
    opts: [
      "L'externe touche la pupille, l'interne touche les muscles oculomoteurs",
      "L'externe touche les muscles oculomoteurs (mouvement du globe), l'interne touche la pupille",
      "Les deux sont identiques en présentation clinique",
      "L'externe est toujours d'origine traumatique, l'interne toujours vasculaire",
    ],
    a: 1,
    e: "Ophtalmoplégie EXTERNE = atteinte des muscles OCULOMOTEURS → incapacité à bouger le globe oculaire volontairement. Ophtalmoplégie INTERNE = atteinte du contrôle PUPILLAIRE. Les deux peuvent coexister (ophtalmoplégie totale).",
  },

  {
    ch: "Ch.1",
    label: "Bases Physiologiques Neurologie",
    type: "vraie",
    q: "Le système extrapyramidal contrôle principalement :",
    opts: [
      "Les mouvements volontaires fins et sélectifs via le faisceau corticospinal",
      "Le début, l'amplitude et la vitesse des mouvements, ainsi que la posture et les mouvements involontaires",
      "La sensibilité proprioceptive et vibratoire via les cordons postérieurs",
      "La transmission des informations sensorielles au cortex pariétal",
    ],
    a: 1,
    e: "Système EXTRAPYRAMIDAL : contrôle le DÉBUT, l'AMPLITUDE et la VITESSE des mouvements + responsable de l'activité MOTRICE INVOLONTAIRE (réflexes, posture). Il agit via les ganglions de la base (striatum, pallidum, substance noire). Ses lésions → Parkinson, chorée, dystonie.",
  },

  ,
  // =============================================
  // QUESTIONS MANQUANTES — CH.3 / CH.4 / CH.5
  // Concepts clés absents de la banque
  // =============================================

  // ===== CH.3 — APHASIES : tableau comparatif =====

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "Dans l'aphasie de Broca, quel processus du langage est PRÉSERVÉ ?",
    opts: [
      "L'émission spontanée fluide",
      "La compréhension orale",
      "La répétition",
      "La dénomination",
    ],
    a: 1,
    e: "Aphasie de BROCA : émission NON FLUIDE + compréhension PRÉSERVÉE + répétition NON + dénomination NON. La compréhension est le SEUL processus préservé dans Broca.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "Dans l'aphasie de Wernicke, quel processus du langage est PRÉSERVÉ ?",
    opts: [
      "La compréhension orale",
      "La répétition",
      "L'émission fluide et correcte",
      "Aucun — tous les processus sont atteints",
    ],
    a: 2,
    e: "Aphasie de WERNICKE : émission FLUIDE mais PARAPHASIQUE + compréhension NON + répétition NON + dénomination NON. Seule l'ÉMISSION FLUIDE est préservée (mais son contenu est erroné). Aucun processus n'est totalement intact.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Concernant la dénomination dans les aphasies, laquelle est FAUSSE ?",
    opts: [
      "La dénomination est perturbée dans l'aphasie de Broca",
      "La dénomination est perturbée dans l'aphasie de Wernicke",
      "La dénomination est perturbée dans l'aphasie de conduction",
      "La dénomination est préservée dans l'aphasie globale",
    ],
    a: 3,
    e: "Dans l'aphasie GLOBALE, la dénomination est PERTURBÉE (comme tous les processus). La dénomination est perturbée dans TOUTES les aphasies SAUF l'aphasie NOMINALE qui, par définition, présente une atteinte isolée de la dénomination avec les autres processus intacts.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "vraie",
    q: "Ce qui distingue les aphasies TRANSCORTICALES des aphasies primaires équivalentes, c'est :",
    opts: [
      "Une atteinte plus sévère de la compréhension",
      "Une répétition INTACTE contrairement aux aphasies primaires",
      "Une émission toujours non fluide",
      "Une atteinte bilatérale du réseau périsylvien",
    ],
    a: 1,
    e: "Aphasies TRANSCORTICALES = équivalentes aux aphasies PRIMAIRES (même profil émission/compréhension) MAIS avec une RÉPÉTITION INTACTE. Par exemple, aphasie motrice transcorticale = Broca (non fluide + compréhension OK) mais la RÉPÉTITION est préservée.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "La différence entre aphasie et dysarthrie est :",
    opts: [
      "La dysarthrie est une lésion centrale, l'aphasie est périphérique",
      "L'aphasie est un trouble central du langage, la dysarthrie est un trouble de l'articulation",
      "La dysarthrie touche la compréhension, l'aphasie touche uniquement l'émission",
      "Les deux désignent le même trouble selon les pays",
    ],
    a: 1,
    e: "APHASIE = trouble des mécanismes CENTRAUX du langage (émission, compréhension, répétition, dénomination). DYSARTHRIE = trouble de l'ARTICULATION uniquement (motricité orofaciale). Un patient dysarthrique comprend et construit correctement son langage mais l'articule mal.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Concernant la négligence spatiale unilatérale, laquelle est FAUSSE ?",
    opts: [
      "Le patient ne perçoit pas les stimuli du côté controlatéral à la lésion",
      "Elle survient généralement après une lésion de l'hémisphère droit non dominant",
      "L'anosognosie est l'incapacité à reconnaître son propre déficit",
      "Elle est toujours associée à une hémiplégie complète du côté négligé",
    ],
    a: 3,
    e: "La négligence spatiale peut exister SANS hémiplégie associée, ou avec une hémiplégie légère. La négligence est un trouble ATTENTIONNEL et non moteur. Un patient peut bouger son membre mais ne pas spontanément l'utiliser car il l'ignore.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "Les 3 évolutions cliniques possibles d'une pathologie corticale diffuse sont :",
    opts: [
      "Aiguë, subaiguë et chronique selon la durée des symptômes",
      "Aiguë (syndrome confusionnel ou coma), progression rapide, et chronique (démence)",
      "Motrice, sensitive et mixte selon les systèmes atteints",
      "Focale, multifocale et diffuse selon la topographie lésionnelle",
    ],
    a: 1,
    e: "Pathologie corticale diffuse = 3 évolutions : AIGUË (syndrome confusionnel ou coma), PROGRESSION RAPIDE (ex. Creutzfeldt-Jakob), CHRONIQUE (démence : détérioration progressive, globale, non brutale, sans altération de l'état de veille/sommeil).",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "vraie",
    q: "La démence se distingue du syndrome confusionnel aigu car :",
    opts: [
      "Elle s'installe rapidement en quelques heures avec fluctuation de la conscience",
      "Elle est une détérioration progressive, non brutale, globale, sans altération du niveau de conscience",
      "Elle est toujours réversible avec traitement de la cause déclenchante",
      "Elle touche uniquement la mémoire épisodique sans atteinte des autres fonctions",
    ],
    a: 1,
    e: "Démence (évolution CHRONIQUE) = détérioration PROGRESSIVE, NON BRUTALE, GLOBALE, sans altération du niveau de conscience ni du cycle veille-sommeil. Syndrome confusionnel (délirium) = AIGU, FLUCTUANT, avec altération de la vigilance, souvent RÉVERSIBLE.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "Le SRAA (système réticulaire activateur ascendant) joue un rôle fondamental dans :",
    opts: [
      "La planification des gestes appris et des praxies",
      "Le niveau de vigilance et d'éveil en envoyant des afférences diffuses vers le cortex",
      "La régulation du langage expressif (émission fluide)",
      "La coordination des mouvements fins via le cervelet",
    ],
    a: 1,
    e: "SRAA = système diffus du tronc cérébral avec afférences diffuses vers toutes les structures corticales. Il contrôle le NIVEAU DE VIGILANCE. En cas de défaillance → altération générale du niveau de conscience. Le CONTENU de la conscience dépend lui des deux hémisphères.",
  },

  // ===== CH.4 — TONUS : étiologies + distinctions =====

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "La sclérose latérale primitive (SLP) se distingue de la SLA car :",
    opts: [
      "Elle atteint le 2e motoneurone uniquement avec fasciculations et amyotrophie",
      "Elle atteint le 1er motoneurone uniquement, sans atteinte du 2e motoneurone",
      "Elle atteint les 1er et 2e motoneurones simultanément comme la SLA",
      "Elle touche exclusivement le système extrapyramidal",
    ],
    a: 1,
    e: "SLP = atteinte du 1er MN UNIQUEMENT → spasticité progressive sans fasciculations ni amyotrophie marquée. SLA = atteinte des 1er ET 2e MN → combine spasticité + fasciculations + amyotrophie. Poliomyélite = 2e MN seul → paralysie flasque avec amyotrophie.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "vraie",
    q: "La poliomyélite touche quel(s) motoneurone(s) ?",
    opts: [
      "Le 1er motoneurone uniquement, donnant une spasticité progressive",
      "Le 2e motoneurone uniquement, donnant une paralysie flasque avec amyotrophie",
      "Les 1er et 2e motoneurones simultanément, comme la SLA",
      "Ni le 1er ni le 2e motoneurone, mais le système extrapyramidal",
    ],
    a: 1,
    e: "Poliomyélite = atteinte du 2e MOTONEURONE (corne antérieure de la moelle) → paralysie FLASQUE + aréflexie + amyotrophie MARQUÉE + fasciculations. C'est le tableau classique du 2e MN, opposé à la spasticité du 1er MN.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "fausse",
    q: "Concernant les étiologies PRIMAIRES du syndrome du 1er motoneurone, laquelle est FAUSSE ?",
    opts: [
      "La sclérose latérale primitive est une cause primaire",
      "La paraplégie spastique héréditaire est une cause primaire",
      "La paraparésie spastique tropicale (HTLV-1) est une cause primaire",
      "L'ischémie médullaire est une cause primaire du 1er motoneurone",
    ],
    a: 3,
    e: "L'ischémie médullaire est une cause SECONDAIRE (extrinsèque) du 1er MN. Les causes PRIMAIRES du 1er MN sont : sclérose latérale primitive, paraplégie spastique héréditaire, paraparésie spastique tropicale (HTLV-1), latirisme (neurotoxiques). Les traumatismes et tumeurs = secondaires.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "La tétraplégie se distingue de la paraplégie car :",
    opts: [
      "La tétraplégie touche les deux membres inférieurs, la paraplégie les quatre membres",
      "La tétraplégie touche les quatre membres, la paraplégie les deux membres inférieurs",
      "La tétraplégie est une paralysie flasque, la paraplégie est spastique",
      "La tétraplégie est toujours d'origine traumatique, la paraplégie non",
    ],
    a: 1,
    e: "TÉTRAPLÉGIE = 4 membres (lésion médullaire SUPRA-CERVICALE). PARAPLÉGIE = 2 membres inférieurs (lésion médullaire THORACO-LOMBAIRE). HÉMIPLÉGIE = hémicorps (syndrome pyramidal). MONOPLÉGIE = 1 seul membre.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "vraie",
    q: "Le 1er motoneurone exerce normalement une action :",
    opts: [
      "Activatrice sur le tonus du 2e motoneurone, donc sa lésion donne une hypotonie",
      "Inhibitrice sur le tonus du 2e motoneurone, donc sa lésion libère ce tonus et donne une spasticité",
      "Activatrice sur les réflexes myotatiques, donc sa lésion donne une aréflexie",
      "Identique au 2e motoneurone sur la plaque motrice",
    ],
    a: 1,
    e: "Le 1er MN exerce une action INHIBITRICE sur le tonus du 2e MN. Sa lésion LÈVE cette inhibition → le 2e MN est libéré → SPASTICITÉ + hyperréflexie + Babinski. C'est le mécanisme fondamental expliquant tous les signes du syndrome pyramidal.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "fausse",
    q: "Concernant la voie cortico-spinale (système pyramidal), laquelle est FAUSSE ?",
    opts: [
      "Elle est formée d'une chaîne de 2 neurones (1er et 2e MN)",
      "Le 1er MN naît dans le cortex moteur primaire (aire 4)",
      "La décussation des pyramides se fait au niveau du bulbe rachidien",
      "La voie pyramidale emprunte les cordons postérieurs de la moelle",
    ],
    a: 3,
    e: "La voie pyramidale emprunte le TRACTUS CORTICOSPINAL LATÉRAL (et non les cordons postérieurs qui transportent la proprioception et les vibrations). La décussation se fait au niveau du BULBE RACHIDIEN (décussation des pyramides). Les cordons postérieurs = voie sensitive.",
  },

  // ===== CH.5 — DYSKINÉSIES : distinctions entre les types =====

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "Parmi ces troubles, lesquels sont HYPERKINÉTIQUES ?",
    opts: [
      "Parkinson, parkinsonismes secondaires, bradykinésie",
      "Tremblements, dystonie, chorée, ballisme, myoclonies et athétose",
      "Hypotonie, aréflexie, amyotrophie et fasciculations",
      "Spasticité, clonus, Babinski et hyperréflexie",
    ],
    a: 1,
    e: "Troubles HYPERKINÉTIQUES (mouvements involontaires EXCESSIFS) : tremblements, dystonie, chorée, ballisme, myoclonies, athétose. Troubles HYPOKINÉTIQUES (mouvements INSUFFISANTS) : Parkinson et parkinsonismes. À ne pas confondre avec les signes du 1er MN (pyramidal).",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "fausse",
    q: "Concernant la chorée, laquelle est FAUSSE ?",
    opts: [
      "C'est un trouble hyperkinétique du système extrapyramidal",
      "Les mouvements sont rapides, involontaires et irréguliers",
      "La maladie de Huntington est la cause génétique principale",
      "La chorée est un trouble hypokinétique par excès de dopamine",
    ],
    a: 3,
    e: "La chorée est un trouble HYPERKINÉTIQUE (et NON hypokinétique). Elle est due à une inhibition MOINDRE du noyau strié par l'ACh ou un EXCÈS de DA. Huntington (autosomique dominant) est la cause génétique principale. Autres causes : chorée de Sydenham (rhumatismale).",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "La dystonie se distingue de la chorée car :",
    opts: [
      "La dystonie produit des mouvements rapides et irréguliers, la chorée produit des postures fixes",
      "La dystonie produit des contractions SOUTENUES avec postures inhabituelles, la chorée produit des mouvements rapides et irréguliers",
      "La dystonie est un trouble hypokinétique, la chorée est hyperkinétique",
      "La dystonie touche exclusivement le visage, la chorée touche exclusivement les membres",
    ],
    a: 1,
    e: "DYSTONIE = contractions musculaires SOUTENUES → postures très inhabituelles (extensions forcées, torsions). CHORÉE = mouvements RAPIDES, IRRÉGULIERS, non soutenus, pouvant toucher n'importe quel segment. La distinction clé : durée et nature des mouvements involontaires.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "vraie",
    q: "Le ballisme se distingue de la chorée par :",
    opts: [
      "Le ballisme est plus lent et distal, la chorée est rapide et proximale",
      "Le ballisme est PLUS VIOLENT et AMPLE, touchant les muscles PROXIMAUX des membres",
      "Le ballisme est un trouble hypokinétique, la chorée est hyperkinétique",
      "Le ballisme touche uniquement les muscles du visage et de la nuque",
    ],
    a: 1,
    e: "BALLISME = mouvements BRUSQUES, AMPLES, VIOLENTS, touchant les muscles PROXIMAUX des membres (lancer les membres). Souvent unilatéral = HÉMIBALLISME, causé par une lésion du noyau subthalamique controlatéral. CHORÉE = plus distale, moins violente, multisegmentaire.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "L'athétose se distingue du ballisme par :",
    opts: [
      "L'athétose est rapide et proximale, le ballisme est lent et distal",
      "L'athétose est lente, sinueuse et distale, le ballisme est brusque, ample et proximal",
      "Les deux sont identiques en nature mais diffèrent par leur topographie",
      "L'athétose est un trouble hypokinétique, le ballisme est hyperkinétique",
    ],
    a: 1,
    e: "ATHÉTOSE = mouvements LENTS, SINUEUX, CONTINUS des extrémités DISTALES (doigts, poignets, pieds). BALLISME = mouvements BRUSQUES, AMPLES, des muscles PROXIMAUX. Les deux sont hyperkinétiques mais de nature très différente.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "fausse",
    q: "Concernant les myoclonies, laquelle est FAUSSE ?",
    opts: [
      "Ce sont des contractions brèves et involontaires d'un muscle ou groupe musculaire",
      "Elles peuvent être physiologiques comme les sursauts à l'endormissement",
      "Elles se distinguent du tremblement par leur caractère bref et non rythmique",
      "Elles sont toujours pathologiques et signent une atteinte du cervelet",
    ],
    a: 3,
    e: "Les myoclonies peuvent être PHYSIOLOGIQUES : les sursauts à l'endormissement (myoclonies hypniques) sont normaux. Elles ne signent pas toujours une atteinte du cervelet. Quand pathologiques, leurs causes sont variées (épilepsie, encéphalopathies, maladies métaboliques).",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "Les 3 types de dyskinésies sont :",
    opts: [
      "Primaires, secondaires et iatrogènes selon l'étiologie",
      "Tardives (neuroleptiques), dans Parkinson (manque de dopamine), et paroxystiques (épisodes brefs involontaires)",
      "Hyperkinétiques, hypokinétiques et mixtes selon le niveau d'activité motrice",
      "Focales, segmentaires et généralisées selon la topographie",
    ],
    a: 1,
    e: "3 types de dyskinésies : 1. TARDIVES (utilisation prolongée de neuroleptiques → mouvements répétitifs stéréotypés). 2. DANS PARKINSON (manque de dopamine → mouvements involontaires). 3. PAROXYSTIQUES (épisodes brefs de mouvements choréiques ou dystoniques involontaires).",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "vraie",
    q: "Le tremblement essentiel se distingue du tremblement parkinsonien car :",
    opts: [
      "Le tremblement essentiel disparaît au repos comme le tremblement parkinsonien",
      "Le tremblement essentiel est postural et cinétique, le tremblement parkinsonien est au repos",
      "Le tremblement essentiel est unilatéral et asymétrique comme Parkinson",
      "Le tremblement essentiel est un trouble hypokinétique extrapyramidal",
    ],
    a: 1,
    e: "Tremblement ESSENTIEL = POSTURAL (en maintenant une position) + CINÉTIQUE (lors du mouvement), aggravé lors des tâches précises. Tremblement PARKINSONIEN = AU REPOS, disparaît au mouvement et au sommeil. Différence fondamentale : présence ou absence au repos.",
  },

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "fausse",
    q: "Parkinson est classé parmi les troubles hypokinétiques car :",
    opts: [
      "Il réduit le nombre et la richesse des mouvements volontaires et involontaires",
      "Il augmente l'activité motrice involontaire de façon excessive",
      "Il provoque des fasciculations et une amyotrophie marquée",
      "Il est causé par une lésion du faisceau pyramidal",
    ],
    a: 1,
    e: "PARKINSON = trouble HYPOKINÉTIQUE (réduction des mouvements) : bradykinésie (lenteur), hypokinésie (nombre réduit de mouvements), hypomimie (réduction des mouvements involontaires du visage). À l'OPPOSÉ des troubles HYPERKINÉTIQUES (chorée, ballisme, dystonie) qui produisent des mouvements excessifs.",
  },

  ,
  // =============================================
  // NOUVELLES QUESTIONS
  // Ch.13 — Théories du vieillissement
  // Ch.15 — Premiers mois de la vie
  // =============================================

  // ===== CH.13 — THÉORIES DU VIEILLISSEMENT =====

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "La théorie du raccourcissement des télomères explique le vieillissement par :",
    opts: [
      "L'accumulation de radicaux libres oxydant les membranes cellulaires",
      "La perte irréversible de la capacité de division cellulaire à chaque mitose",
      "L'accumulation d'erreurs dans la synthèse des protéines",
      "La dérégulation du système immunitaire avec l'âge",
    ],
    a: 1,
    e: "TÉLOMÈRES = extrémités des chromosomes qui raccourcissent à chaque division cellulaire. Quand trop courts → apoptose. C'est une théorie MOLÉCULAIRE du vieillissement. Particularité : les cellules tumorales retrouvent la télomérase et deviennent 'immortelles'.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "La théorie des radicaux libres appartient aux théories :",
    opts: [
      "Moléculaires — elle porte sur le raccourcissement des télomères",
      "Cellulaires — les radicaux libres causent des dommages oxydatifs aux cellules",
      "Psychosociales — elle explique le retrait social progressif",
      "Neuroendocrinologiques — elle implique la dérégulation hormonale",
    ],
    a: 1,
    e: "Théorie des RADICAUX LIBRES = théorie CELLULAIRE : les radicaux libres, sous-produits du métabolisme, causent des DOMMAGES OXYDATIFS aux cellules et structures. Appartient au groupe des théories cellulaires avec la lipofuscine, le cross-linking et la théorie membranaire.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "fausse",
    q: "Concernant les théories du vieillissement, laquelle est FAUSSE ?",
    opts: [
      "Les théories moléculaires incluent le raccourcissement des télomères",
      "Les théories cellulaires incluent les radicaux libres et l'accumulation de lipofuscine",
      "La théorie de l'activité est une théorie psychosociale",
      "Les théories biologiques expliquent complètement et à elles seules le vieillissement",
    ],
    a: 3,
    e: "Aucune théorie n'explique COMPLÈTEMENT le vieillissement seule. Le vieillissement est MULTIFACTORIEL : il est influencé par des facteurs biologiques, psychologiques ET sociaux. Les théories sont complémentaires et non exclusives.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "vraie",
    q: "La théorie de l'erreur catastrophique explique le vieillissement par :",
    opts: [
      "Un arrêt brutal de la production d'hormones après 65 ans",
      "L'accumulation d'erreurs dans la synthèse des protéines produisant des protéines défectueuses",
      "Un dysfonctionnement du système immunitaire attaquant les cellules saines",
      "Le raccourcissement progressif des télomères à chaque division cellulaire",
    ],
    a: 1,
    e: "Théorie de l'ERREUR CATASTROPHIQUE : avec l'âge, des erreurs surviennent dans la SYNTHÈSE DES PROTÉINES → production de protéines DÉFECTUEUSES → dysfonctionnement cellulaire progressif. C'est une théorie MOLÉCULAIRE du vieillissement.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "La théorie du détachement (psychosociale) postule que :",
    opts: [
      "Rester actif physiquement et socialement est essentiel pour bien vieillir",
      "Le vieillissement normal implique une diminution progressive des interactions sociales",
      "Les personnes âgées forment une sous-culture avec leurs propres valeurs",
      "La personnalité et les habitudes de vie restent stables pour faciliter l'adaptation",
    ],
    a: 1,
    e: "Théorie du DÉTACHEMENT : le vieillissement normal implique une DIMINUTION PROGRESSIVE des interactions sociales et de la participation aux activités, vue comme une ADAPTATION NATURELLE à la vieillesse. À opposer à la théorie de l'ACTIVITÉ qui préconise le maintien de l'engagement.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "fausse",
    q: "Selon la théorie de l'activité, bien vieillir consiste à :",
    opts: [
      "Réduire progressivement ses activités pour s'adapter à la vieillesse",
      "Rester actif physiquement, mentalement et socialement pour vieillir en bonne santé",
      "Se retirer de la vie sociale pour préserver son énergie",
      "Maintenir une alimentation calorique élevée pour compenser la sarcopénie",
    ],
    a: 0,
    e: "La théorie de l'ACTIVITÉ soutient que RESTER ACTIF physiquement, mentalement et socialement est ESSENTIEL pour vieillir en bonne santé. C'est l'OPPOSÉ de la théorie du détachement. Cette théorie fonde l'approche kinésithérapique en gériatrie (maintien de l'activité physique).",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "vraie",
    q: "La sénescence cellulaire et le vieillissement cellulaire sont liés car :",
    opts: [
      "Les cellules peuvent se diviser indéfiniment sans perte de fonction",
      "Le raccourcissement des télomères empêche la division infinie et peut déclencher l'apoptose",
      "L'apoptose n'intervient pas dans le vieillissement normal",
      "La cause principale du vieillissement cellulaire est l'hyperactivité mitochondriale",
    ],
    a: 1,
    e: "Sénescence cellulaire = perte irréversible de la capacité de division. Les TÉLOMÈRES raccourcissent à chaque mitose. Trop courts → APOPTOSE (mort cellulaire programmée). La désorganisation des MITOCHONDRIES est aussi une cause clé du vieillissement cellulaire.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "Les théories du vieillissement sont classées en 2 grands groupes :",
    opts: [
      "Génétiques et environnementales selon l'origine du vieillissement",
      "Biologiques (cellulaires, moléculaires) et psychosociales",
      "Primaires et secondaires selon leur impact fonctionnel",
      "Réversibles et irréversibles selon leur potentiel thérapeutique",
    ],
    a: 1,
    e: "2 grands groupes : BIOLOGIQUES (théories moléculaires, cellulaires, troubles des systèmes de régulation, inclusives) → expliquent les processus cellulaires et génétiques. PSYCHOSOCIALES (détachement, activité, continuité, sous-culture, vieillissement réussi) → expliquent les aspects psychologiques et sociaux.",
  },

  // ===== CH.15 — PREMIERS MOIS DE LA VIE =====

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "Entre 0 et 3 mois, l'acquisition motrice principale est :",
    opts: [
      "La position assise indépendante et le début du ramper",
      "Le contrôle céphalique en position ventrale avec réflexes primitifs actifs",
      "La station debout avec soutien et les premiers pas",
      "L'assise indépendante et les déplacements à quatre pattes",
    ],
    a: 1,
    e: "0-3 MOIS : le bébé acquiert le CONTRÔLE CÉPHALIQUE en position ventrale (commence à lever la tête) + réflexes PRIMITIFS actifs. C'est la première étape du développement moteur, conforme à la séquence céphalo-caudale.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "La position assise indépendante est normalement acquise vers :",
    opts: ["0 à 3 mois", "4 à 6 mois", "6 à 9 mois", "9 à 12 mois"],
    a: 2,
    e: "ASSISE INDÉPENDANTE = 6 à 9 mois. Les déplacements (ramper, marche à quatre pattes) débutent aussi à cette période. À 4-6 mois = début du retournement et appui sur les avant-bras. À 9-12 mois = station debout avec soutien et premiers pas.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "fausse",
    q: "Concernant les étapes motrices de la première année de vie, laquelle est FAUSSE ?",
    opts: [
      "Le contrôle céphalique précède la position assise",
      "La marche autonome est normalement acquise entre 12 et 15 mois",
      "La position debout avec soutien apparaît entre 9 et 12 mois",
      "La marche autonome est normalement acquise dès 3 mois",
    ],
    a: 3,
    e: "La marche autonome est acquise en moyenne entre 12 et 15 mois, PAS à 3 mois. À 3 mois, l'enfant acquiert uniquement le contrôle céphalique. L'ordre est : contrôle céphalique (0-3m) → retournement/assise soutenue (4-6m) → assise indépendante (6-9m) → debout/premiers pas (9-12m).",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "vraie",
    q: "La période 0-2 ans est critique pour le développement neurologique car :",
    opts: [
      "Le système nerveux est complètement formé dès la naissance et ne peut plus évoluer",
      "Elle se caractérise par une synaptogenèse explosive, une grande plasticité et le développement du contrôle postural progressif",
      "Les réflexes primitifs persistent toute la vie et guident le développement moteur",
      "La myélinisation est déjà totalement achevée à la naissance",
    ],
    a: 1,
    e: "0-2 ANS = SYNAPTOGENÈSE EXPLOSIVE (millions de nouvelles connexions/jour) + grande PLASTICITÉ cérébrale + développement du contrôle postural progressif. Période critique pour les interventions (kiné précoce). Apparition aussi des réflexes posturaux et du langage préverbal.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "L'absence de contrôle céphalique à 4 mois est :",
    opts: [
      "Un signe normal, la tête se contrôle normalement entre 6 et 8 mois",
      "Un signe d'alerte pouvant indiquer une anomalie neurologique comme la PCI",
      "Un signe normal uniquement chez les prématurés",
      "Un signe toujours associé à une hypotonie cérébrale irréversible",
    ],
    a: 1,
    e: "L'absence de CONTRÔLE CÉPHALIQUE à 4 mois est un SIGNE D'ALERTE. De même que l'absence de position assise à 9 mois. Ces retards dans les étapes clés orientent vers une PCI ou une autre anomalie neurologique. La surveillance longitudinale des étapes motrices est essentielle.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "fausse",
    q: "Concernant les réflexes primitifs, laquelle est FAUSSE ?",
    opts: [
      "Ils doivent disparaître à des âges définis selon leur type",
      "Leur persistance au-delà de l'âge attendu est un signe d'alerte neurologique",
      "Le réflexe de Moro doit avoir disparu avant 3-6 mois",
      "La persistance des réflexes primitifs favorise toujours le développement moteur",
    ],
    a: 3,
    e: "La PERSISTANCE des réflexes primitifs au-delà de l'âge attendu GÊNE le développement moteur (elle interfère avec les réactions d'équilibre et le contrôle postural volontaire). C'est un signe d'alerte neurologique, pas un avantage. Exemple : persistance du Moro → empêche la stabilisation posturale.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "Le développement neurologique de 2 à 6 ans se caractérise principalement par :",
    opts: [
      "Synaptogenèse explosive et formation des premières connexions sensorimotrices",
      "Perfectionnement des circuits nerveux, coordination, équilibre et pensée symbolique",
      "Restructuration corticale frontale et pensée abstraite",
      "Spécialisation des réseaux nerveux et motricité coordonnée",
    ],
    a: 1,
    e: "2-6 ANS : PERFECTIONNEMENT des circuits nerveux + développement de la COORDINATION et de l'ÉQUILIBRE + émergence de la PENSÉE SYMBOLIQUE. Phase de raffinement des acquisitions motrices (pas de formation initiale comme à 0-2 ans). Le langage se développe rapidement aussi.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "vraie",
    q: "La synaptogenèse est maximale pendant la période :",
    opts: [
      "De 6 à 12 ans avec spécialisation des réseaux nerveux",
      "De 0 à 2 ans avec formation de millions de connexions nouvelles chaque jour",
      "De 12 à 18 ans avec restructuration corticale frontale",
      "Prénatale uniquement, avant la naissance",
    ],
    a: 1,
    e: "La SYNAPTOGENÈSE (formation de nouvelles synapses) est MAXIMALE entre 0 et 2 ANS : millions de nouvelles connexions par jour. C'est pourquoi cette période est critique pour les interventions thérapeutiques. Cette richesse synaptique est ensuite affinée par élagage synaptique (élimination des connexions inutilisées).",
  },

  ,
  // =============================================
  // QUESTIONS MANQUANTES — concepts clés oubliés
  // À ajouter dans BANK[]
  // =============================================

  // ===== CH.3 — MANQUE : degrés de conscience + évolutions pathologie corticale diffuse =====

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "La stupeur correspond à un niveau d'altération de la conscience où :",
    opts: [
      "Le patient est confus mais répond normalement à tous les stimuli",
      "Le patient ne se réveille qu'à des stimuli intenses et retourne à l'état initial au repos",
      "Le patient ne réagit pas du tout, même à des stimuli douloureux",
      "Le patient est agité et présente des hallucinations",
    ],
    a: 1,
    e: "Stupeur = le patient se réveille UNIQUEMENT à des stimuli INTENSES (douleur, bruit fort) et retourne à son état initial dès que le stimulus cesse. Ordre croissant de gravité : obnubilation → stupeur → coma superficiel → coma profond.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Concernant les niveaux d'altération de la conscience, laquelle est FAUSSE ?",
    opts: [
      "L'obnubilation est une diminution légère à modérée de l'état d'alerte",
      "Le coma superficiel permet encore une réaction à des stimuli sonores ou lumineux",
      "Le coma profond se caractérise par une absence de réponse même à la douleur",
      "La stupeur est moins grave que l'obnubilation",
    ],
    a: 3,
    e: "La stupeur est PLUS GRAVE que l'obnubilation. Ordre de gravité : obnubilation (légère) → stupeur (intermédiaire) → coma superficiel (grave) → coma profond (très grave). Confondre l'ordre de ces niveaux est une erreur classique.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "Les 3 évolutions cliniques possibles d'une pathologie corticale diffuse sont :",
    opts: [
      "Aiguë, subaiguë et chronique selon la vitesse d'installation",
      "Aiguë (syndrome confusionnel/coma), progression rapide, et chronique (démence)",
      "Unilatérale, bilatérale et diffuse selon la topographie",
      "Motrice, sensitive et mixte selon les systèmes atteints",
    ],
    a: 1,
    e: "Pathologie corticale diffuse = 3 évolutions : AIGUË (syndrome confusionnel ou coma), PROGRESSION RAPIDE (ex. maladie de Creutzfeldt-Jakob), CHRONIQUE (démence : détérioration progressive, non brutale et globale, n'affecte pas le cycle veille-sommeil).",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "vraie",
    q: "Concernant la démence comme évolution chronique d'une pathologie corticale diffuse, laquelle est VRAIE ?",
    opts: [
      "Elle affecte d'abord l'état de veille et de sommeil avant les fonctions cognitives",
      "Elle est une détérioration progressive, non brutale et globale sans altération du niveau de conscience",
      "Elle est toujours réversible avec un traitement adapté",
      "Elle débute toujours par une perturbation du langage",
    ],
    a: 1,
    e: "Démence (évolution CHRONIQUE) = détérioration PROGRESSIVE, NON BRUTALE et GLOBALE. Elle N'AFFECTE PAS l'état de veille et de sommeil (contrairement au délirium). Elle touche pensée, raisonnement, mémoire, attention, orientation et langage.",
  },

  // ===== CH.7 — MANQUE : choc spinal complet + choc neurogène + retour de la fonction =====

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "direct",
    q: "Le choc spinal se manifeste notamment par :",
    opts: [
      "Une spasticité immédiate et une hyperréflexie sous le niveau lésé",
      "Une flaccidité, une aréflexie, une rétention urinaire et un iléus paralytique transitoires",
      "Une récupération immédiate des fonctions motrices et sensitives",
      "Une bradycardie isolée sans autres perturbations végétatives",
    ],
    a: 1,
    e: "Choc spinal = FLACCIDITÉ + ARÉFLEXIE + paralysie vésicale (rétention urinaire) + iléus paralytique (distension abdominale) + troubles vasomoteurs. Transitoire : quelques jours à 2-8 semaines. Après le choc → apparition progressive de la spasticité.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "fausse",
    q: "Concernant le choc neurogène dans la lésion médullaire, laquelle est FAUSSE ?",
    opts: [
      "Il se manifeste par une hypotension artérielle et une bradycardie",
      "Il est dû à la perte du tonus vasomoteur par interruption du système sympathique",
      "Il est plus fréquent dans les lésions au-dessus de D4",
      "Il provoque une hypertension artérielle réflexe compensatrice",
    ],
    a: 3,
    e: "Le choc neurogène provoque une HYPOTENSION (pas d'hypertension) par vasodilatation et perte du tonus vasomoteur + BRADYCARDIE par prédominance vagale. Fréquent dans les lésions au-dessus de D4. À distinguer du choc hémorragique (tachycardie + vasoconstriction).",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "vraie",
    q: "Après le choc spinal, le retour de la fonction se fait de manière :",
    opts: [
      "Ascendante, des membres inférieurs vers les membres supérieurs",
      "Descendante, du niveau lésionnel vers le proximal puis le distal",
      "Simultanée dans tous les territoires sous-lésionnels",
      "Uniquement sensitive avant d'être motrice",
    ],
    a: 1,
    e: "Le retour de la fonction après choc spinal se fait de manière DESCENDANTE vers le PROXIMAL. C'est une information clinique importante pour le pronostic et le suivi kinésithérapique. Ne pas confondre avec la progression ascendante du SGB.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "fausse",
    q: "L'iléus paralytique pendant le choc spinal se manifeste par :",
    opts: [
      "Une diarrhée explosive par hyperactivité digestive réflexe",
      "Une distension abdominale et une constipation par paralysie digestive",
      "Une douleur abdominale aiguë avec défense musculaire",
      "Une hémorragie digestive haute par lésion gastrique",
    ],
    a: 1,
    e: "Iléus paralytique = PARALYSIE DIGESTIVE → distension abdominale + constipation + arrêt des matières et des gaz. Complication du choc spinal par atteinte du système nerveux autonome. À surveiller car peut masquer une urgence abdominale associée.",
  },

  // ===== T.8 — MANQUE : 4 éléments exploration système moteur =====

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "direct",
    q: "L'exploration du système moteur comprend 4 éléments dans l'ordre suivant :",
    opts: [
      "Réflexes, force, coordination, marche",
      "Position/trophisme, tonus musculaire, force, réflexes",
      "Sensibilité, tonus, force, coordination",
      "Conscience, attention, praxies, gnosie",
    ],
    a: 1,
    e: "Les 4 éléments de l'exploration motrice sont : 1. POSITION et TROPHISME (atrophies, asymétries), 2. TONUS musculaire (passif), 3. FORCE (active, évaluation régionale 4 membres, proximal et distal), 4. RÉFLEXES (myotatiques, cutanés). Ordre à respecter à l'examen.",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "fausse",
    q: "Concernant l'exploration du système moteur, laquelle est FAUSSE ?",
    opts: [
      "Le trophisme évalue la masse musculaire et les éventuelles atrophies",
      "Le tonus est évalué de façon passive en mobilisant le membre sans participation active",
      "La force est évaluée de manière régionale en comparant les deux côtés",
      "Le tonus est évalué uniquement lors de contractions volontaires maximales",
    ],
    a: 3,
    e: "Le TONUS musculaire est évalué de façon PASSIVE (mobilisation par l'examinateur, sans contraction volontaire du patient). C'est ce qui permet de détecter la spasticité (résistance vitesse-dépendante) ou la rigidité (résistance constante) à l'examen.",
  },

  // ===== T.11 — MANQUE : 4 formes évolutives SEP + CIS + pathogénie =====

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "direct",
    q: "La forme secondairement progressive (SP) de la SEP se caractérise par :",
    opts: [
      "Une progression continue du handicap dès le début sans poussées",
      "Des poussées initiales puis une progression continue sans retour à la normale",
      "Des exacerbations sur un fond de progression continue",
      "Un seul épisode neurologique isolé sans critère de dissémination",
    ],
    a: 1,
    e: "SEP SECONDAIREMENT PROGRESSIVE (SP) = commence comme la forme RR (poussées + récupération) puis évolue vers une PROGRESSION CONTINUE. Environ 40% des patients RR développent cette forme après 6-10 ans d'évolution.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "direct",
    q: "Le syndrome cliniquement isolé (CIS) dans la SEP correspond à :",
    opts: [
      "Une forme progressive récurrente avec exacerbations fréquentes",
      "Un premier épisode neurologique isolé ne remplissant pas encore les critères de dissémination",
      "Une forme rémittente-récurrente stabilisée sans nouvelles poussées",
      "Une forme progressive primaire débutante avec atteinte médullaire",
    ],
    a: 1,
    e: "CIS (syndrome cliniquement isolé) = PREMIER épisode neurologique attribuable à une démyélinisation du SNC, ne remplissant PAS encore les critères de dissémination dans l'espace et le temps. Il peut évoluer ou non vers une SEP définie. Surveiller par IRM.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "vraie",
    q: "Concernant la pathogénie de la SEP, laquelle est VRAIE ?",
    opts: [
      "Une infection bactérienne directe détruit la myéline sans composante immunitaire",
      "Une prédisposition génétique et un facteur environnemental induisent des lymphocytes T autoréactifs avec une période de latence de 10 à 20 ans",
      "La SEP est une maladie héréditaire transmise de façon autosomique dominante",
      "Les lésions sont causées uniquement par des anticorps sans participation des lymphocytes T",
    ],
    a: 1,
    e: "SEP : hypothèse actuelle = PRÉDISPOSITION GÉNÉTIQUE + FACTEUR ENVIRONNEMENTAL inconnu → LYMPHOCYTES T AUTORÉACTIFS attaquant la myéline. PÉRIODE DE LATENCE de 10 à 20 ans entre la sensibilisation et les premières manifestations cliniques.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "fausse",
    q: "Concernant les 4 formes évolutives de la SEP, laquelle est FAUSSE ?",
    opts: [
      "La forme RR se caractérise par des poussées avec disparition totale ou partielle des symptômes",
      "La forme SP survient chez environ 40% des patients RR après 6 à 10 ans",
      "La forme PP évolue de façon progressive dès le début sans poussées distinctes",
      "La forme PR est la plus fréquente et touche principalement les femmes jeunes",
    ],
    a: 3,
    e: "La forme PR (progressive récurrente) = forme RARE : progression continue avec des exacerbations aiguës surajoutées. La forme la plus FRÉQUENTE est la RR (rémittente-récurrente). La forme PR n'est pas la plus fréquente.",
  },

  // ===== T.16 — MANQUE : définition précise PCI + lésion non évolutive mais manifestations qui changent =====

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "vraie",
    q: "Concernant la définition de la PCI, laquelle est VRAIE ?",
    opts: [
      "La lésion cérébrale est évolutive et les manifestations cliniques sont stables dans le temps",
      "La lésion cérébrale est non évolutive mais ses manifestations cliniques peuvent changer avec la croissance",
      "La PCI touche uniquement le système moteur sans autres déficits associés",
      "La PCI est toujours d'origine périnatale uniquement",
    ],
    a: 1,
    e: "PCI : la LÉSION est NON ÉVOLUTIVE (ne s'aggrave pas dans le temps). Mais ses MANIFESTATIONS CLINIQUES PEUVENT CHANGER avec la croissance de l'enfant. De plus, la PCI est multidimensionnelle : elle peut s'accompagner de troubles sensoriels, cognitifs et communicatifs.",
  },

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "fausse",
    q: "Concernant la PCI, laquelle est FAUSSE ?",
    opts: [
      "C'est un trouble permanent du mouvement et de la posture",
      "Elle est causée par une lésion cérébrale survenue au cours du développement",
      "Elle peut s'accompagner de troubles sensoriels, cognitifs et de la communication",
      "La lésion cérébrale est évolutive et progresse avec l'âge",
    ],
    a: 3,
    e: "La lésion cérébrale dans la PCI est NON ÉVOLUTIVE : elle ne progresse pas avec l'âge. Ce qui peut changer avec la croissance, ce sont les MANIFESTATIONS CLINIQUES. C'est une distinction fondamentale pour comprendre la PCI et la différencier des maladies neurodégénératives.",
  },

  // ===== CH.10 — MANQUE : métastase précoce/tardive + éléments fondamentaux métastasisation =====

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "direct",
    q: "Les éléments fondamentaux de la métastasisation sont :",
    opts: [
      "Mutation génétique, prolifération locale, nécrose tumorale",
      "Perte d'adhérence cellulaire, protéolyse et accès aux vaisseaux par micro-amas cellulaires",
      "Angiogenèse, immunosuppression et sécrétion hormonale ectopique",
      "Invasion lymphatique directe, embolisation individuelle et colonisation distante",
    ],
    a: 1,
    e: "Éléments fondamentaux de la métastasisation : 1. PERTE D'ADHÉRENCE cellulaire. 2. PROTÉOLYSE (permet la migration dans la matrice). 3. ACCÈS AUX VAISSEAUX et embolisation proximale. Important : c'est un MICRO-AMAS de cellules qui embolise, pas une cellule isolée.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "fausse",
    q: "Concernant les métastases, laquelle est FAUSSE ?",
    opts: [
      "Elles peuvent se propager par voie hématogène, lymphatique ou transcellulaire",
      "La localisation des métastases dépend de facteurs anatomiques, physiologiques et du tropisme tumoral",
      "Les métastases sont toujours un phénomène tardif survenant uniquement aux stades avancés",
      "Certaines tumeurs expriment des protéines qui facilitent une métastasisation précoce",
    ],
    a: 2,
    e: "Les métastases étaient traditionnellement considérées comme un phénomène TARDIF mais certaines tumeurs expriment des protéines qui facilitent une MÉTASTASISATION PRÉCOCE. Ce n'est donc pas toujours un phénomène tardif, ce qui a des implications pour la prise en charge.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "direct",
    q: "Le tropisme tumoral explique pourquoi :",
    opts: [
      "Toutes les tumeurs malignes métastasent dans les mêmes organes cibles",
      "Certaines tumeurs métastasent préférentiellement dans des organes spécifiques selon des interactions moléculaires",
      "Les métastases ne surviennent que dans les organes adjacents à la tumeur primitive",
      "La voie lymphatique est toujours préférée à la voie hématogène",
    ],
    a: 1,
    e: "Le TROPISME tumoral (théorie sol et semences de Paget) = certaines tumeurs métastasent préférentiellement dans des organes SPÉCIFIQUES selon des interactions moléculaires entre cellules tumorales et microenvironnement. Exemples : mélanome → foie ; sein → os.",
  },

  // QUESTIONS COURTES,

  // =============================================
  // QUESTIONS GÉNÉRALES DE COMPRÉHENSION
  // Type partiel — concepts clés sans ultra-détails
  // =============================================

  // ===== CH.6 — LÉVODOPA ET TRAITEMENT PARKINSON =====

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "direct",
    q: "La lévodopa est le traitement de référence de Parkinson car :",
    opts: [
      "Elle bloque les récepteurs dopaminergiques dans le striatum",
      "Elle est le précurseur de la dopamine et traverse la barrière hémato-encéphalique (BHE)",
      "Elle stimule directement les neurones dopaminergiques de la substance noire",
      "Elle détruit les corps de Lewy responsables de la dégénérescence neuronale",
    ],
    a: 1,
    e: "La DOPAMINE elle-même ne traverse PAS la BHE. La LÉVODOPA (précurseur de la dopamine) traverse la BHE puis est convertie en dopamine dans le cerveau. C'est son mécanisme d'action clé dans Parkinson.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "fausse",
    q: "Concernant la lévodopa dans Parkinson, laquelle est FAUSSE ?",
    opts: [
      "C'est le précurseur de la dopamine",
      "Elle traverse la barrière hémato-encéphalique contrairement à la dopamine",
      "Elle est utilisée pour compenser le déficit en dopamine",
      "Une réponse significative à la lévodopa est un critère diagnostique du Parkinson idiopathique",
    ],
    a: 1,
    e: "La lévodopa traverse la BHE grâce au transporteur des acides aminés. C'est précisément PARCE QUE la dopamine ne traverse PAS la BHE qu'on utilise son précurseur. Une BONNE RÉPONSE à la lévodopa est effectivement un critère diagnostique du Parkinson idiopathique.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "vraie",
    q: "Parmi les problèmes liés à l'utilisation prolongée de la lévodopa, lequel est VRAI ?",
    opts: [
      "Elle guérit définitivement la maladie de Parkinson si prise tôt",
      "Elle n'a aucun effet secondaire car c'est une molécule naturelle",
      "Sa demi-vie est longue ce qui permet une prise unique journalière",
      "Elle peut provoquer des phénomènes ON-OFF et des dyskinésies au pic de la dose",
    ],
    a: 3,
    e: "Problèmes de la lévodopa au long cours : demi-vie COURTE, phénomènes ON-OFF (alternance efficace/inefficace), DYSKINÉSIES au pic de dose (mouvements involontaires), réduction progressive de l'effet. Ce n'est pas un traitement curatif.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "direct",
    q: "Les 2 principaux critères cliniques pour diagnostiquer un syndrome parkinsonien sont :",
    opts: [
      "Tremblements et démence précoce",
      "Rigidité et troubles de la marche uniquement",
      "Bradykinésie associée à un tremblement au repos ou une rigidité",
      "Hypomimie et instabilité posturale uniquement",
    ],
    a: 2,
    e: "Diagnostic clinique du parkinsonisme : BRADYKINÉSIE (obligatoire) + TREMBLEMENT AU REPOS et/ou RIGIDITÉ EN ROUE DENTÉE. L'amélioration significative avec la lévodopa renforce le diagnostic de Parkinson idiopathique. L'instabilité posturale vient plus tard.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "fausse",
    q: "La maladie de Parkinson est une maladie dégénérative car :",
    opts: [
      "Elle détruit progressivement les neurones dopaminergiques de la substance noire",
      "Sa cause est une infection virale détruisant les neurones progressivement",
      "Elle est uniquement due à une prédisposition génétique connue",
      "Elle est causée par un manque de sérotonine dans le système limbique",
    ],
    a: 1,
    e: "Parkinson = mort PROGRESSIVE des neurones DOPAMINERGIQUES de la SUBSTANCE NOIRE (pars compacta) avec accumulation de dépôts d'ALPHA-SYNUCLÉINE (corps de Lewy). La cause primaire reste INCONNUE dans la majorité des cas (idiopathique).",
  },

  // ===== CH.10 — CANCER : GÉNÉRAL =====

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "direct",
    q: "La différence principale entre une tumeur BÉNIGNE et une tumeur MALIGNE est :",
    opts: [
      "La taille : les tumeurs malignes sont toujours plus grandes",
      "La douleur : les tumeurs malignes sont toujours douloureuses",
      "La capacité d'invasion et de métastase : les tumeurs malignes envahissent et métastasent, les bénignes non",
      "La vitesse de croissance : les tumeurs bénignes poussent toujours moins vite",
    ],
    a: 2,
    e: "Tumeur BÉNIGNE = se développe uniquement LOCALEMENT, sans invasion ni métastases. Tumeur MALIGNE = envahit les tissus voisins, pénètre dans les vaisseaux et MÉTASTASE à distance. Cette capacité d'invasion et de dissémination est la différence fondamentale.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "vraie",
    q: "Le syndrome constitutionnel du cancer (symptômes B) inclut :",
    opts: [
      "Fièvre, douleur localisée et paralysie progressive",
      "Confusion, hallucinations et troubles du comportement",
      "Hypertension, tachycardie et œdèmes des membres inférieurs",
      "Asthénie, anorexie, perte de poids, fièvre et transpiration nocturne",
    ],
    a: 3,
    e: "Syndrome CONSTITUTIONNEL (symptômes B) = ASTHÉNIE (fatigue) + ANOREXIE (perte d'appétit) + PERTE DE POIDS + FIÈVRE + TRANSPIRATION NOCTURNE. Lié à l'hypercatabolisme tumoral et aux pyrogènes endogènes. Ce sont les manifestations générales du cancer.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "fausse",
    q: "Concernant les manifestations locales d'une tumeur, laquelle est FAUSSE ?",
    opts: [
      "La tumeur peut créer une masse palpable dans l'organe",
      "La tumeur peut comprimer les structures voisines",
      "La tumeur peut obstruer les organes creux voisins",
      "Les manifestations locales n'apparaissent que si la tumeur a déjà métastasé",
    ],
    a: 3,
    e: "Les manifestations LOCALES peuvent apparaître sans que la tumeur ait métastasé. Manifestations locales : MASSE étrangère, DOULEUR (compression/irritation), INSUFFISANCE FONCTIONNELLE, sténose des organes creux, ulcération tumorale avec nécrose et hémorragie.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "direct",
    q: "Les facteurs de risque exogènes du cancer peuvent être classés en :",
    opts: [
      "Primaires et secondaires selon leur importance",
      "Évitables et non évitables selon la prévention possible",
      "Physiques, chimiques et biologiques",
      "Aigus et chroniques selon la durée d'exposition",
    ],
    a: 2,
    e: "Facteurs exogènes cancérigènes : PHYSIQUES (rayonnements ionisants, UV), CHIMIQUES (amiante, benzène, arsenic, tabac, agents alkylants), BIOLOGIQUES (virus oncogènes : HPV, EBV, HBV/HCV). Ces 3 catégories sont testables en partiel.",
  },

  {
    ch: "Ch.10",
    label: "Patient Oncologique",
    type: "vraie",
    q: "La dissémination d'une tumeur maligne peut se faire par :",
    opts: [
      "Voie respiratoire uniquement dans les cancers pulmonaires",
      "Voie unique hématogène pour tous les types de cancers",
      "Contact direct avec le patient atteint car le cancer est contagieux",
      "Voie hématogène, voie lymphatique et voie transcellulaire",
    ],
    a: 3,
    e: "3 voies de dissémination métastatique : HÉMATOGÈNE (par les artères et veines), LYMPHATIQUE (vers les ganglions), TRANSCELLULAIRE (dans les cavités comme la plèvre, le péritoine, le péricarde). Le cancer N'est PAS contagieux.",
  },

  // ===== CH.14 — ALZHEIMER GÉNÉRAL =====

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "direct",
    q: "La maladie d'Alzheimer est causée principalement par :",
    opts: [
      "Un déficit en dopamine dans les ganglions de la base",
      "Une démyélinisation progressive du système nerveux central",
      "Une accumulation de plaques amyloïdes et de dégénérescences neurofibrillaires dans le cortex",
      "Une infection virale chronique des neurones hippocampaux",
    ],
    a: 2,
    e: "Alzheimer = double lésion histopathologique obligatoire : 1. PLAQUES AMYLOÏDES (dépôts extracellulaires de bêta-amyloïde). 2. DÉGÉNÉRESCENCES NEUROFIBRILLAIRES (accumulation intracellulaire de protéine Tau hyperphosphorylée). Ces deux lésions confirment le diagnostic post-mortem.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "fausse",
    q: "Dans la maladie d'Alzheimer, laquelle est FAUSSE ?",
    opts: [
      "La mémoire épisodique (souvenirs récents) est atteinte précocement",
      "Le langage se détériore progressivement avec la maladie",
      "La mémoire procédurale (gestes automatiques) est longtemps préservée",
      "Le langage est préservé tout au long de la maladie",
    ],
    a: 3,
    e: "Dans Alzheimer, le LANGAGE est ATTEINT (manque du mot, appauvrissement progressif). C'est dans la DÉMENCE DE PARKINSON que le langage est préservé longtemps. La MÉMOIRE PROCÉDURALE (vélo, piano) est longtemps préservée dans Alzheimer — c'est une confusion classique.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "vraie",
    q: "La règle des tiers pour la détérioration cognitive légère (DCL) signifie que :",
    opts: [
      "Un tiers des patients ont moins de 70 ans au diagnostic",
      "Un tiers des symptômes sont moteurs, un tiers cognitifs, un tiers comportementaux",
      "Un tiers évolue vers une démence, un tiers reste stable, un tiers s'améliore",
      "Un tiers des patients développent une Alzheimer, un tiers une vasculaire, un tiers autre",
    ],
    a: 2,
    e: "Règle des TIERS de la DCL : 1/3 évolue vers une DÉMENCE, 1/3 reste STABLE, 1/3 s'AMÉLIORE. C'est pourquoi la DCL nécessite un suivi régulier — son évolution est imprévisible. Elle ne progresse pas toujours vers Alzheimer.",
  },

  // ===== CH.12 — SGB GÉNÉRAL =====

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "direct",
    q: "Le SGB est le plus souvent déclenché par :",
    opts: [
      "Une exposition prolongée à des toxines industrielles",
      "Une infection préalable (bactérienne ou virale) qui déclenche une réponse auto-immune croisée",
      "Un traumatisme médullaire cervical",
      "Une maladie génétique héréditaire à transmission autosomique récessive",
    ],
    a: 1,
    e: "SGB est déclenché dans 2/3 des cas par une INFECTION PRÉALABLE (bactérienne : Campylobacter jejuni, ou virale : CMV, EBV). La réponse immune contre l'agent infectieux attaque par mimétisme moléculaire les composants du nerf périphérique.",
  },

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "fausse",
    q: "Concernant l'évolution du SGB, laquelle est FAUSSE ?",
    opts: [
      "La paralysie atteint son maximum en 2 à 4 semaines en général",
      "La récupération peut prendre plusieurs mois",
      "La plupart des patients récupèrent bien mais certains gardent des séquelles",
      "Le SGB est toujours fatal sans traitement dans les 48 heures",
    ],
    a: 3,
    e: "Le SGB n'est PAS toujours fatal. La paralysie atteint son MAXIMUM en 2-4 semaines puis RÉCUPÉRATION progressive sur plusieurs mois. La mortalité est environ 5% (liée à la paralysie respiratoire ou aux complications autonomiques). La majorité des patients récupèrent bien.",
  },

  // ===== T.11 — SEP GÉNÉRAL =====

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "direct",
    q: "La SEP est qualifiée de maladie disséminée dans l'espace et le temps car :",
    opts: [
      "Elle touche plusieurs patients dans une même région géographique",
      "Elle évolue différemment selon les continents",
      "Elle produit des lésions dans plusieurs zones du SNC à des moments différents",
      "Elle a une durée d'évolution variable d'un patient à l'autre",
    ],
    a: 2,
    e: "SEP = DISSÉMINÉE dans l'ESPACE (plusieurs zones du SNC atteintes : cerveau, moelle, nerf optique) ET dans le TEMPS (lésions d'âges différents, poussées successives). Ce sont les 2 critères de McDonald pour poser le diagnostic.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "vraie",
    q: "Le signe d'Uhthoff dans la SEP est important à connaître pour le kiné car :",
    opts: [
      "Il indique que le patient peut nager en eau froide sans risque",
      "Il justifie l'utilisation de la balnéothérapie chaude dans la rééducation",
      "Il signifie que la chaleur aggrave transitoirement les symptômes et doit être évitée",
      "Il permet de diagnostiquer une poussée active nécessitant des corticoïdes",
    ],
    a: 2,
    e: "UHTHOFF : la CHALEUR aggrave TRANSITOIREMENT les symptômes de la SEP car elle ralentit encore plus la conduction dans les axones démyélinisés. Le KINÉ doit donc ÉVITER la balnéothérapie chaude, les saunas, l'hyperthermie lors des séances. L'effet est RÉVERSIBLE au retour à la température normale.",
  },

  // ===== CH.13 — GÉRIATRIE GÉNÉRAL =====

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "Le vieillissement normal est caractérisé par :",
    opts: [
      "Une maladie inévitable qui nécessite un traitement systématique après 65 ans",
      "Un processus dynamique, continu et irréversible de perte des mécanismes de réserve de l'organisme",
      "Une dégénérescence uniforme identique pour tous les organes et tous les individus",
      "Un arrêt brutal de certaines fonctions à un âge précis identique pour tous",
    ],
    a: 1,
    e: "Vieillissement = processus DYNAMIQUE, CONTINU et IRRÉVERSIBLE entraînant une PERTE DES MÉCANISMES DE RÉSERVE. Ce processus est à un RYTHME PROPRE à chaque organe et chaque individu — c'est pourquoi la variabilité interindividuelle est grande. Ce n'est PAS une maladie.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "fausse",
    q: "Concernant la mémoire chez la personne âgée, laquelle est FAUSSE ?",
    opts: [
      "La mémoire à court terme peut être légèrement affectée par le vieillissement normal",
      "Un oubli bénin occasionnel est normal chez la personne âgée",
      "Une perte de mémoire significative avec retentissement sur la vie quotidienne est toujours normale",
      "La démence se distingue d'un oubli bénin par son retentissement sur les activités de vie quotidienne",
    ],
    a: 2,
    e: "Une perte de mémoire SIGNIFICATIVE avec RETENTISSEMENT SUR LA VIE QUOTIDIENNE N'est PAS normale. Un oubli bénin occasionnel est normal. Quand les oublis perturbent les AVQ et que d'autres fonctions cognitives sont atteintes → évaluation pour démence.",
  },

  // ===== T.19 — MALADIES NEUROMUSCULAIRES GÉNÉRAL =====

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "direct",
    q: "La faiblesse musculaire dans la dermatomyosite prédomine dans :",
    opts: [
      "Les muscles distaux des membres (main, pied)",
      "Les muscles faciaux avec ptôsis bilatéral",
      "Les muscles proximaux des membres (épaules, hanches)",
      "Les muscles respiratoires uniquement",
    ],
    a: 2,
    e: "Dermatomyosite (comme la polymyosite) = faiblesse PROXIMALE : difficultés à se lever d'une chaise, monter les escaliers, lever les bras. La faiblesse DISTALE = plutôt neuropathies périphériques. Les signes cutanés (érythème héliotrope, papules de Gottron) sont pathognomoniques de la dermatomyosite.",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "vraie",
    q: "Le signe de Gowers dans la myopathie de Duchenne témoigne d'une faiblesse :",
    opts: [
      "Des muscles distaux des membres inférieurs avec steppage",
      "Des muscles oculomoteurs avec ptôsis",
      "Des muscles respiratoires avec réduction de la capacité vitale",
      "Des muscles proximaux : l'enfant utilise ses mains pour grimper le long de ses jambes pour se redresser",
    ],
    a: 3,
    e: "Signe de GOWERS : l'enfant se lève du sol en se mettant à quatre pattes puis utilise ses mains pour 'grimper le long de ses propres jambes'. Témoigne d'une FAIBLESSE SÉVÈRE des muscles PROXIMAUX de la ceinture pelvienne. Classique dans la DMD.",
  },

  // ===== CH.15 — PLASTICITÉ GÉNÉRAL =====

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "Pourquoi dit-on que le cerveau de l'enfant est plus plastique que celui de l'adulte ?",
    opts: [
      "Parce que le cerveau de l'enfant est plus petit et donc plus facilement réorganisable",
      "Parce que le cerveau de l'adulte ne produit plus de nouveaux neurones",
      "Parce que les connexions et circuits ne sont pas encore totalement fixés et peuvent se réorganiser plus facilement",
      "Parce que les enfants apprennent plus vite et ont donc un cerveau plus efficace",
    ],
    a: 2,
    e: "Plasticité cérébrale pédiatrique : les connexions synaptiques ne sont pas encore totalement FIXÉES → le cerveau peut SE RÉORGANISER et compenser les lésions plus facilement. Avec l'âge, les circuits se SPÉCIALISENT et STABILISENT → moins de flexibilité. C'est le fondement de la rééducation précoce.",
  },

  // ===== QUESTIONS TRANSVERSALES =====

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "En pratique clinique, comment distingue-t-on rapidement une atteinte du 1er MN d'une atteinte du 2e MN ?",
    opts: [
      "Par l'imagerie IRM uniquement, impossible cliniquement",
      "Le 1er MN = paralysie spastique + réflexes vifs ; le 2e MN = paralysie flasque + réflexes abolis",
      "Le 1er MN = paralysie flasque + fasciculations ; le 2e MN = paralysie spastique",
      "Par le bilan sanguin : élévation des CPK pour le 2e MN uniquement",
    ],
    a: 1,
    e: "Cliniquement : 1er MN = paralysie SPASTIQUE + réflexes EXALTÉS + Babinski POSITIF + PAS de fasciculations. 2e MN = paralysie FLASQUE + réflexes ABOLIS + fasciculations PRÉSENTES + amyotrophie MARQUÉE. Cette distinction est essentielle au lit du patient AVANT l'imagerie.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "direct",
    q: "Un patient avec une lésion médullaire a perdu la sensibilité à la douleur à gauche mais garde la motricité et la proprioception gauches intactes. Quelle lésion évoquer ?",
    opts: [
      "Syndrome médullaire antérieur affectant les 2/3 antérieurs de la moelle",
      "Syndrome médullaire postérieur affectant uniquement les cordons postérieurs",
      "Syndrome de Brown-Séquard avec hémisection du côté DROIT de la moelle",
      "Syndrome médullaire centromédullaire avec préservation sacrée",
    ],
    a: 2,
    e: "Perte douleur/température à GAUCHE + motricité/proprioception GAUCHE intactes = BROWN-SÉQUARD avec lésion côté DROIT. La douleur/température croise → perte controlatérale. La motricité/proprioception ne croisent pas dans la moelle → atteinte IPSILATÉRALE à la lésion.",
  },

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "vraie",
    q: "La rigidité parkinsonienne et la spasticité sont deux types d'hypertonie différents car :",
    opts: [
      "La rigidité est uniquement présente aux membres inférieurs, la spasticité uniquement aux membres supérieurs",
      "La rigidité touche uniquement les extenseurs, la spasticité uniquement les fléchisseurs",
      "La rigidité est d'origine centrale comme la spasticité mais au niveau pyramidal",
      "La rigidité est constante (indépendante de la vitesse) et d'origine extrapyramidale ; la spasticité est vitesse-dépendante et pyramidale",
    ],
    a: 3,
    e: "RIGIDITÉ (extrapyramidale) = CONSTANTE quelle que soit la vitesse + signe de la roue dentée ou tuyau de plomb. SPASTICITÉ (pyramidale) = VITESSE-DÉPENDANTE + signe de la lame de canif. Mécanismes ET traitements différents. Distinction clinique fondamentale.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "Un patient après un AVC ne reconnaît plus les visages de ses proches malgré une vision intacte. De quoi s'agit-il ?",
    opts: [
      "D'une aphasie nominale : il ne peut plus nommer les personnes",
      "D'une apraxie : il ne peut plus réaliser les gestes de salutation",
      "D'une prosopagnosie : une agnosie spécifique à la reconnaissance des visages",
      "D'un syndrome frontal avec trouble de la mémoire de travail",
    ],
    a: 2,
    e: "PROSOPAGNOSIE = agnosie spécifique à la RECONNAISSANCE DES VISAGES malgré une vision intacte. C'est une forme d'AGNOSIE visuelle (incapacité à reconnaître malgré des fonctions sensitives intactes). Lésion des zones occipito-temporales droites. Ce n'est pas une aphasie car le langage est intact.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "fausse",
    q: "Concernant la SEP et ses manifestations, laquelle est FAUSSE ?",
    opts: [
      "La fatigue est un symptôme très fréquent dans la SEP",
      "Les troubles cognitifs peuvent apparaître au cours de l'évolution",
      "La dépression est fréquente chez les patients atteints de SEP",
      "La SEP touche principalement les personnes âgées de plus de 60 ans",
    ],
    a: 3,
    e: "La SEP touche PRÉFÉRENTIELLEMENT les JEUNES ADULTES entre 20 et 30 ans — c'est la 2e cause d'invalidité neurologique chez les jeunes après les traumatismes. La fatigue, les troubles cognitifs et la dépression sont des symptômes fréquents mais non spécifiques de la SEP.",
  },

  // ===== CH.3 — MÉMOIRE & SYNDROMES =====

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "L'amnésie antérograde se définit comme :",
    opts: [
      "La perte des souvenirs antérieurs à l'événement déclencheur",
      "L'incapacité à acquérir de nouveaux souvenirs après l'événement lésionnel",
      "La perte globale de tous les souvenirs sans distinction temporelle",
      "Une confusion temporelle où passé et présent sont mélangés",
    ],
    a: 1,
    e: "AMNÉSIE ANTÉROGRADE = incapacité à acquérir de NOUVEAUX souvenirs APRÈS l'événement lésionnel. AMNÉSIE RÉTROGRADE = perte des souvenirs ANTÉRIEURS à l'événement. L'hippocampe joue un rôle clé dans la consolidation des nouveaux souvenirs.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Concernant la mémoire et ses troubles, laquelle est FAUSSE ?",
    opts: [
      "L'amnésie antérograde est l'incapacité à acquérir de nouveaux souvenirs",
      "L'amnésie rétrograde affecte les souvenirs antérieurs à l'événement déclencheur",
      "La fabulation est une invention inconsciente pour combler les lacunes de mémoire",
      "L'amnésie globale transitoire est un trouble permanent et irréversible",
    ],
    a: 3,
    e: "L'amnésie GLOBALE TRANSITOIRE est TEMPORAIRE (quelques heures) et RÉVERSIBLE. La fabulation = invention inconsciente de souvenirs pour combler les lacunes (le patient ne sait pas qu'il invente). Les amnésies peuvent avoir des étiologies métaboliques, traumatiques, vasculaires ou psychogènes.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "direct",
    q: "Le réseau limbique (hippocampe, amygdale, thalamus) est impliqué principalement dans :",
    opts: [
      "La planification des mouvements volontaires fins",
      "Le contrôle des mouvements involontaires automatiques",
      "L'acquisition et le stockage de la mémoire à court terme et les émotions",
      "La reconnaissance des stimuli sensoriels et les gnosies",
    ],
    a: 2,
    e: "Réseau LIMBIQUE = impliqué dans le DÉCLENCHEMENT DES ÉMOTIONS et l'ACQUISITION/STOCKAGE de la MÉMOIRE À COURT TERME. Structures : hippocampe, cortex olfactif, amygdale, thalamus, hypothalamus, noyau du corps strié. Sa lésion → amnésie antérograde sévère.",
  },

  // ===== CH.4 — TONUS GÉNÉRAL =====

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "direct",
    q: "L'hypotonie se distingue de la spasticité car :",
    opts: [
      "L'hypotonie donne des réflexes exaltés et un Babinski positif",
      "L'hypotonie est une diminution du tonus musculaire avec réflexes diminués ou abolis",
      "L'hypotonie est une forme légère de spasticité",
      "L'hypotonie est toujours causée par une lésion du 1er motoneurone",
    ],
    a: 1,
    e: "HYPOTONIE = DIMINUTION du tonus musculaire + réflexes DIMINUÉS ou abolis + membre flasque. SPASTICITÉ = AUGMENTATION du tonus (hypertonie) + réflexes EXALTÉS. L'hypotonie = signe fréquent du 2e MN mais aussi du cervelet et de certaines myopathies.",
  },

  {
    ch: "Ch.4",
    label: "Tonus & Mouvement",
    type: "vraie",
    q: "La SLA (maladie de Charcot) est particulière car :",
    opts: [
      "Elle n'atteint que les muscles respiratoires",
      "Elle se guérit spontanément en quelques mois",
      "Elle épargne toujours les fonctions intellectuelles et sphinctériennes",
      "Elle combine des signes du 1er MN (spasticité) ET du 2e MN (fasciculations/amyotrophie)",
    ],
    a: 3,
    e: "SLA = maladie NEURODÉGÉNÉRATIVE PROGRESSIVE qui atteint simultanément le 1er MN (spasticité, hyperréflexie, Babinski) ET le 2e MN (fasciculations, amyotrophie marquée). Ce caractère MIXTE est sa caractéristique principale. Évolution vers paralysie respiratoire.",
  },

  // ===== CH.5 — DYSKINÉSIES GÉNÉRAL =====

  {
    ch: "Ch.5",
    label: "Dyskinésies",
    type: "direct",
    q: "Un patient présente des mouvements involontaires survenant sur un fond de progression continue. De quel type de dyskinésie s'agit-il ?",
    opts: [
      "Dyskinésies tardives liées aux neuroleptiques",
      "Dyskinésies paroxystiques par épisodes brefs",
      "Dyskinésies dans Parkinson par manque de dopamine",
      "Dyskinésies essentielles par tremblement postural",
    ],
    a: 2,
    e: "DYSKINÉSIES DANS PARKINSON = mouvements involontaires survenant sur fond de MANQUE DE DOPAMINE. À distinguer des dyskinésies TARDIVES (neuroleptiques → mouvements répétitifs stéréotypés) et des dyskinésies PAROXYSTIQUES (épisodes brefs chorée-dystoniques).",
  },

  // ===== CH.7 — LÉSION MÉDULLAIRE GÉNÉRAL =====

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "direct",
    q: "Le rôle principal du kinésithérapeute dans la phase aiguë d'une lésion médullaire est :",
    opts: [
      "Renforcer immédiatement les muscles paralysés par électrostimulation",
      "Réaliser des mobilisations passives précoces pour prévenir les complications",
      "Prescrire des antispastiques et des anticoagulants",
      "Poser le diagnostic neurologique définitif",
    ],
    a: 1,
    e: "Phase aiguë lésion médullaire : le kiné réalise des MOBILISATIONS PASSIVES précoces pour PRÉVENIR les complications : escares, thromboses veineuses profondes, rétractions, encombrement respiratoire. Il ne renforce pas les muscles paralysés dans la phase aiguë.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "fausse",
    q: "Concernant les complications de la lésion médullaire, laquelle est FAUSSE ?",
    opts: [
      "Le risque d'escarres est élevé par perte de sensibilité et immobilité",
      "La dysréflexie autonome est une urgence hypertensivement grave",
      "Les infections urinaires sont fréquentes par troubles sphinctériens",
      "Le risque de complications cardio-respiratoires ne concerne que les lésions thoraciques basses",
    ],
    a: 3,
    e: "Les complications cardio-respiratoires sont particulièrement graves dans les lésions CERVICALES et THORACIQUES HAUTES (perte d'innervation des muscles intercostaux et du diaphragme). Ce ne sont PAS uniquement les lésions thoraciques basses qui sont à risque.",
  },

  {
    ch: "Ch.7",
    label: "Lésion Médullaire",
    type: "direct",
    q: "La dysréflexie autonome est une urgence propre aux lésions médullaires hautes car :",
    opts: [
      "Elle provoque une hypotension sévère par choc neurogène",
      "Elle provoque une hypertension artérielle brutale par réflexe sympathique non modulé",
      "Elle déclenche une paralysie respiratoire par atteinte du diaphragme",
      "Elle est due à une obstruction du LCR dans le canal central",
    ],
    a: 1,
    e: "DYSRÉFLEXIE AUTONOME = urgence hypertensive : un stimulus sous-lésionnel (globe vésical, fécalome, douleur) déclenche un réflexe sympathique SANS modulation cérébrale (lésion haute) → HYPERTENSION BRUTALE + bradycardie + sueurs. Traitement : supprimer le stimulus déclencheur.",
  },

  // ===== T.8 — EXPLORATION GÉNÉRAL =====

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "direct",
    q: "L'examen neurologique commence toujours par :",
    opts: [
      "L'évaluation des réflexes ostéo-tendineux",
      "La palpation des masses musculaires et leur trophisme",
      "L'évaluation du niveau de conscience et de vigilance",
      "Le test de coordination doigt-nez",
    ],
    a: 2,
    e: "L'examen neurologique commence par l'évaluation du NIVEAU DE CONSCIENCE et de VIGILANCE — c'est le préalable indispensable à tout examen. Si le patient n'est pas conscient ou coopérant, les autres tests ne peuvent pas être réalisés correctement.",
  },

  {
    ch: "T.8",
    label: "Exploration Neurologique",
    type: "vraie",
    q: "Le nerf facial (NC VII) est dit mixte car :",
    opts: [
      "Il innerve uniquement les muscles de la mastication des deux côtés",
      "Il est uniquement sensoriel pour le goût",
      "Il est uniquement moteur pour les muscles mimiques",
      "Il est à la fois moteur (muscles mimiques), sensitif (goût 2/3 antérieurs langue) et autonome (sécrétions lacrymales/salivaires)",
    ],
    a: 3,
    e: "NC VII (facial) = MIXTE : moteur (muscles MIMIQUES + stapédien), sensitif (GOÛT des 2/3 antérieurs de la langue via chorde du tympan), autonome (sécrétions LACRYMALES et salivaires via ganglion ptérygopalatin et sous-maxillaire). Sa lésion = paralysie faciale + trouble du goût + sécheresse oculaire.",
  },

  // ===== CH.9 — SENSITIF GÉNÉRAL =====

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "direct",
    q: "La douleur neuropathique se distingue de la douleur nociceptive car :",
    opts: [
      "Elle répond toujours bien aux antalgiques classiques comme le paracétamol",
      "Elle est uniquement localisée dans la zone lésée sans irradiation",
      "Elle est spontanée, avec brûlures, allodynie et hyperalgésie, résistante aux antalgiques classiques",
      "Elle disparaît toujours avec le repos contrairement à la douleur nociceptive",
    ],
    a: 2,
    e: "Douleur NEUROPATHIQUE = spontanée + brûlante + ALLODYNIE (douleur à un stimulus non douloureux) + HYPERALGÉSIE (réponse exagérée à un stimulus douloureux) + résistante aux antalgiques classiques (AINS, paracétamol). Traitement = antiépileptiques (gabapentine) ou antidépresseurs.",
  },

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "fausse",
    q: "Concernant les neuropathies périphériques, laquelle est FAUSSE ?",
    opts: [
      "Elles se manifestent souvent par des dysesthésies en gant ou en chaussette",
      "La faiblesse musculaire peut accompagner les troubles sensitifs",
      "Elles peuvent être causées par le diabète, l'alcoolisme ou des carences",
      "Elles touchent toujours le système nerveux central et épargnent le SNP",
    ],
    a: 3,
    e: "Les neuropathies périphériques touchent par définition le SYSTÈME NERVEUX PÉRIPHÉRIQUE (nerfs). Le SNC est ÉPARGNÉ. Causes fréquentes : diabète (polyneuropathie diabétique), alcoolisme, carences (B12), toxiques, maladies auto-immunes (SGB).",
  },

  // ===== CH.12 — SGB RÔLE KINÉ =====

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "direct",
    q: "Le rôle du kinésithérapeute dans le SGB en phase aiguë inclut notamment :",
    opts: [
      "La prescription d'IGIV et de plasmaphérèse",
      "La réalisation de mobilisations passives et la kinésithérapie respiratoire précoce",
      "L'évaluation par ponction lombaire du LCR",
      "Le diagnostic différentiel avec la myélite transverse",
    ],
    a: 1,
    e: "Kiné en phase aiguë SGB : MOBILISATIONS PASSIVES (prévenir TVP, rétractions), KINÉSITHÉRAPIE RESPIRATOIRE précoce (prévenir encombrement + surveiller capacité vitale), prévention ESCARRES (changements de position), prise en charge douleur NEUROPATHIQUE. Surveillance cardio-respiratoire essentielle.",
  },

  {
    ch: "Ch.12",
    label: "Guillain-Barré (SGB)",
    type: "vraie",
    q: "La dissociation albumino-cytologique du LCR dans le SGB signifie :",
    opts: [
      "Les cellules et les protéines sont toutes deux augmentées",
      "Les cellules sont augmentées mais les protéines sont normales",
      "Les protéines sont élevées avec un nombre de cellules normal",
      "Les protéines et les cellules sont toutes deux normales",
    ],
    a: 2,
    e: "Dissociation ALBUMINO-CYTOLOGIQUE = PROTÉINES ÉLEVÉES + cellules NORMALES. C'est la signature du LCR dans le SGB. Si les cellules sont augmentées (pléocytose) → orienter vers poliomyélite ou méningite. Ce pattern apparaît 1-2 semaines après le début des symptômes.",
  },

  // ===== CH.13 — GÉRIATRIE GÉNÉRAL =====

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "direct",
    q: "Le syndrome des 5 I de la gériatrie (ou grands syndromes gériatriques) inclut :",
    opts: [
      "Infection, ischémie, inflammation, ictère, insuffisance cardiaque",
      "Immobilisation, instabilité (chutes), iatrogénèse, incontinence, et troubles intellectuels",
      "Infarctus, insuffisance, intoxication, insomnie, inadaptation",
      "Hypotension, hypertension, hyperglycémie, hypothyroïdie, hyperuricémie",
    ],
    a: 1,
    e: "Les 5 I de la gériatrie : IMMOBILISATION, INSTABILITÉ (chutes), IATROGÉNÈSE (effets médicamenteux), INCONTINENCE, TROUBLES INTELLECTUELS (démence, délirium). Ces syndromes sont interconnectés et cascadent facilement chez la personne âgée fragile.",
  },

  {
    ch: "Ch.13",
    label: "Patient Gériatrique",
    type: "fausse",
    q: "Concernant le vieillissement cardiovasculaire, laquelle est FAUSSE ?",
    opts: [
      "Le nœud sinusal perd environ 70% de ses cellules à 75 ans",
      "La fréquence cardiaque maximale diminue avec l'âge",
      "La prise en charge des arythmies est plus difficile chez la personne âgée",
      "Le vieillissement cardiovasculaire augmente les capacités d'adaptation à l'effort",
    ],
    a: 3,
    e: "Le vieillissement cardiovasculaire RÉDUIT les capacités d'adaptation à l'effort (↓ débit cardiaque max, ↓ réponse aux catécholamines, ↓ fréquence cardiaque max). À 75 ans, seulement 10% des cellules du nœud sinusal subsistent → troubles du rythme fréquents.",
  },

  // ===== CH.14 — ALZHEIMER CLINIQUE =====

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "direct",
    q: "Dans la maladie d'Alzheimer, le premier symptôme habituellement présent est :",
    opts: [
      "Un trouble du comportement avec désinhibition",
      "Des hallucinations visuelles répétées",
      "Des troubles de la marche et des chutes",
      "Une perte de mémoire épisodique : les souvenirs récents sont oubliés en premier",
    ],
    a: 3,
    e: "ALZHEIMER débute presque toujours par une perte de la MÉMOIRE ÉPISODIQUE : oubli des conversations récentes, répétition des mêmes questions, désorientation temporelle. Les souvenirs anciens sont mieux préservés au début. Les troubles comportementaux et les chutes arrivent plus tard.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "vraie",
    q: "La démence à corps de Lewy se distingue d'Alzheimer car :",
    opts: [
      "Elle débute toujours après 80 ans et n'a pas de traitement spécifique",
      "Elle préserve totalement la mémoire et n'atteint que les fonctions exécutives",
      "Elle est plus fréquente chez les femmes de moins de 60 ans",
      "Elle associe parkinsonisme, hallucinations visuelles et fluctuations cognitives",
    ],
    a: 3,
    e: "Corps de Lewy = triade : PARKINSONISME + HALLUCINATIONS VISUELLES répétées + FLUCTUATIONS COGNITIVES (bonnes et mauvaises périodes dans la même journée). La règle des 1 AN : si le moteur précède la démence de moins d'un an = corps de Lewy.",
  },

  // ===== CH.15 — PÉDIATRIE GÉNÉRAL =====

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "direct",
    q: "Le développement moteur normal suit une séquence :",
    opts: [
      "Distale puis proximale et caudale puis céphalique",
      "Sans ordre particulier, chaque enfant développe dans son propre ordre",
      "Céphalo-caudale et proximo-distale : de la tête vers les pieds et du centre vers les extrémités",
      "Simultanée dans tous les segments corporels",
    ],
    a: 2,
    e: "Développement moteur = CÉPHALO-CAUDAL (de la tête vers les pieds : contrôle céphalique avant le contrôle des MI) ET PROXIMO-DISTAL (du centre vers les extrémités : contrôle de l'épaule avant la main). Cette séquence est universelle bien que le rythme soit individuel.",
  },

  {
    ch: "Ch.15",
    label: "Bases Physio Neuro Pédiatrique",
    type: "fausse",
    q: "Concernant les infections TORCH et le développement neurologique, laquelle est FAUSSE ?",
    opts: [
      "TORCH inclut toxoplasmose, rubéole, cytomégalovirus et herpès",
      "Ces infections peuvent provoquer des séquelles neurologiques graves",
      "Elles sont transmises de la mère au fœtus pendant la grossesse",
      "Les infections TORCH touchent exclusivement les prématurés et épargnent les bébés à terme",
    ],
    a: 3,
    e: "Les infections TORCH touchent les enfants nés À TERME comme les prématurés — c'est une transmission MATERNO-FŒTALE pendant la grossesse indépendante de la prématurité. Elles peuvent provoquer des séquelles neurologiques graves (microcéphalie, surdité, retard mental).",
  },

  // ===== T.11 — SEP SYMPTÔMES =====

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "direct",
    q: "La fatigue dans la SEP est particulière car :",
    opts: [
      "Elle est uniquement liée à la dépression réactionnelle",
      "Elle est identique à la fatigue normale après un effort physique",
      "Elle apparaît uniquement dans les formes progressives primaires",
      "Elle est souvent disproportionnée par rapport à l'activité réalisée et s'aggrave avec la chaleur",
    ],
    a: 3,
    e: "Fatigue SEP = 90% des patients, DISPROPORTIONNÉE par rapport à l'effort, s'AGGRAVE avec la CHALEUR (phénomène d'Uhthoff). C'est souvent le symptôme le plus handicapant au quotidien. Elle n'est pas uniquement liée à la dépression et doit être évaluée et prise en charge par le kiné.",
  },

  {
    ch: "T.11",
    label: "Sclérose en Plaques",
    type: "vraie",
    q: "Les 3 manifestations initiales les plus fréquentes de la SEP sont :",
    opts: [
      "Démence, troubles comportementaux et démyélinisation frontale",
      "Douleurs lombaires, spasmes musculaires et contractures",
      "Névrite optique (36%), myélopathie (35%) et manifestations tronco-cérébelleuses (25%)",
      "Tremblement de repos, rigidité et bradykinésie",
    ],
    a: 2,
    e: "3 premières manifestations SEP : NÉVRITE OPTIQUE RÉTROBULBAIRE (36%) = perte visuelle unilatérale + douleur. MYÉLOPATHIE (35%) = atteinte médullaire → faiblesse + troubles sensitifs. TRONCO-CÉRÉBELLEUX (25%) = diplopie, nystagmus, vertiges, ataxie.",
  },

  // ===== T.16 — PCI RÔLE KINÉ =====

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "direct",
    q: "La prise en charge kinésithérapique de la PCI doit être :",
    opts: [
      "Débutée uniquement après l'âge de 5 ans quand l'enfant peut coopérer",
      "Centrée uniquement sur le renforcement musculaire des membres atteints",
      "Précoce, globale et interdisciplinaire pour maximiser le potentiel de l'enfant",
      "Différée jusqu'à ce que le diagnostic soit confirmé par IRM",
    ],
    a: 2,
    e: "PCI : prise en charge PRÉCOCE (profiter de la plasticité cérébrale maximale), GLOBALE (moteur, sensitif, cognitif, communication) et INTERDISCIPLINAIRE (kiné, ergo, orthophonie, neuropédiatre, psychologue). Plus on commence tôt, plus on profite de la fenêtre de plasticité.",
  },

  {
    ch: "T.16",
    label: "Paralysie Cérébrale Infantile I",
    type: "fausse",
    q: "Dans la PCI, laquelle est FAUSSE concernant son évolution ?",
    opts: [
      "La lésion cérébrale reste stable et ne progresse pas",
      "Les manifestations cliniques peuvent changer avec la croissance de l'enfant",
      "La PCI peut s'accompagner d'épilepsie, de troubles visuels ou cognitifs",
      "La PCI est une maladie neurodégénérative qui progresse inexorablement",
    ],
    a: 3,
    e: "La PCI N'est PAS neurodégénérative. La LÉSION est STABLE (non progressive). Ce qui peut évoluer ce sont les MANIFESTATIONS CLINIQUES avec la croissance. La PCI peut s'accompagner d'épilepsie (30%), troubles visuels, cognitifs et de communication.",
  },

  // ===== CH.17 — PRÉMATURITÉ GÉNÉRAL =====

  {
    ch: "Ch.17",
    label: "PCI & Prématurité",
    type: "direct",
    q: "On considère qu'un enfant est prématuré grand lorsqu'il naît :",
    opts: [
      "Avant 42 semaines d'aménorrhée",
      "Entre 34 et 37 semaines d'aménorrhée",
      "Après 40 semaines d'aménorrhée",
      "Avant 32 semaines d'aménorrhée",
    ],
    a: 3,
    e: "GRAND PRÉMATURÉ = naissance avant 32 semaines d'aménorrhée. PRÉMATURÉ MODÉRÉ = 32-37 SA. TRÈS GRAND PRÉMATURÉ = avant 28 SA. Plus la naissance est précoce, plus le risque de complications neurologiques est élevé (hémorragies, leucomalacie, encéphalopathie).",
  },

  {
    ch: "Ch.17",
    label: "PCI & Prématurité",
    type: "vraie",
    q: "La kinésithérapie précoce chez le prématuré est justifiée car :",
    opts: [
      "Elle accélère la prise de poids et la sortie de néonatologie",
      "Elle permet un diagnostic neurologique définitif plus précoce",
      "Elle prévient toutes les complications neurologiques du prématuré",
      "La plasticité cérébrale est maximale à ce stade précoce et les stimulations motrices favorisent le développement neurologique",
    ],
    a: 3,
    e: "Kiné précoce chez le prématuré = profiter de la PLASTICITÉ MAXIMALE du SN aux stades précoces. Les stimulations motrices adaptées favorisent le développement des voies neuromotrices. La prise en charge doit être adaptée à la tolérance de l'enfant (pas de sur-stimulation).",
  },

  // ===== T.18 — TSA/TDAH GÉNÉRAL =====

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "direct",
    q: "Le trouble du spectre autistique (TSA) est diagnostiqué :",
    opts: [
      "Uniquement par un test sanguin génétique spécifique",
      "Sur la base d'une évaluation clinique pluridisciplinaire des comportements et du développement",
      "Par IRM cérébrale qui montre des anomalies spécifiques",
      "Uniquement après l'âge de 10 ans quand les symptômes sont bien établis",
    ],
    a: 1,
    e: "Le TSA se diagnostique sur la base d'une ÉVALUATION CLINIQUE PLURIDISCIPLINAIRE (neuropédiatre, psychologue, orthophoniste, kiné). Il n'existe pas de biomarqueur spécifique. Le diagnostic peut être posé dès 18-24 mois. Plus le diagnostic est précoce, plus la prise en charge est efficace.",
  },

  {
    ch: "T.18",
    label: "TSA / TDAH / Handicap Intellectuel / DYS",
    type: "vraie",
    q: "Dans le TDAH, le kinésithérapeute peut intervenir car :",
    opts: [
      "Le TDAH est une maladie musculaire nécessitant un renforcement spécifique",
      "Il peut prescrire des psychostimulants pour améliorer l'attention",
      "Il peut contribuer à améliorer la motricité globale, la coordination et la gestion de l'hyperactivité motrice",
      "Le TDAH est une forme légère de dyspraxie traitée par les mêmes protocoles",
    ],
    a: 2,
    e: "Rôle du KINÉ dans le TDAH : améliorer la MOTRICITÉ GLOBALE et la COORDINATION (souvent déficitaires), proposer des activités physiques adaptées pour canaliser l'hyperactivité, travailler sur la proprioception et l'attention corporelle. Le kiné ne prescrit pas de médicaments.",
  },

  // ===== T.19 — NEUROMUSCULAIRE GÉNÉRAL =====

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "direct",
    q: "Le signe clinique caractéristique de la myasthénie gravis est :",
    opts: [
      "Une faiblesse constante et identique tout au long de la journée",
      "Une spasticité progressive des membres inférieurs",
      "Une faiblesse qui s'aggrave à l'effort et s'améliore au repos — avec ptôsis souvent le soir",
      "Des fasciculations et une amyotrophie marquée dès le début",
    ],
    a: 2,
    e: "Myasthénie gravis = faiblesse FLUCTUANTE : s'AGGRAVE à l'EFFORT et en FIN DE JOURNÉE, s'AMÉLIORE au REPOS. Le PTÔSIS (paupière tombante) et la diplopie le soir sont évocateurs. Ce caractère fluctuant est la clé diagnostique. À distinguer d'une fatigue musculaire banale.",
  },

  {
    ch: "T.19",
    label: "Maladies Neuromusculaires Pédiatriques",
    type: "fausse",
    q: "Dans la myopathie de Duchenne, la pseudohypertrophie des mollets est due à :",
    opts: [
      "Un vrai renforcement compensateur des muscles gastrocnémiens",
      "Un remplacement progressif du tissu musculaire par de la graisse et du tissu fibreux",
      "Une inflammation chronique causant un œdème permanent",
      "Une accumulation de glycogène par déficit enzymatique associé",
    ],
    a: 1,
    e: "Pseudohypertrophie = volume AUGMENTÉ mais force DIMINUÉE. Le muscle est progressivement remplacé par GRAISSE et FIBROSE (PAS un vrai renforcement). C'est ce remplacement qui explique l'aspect gros mais faible des mollets dans la DMD.",
  },

  // ===== T.20 — MMC GÉNÉRAL =====

  {
    ch: "T.20",
    label: "Myéloméningocèle & Lésion Méd. Inf.",
    type: "direct",
    q: "L'objectif principal de la chirurgie néonatale de la myéloméningocèle dans les 24-48h est :",
    opts: [
      "Restaurer complètement la fonction neurologique perdue avant la naissance",
      "Guérir définitivement l'hydrocéphalie sans nécessiter de shunt",
      "Prévenir des lésions neurologiques supplémentaires par exposition et fermer le défaut",
      "Permettre une marche autonome sans séquelles dès les premiers mois de vie",
    ],
    a: 2,
    e: "Chirurgie néonatale MMC = FERMETURE du défaut pour PRÉVENIR des lésions SUPPLÉMENTAIRES (infection, traumatismes, dessèchement du tissu nerveux). Elle NE RÉTABLIT PAS la fonction perdue IN UTERO. Les lésions neurologiques déjà présentes à la naissance persistent.",
  },

  {
    ch: "T.20",
    label: "Myéloméningocèle & Lésion Méd. Inf.",
    type: "vraie",
    q: "L'acide folique en péri-conception réduit le risque de myéloméningocèle car :",
    opts: [
      "Il renforce le système immunitaire maternel contre les infections TORCH",
      "Il améliore la vascularisation placentaire et réduit la prématurité",
      "Il est indispensable à la fermeture du tube neural entre la 3e et 5e semaine de grossesse",
      "Il stimule la production de dopamine chez le fœtus",
    ],
    a: 2,
    e: "ACIDE FOLIQUE = indispensable à la FERMETURE DU TUBE NEURAL entre la 3e et 5e semaine de grossesse. Sa carence augmente le risque de SPINA BIFIDA. Supplémentation recommandée AVANT et PENDANT la grossesse. Réduit le risque de 50 à 70%.",
  },

  // ===== T.21 — PHARMACOLOGIE GÉNÉRAL =====

  {
    ch: "T.21",
    label: "Pharmacologie & Pharmacovigilance",
    type: "direct",
    q: "La notion de 'fenêtre thérapeutique' est importante pour le kinésithérapeute car :",
    opts: [
      "Elle détermine la durée maximale d'une séance de kinésithérapie",
      "Elle lui permet de choisir le médicament le plus adapté au patient",
      "Certaines séances (chaleur, massage) peuvent modifier l'absorption des médicaments et faire sortir de cette fenêtre",
      "Elle n'a aucune pertinence pour la pratique kinésithérapique",
    ],
    a: 2,
    e: "FENÊTRE THÉRAPEUTIQUE = zone de concentrations sanguines entre CME (minimale efficace) et CMT (maximale tolérable). La CHALEUR sur un patch peut ↑ absorption → risque SURDOSAGE. Le MASSAGE peut ↑ absorption SC/IM. Pour les médicaments à MARGE ÉTROITE (digoxine, lithium), c'est critique.",
  },

  {
    ch: "T.21",
    label: "Pharmacologie & Pharmacovigilance",
    type: "fausse",
    q: "Concernant les types d'effets indésirables médicamenteux, laquelle est FAUSSE ?",
    opts: [
      "Type A = prévisible, dose-dépendant (effet augmenté)",
      "Type B = imprévisible, grave, allergie ou hypersensibilité",
      "Type E = syndrome de sevrage lié à l'arrêt brutal",
      "Type C = effet aigu non lié à la dose et d'apparition immédiate",
    ],
    a: 3,
    e: "Type C = lié à la DOSE et à la DURÉE (chronique) : tolérance, dépendance, effet rebond, accumulation. Type D = retardé (carcinogenèse, troubles de la reproduction). Type E = SEVRAGE (arrêt brutal). Type C n'est PAS aigu non lié à la dose — c'est exactement l'OPPOSÉ.",
  },

  // ===== T.22 — PHARMACOCINÉTIQUE GÉNÉRAL =====

  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "direct",
    q: "La pharmacocinétique étudie ce que le corps fait au médicament. Les 4 étapes LADME sont :",
    opts: [
      "Libération, Absorption, Distribution, Métabolisme, Elimination",
      "Liaison, Action, Diffusion, Métabolisation, Excrétion",
      "Latence, Activation, Diffusion, Modification, Excrétion",
      "Loading, Administration, Distribution, Maintenance, Excrétion",
    ],
    a: 0,
    e: "LADME = LIBÉRATION (du PA de la forme galénique) + ABSORPTION (passage dans la circulation) + DISTRIBUTION (dans les tissus) + MÉTABOLISME (transformation hépatique principalement) + ELIMINATION (rénale et hépatique). Ce sont les 5 étapes du devenir d'un médicament dans le corps.",
  },

  {
    ch: "T.22",
    label: "Pharmacocinétique & Pharmacodynamique",
    type: "vraie",
    q: "Un médicament à forte liaison aux protéines plasmatiques est cliniquement important car :",
    opts: [
      "Il est éliminé plus rapidement par les reins",
      "Il traverse mieux la barrière hémato-encéphalique",
      "Seule la fraction LIBRE (non liée) est pharmacologiquement active",
      "Il a toujours une demi-vie plus courte que les médicaments peu liés",
    ],
    a: 2,
    e: "Protéines plasmatiques = transport inactif. Seule la fraction LIBRE (non liée aux protéines) est PHARMACOLOGIQUEMENT ACTIVE. Si 2 médicaments compétitent pour les mêmes sites de liaison → l'un déplace l'autre → ↑ fraction libre → risque de SURDOSAGE. Exemple classique : anticoagulants.",
  },

  // ===== QUESTIONS CLINIQUES TRANSVERSALES =====

  {
    ch: "Ch.6",
    label: "Maladie de Parkinson",
    type: "direct",
    q: "Un patient Parkinson présente une 'démarche à petits pas' car :",
    opts: [
      "Sa spasticité l'empêche de lever les pieds suffisamment haut",
      "L'hypokinésie et la bradykinésie réduisent l'amplitude des pas et les mouvements automatiques",
      "Sa rigidité ne lui permet pas d'étirer les muscles fléchisseurs des hanches",
      "Son tremblement de repos déséquilibre sa marche",
    ],
    a: 1,
    e: "Démarche PARKINSONIENNE = HYPOKINÉSIE + BRADYKINÉSIE → petits pas, traîné des pieds, difficulté au démarrage, freezing (blocage à l'obstacle), réduction du balancement des bras. Ce n'est pas une spasticité mais une réduction des mouvements automatiques.",
  },

  {
    ch: "Ch.3",
    label: "Cognitif & Neuropsychologique",
    type: "fausse",
    q: "Après un AVC, un patient ne peut plus réaliser les gestes appris (se coiffer, utiliser des couverts) malgré une force musculaire et une sensibilité normales. De quoi s'agit-il ?",
    opts: [
      "D'une aphasie de Broca : le patient ne peut plus programmer ses gestes",
      "D'une apraxie idéomotrice : incapacité à réaliser des gestes appris malgré l'intégrité motrice et sensitive",
      "D'une agnosie : le patient ne reconnaît plus les objets",
      "D'une paralysie périphérique légère non détectée à l'examen clinique standard",
    ],
    a: 1,
    e: "APRAXIE IDÉOMOTRICE = incapacité à réaliser des gestes APPRIS (habituels, familiers) MALGRÉ la force musculaire ET la sensibilité INTACTES. C'est une dissociation entre l'idée du geste et son exécution. Différent de l'aphasie (trouble du langage) et de l'agnosie (trouble de la reconnaissance).",
  },

  {
    ch: "Ch.9",
    label: "Troubles Sensoriels & SNP",
    type: "direct",
    q: "Chez un patient diabétique qui marche sur la pointe des pieds sans s'en rendre compte, on évoque :",
    opts: [
      "Une spasticité des triceps suraux par lésion du 1er motoneurone",
      "Une hypersensibilité plantaire d'origine centrale",
      "Une neuropathie périphérique avec perte de la sensibilité proprioceptive plantaire",
      "Un tremblement essentiel des membres inférieurs",
    ],
    a: 2,
    e: "NEUROPATHIE PÉRIPHÉRIQUE DIABÉTIQUE → perte de la sensibilité PROPRIOCEPTIVE distale → le patient ne ressent plus le contact du sol → compensation inconsciente (marche sur la pointe). Cette ataxie sensorielle s'aggrave les yeux fermés (Romberg positif). Le kiné doit évaluer la sensibilité distale chez ces patients.",
  },

  {
    ch: "Ch.14",
    label: "Démences & Alzheimer",
    type: "vraie",
    q: "L'évaluation neuropsychologique d'un patient suspect de démence inclut obligatoirement :",
    opts: [
      "Une ponction lombaire et une mesure du LCR uniquement",
      "Un MMSE seul, suffisant pour poser le diagnostic définitif",
      "Un bilan multidimensionnel : MMSE, test de l'horloge, anamnèse avec la famille et imagerie cérébrale",
      "Un EEG et une tomographie par émission de positons uniquement",
    ],
    a: 2,
    e: "Bilan démence = MULTIDIMENSIONNEL : MMSE + TEST DE L'HORLOGE (fonctions visuo-spatiales) + ANAMNÈSE AVEC LA FAMILLE (indispensable pour recouper) + IMAGERIE CÉRÉBRALE (IRM ou TDM pour éliminer causes traitables). Un seul test ne suffit JAMAIS pour poser le diagnostic de démence.",  },
  

{ch:"T.18",label:"TSA / TDAH / Handicap Intellectuel / DYS",type:"direct",
 q:"Selon le DSM-5, le diagnostic de déficit intellectuel repose sur :",
 opts:["Le QI uniquement, mesuré par un test standardisé","Des déficits du fonctionnement intellectuel ET du fonctionnement adaptatif, apparus avant 18 ans","Une IRM cérébrale montrant une atrophie corticale","Un retard de langage isolé sans autre atteinte"],
 a:1,e:"DSM-5 : le QI seul ne suffit PLUS au diagnostic. Il faut 3 critères : déficits intellectuels (raisonnement, jugement, apprentissage) + déficits ADAPTATIFS (autonomie, social, pratique) + apparition avant 18 ans (période développementale)."},

{ch:"T.18",label:"TSA / TDAH / Handicap Intellectuel / DYS",type:"vraie",
 q:"Concernant la sévérité du déficit intellectuel dans le DSM-5, laquelle est vraie ?",
 opts:["La sévérité est classée uniquement selon le score de QI","La sévérité (léger, moyen, sévère, profond) est définie par le niveau de fonctionnement ADAPTATIF, pas le QI seul","Il n'existe qu'un seul niveau de sévérité","La sévérité ne peut être évaluée qu'après 18 ans"],
 a:1,e:"Depuis le DSM-5, la sévérité (léger/moyen/sévère/profond) est basée sur le fonctionnement ADAPTATIF (conceptuel, social, pratique) — pas sur le chiffre de QI, contrairement à l'ancienne classification DSM-IV."},

{ch:"T.18",label:"TSA / TDAH / Handicap Intellectuel / DYS",type:"direct",
 q:"Parmi les causes génétiques les plus fréquentes de déficit intellectuel, on retrouve :",
 opts:["La trisomie 21 et le syndrome de l'X fragile","La sclérose en plaques","La maladie de Parkinson juvénile","Le syndrome de Guillain-Barré"],
 a:0,e:"TRISOMIE 21 (cause chromosomique la plus fréquente) et SYNDROME DE L'X FRAGILE (cause génétique héréditaire la plus fréquente) sont les 2 causes génétiques classiques à connaître."},

{ch:"T.18",label:"TSA / TDAH / Handicap Intellectuel / DYS",type:"fausse",
 q:"Laquelle de ces affirmations sur le déficit intellectuel est FAUSSE ?",
 opts:["Il peut coexister avec le TSA chez un même patient","Il implique toujours une absence totale d'apprentissage possible","Les 3 domaines adaptatifs évalués sont conceptuel, social et pratique","La kinésithérapie peut cibler la motricité globale et fine associée"],
 a:1,e:"FAUX : le déficit intellectuel n'empêche PAS l'apprentissage — il le ralentit ou nécessite des adaptations, mais les personnes concernées apprennent, surtout avec une prise en charge adaptée précoce. Amalgame fréquent à éviter."},

{ch:"T.18",label:"TSA / TDAH / Handicap Intellectuel / DYS",type:"direct",
 q:"Le rôle du kinésithérapeute face à un patient avec déficit intellectuel porte principalement sur :",
 opts:["Le diagnostic différentiel avec le TSA","La motricité globale, la motricité fine et l'autonomie fonctionnelle","La prescription du traitement médicamenteux","L'évaluation du QI"],
 a:1,e:"Le kiné n'établit pas le diagnostic (relève du médecin/psychologue) mais intervient sur la MOTRICITÉ GLOBALE, la MOTRICITÉ FINE et l'AUTONOMIE FONCTIONNELLE, souvent en équipe pluridisciplinaire."},

{ch:"T.18",label:"TSA / TDAH / Handicap Intellectuel / DYS",type:"vraie",
 q:"Quelle affirmation sur la différence entre déficit intellectuel et TSA est correcte ?",
 opts:["Ce sont deux noms différents pour le même trouble","Le déficit intellectuel touche le fonctionnement cognitif global, le TSA touche la communication et l'interaction sociale — ils peuvent coexister mais sont distincts","Le TSA est toujours accompagné d'un déficit intellectuel", "Le déficit intellectuel est toujours d'origine génétique alors que le TSA ne l'est jamais"],
 a:1,e:"Déficit intellectuel = atteinte du fonctionnement COGNITIF global + adaptatif. TSA = atteinte de la COMMUNICATION et des INTERACTIONS SOCIALES + comportements restreints. Les 2 sont INDÉPENDANTS mais peuvent coexister chez un même patient (comorbidité fréquente, pas systématique)."},

];

// =============================================
// BANQUE QUESTIONS COURTES — 12 QC
// =============================================
window.QCPATHO_BANK = [
  {
    q: "Décrivez les 3 signes moteurs cardinaux de la maladie de Parkinson et leurs mécanismes.",
    r: "1. TREMBLEMENT AU REPOS : involontaire, rythmique, disparaît au mouvement et au sommeil, asymétrique au début, distal (compter des pièces), dû à l'absence de dopamine dans le striatum. 2. RIGIDITÉ EXTRAPYRAMIDALE : signe de la roue dentée (résistance constante + saccades) ou du tuyau de plomb (résistance uniforme), vitesse-INDÉPENDANTE. 3. BRADYKINÉSIE/HYPOKINÉSIE : lenteur des mouvements volontaires (écriture micrographique, petits pas) et réduction des mouvements involontaires (hypomimie, masque de poker).",
  },
  {
    q: "Quels sont les 4 types du SGB et leurs caractéristiques principales ?",
    r: "1. AIDP : la plus fréquente en Europe, atteinte démyélinisante. 2. AMAN : axonale motrice pure, plus grave, moins fréquente en Europe. 3. AMSAN : axonale motrice + sensorielle. 4. MILLER-FISHER : rare, triade ataxie + aréflexie + ophtalmoplégie, forme descendante. Mécanisme commun : réponse auto-immune contre la myéline ou l'axone → faiblesse ascendante + aréflexie. Risque vital : paralysie respiratoire.",
  },
  {
    q: "Expliquez la différence entre syndrome du 1er et du 2e motoneurone.",
    r: "1er MN (supérieur/central) : paralysie SPASMODIQUE + hypertonie (spasticité, lame de canif) + réflexes EXALTÉS + Babinski POSITIF + amyotrophie LÉGÈRE + PAS de fasciculations. 2e MN (inférieur/périphérique) : paralysie FLASQUE + hypotonie + réflexes SUPPRIMÉS + Babinski ABSENT + amyotrophie MARQUÉE + fasciculations PRÉSENTES. Mnémotechnique : 1er MN = trop (hypertonus, hyperréflexie) ; 2e MN = absent (hypotonie, aréflexie).",
  },
  {
    q: "Citez les facteurs prénataux, périnataux et postnataux de la paralysie cérébrale infantile.",
    r: "PRÉNATAUX : infections congénitales (toxoplasmose, rubéole, cytomégalovirus), malformations congénitales, troubles génétiques. PÉRINATAUX : hypoxie pendant l'accouchement, prématurité, traumatisme obstétrique. POSTNATAUX : méningite, traumatisme crânien, AVC néonatal. Ces facteurs entraînent une lésion cérébrale non progressive touchant les zones motrices.",
  },
  {
    q: "Décrivez le tableau clinique du syndrome de Brown-Séquard et expliquez son mécanisme.",
    r: "Brown-Séquard = hémisection médullaire. IPSILATÉRAL à la lésion : perte MOTRICE (faisceau corticospinal ne croise pas) + perte PROPRIOCEPTION et VIBRATIONS (cordons postérieurs ne croisent pas). CONTROLATÉRAL à la lésion : perte DOULEUR et TEMPÉRATURE (faisceau spinothalamique croise 2-3 étages au-dessus). Étiologie la plus fréquente = traumatique. Syndrome incomplet avec bon pronostic relatif.",
  },
  {
    q: "Citez les 5 types d'aphasie et leurs caractéristiques (émission, compréhension, répétition).",
    r: "1. BROCA (motrice) : émission NON FLUIDE + compréhension PRÉSERVÉE + répétition PERTURBÉE. 2. WERNICKE (sensorielle) : émission FLUIDE paraphasique + compréhension ALTÉRÉE + répétition PERTURBÉE. 3. CONDUCTION : émission FLUIDE + compréhension PRÉSERVÉE + répétition IMPOSSIBLE (lésion faisceau arqué). 4. GLOBALE : perte totale expression et compréhension. 5. NOMINALE : perte de la dénomination uniquement, autres composantes intactes.",
  },
  {
    q: "Expliquez les 4 syndromes médullaires incomplets et leurs tableaux cliniques.",
    r: "1. CENTROMÉDULLAIRE : le plus fréquent, hyperextension cervicale, MS > MI atteints, préservation sacrée souvent présente. 2. ANTÉRIEUR : perte motricité + douleur/température, préservation proprioception/vibrations (cordons postérieurs intacts). 3. POSTÉRIEUR (rare) : perte proprioception/vibrations, motricité et douleur/temp préservées. 4. BROWN-SÉQUARD (hémisection) : ipsilatéral = moteur + proprioception perdus ; controlatéral = douleur/température perdus.",
  },
  {
    q: "Expliquez les 4 phases LADME et leur impact sur la kinésithérapie.",
    r: "LIBÉRATION : libération du PA de sa forme galénique. ABSORPTION : passage dans la circulation (IV > IM > SC > orale) ; chaleur et massage augmentent l'absorption SC/IM. DISTRIBUTION : répartition dans les tissus ; l'exercice modifie le flux vers le muscle et non la biophase. MÉTABOLISME : transformation hépatique par le Cytochrome P450 ; l'exercice diminue le flux hépatique. EXCRÉTION : élimination rénale et hépatique ; l'exercice accélère l'élimination. Le kiné doit tenir compte de ces effets surtout pour les médicaments à marge thérapeutique étroite.",
  },
  {
    q: "Expliquez pourquoi la plasticité neuronale justifie une prise en charge précoce en kinésithérapie pédiatrique.",
    r: "Plasticité = capacité du SN à se réorganiser et compenser les lésions, maximale aux stades PRÉCOCES. Les premières années de vie sont des fenêtres critiques de maturation neuronale (myélinisation, synaptogenèse). Une lésion précoce peut être compensée par les zones cérébrales saines si la rééducation est démarrée tôt. Les stimulations motrices précoces favorisent la neuroplasticité et le développement de voies motrices alternatives. Retarder la prise en charge = manquer la fenêtre optimale de plasticité.",
  },
  {
    q: "Quels sont les 3 types de PCI, leurs mécanismes lésionnels et leurs caractéristiques cliniques ?",
    r: "1. SPASTIQUE (la plus fréquente) : lésion des voies pyramidales → hypertonie + hyperréflexie + Babinski + spasticité. Sous-types : hémiplégie, diplégie, tétraplégie. 2. DYSKINÉTIQUE : lésion des ganglions de la base → mouvements involontaires (chorée, athétose) + tonus fluctuant alternant hypo et hypertonie. 3. ATAXIQUE : lésion cérébelleuse → déséquilibre + dysmétrie + tremblements lors des mouvements fins. Les formes mixtes existent.",
  },
  {
    q: "Décrivez les 4 complications neurologiques majeures du grand prématuré et leurs conséquences.",
    r: "1. HÉMORRAGIES SÉVÈRES intraventriculaires : risque d'hydrocéphalie secondaire. 2. LÉSIONS KYSTIQUES SUBSTANCE BLANCHE (leucomalacie périventriculaire) : diplégie spastique et troubles cognitifs car les fibres corticospinales des MI sont périventriculaires. 3. CRISES CONVULSIVES NÉONATALES : risque d'épilepsie secondaire. 4. ENCÉPHALOPATHIE HYPOXIQUE-ISCHÉMIQUE : atteinte globale pouvant entraîner PCI et déficits sensoriels. Ces 4 complications justifient un suivi kinésithérapique précoce.",
  },
  {
    q: "Expliquez les différences cliniques entre syndrome du 1er motoneurone et syndrome du 2e motoneurone en donnant 2 exemples de pathologies pour chacun.",
    r: "1er MN (central) : paralysie spasmodique + spasticité + réflexes exaltés + Babinski positif + amyotrophie légère + pas de fasciculations. Exemples : AVC, SEP. 2e MN (périphérique) : paralysie flasque + hypotonie + réflexes abolis + Babinski absent + amyotrophie marquée + fasciculations. Exemples : SGB, AME. SLA = atteinte des DEUX MN simultanément (signes mixtes).",
  },
];

window.BANK = window.PATHO_BANK;
window.QCBANK = window.QCPATHO_BANK;

console.log(
  "✅ Banque FINALE chargée : " +
    window.PATHO_BANK.length +
    " QCM + " +
    window.QCPATHO_BANK.length +
    " QC",
);
