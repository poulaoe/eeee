// Banque Patho III (cardio T10-T20), alignée sur la liste de points de la prof + les mémos du cours (T10-T19).
// Format moteur sandbox.js : { ch, label, type, q, opts, a, e } + questions rédigées { kind: 'courte' | 'grande', q, r }.
// Partiel comme la prof : 20 QCM (+1 / −1/3) + 2 grandes questions avec sous-questions ; on ajoute des questions courtes.
window.PATHOIII_BANK = [
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "L'artère interventriculaire postérieure (IVP) vient le plus souvent :",
  "opts": [
   "De la coronaire droite",
   "De l'IVA",
   "De la circonflexe",
   "Directement de l'aorte"
  ],
  "a": 0,
  "e": "ACD → IVP (dominance droite environ 85 %). ACG → IVA + circonflexe."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Phase 0 du potentiel d'action d'une cellule ventriculaire :",
  "opts": [
   "Entrée rapide de sodium (Na+) = dépolarisation",
   "Sortie de potassium (K+) = repolarisation",
   "Entrée de calcium (Ca2+) = plateau",
   "Repos électrique"
  ],
  "a": 0,
  "e": "Phase 0 = Na+ entre (dépolarisation, QRS). Phase 2 = plateau Ca2+. Phase 3 = K+ sort (repolarisation, onde T)."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Lequel est une urgence immédiate (appel du 112) ?",
  "opts": [
   "Douleur précordiale qui dure plus de 20 min avec sueurs et nausées",
   "Palpitations brèves sans aucun autre symptôme",
   "Œdèmes des deux chevilles le soir",
   "Douleur thoracique qui augmente à la palpation"
  ],
  "a": 0,
  "e": "Douleur > 20 min + signes vagaux = infarctus jusqu'à preuve du contraire. Douleur à la palpation = plutôt mécanique."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pourquoi une tachycardie peut-elle provoquer de l'angor ?",
  "opts": [
   "Elle raccourcit la diastole, moment où les coronaires se remplissent",
   "Elle dilate les coronaires",
   "Elle diminue les besoins en O2 du cœur",
   "Elle allonge la systole, moment où les coronaires se remplissent"
  ],
  "a": 0,
  "e": "Coronaires remplies en DIASTOLE. Tachycardie = diastole courte = moins d'apport, alors que le cœur demande plus."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Douleur thoracique qui augmente allongé et à l'inspiration, soulagée penché en avant :",
  "opts": [
   "Péricardique",
   "Ischémique",
   "Œsophagienne",
   "Aortique"
  ],
  "a": 0,
  "e": "Péricardite : soulagée penché en avant + frottement péricardique + sus-ST diffus."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La contraction des muscles du mollet pendant la marche :",
  "opts": [
   "Favorise le retour veineux, donc la précharge",
   "Diminue le retour veineux",
   "Augmente la postcharge du VG",
   "N'a aucun effet sur la circulation"
  ],
  "a": 0,
  "e": "Retour veineux = pression résiduelle (vis a tergo) + respiration (vis a fronte) + pompe musculaire. Il remplit le cœur = précharge."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "5 jours après une prothèse de hanche, mollet gauche gonflé, chaud et douloureux. Tu :",
  "opts": [
   "Arrêtes, ne masses pas le membre et préviens le médecin (suspicion de TVP)",
   "Masses le mollet pour drainer l'œdème",
   "Fais marcher le patient plus longtemps",
   "Poses une bande et continues la séance"
  ],
  "a": 0,
  "e": "TVP suspectée : on ne manipule pas le membre (risque d'embolie pulmonaire). Triade de Virchow : stase + hypercoagulabilité + lésion endothéliale."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Sus-décalage du ST en V1 à V4 : territoire et artère ?",
  "opts": [
   "Antérieur, IVA",
   "Inférieur, coronaire droite",
   "Latéral, circonflexe",
   "Postérieur, coronaire droite"
  ],
  "a": 0,
  "e": "V1-V4 = antérieur (V1-V2 septum) = IVA. II, III, aVF = inférieur = CD. I, aVL, V5, V6 = latéral = Cx."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Sus-décalage du ST en I, aVL, V5 et V6 :",
  "opts": [
   "Latéral, circonflexe",
   "Inférieur, coronaire droite",
   "Antérieur, IVA",
   "Septal, coronaire droite"
  ],
  "a": 0,
  "e": "Latéral = I, aVL, V5, V6 = circonflexe."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Indication principale du Holter ECG :",
  "opts": [
   "Palpitations ou syncopes intermittentes, pour relier le symptôme à une arythmie",
   "Mesurer la fraction d'éjection",
   "Voir directement les coronaires",
   "Mesurer la tension artérielle sur 24 h"
  ],
  "a": 0,
  "e": "Holter ECG = 24-48 h, arythmies intermittentes. La PA sur 24 h, c'est la MAPA (Holter tensionnel). La FE, c'est l'écho."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Facteur de risque cardiovasculaire NON modifiable :",
  "opts": [
   "Antécédents familiaux",
   "Tabac",
   "HTA",
   "LDL élevé"
  ],
  "a": 0,
  "e": "Non modifiables : âge, sexe masculin, antécédents familiaux. Tout le reste se travaille (prévention)."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Première étape de la formation de la plaque d'athérome :",
  "opts": [
   "Lésion de l'endothélium (dysfonction endothéliale)",
   "Rupture de la plaque",
   "Formation de la chape fibreuse",
   "Calcification de la valve aortique"
  ],
  "a": 0,
  "e": "Endothélium abîmé → LDL entre et s'oxyde → macrophages = cellules spumeuses → strie lipidique → plaque fibreuse → rupture → thrombose."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Paramètre clé pour éliminer le CO2 :",
  "opts": [
   "La ventilation minute (VT × FR)",
   "La FiO2",
   "La PEEP",
   "La SpO2"
  ],
  "a": 0,
  "e": "CO2 = VT et FR (ventilation minute). Oxygénation = FiO2 et PEEP."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Cause n°1 de l'insuffisance cardiaque :",
  "opts": [
   "La cardiopathie ischémique",
   "Le rhumatisme articulaire aigu",
   "La péricardite",
   "La myocardite virale"
  ],
  "a": 0,
  "e": "IC : 1) cardiopathie ischémique, puis HTA, valvulopathies."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Turgescence jugulaire, foie gros, œdèmes des MI :",
  "opts": [
   "IC droite : le sang reflue vers le corps",
   "IC gauche : le sang reflue vers les poumons",
   "IC gauche : le sang reflue vers le corps",
   "IC droite : le sang reflue vers les poumons"
  ],
  "a": 0,
  "e": "Gauche → POUMONS (dyspnée, orthopnée, crépitants). Droite → CORPS (jugulaires, foie, œdèmes)."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le rétrécissement aortique donne un souffle :",
  "opts": [
   "Systolique",
   "Diastolique",
   "Continu",
   "Il ne donne pas de souffle"
  ],
  "a": 0,
  "e": "Systolique : RA, insuffisance mitrale. Diastolique : RM, insuffisance aortique. Continu : canal artériel."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Rhumatisme articulaire aigu : point de départ et séquelle typique ?",
  "opts": [
   "Angine à streptocoque A, puis valvulopathie (surtout rétrécissement mitral)",
   "Infection virale, puis myocardite",
   "Endocardite à staphylocoque, puis péricardite",
   "Athérosclérose, puis rétrécissement aortique"
  ],
  "a": 0,
  "e": "Angine strepto A → 2-4 semaines → anticorps qui attaquent le cœur → adulte : valvulopathie. 80 % des RM = RAA."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Après une valve mécanique, le patient prend :",
  "opts": [
   "Un AVK à vie, surveillé par l'INR",
   "Un anticoagulant 3 mois puis rien",
   "Un antiagrégant seul",
   "Aucun traitement"
  ],
  "a": 0,
  "e": "Mécanique = durable mais thrombogène → AVK à vie (INR). Biologique = anticoag 3-6 mois puis antiagrégant. Kiné : attention aux hématomes."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Patient sous bêtabloquant : pour doser l'effort, tu utilises :",
  "opts": [
   "L'échelle de Borg et la dyspnée",
   "La FC cible de 220 − âge",
   "Uniquement la SpO2",
   "Rien, l'effort est contre-indiqué"
  ],
  "a": 0,
  "e": "Bêtabloquant = la FC monte mal → elle ne reflète plus l'intensité. Borg."
 },
 {
  "ch": "T19 · RCP",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Rythmes défibrillables :",
  "opts": [
   "FV et TV sans pouls",
   "Asystolie et AESP",
   "Bradycardie sinusale et BAV 1",
   "FA et flutter"
  ],
  "a": 0,
  "e": "Choquables : FV + TV sans pouls. Asystolie et AESP : RCP + chercher la cause."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "L'IVA (interventriculaire antérieure) vascularise surtout :",
  "opts": [
   "La paroi antérieure du VG et le septum antérieur",
   "La face inférieure",
   "La paroi latérale seule",
   "L'oreillette droite"
  ],
  "a": 0,
  "e": "IVA = antérieur + septum (V1-V4). D'où la gravité d'une occlusion de l'IVA."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Si le nœud sinusal ne fonctionne plus, le nœud AV prend le relais à :",
  "opts": [
   "40 à 60 /min",
   "60 à 100 /min",
   "25 à 40 /min",
   "100 à 150 /min"
  ],
  "a": 0,
  "e": "Sinusal 60-100, AV 40-60, His 40-60, Purkinje 25-40. Le plus rapide commande."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le plateau (phase 2) du potentiel d'action est dû à :",
  "opts": [
   "L'entrée de calcium",
   "L'entrée de sodium",
   "La sortie de potassium",
   "La pompe Na/K seule"
  ],
  "a": 0,
  "e": "Phase 2 = Ca2+ entre → contraction. Elle rend la période réfractaire longue (le cœur ne fait pas de tétanie)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "L'onde T de l'ECG correspond à :",
  "opts": [
   "La phase 3 : repolarisation des ventricules (sortie de K+)",
   "La phase 0 : dépolarisation",
   "La dépolarisation des oreillettes",
   "Le plateau calcique"
  ],
  "a": 0,
  "e": "P = dépol. oreillettes, QRS = dépol. ventricules (phase 0), T = repol. ventricules (phase 3)."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Quelle syncope est la plus inquiétante ?",
  "opts": [
   "Brutale, sans prodromes",
   "Précédée de chaleur et de vision floue",
   "Après être resté longtemps debout au soleil",
   "Avec pâleur et nausées avant"
  ],
  "a": 0,
  "e": "Sans prodromes = cardiaque (arythmie, RA) = grave. Avec prodromes = vagale, bénigne."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La cardiopathie ischémique, c'est :",
  "opts": [
   "Un déséquilibre entre l'apport et le besoin en O2 du myocarde",
   "Une infection du myocarde",
   "Une valve qui fuit",
   "Une anomalie congénitale des coronaires seulement"
  ],
  "a": 0,
  "e": "Apport < besoin, le plus souvent à cause d'une plaque d'athérome."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Douleur brutale, déchirante, qui irradie dans le dos entre les omoplates :",
  "opts": [
   "Aortique (dissection)",
   "Pleurale",
   "Mécanique",
   "Œsophagienne"
  ],
  "a": 0,
  "e": "Aortique = type perforant vers le dos. Ascendante = urgence chirurgicale."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le retour veineux détermine surtout :",
  "opts": [
   "La précharge",
   "La postcharge",
   "La fréquence cardiaque",
   "La contractilité"
  ],
  "a": 0,
  "e": "Précharge = volume de fin de diastole = dépend du retour veineux. Postcharge = résistance à l'éjection (PA)."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Patient alité, dyspnée brutale + douleur thoracique + tachycardie :",
  "opts": [
   "Embolie pulmonaire : urgence",
   "Crise d'angoisse : tu le rassures et continues",
   "Crampe intercostale",
   "Hypoglycémie"
  ],
  "a": 0,
  "e": "TVP → caillot qui monte au poumon = EP. Urgence, appel médecin / 112."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Sus-décalage ST en II, III et aVF : quelle artère ?",
  "opts": [
   "Coronaire droite",
   "IVA",
   "Circonflexe",
   "Tronc commun"
  ],
  "a": 0,
  "e": "II, III, aVF = face inférieure (aVF = Foot) = coronaire droite."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La MAPA, c'est :",
  "opts": [
   "Un Holter de pression artérielle (24 h)",
   "Un Holter ECG de 7 jours",
   "Une échographie d'effort",
   "Une coronarographie"
  ],
  "a": 0,
  "e": "MAPA = mesure ambulatoire de la PA. Holter ECG = rythme. Implantable (REVEAL) = plusieurs mois."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La PEEP sert à :",
  "opts": [
   "Garder les alvéoles ouvertes en fin d'expiration et améliorer l'oxygénation",
   "Éliminer le CO2",
   "Augmenter la FR",
   "Remplacer la FiO2"
  ],
  "a": 0,
  "e": "Oxygénation = FiO2 + PEEP. CO2 = VT × FR."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le « mauvais » cholestérol, qui se dépose dans la paroi :",
  "opts": [
   "LDL",
   "HDL",
   "Triglycérides",
   "Cholestérol total bas"
  ],
  "a": 0,
  "e": "LDL = Lourd, il se dépose. HDL = Héros, il ramène au foie."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Les cellules spumeuses sont :",
  "opts": [
   "Des macrophages remplis de LDL oxydé",
   "Des plaquettes activées",
   "Des cellules musculaires mortes",
   "Des globules rouges"
  ],
  "a": 0,
  "e": "Macrophage + LDL oxydé = cellule en mousse → strie lipidique. Plaques surtout aux bifurcations."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Orthopnée et crépitants aux bases :",
  "opts": [
   "IC gauche",
   "IC droite",
   "Insuffisance veineuse",
   "TVP"
  ],
  "a": 0,
  "e": "Gauche → poumons. Le patient dort avec plusieurs oreillers."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Claquement d'ouverture + souffle diastolique :",
  "opts": [
   "Rétrécissement mitral",
   "Insuffisance mitrale",
   "Rétrécissement aortique",
   "Canal artériel"
  ],
  "a": 0,
  "e": "RM = diastolique + claquement d'ouverture, souvent FA. IM = systolique."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La valve la plus touchée par le rhumatisme articulaire aigu :",
  "opts": [
   "Mitrale",
   "Pulmonaire",
   "Tricuspide seule",
   "Aortique jamais"
  ],
  "a": 0,
  "e": "Gauche : mitrale > aortique. Prévention = antibiotique de l'angine et prophylaxie après une cardite."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Valve biologique par rapport à une valve mécanique :",
  "opts": [
   "Moins durable, anticoagulation 3 à 6 mois seulement",
   "Plus durable, AVK à vie",
   "Aucune différence",
   "Nécessite toujours une transplantation"
  ],
  "a": 0,
  "e": "Biologique (porc, bœuf) = pas d'AVK à vie mais s'use. Mécanique = AVK à vie."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Un inotrope positif :",
  "opts": [
   "Augmente la force de contraction (ex : dobutamine)",
   "Augmente seulement la FC",
   "Diminue la PA",
   "Est un diurétique"
  ],
  "a": 0,
  "e": "Inotrope = force. Chronotrope = fréquence. Dobutamine = β1, IC décompensée / choc cardiogénique."
 },
 {
  "ch": "T19 · RCP",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Compressions thoraciques de qualité chez l'adulte :",
  "opts": [
   "100 à 120 /min, 5 à 6 cm, 30 : 2",
   "60 /min, 2 cm, 15 : 2",
   "150 /min, 8 cm, 30 : 1",
   "100 /min, 3 cm, 5 : 1"
  ],
  "a": 0,
  "e": "Réexpansion complète, interruptions minimales, relais toutes les 2 min."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Occlusion de la circonflexe : où vois-tu le sus-décalage ?",
  "opts": [
   "I, aVL, V5, V6",
   "II, III, aVF",
   "V1, V2",
   "aVR seule"
  ],
  "a": 0,
  "e": "Cx = latéral. Piège : II, III, aVF = coronaire droite."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "BAV complet avec un rythme d'échappement à 35 /min, QRS larges. Il vient sans doute :",
  "opts": [
   "Du réseau de Purkinje / ventricules",
   "Du nœud sinusal",
   "Du nœud AV",
   "Des oreillettes"
  ],
  "a": 0,
  "e": "Purkinje 25-40 /min, QRS larges car né dans le ventricule. Traitement : pacemaker."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pourquoi le muscle cardiaque ne peut pas faire de tétanie ?",
  "opts": [
   "Le plateau calcique (phase 2) rend la période réfractaire très longue",
   "Il n'a pas de calcium",
   "Il n'est pas strié",
   "Il n'a pas de potentiel d'action"
  ],
  "a": 0,
  "e": "Phase 2 longue = le cœur se relâche (relâchement actif) avant de pouvoir être réexcité."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La scintigraphie au thallium sert à :",
  "opts": [
   "Différencier un myocarde normalement perfusé, ischémique ou nécrosé",
   "Mesurer la PA sur 24 h",
   "Voir les valves",
   "Enregistrer les arythmies"
  ],
  "a": 0,
  "e": "Thallium ≈ potassium, se répartit selon le débit. Possible à l'effort (vélo)."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Palpitations longues chez un jeune dont le père est mort subitement à 40 ans :",
  "opts": [
   "Orientation vers le cardiologue (signe d'alerte)",
   "Rien, c'est le stress",
   "112 immédiatement même sans symptôme",
   "Arrêt définitif du sport sans avis"
  ],
  "a": 0,
  "e": "Orientation programmée : palpitations + ATCD familial de mort subite, longues, ou avec douleur/dyspnée/présyncope ; DPN ; syncope sans prodromes."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Douleur thoracique de repos, ECG sans sus-décalage, troponine élevée :",
  "opts": [
   "NSTEMI (infarctus sans sus-ST)",
   "Angor instable",
   "Angor stable",
   "Péricardite"
  ],
  "a": 0,
  "e": "Troponine ↑ = nécrose = infarctus. Angor instable = troponine normale."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Œdèmes bilatéraux, symétriques, froids, pires jambes basses :",
  "opts": [
   "Plutôt IC droite (ou insuffisance veineuse)",
   "TVP",
   "Lymphangite",
   "Embolie artérielle"
  ],
  "a": 0,
  "e": "Bilatéral = cause générale (IC droite, veineuse, hypoprotéinémie). Unilatéral, chaud, douloureux = TVP."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Dans la triade de Virchow, l'immobilisation après chirurgie correspond à :",
  "opts": [
   "La stase veineuse",
   "L'hypercoagulabilité",
   "La lésion endothéliale",
   "L'infection"
  ],
  "a": 0,
  "e": "Stase = immobilisation, paralysie. Hypercoag = cancer, grossesse, œstrogènes. Lésion = chirurgie, cathéter."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pas d'ondes P, QRS fins et irrégulièrement irréguliers :",
  "opts": [
   "Fibrillation auriculaire",
   "Tachycardie ventriculaire",
   "Flutter",
   "Bloc AV 1"
  ],
  "a": 0,
  "e": "FA = QRS fins irréguliers. TV = QRS larges, réguliers. Flutter = dents de scie."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "L'épreuve d'effort (ergométrie) :",
  "opts": [
   "Est possible dès le 3e jour après un infarctus ; protocole de Bruce le plus utilisé",
   "Est interdite pendant 6 mois après un infarctus",
   "Se fait au repos",
   "Remplace la coronarographie"
  ],
  "a": 0,
  "e": "Technique très sûre. Avec analyse des gaz : distingue cause cardiaque et respiratoire."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Chez qui l'infarctus peut-il être indolore ?",
  "opts": [
   "Le diabétique",
   "Le fumeur jeune",
   "Le sportif",
   "L'hypertendu jeune"
  ],
  "a": 0,
  "e": "Neuropathie diabétique → douleur peu ressentie. Raté 3 fois !"
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Plaque à chape fibreuse épaisse et petit cœur lipidique :",
  "opts": [
   "Stable : rétrécit l'artère lentement (angor d'effort)",
   "Instable : se rompt facilement",
   "Elle ne donne jamais de symptôme",
   "Elle provoque un STEMI immédiat"
  ],
  "a": 0,
  "e": "Stable = angor d'effort. Instable (chape fine, gros cœur lipidique) = rupture → thrombose → SCA."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Chez un patient IC, +2,5 kg en 3 jours :",
  "opts": [
   "Rétention d'eau, risque de décompensation : prévenir le médecin",
   "Il mange mieux, c'est bon signe",
   "Il a pris du muscle",
   "Rien à signaler"
  ],
  "a": 0,
  "e": "Poids quotidien = surveillance clé de l'IC."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Bruit B3 (galop) à l'auscultation :",
  "opts": [
   "Évoque une insuffisance cardiaque",
   "Est normal chez la personne âgée",
   "Évoque une péricardite",
   "Correspond à la fermeture mitrale"
  ],
  "a": 0,
  "e": "B1 = mitrale + tricuspide. B2 = aortique + pulmonaire. B3 = IC. B4 = auriculaire, pathologique."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Souffle systolique au foyer mitral (5e EIC gauche, médioclaviculaire) :",
  "opts": [
   "Insuffisance mitrale",
   "Rétrécissement mitral",
   "Insuffisance aortique",
   "Rétrécissement tricuspide"
  ],
  "a": 0,
  "e": "Insuffisance = fuite. Mitrale qui fuit en systole = souffle systolique. RM = diastolique."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Angor + syncope d'effort + dyspnée chez un patient de 78 ans :",
  "opts": [
   "Rétrécissement aortique serré",
   "Rétrécissement mitral",
   "Insuffisance tricuspide",
   "Péricardite"
  ],
  "a": 0,
  "e": "Triade du RA serré. Cause > 65 ans : calcification dégénérative. Pas d'effort intense (mort subite)."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Examen sanguin spécifique pour le rhumatisme articulaire aigu :",
  "opts": [
   "Anticorps anti-streptolysine O (ASLO)",
   "Troponine",
   "INR",
   "BNP"
  ],
  "a": 0,
  "e": "Diagnostic surtout clinique (critères de Jones) + ASLO + CRP + écho."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Patient porteur d'une prothèse valvulaire, fièvre depuis 10 jours et nouveau souffle :",
  "opts": [
   "Penser à une endocardite infectieuse (hémocultures + écho)",
   "C'est une grippe",
   "C'est normal après la pose",
   "Arythmie bénigne"
  ],
  "a": 0,
  "e": "Prothèse + bactéries = végétation. Critères de Duke : hémocultures + écho."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Patient sous diurétique et IECA : risque en séance ?",
  "opts": [
   "Hypotension orthostatique au lever",
   "Hypertension à l'effort",
   "Hypoglycémie",
   "Bradycardie extrême"
  ],
  "a": 0,
  "e": "Faire lever lentement, TA avant/après. Éviter Valsalva et isométrie."
 },
 {
  "ch": "T19 · RCP",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Avec une voie aérienne avancée (intubé) :",
  "opts": [
   "Compressions continues + 1 ventilation toutes les 6 s",
   "30 : 2 avec pauses",
   "Ventilations seules",
   "15 : 2"
  ],
  "a": 0,
  "e": "Éviter l'hyperventilation (erreur fréquente)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La coronaire gauche se divise en :",
  "opts": [
   "IVA et circonflexe",
   "IVA et IVP",
   "Circonflexe et coronaire droite",
   "IVP et marginale droite"
  ],
  "a": 0,
  "e": "ACG → IVA (ADA) + circonflexe. ACD → IVP (ADP)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le bon ordre de la conduction :",
  "opts": [
   "Sinusal → nœud AV → His → branches → Purkinje",
   "Nœud AV → sinusal → His → Purkinje",
   "His → sinusal → AV → Purkinje",
   "Purkinje → His → AV → sinusal"
  ],
  "a": 0,
  "e": "Sinusal (OD) → AV (petit freinage = PR) → His → branches → Purkinje. Les ventricules se contractent depuis l'apex."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La repolarisation (phase 3) est due surtout à :",
  "opts": [
   "La sortie de potassium",
   "L'entrée de sodium",
   "L'entrée de calcium",
   "L'entrée de chlore"
  ],
  "a": 0,
  "e": "Phase 0 Na+ entre, phase 2 Ca2+ entre, phase 3 K+ sort (onde T)."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Dyspnée paroxystique nocturne (réveillé la nuit, doit s'asseoir) :",
  "opts": [
   "Signe d'alerte d'IC gauche : orientation médicale",
   "Normal après un repas copieux",
   "Signe d'IC droite uniquement",
   "Signe d'anxiété sans importance"
  ],
  "a": 0,
  "e": "DPN = orientation programmée. Le sang revient aux poumons en position couchée."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La perfusion du myocarde se fait surtout :",
  "opts": [
   "En diastole",
   "En systole",
   "Pendant l'onde P",
   "Seulement à l'effort"
  ],
  "a": 0,
  "e": "Systole = coronaires écrasées. Diastole = remplissage."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Douleur latérale, augmentée à l'inspiration profonde :",
  "opts": [
   "Pleurale",
   "Ischémique",
   "Aortique",
   "Œsophagienne"
  ],
  "a": 0,
  "e": "Pleurale = latérale + inspiration. Péricardique = aussi couché, soulagée penché en avant."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le « vis a fronte » du retour veineux, c'est :",
  "opts": [
   "L'aspiration par la respiration (inspiration)",
   "La pression qui reste après les capillaires",
   "La pompe du mollet",
   "La contraction des oreillettes"
  ],
  "a": 0,
  "e": "Vis a tergo = pression résiduelle, vis a fronte = respiration, + pompe musculaire."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "TVP en phase aiguë : le kiné…",
  "opts": [
   "Ne manipule pas le membre",
   "Masse pour drainer",
   "Fait des étirements du mollet",
   "Applique du chaud"
  ],
  "a": 0,
  "e": "Risque d'EP. Traitement : anticoagulant 3-6 mois, compression, surélévation."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "V1 et V2 regardent :",
  "opts": [
   "Le septum",
   "La face inférieure",
   "La paroi latérale",
   "L'oreillette droite"
  ],
  "a": 0,
  "e": "V1-V2 septum, V3-V4 antérieur, V5-V6 latéral."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "4 grands carreaux entre deux R : la FC est de :",
  "opts": [
   "75 /min",
   "60 /min",
   "100 /min",
   "150 /min"
  ],
  "a": 0,
  "e": "300 / 4 = 75. (300, 150, 100, 75, 60, 50)."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Examen le plus précis pour une valvulopathie :",
  "opts": [
   "L'échocardiographie",
   "Le Holter",
   "L'ECG",
   "La radio pulmonaire"
  ],
  "a": 0,
  "e": "Écho : quelle valve, quelle cause, quelle gravité."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le HDL :",
  "opts": [
   "Ramène le cholestérol au foie, il protège",
   "Se dépose dans les artères",
   "Est un facteur de risque",
   "Est produit par le cœur"
  ],
  "a": 0,
  "e": "HDL = Héros. LDL = Lourd, se dépose."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "L'athérome se forme surtout :",
  "opts": [
   "Aux bifurcations et courbures des artères",
   "Dans les veines",
   "Dans les capillaires",
   "Au milieu des artères droites"
  ],
  "a": 0,
  "e": "Flux turbulent = endothélium abîmé : carotides, coronaires, aorte, iliaques."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Fraction d'éjection normale :",
  "opts": [
   "Plus de 50 %",
   "Environ 20 %",
   "Environ 35 %",
   "100 %"
  ],
  "a": 0,
  "e": "FE réduite < 40 %. FE préservée ≥ 50 % (problème de remplissage)."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Œdèmes des MI et prise de poids chez un patient IC :",
  "opts": [
   "Congestion du côté droit (vers le corps)",
   "Congestion pulmonaire (gauche)",
   "Signe d'IC gauche pure",
   "Signe de TVP bilatérale"
  ],
  "a": 0,
  "e": "Droite → corps. Gauche → poumons."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Insuffisance aortique : souffle…",
  "opts": [
   "Diastolique",
   "Systolique",
   "Continu",
   "Pas de souffle"
  ],
  "a": 0,
  "e": "L'aorte fuit en diastole vers le VG. Diastolique : IA, RM."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Entre l'angine et l'atteinte cardiaque du RAA, il se passe environ :",
  "opts": [
   "2 à 4 semaines",
   "2 heures",
   "10 ans",
   "1 jour"
  ],
  "a": 0,
  "e": "Anticorps contre le strepto A qui croisent avec le cœur. Séquelles valvulaires à l'âge adulte."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le TAVI, c'est :",
  "opts": [
   "Une valve aortique posée par cathéter, surtout chez la personne âgée",
   "Un pacemaker",
   "Un pontage coronarien",
   "Une valve mitrale mécanique"
  ],
  "a": 0,
  "e": "Alternative à la chirurgie ouverte. Autres : valvuloplastie par ballonnet, clip mitral."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Chez le patient cardiaque, on évite :",
  "opts": [
   "Valsalva et exercices isométriques",
   "La marche",
   "Le travail en endurance",
   "Les étirements doux"
  ],
  "a": 0,
  "e": "Ils font monter fortement la pression et la postcharge."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Volume courant de protection pulmonaire :",
  "opts": [
   "6 à 8 ml/kg de poids idéal",
   "15 ml/kg",
   "1 L pour tous",
   "2 ml/kg"
  ],
  "a": 0,
  "e": "Stratégie de protection : VT faible, Pplat < 30 cmH2O, PEEP bien réglée."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Dominance droite (85 %) signifie que :",
  "opts": [
   "L'IVP vient de la coronaire droite",
   "La coronaire droite vascularise tout le VG",
   "Il n'y a pas de coronaire gauche",
   "Le cœur est à droite"
  ],
  "a": 0,
  "e": "Dominance = qui donne l'IVP. Le plus souvent la droite."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le nœud sinusal se trouve :",
  "opts": [
   "Dans l'oreillette droite",
   "Dans le ventricule gauche",
   "Dans le septum",
   "Dans l'oreillette gauche"
  ],
  "a": 0,
  "e": "Pacemaker naturel, 60-100 /min."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pendant la phase 0, à l'ECG on voit :",
  "opts": [
   "Le QRS",
   "L'onde T",
   "L'onde U",
   "Le segment ST seul"
  ],
  "a": 0,
  "e": "Phase 0 ventriculaire = dépolarisation = QRS."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Palpitations : quand s'inquiéter ?",
  "opts": [
   "Si elles s'accompagnent de douleur, dyspnée ou présyncope",
   "Toujours, même brèves et isolées",
   "Jamais",
   "Seulement après un café"
  ],
  "a": 0,
  "e": "Le rythme est souvent normal. Alerte si signes associés ou ATCD familial de mort subite."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Angor stable : la douleur…",
  "opts": [
   "Apparaît à l'effort et cède au repos ou à la trinitrine",
   "Dure plus de 30 min au repos",
   "Ne cède pas à la trinitrine",
   "Augmente penché en avant"
  ],
  "a": 0,
  "e": "Plaque stable. Infarctus = > 20 min, ne cède pas."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Douleur localisée, reproduite à la palpation et aux mouvements :",
  "opts": [
   "Mécanique (pariétale)",
   "Ischémique",
   "Aortique",
   "Péricardique"
  ],
  "a": 0,
  "e": "Mais reste prudent : un patient peut avoir les deux."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La précharge, c'est :",
  "opts": [
   "Le volume en fin de diastole",
   "La résistance à l'éjection",
   "La FC",
   "La pression aortique"
  ],
  "a": 0,
  "e": "Précharge = remplissage = retour veineux. Postcharge = PA."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Hypercoagulabilité de la triade de Virchow, exemple :",
  "opts": [
   "Cancer, grossesse, œstrogènes",
   "Plâtre",
   "Cathéter",
   "Station debout"
  ],
  "a": 0,
  "e": "Stase = immobilisation. Lésion = chirurgie, cathéter."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Infarctus inférieur : dérivations ?",
  "opts": [
   "II, III, aVF",
   "V1-V4",
   "I, aVL",
   "V5-V6 seules"
  ],
  "a": 0,
  "e": "Face inférieure = coronaire droite."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "PR > 200 ms, chaque P suivie d'un QRS :",
  "opts": [
   "BAV 1er degré",
   "BAV 3e degré",
   "Mobitz II",
   "FA"
  ],
  "a": 0,
  "e": "1er : PR long. 2e : des P bloquées. 3e : dissociation complète."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Appareil implantable type REVEAL :",
  "opts": [
   "Enregistre le rythme pendant plusieurs mois",
   "Mesure la PA",
   "Défibrille",
   "Remplace l'écho"
  ],
  "a": 0,
  "e": "Pour les symptômes rares (syncopes espacées)."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Prévention : quel conseil a le plus d'impact chez un fumeur coronarien ?",
  "opts": [
   "Arrêter complètement le tabac",
   "Fumer moins",
   "Passer aux cigares",
   "Fumer seulement le week-end"
  ],
  "a": 0,
  "e": "Arrêt total. + activité physique, alimentation, contrôle TA, glycémie, LDL."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Complication aiguë typique de la plaque d'athérome :",
  "opts": [
   "Rupture → thrombose → syndrome coronarien aigu",
   "Calcification de la valve mitrale",
   "Endocardite",
   "Péricardite"
  ],
  "a": 0,
  "e": "Plaque instable (chape fine) = rupture."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Classe NYHA III :",
  "opts": [
   "Gêne aux petits efforts",
   "Gêne au repos",
   "Aucune gêne",
   "Gêne uniquement aux gros efforts"
  ],
  "a": 0,
  "e": "I aucune, II efforts habituels, III petits efforts, IV repos."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Cause fréquente d'une IC droite :",
  "opts": [
   "Une IC gauche qui évolue",
   "Un angor stable",
   "Une péricardite sèche",
   "Une TVP"
  ],
  "a": 0,
  "e": "Le sang s'accumule dans les poumons → HTA pulmonaire → le VD lâche (aussi BPCO = cœur pulmonaire)."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Le canal artériel persistant donne un souffle :",
  "opts": [
   "Continu",
   "Systolique seul",
   "Diastolique seul",
   "Aucun"
  ],
  "a": 0,
  "e": "Shunt G→D continu."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Manifestations du RAA :",
  "opts": [
   "Cardite, arthrite, chorée, nodules sous-cutanés",
   "Angor d'effort",
   "Syncope vagale",
   "Varices"
  ],
  "a": 0,
  "e": "Diagnostic : critères de Jones + ASLO."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Valve biologique : après 3-6 mois d'anticoagulant, le patient prend :",
  "opts": [
   "Un antiagrégant",
   "Un AVK à vie",
   "Rien du tout",
   "Un diurétique à vie"
  ],
  "a": 0,
  "e": "Mécanique = AVK à vie."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Dobutamine : indication ?",
  "opts": [
   "IC décompensée / choc cardiogénique",
   "HTA simple",
   "Angor stable",
   "FA lente"
  ],
  "a": 0,
  "e": "β1 → contractilité ↑."
 },
 {
  "ch": "T19 · RCP",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Évaluer respiration et pouls : au maximum…",
  "opts": [
   "10 secondes",
   "30 secondes",
   "1 minute",
   "2 minutes"
  ],
  "a": 0,
  "e": "Chaque minute sans RCP = 7 à 10 % de survie en moins."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Sus-décalage en V1-V4 + I et aVL :",
  "opts": [
   "Antérieur étendu, IVA proximale",
   "Inférieur, CD",
   "Latéral pur, Cx",
   "Postérieur"
  ],
  "a": 0,
  "e": "IVA = antérieur + septum, parfois latéral haut si proximale."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "La circonflexe vascularise surtout :",
  "opts": [
   "La paroi latérale du VG",
   "Le septum",
   "La face inférieure",
   "Le VD"
  ],
  "a": 0,
  "e": "Cx = latéral (I, aVL, V5, V6)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Que se passe-t-il au nœud AV ?",
  "opts": [
   "Un petit retard (= intervalle PR) avant les ventricules",
   "La contraction des ventricules",
   "La repolarisation",
   "La naissance de l'influx"
  ],
  "a": 0,
  "e": "Freinage AV : les oreillettes finissent de remplir les ventricules."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "L'amiodarone (classe III) agit sur :",
  "opts": [
   "Les canaux potassiques (phase 3)",
   "Les canaux sodiques (phase 0)",
   "Les récepteurs β",
   "Les canaux calciques"
  ],
  "a": 0,
  "e": "I = Na+, II = β-bloquants, III = K+, IV = Ca2+."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "STEMI : traitement prioritaire ?",
  "opts": [
   "Déboucher l'artère vite (angioplastie)",
   "Repos et attendre",
   "Kiné intensive",
   "Antibiotiques"
  ],
  "a": 0,
  "e": "Le temps, c'est du muscle."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pendant la séance : chute de TA à l'effort et pâleur. Tu :",
  "opts": [
   "Arrêtes l'effort et surveilles / préviens",
   "Augmentes l'intensité",
   "Fais boire et continues",
   "Ignores, c'est normal"
  ],
  "a": 0,
  "e": "La TA doit monter à l'effort. Une chute = alerte."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Douleur type spasme, calmée par les nitrés, mais ECG et troponine normaux :",
  "opts": [
   "Possible origine œsophagienne",
   "Infarctus certain",
   "Péricardite",
   "Dissection"
  ],
  "a": 0,
  "e": "Piège : les nitrés calment aussi l'œsophage."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pourquoi surélever les jambes diminue les œdèmes de l'IC droite ?",
  "opts": [
   "La gravité aide le retour veineux",
   "Ça augmente la postcharge",
   "Ça ralentit le cœur",
   "Ça bloque les veines"
  ],
  "a": 0,
  "e": "Œdèmes déclives : pires jambes basses, moindres jambes surélevées."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Ischémie artérielle aiguë d'un membre :",
  "opts": [
   "Douleur, pâleur, froideur, pas de pouls",
   "Membre chaud et rouge",
   "Œdème bilatéral lent",
   "Varices"
  ],
  "a": 0,
  "e": "Embolie artérielle → embolectomie. Ne pas confondre avec TVP (chaud, gonflé)."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "QRS larges, réguliers, rapides, patient sans pouls :",
  "opts": [
   "TV sans pouls : défibrillable",
   "FA rapide",
   "Tachycardie sinusale",
   "Flutter 2:1"
  ],
  "a": 0,
  "e": "TV = QRS larges. Sans pouls = arrêt → RCP + choc."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Ergométrie avec analyse des gaz :",
  "opts": [
   "Distingue une limitation cardiaque d'une limitation respiratoire",
   "Mesure la FE",
   "Voit les valves",
   "Remplace l'ECG de repos"
  ],
  "a": 0,
  "e": "Évalue cardio + respi + métabolique. Aussi chez les sportifs."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Facteur de risque modifiable :",
  "opts": [
   "Sédentarité",
   "Âge",
   "Sexe masculin",
   "Antécédents familiaux"
  ],
  "a": 0,
  "e": "Modifiables : tabac, HTA, diabète, LDL, obésité, sédentarité, stress."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Ordre correct :",
  "opts": [
   "Endothélium abîmé → LDL oxydé → cellules spumeuses → strie → plaque fibreuse",
   "Plaque fibreuse → strie → endothélium",
   "Thrombose → LDL → endothélium",
   "Cellules spumeuses → endothélium → LDL"
  ],
  "a": 0,
  "e": "Puis rupture → thrombose."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Orthopnée : le patient dort…",
  "opts": [
   "Avec plusieurs oreillers",
   "À plat sans oreiller",
   "Sur le ventre",
   "Jambes surélevées"
  ],
  "a": 0,
  "e": "Couché, le sang revient vers les poumons."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Crépitants aux bases et toux la nuit :",
  "opts": [
   "IC gauche",
   "IC droite",
   "TVP",
   "Insuffisance veineuse"
  ],
  "a": 0,
  "e": "Gauche → poumons."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "RA serré + effort intense en séance :",
  "opts": [
   "Risque de syncope et de mort subite : effort modéré seulement",
   "Aucun risque",
   "Bon pour renforcer la valve",
   "Recommandé en isométrie"
  ],
  "a": 0,
  "e": "Prudence. Pas d'effort intense ni d'isométrie."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Prévention des séquelles du RAA :",
  "opts": [
   "Traiter les angines à strepto par antibiotique",
   "Vacciner contre la grippe",
   "Prendre un AVK",
   "Faire un Holter"
  ],
  "a": 0,
  "e": "Et prophylaxie antibiotique prolongée après une cardite."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Kiné chez un patient sous AVK après valve mécanique :",
  "opts": [
   "Attention aux hématomes (pas de manœuvres traumatisantes)",
   "Massages profonds recommandés",
   "Aucune précaution",
   "Effort maximal dès J1"
  ],
  "a": 0,
  "e": "Risque hémorragique. INR à surveiller."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "VNI : indication la plus acceptée :",
  "opts": [
   "BPCO exacerbée avec acidose respiratoire",
   "Arrêt cardiaque",
   "Patient inconscient sans réflexes",
   "Pneumothorax non drainé"
  ],
  "a": 0,
  "e": "pH > 7,30 = acidose modérée. Échec → intubation."
 },
 {
  "ch": "T19 · RCP",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "DESA par rapport au DEA (ton cours) :",
  "opts": [
   "Le DESA délivre le choc quand on appuie sur le bouton",
   "Le DESA choque tout seul",
   "Ils ne choquent jamais",
   "Le DESA ne s'utilise qu'à l'hôpital"
  ],
  "a": 0,
  "e": "DEA = automatique. DESA = semi-automatique."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Un patient a un sus-décalage en II, III, aVF + V1 droit. L'artère la plus probable :",
  "opts": [
   "Coronaire droite (avec atteinte du VD)",
   "IVA",
   "Circonflexe seule",
   "Tronc commun gauche"
  ],
  "a": 0,
  "e": "CD = inférieur + VD. Piège classique."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Mobitz I (Wenckebach) :",
  "opts": [
   "PR qui s'allonge puis une P bloquée",
   "PR constant puis une P bloquée",
   "Aucune P conduite",
   "PR court"
  ],
  "a": 0,
  "e": "Mobitz II = PR constant puis battement qui tombe (plus grave)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Hypokaliémie (diurétique de l'anse) : quelle phase est perturbée ?",
  "opts": [
   "La repolarisation (onde T / onde U)",
   "La dépolarisation des oreillettes seule",
   "Le plateau calcique seul",
   "Aucune"
  ],
  "a": 0,
  "e": "K+ = repolarisation. Onde U anormale dans les troubles électrolytiques."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pourquoi un VG hypertrophié (RA, HTA) est plus à risque d'ischémie ?",
  "opts": [
   "Plus de muscle = besoin en O2 plus grand",
   "Il reçoit plus de sang",
   "Il ne travaille plus",
   "Il a plus de coronaires"
  ],
  "a": 0,
  "e": "Ischémie = besoin > apport."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Syncope pendant l'effort chez un jeune sportif :",
  "opts": [
   "Signe d'alerte cardiaque : bilan avant reprise",
   "Vagale banale",
   "Hypoglycémie certaine",
   "Rien à faire"
  ],
  "a": 0,
  "e": "Syncope d'effort = RA, cardiomyopathie, arythmie."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Angor instable vs infarctus sans sus-ST (NSTEMI) : on les distingue par :",
  "opts": [
   "La troponine",
   "L'âge",
   "La localisation de la douleur",
   "La FC"
  ],
  "a": 0,
  "e": "Troponine ↑ = NSTEMI. Normale = angor instable."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pourquoi le Valsalva est dangereux chez le cardiaque ?",
  "opts": [
   "Il bloque le retour veineux puis fait remonter brutalement la pression",
   "Il augmente le retour veineux en continu",
   "Il ralentit seulement le cœur",
   "Il n'a aucun effet"
  ],
  "a": 0,
  "e": "Pression thoracique ↑ → retour veineux ↓ puis rebond. À éviter."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Anévrisme de l'aorte abdominale : seuil de risque de rupture :",
  "opts": [
   "Plus de 5 cm",
   "1 cm",
   "2 cm",
   "Pas de seuil"
  ],
  "a": 0,
  "e": "Cause : athérosclérose. Souvent asymptomatique jusqu'à la rupture."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Sous-décalage ST en V1-V3 avec ondes R hautes : penser à :",
  "opts": [
   "Un infarctus postérieur (image en miroir)",
   "Un infarctus antérieur",
   "Un ECG normal",
   "Une péricardite"
  ],
  "a": 0,
  "e": "Postérieur = V7-V9. V1-V3 voient le miroir."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Dents de scie régulières, FC 150 :",
  "opts": [
   "Flutter auriculaire 2:1",
   "FA",
   "FV",
   "BAV 3"
  ],
  "a": 0,
  "e": "Flutter ~300 /min dans les oreillettes, conduit 1 sur 2."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Holter normal mais syncopes tous les 3 mois :",
  "opts": [
   "Moniteur implantable (REVEAL)",
   "Refaire un ECG de repos",
   "Rien",
   "MAPA"
  ],
  "a": 0,
  "e": "Il faut enregistrer pendant le symptôme."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pourquoi le diabète accélère l'athérome ?",
  "opts": [
   "Il abîme l'endothélium",
   "Il augmente le HDL",
   "Il dilate les artères",
   "Il n'a aucun lien"
  ],
  "a": 0,
  "e": "+ neuropathie = infarctus silencieux."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Une plaque peut boucher l'artère d'un coup surtout si :",
  "opts": [
   "Elle est instable et se rompt (thrombose)",
   "Elle est calcifiée et stable",
   "Elle est petite et stable",
   "Elle est dans une veine"
  ],
  "a": 0,
  "e": "La sévérité du rétrécissement ne prédit pas tout : c'est l'instabilité qui compte."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "IC aiguë avec œdème pulmonaire : traitement de base :",
  "opts": [
   "Furosémide + nitrés ± dobutamine, O2 ± VNI",
   "Effort intense",
   "AVK seul",
   "Antibiotiques"
  ],
  "a": 0,
  "e": "VNI possible dans l'OAP cardiogénique."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "BPCO sévère qui finit par avoir des œdèmes des MI et des jugulaires turgescentes :",
  "opts": [
   "IC droite (cœur pulmonaire)",
   "IC gauche",
   "TVP",
   "Péricardite"
  ],
  "a": 0,
  "e": "Hypertension pulmonaire → VD qui lâche → signes droits."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "RM : complication rythmique typique :",
  "opts": [
   "Fibrillation auriculaire (OG dilatée) avec risque d'embolie",
   "TV",
   "BAV 3",
   "Bradycardie sinusale"
  ],
  "a": 0,
  "e": "Stase dans l'OG → caillot → AVC."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pourquoi un ancien RAA reçoit-il un antibiotique avant un soin dentaire (valve abîmée) ?",
  "opts": [
   "Prévenir l'endocardite infectieuse",
   "Prévenir l'infarctus",
   "Traiter l'HTA",
   "Prévenir la TVP"
  ],
  "a": 0,
  "e": "Valve abîmée / prothèse + bactéries = végétations."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Endocardite sur prothèse : diagnostic ?",
  "opts": [
   "Hémocultures + échocardiographie (critères de Duke)",
   "Holter",
   "Troponine seule",
   "Radio du thorax seule"
  ],
  "a": 0,
  "e": "Traitement : antibiotiques longs, chirurgie si IC, emboles ou échec."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Pression de soutien en VNI = :",
  "opts": [
   "IPAP − EPAP",
   "IPAP + EPAP",
   "EPAP seule",
   "FiO2 × FR"
  ],
  "a": 0,
  "e": "IPAP = assistance inspiratoire. EPAP ≈ PEEP."
 },
 {
  "ch": "T19 · RCP",
  "label": "Partiel blanc",
  "type": "direct",
  "q": "Arrêt cardiaque, DEA : « choc non indiqué ». Tu :",
  "opts": [
   "Reprends la RCP tout de suite",
   "Arrêtes tout",
   "Attends 2 min sans rien faire",
   "Retires les électrodes"
  ],
  "a": 0,
  "e": "Asystolie ou AESP : RCP + chercher la cause."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quelle syncope est la plus grave ?",
  "opts": [
   "Cardiaque, brutale, sans prodromes",
   "Vagale, avec chaleur et pâleur avant",
   "Orthostatique, en se levant vite"
  ],
  "a": 0,
  "e": "La syncope cardiaque arrive sans prévenir (pas de prodromes) : c'est elle qu'il faut redouter. La vagale prévient (chaleur, pâleur, vision floue)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quelle valve sépare l'oreillette gauche du ventricule gauche ?",
  "opts": [
   "Mitrale",
   "Tricuspide",
   "Aortique"
  ],
  "a": 0,
  "e": "Gauche = mitrale (2 valvules). Droite = tricuspide (3)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le sang qui sort du ventricule droit part dans :",
  "opts": [
   "L'artère pulmonaire",
   "L'aorte",
   "Les veines pulmonaires"
  ],
  "a": 0,
  "e": "VD → artère pulmonaire → poumons. Les veines pulmonaires ramènent le sang oxygéné vers l'oreillette gauche."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Où naît normalement l'influx électrique du cœur ?",
  "opts": [
   "Nœud sinusal",
   "Nœud auriculo-ventriculaire",
   "Fibres de Purkinje"
  ],
  "a": 0,
  "e": "Le nœud sinusal (oreillette droite) est le pacemaker naturel : 60 à 100 battements/min."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le bon ordre de la conduction électrique :",
  "opts": [
   "Nœud sinusal → nœud AV → faisceau de His → branches → Purkinje",
   "Nœud AV → nœud sinusal → His → Purkinje",
   "Nœud sinusal → His → nœud AV → Purkinje"
  ],
  "a": 0,
  "e": "Sinusal → AV (petit freinage = PR) → His → branches droite et gauche → Purkinje."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le débit cardiaque est égal à :",
  "opts": [
   "Fréquence cardiaque × volume d'éjection systolique",
   "Pression artérielle × fréquence cardiaque",
   "Volume télédiastolique − fréquence cardiaque"
  ],
  "a": 0,
  "e": "DC = FC × VES (environ 5 L/min au repos)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Les artères coronaires se remplissent surtout pendant :",
  "opts": [
   "La diastole",
   "La systole",
   "La contraction des oreillettes uniquement"
  ],
  "a": 0,
  "e": "En systole, le myocarde qui se contracte écrase les coronaires. Elles se remplissent en diastole : une tachycardie raccourcit la diastole, donc moins d'apport au cœur."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le 1er bruit du cœur (B1) correspond à :",
  "opts": [
   "La fermeture des valves mitrale et tricuspide",
   "La fermeture des valves aortique et pulmonaire",
   "L'ouverture de la valve aortique"
  ],
  "a": 0,
  "e": "B1 = fermeture des valves auriculo-ventriculaires (début de la systole). B2 = fermeture aortique et pulmonaire (début de la diastole)."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quelle est la durée normale de l'intervalle PR ?",
  "opts": [
   "120 à 200 ms",
   "60 à 120 ms",
   "200 à 300 ms"
  ],
  "a": 0,
  "e": "PR normal : 120 à 200 ms (0,12 à 0,20 s), au plus 1 grand carreau. Moins de 120 ms, c'est la durée du QRS."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Un QRS normal dure :",
  "opts": [
   "Moins de 120 ms",
   "Entre 120 et 200 ms",
   "Plus de 200 ms"
  ],
  "a": 0,
  "e": "QRS < 120 ms (3 petits carreaux). Un QRS large (≥ 120 ms) fait penser à un bloc de branche."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "PR à 240 ms, et chaque onde P est suivie d'un QRS. C'est :",
  "opts": [
   "Un bloc AV du 1er degré",
   "Un bloc AV du 2e degré",
   "Un bloc AV du 3e degré"
  ],
  "a": 0,
  "e": "1er degré : PR long (> 200 ms) mais toutes les P passent. 2e : certaines P bloquées. 3e : aucune ne passe."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "PR constant, puis une onde P n'est pas suivie de QRS. C'est :",
  "opts": [
   "Un bloc du 2e degré Mobitz II",
   "Un bloc du 2e degré Mobitz I (Wenckebach)",
   "Un bloc du 1er degré"
  ],
  "a": 0,
  "e": "Mobitz II : PR constant et un battement tombe sans prévenir (plus grave). Mobitz I : PR qui s'allonge peu à peu avant le battement qui tombe."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Les ondes P et les QRS vont chacun à leur rythme, sans lien. C'est :",
  "opts": [
   "Un bloc AV du 3e degré (complet)",
   "Un bloc AV du 1er degré",
   "Une fibrillation auriculaire"
  ],
  "a": 0,
  "e": "3e degré : dissociation complète. Chaque QRS garde sa T, mais aucune P n'est conduite."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "L'onde T correspond à :",
  "opts": [
   "La repolarisation des ventricules",
   "La dépolarisation des oreillettes",
   "La dépolarisation des ventricules"
  ],
  "a": 0,
  "e": "P = dépolarisation des oreillettes. QRS = dépolarisation des ventricules. T = repolarisation des ventricules."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Sus-décalage du ST en II, III et aVF : quel territoire, quelle artère ?",
  "opts": [
   "Inférieur, coronaire droite",
   "Antérieur, IVA",
   "Latéral, circonflexe"
  ],
  "a": 0,
  "e": "II, III, aVF = face inférieure = coronaire droite. V1-V4 = antérieur (IVA). I, aVL, V5, V6 = latéral (circonflexe)."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Les dérivations V1 et V2 regardent :",
  "opts": [
   "Le septum",
   "La paroi latérale",
   "La face inférieure"
  ],
  "a": 0,
  "e": "V1-V2 : septum. V3-V4 : antérieur. V5-V6 : latéral."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "I positive et aVF négative : l'axe est…",
  "opts": [
   "Dévié à gauche",
   "Normal",
   "Dévié à droite"
  ],
  "a": 0,
  "e": "I+ aVF+ = normal. I+ aVF− = déviation gauche. I− aVF+ = déviation droite."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Où se place l'électrode rouge ?",
  "opts": [
   "Bras droit",
   "Bras gauche",
   "Jambe gauche"
  ],
  "a": 0,
  "e": "Rouge bras droit, jaune bras gauche, vert jambe gauche, noir jambe droite (la terre). Sens des aiguilles d'une montre à partir du bras droit."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Où se place V1 ?",
  "opts": [
   "4e espace intercostal droit, au bord du sternum",
   "4e espace intercostal gauche, au bord du sternum",
   "5e espace intercostal gauche, ligne médioclaviculaire"
  ],
  "a": 0,
  "e": "V1 : 4e EIC droit. V2 : 4e EIC gauche. V4 : 5e EIC gauche, ligne médioclaviculaire."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Papier à 25 mm/s : un grand carreau vaut…",
  "opts": [
   "0,20 s",
   "0,04 s",
   "1 s"
  ],
  "a": 0,
  "e": "Petit carreau = 0,04 s. Grand carreau = 5 petits = 0,20 s. Fréquence ≈ 300 / nombre de grands carreaux entre 2 R."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Il y a 4 grands carreaux entre deux ondes R. La fréquence est d'environ :",
  "opts": [
   "75 /min",
   "60 /min",
   "100 /min"
  ],
  "a": 0,
  "e": "300 / 4 = 75 battements par minute. (300, 150, 100, 75, 60, 50…)"
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Lequel est un facteur de risque cardiovasculaire NON modifiable ?",
  "opts": [
   "L'âge",
   "Le tabac",
   "La sédentarité"
  ],
  "a": 0,
  "e": "Non modifiables : âge, sexe masculin, antécédents familiaux. Modifiables : tabac, HTA, diabète, cholestérol (LDL), obésité, sédentarité, stress."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quel cholestérol est le « mauvais », celui qui se dépose dans la paroi ?",
  "opts": [
   "Le LDL",
   "Le HDL",
   "Les deux pareil"
  ],
  "a": 0,
  "e": "LDL = il dépose le cholestérol dans les artères (L comme Lourd, il se dépose). HDL = il le ramène au foie, il protège (H comme Héros, il nettoie)."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La première étape de l'athérosclérose, c'est :",
  "opts": [
   "Une lésion de l'endothélium (dysfonction endothéliale)",
   "La rupture de la plaque",
   "La formation d'un caillot dans le ventricule"
  ],
  "a": 0,
  "e": "Ordre : endothélium abîmé → LDL entre dans la paroi et s'oxyde → macrophages qui mangent le LDL = cellules spumeuses → strie lipidique → plaque fibreuse (chape) → rupture → thrombose."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quelle plaque est la plus dangereuse ?",
  "opts": [
   "Une plaque riche en lipides avec une chape fibreuse fine",
   "Une plaque très calcifiée avec une chape épaisse",
   "Une plaque petite et stable"
  ],
  "a": 0,
  "e": "Chape fine + gros cœur lipidique = plaque instable, elle se rompt → thrombose brutale → syndrome coronarien aigu. Une plaque stable rétrécit l'artère lentement (angor d'effort)."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Où l'athérosclérose se forme-t-elle surtout ?",
  "opts": [
   "Aux bifurcations et courbures des artères",
   "Dans les veines des jambes",
   "Dans les capillaires"
  ],
  "a": 0,
  "e": "Là où le flux sanguin est turbulent (bifurcations, courbures : carotides, coronaires, aorte, iliaques), l'endothélium s'abîme plus."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Cardiopathie ischémique = déséquilibre entre…",
  "opts": [
   "Apport et besoin en oxygène du myocarde",
   "Pression artérielle et pression veineuse",
   "Volume des oreillettes et des ventricules"
  ],
  "a": 0,
  "e": "Ischémie = le cœur reçoit moins d'O2 qu'il n'en a besoin. Le plus souvent à cause d'une coronaire rétrécie par l'athérosclérose."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Qu'est-ce qui distingue l'infarctus de l'angor stable ?",
  "opts": [
   "Douleur prolongée (> 20 min) qui ne cède ni au repos ni à la trinitrine",
   "Douleur seulement à l'effort",
   "Douleur qui cède en 2 minutes"
  ],
  "a": 0,
  "e": "Infarctus = nécrose : douleur intense, prolongée, résistante à la trinitrine, souvent avec sueurs, nausées, angoisse."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quel marqueur sanguin confirme la nécrose myocardique ?",
  "opts": [
   "La troponine",
   "La créatinine",
   "L'hémoglobine"
  ],
  "a": 0,
  "e": "Troponine = le plus spécifique du muscle cardiaque. Elle monte quelques heures après le début de l'infarctus."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Signe ECG typique d'un infarctus aigu avec occlusion complète (STEMI) :",
  "opts": [
   "Sus-décalage du segment ST",
   "PR long",
   "Absence d'onde P"
  ],
  "a": 0,
  "e": "STEMI = sus-décalage ST dans les dérivations du territoire touché. Plus tard : onde Q de nécrose."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La douleur de l'infarctus irradie typiquement vers :",
  "opts": [
   "Le bras gauche, la mâchoire, le cou",
   "La jambe droite",
   "Le bas du dos uniquement"
  ],
  "a": 0,
  "e": "Douleur rétrosternale en barre/constriction, irradiant vers bras gauche, mâchoire, cou, parfois dos ou épigastre."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Chez qui l'infarctus peut-il être « silencieux » (peu ou pas de douleur) ?",
  "opts": [
   "Le patient diabétique (et la personne âgée)",
   "Le sportif jeune",
   "Le patient asthmatique"
  ],
  "a": 0,
  "e": "Le diabète abîme les nerfs (neuropathie) : la douleur est moins ressentie. Piège classique."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quel examen montre directement les coronaires et permet de les déboucher ?",
  "opts": [
   "La coronarographie (avec angioplastie)",
   "L'échographie abdominale",
   "La spirométrie"
  ],
  "a": 0,
  "e": "Coronarographie = produit de contraste dans les coronaires. Pendant le même geste : angioplastie + stent."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "En rééducation, un patient post-infarctus fait de l'exercice à une intensité…",
  "opts": [
   "Modérée, progressive, surveillée (FC, symptômes, Borg)",
   "Maximale dès la première semaine",
   "Aucune, repos complet pendant 6 mois"
  ],
  "a": 0,
  "e": "Réadaptation cardiaque : effort progressif et surveillé (fréquence cardiaque, tension, échelle de Borg, douleur, dyspnée). Le repos prolongé déconditionne."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Pourquoi une tachycardie peut-elle donner de l'angor ?",
  "opts": [
   "Elle raccourcit la diastole, moment où les coronaires se remplissent",
   "Elle allonge la systole et augmente l'apport en O2",
   "Elle ferme la valve mitrale"
  ],
  "a": 0,
  "e": "Coronaires remplies en diastole. Tachycardie = diastole courte = moins d'O2 pour un cœur qui en demande plus."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "PR qui s'allonge peu à peu, puis une P est bloquée. C'est :",
  "opts": [
   "Mobitz I (Wenckebach)",
   "Mobitz II",
   "Bloc du 3e degré"
  ],
  "a": 0,
  "e": "Wenckebach : le PR s'allonge, s'allonge… puis un battement tombe. Mobitz II : PR constant, puis un battement tombe sans prévenir (plus grave)."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Infarctus avec sus-décalage en II, III, aVF : quelle artère est bouchée ?",
  "opts": [
   "La coronaire droite",
   "L'IVA",
   "La circonflexe"
  ],
  "a": 0,
  "e": "II, III, aVF regardent le bas du cœur (aVF = Foot). Face inférieure = coronaire droite."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "L'insuffisance cardiaque, c'est :",
  "opts": [
   "Le cœur n'arrive plus à pomper assez de sang pour les besoins du corps",
   "Une coronaire bouchée",
   "Un trouble du rythme seulement"
  ],
  "a": 0,
  "e": "IC = pompe insuffisante (débit trop bas et/ou pressions de remplissage trop hautes). Cause n°1 : cardiopathie ischémique, puis HTA, valvulopathies."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quels signes évoquent surtout une insuffisance cardiaque GAUCHE ?",
  "opts": [
   "Dyspnée, orthopnée, crépitants aux bases",
   "Œdèmes des jambes, turgescence jugulaire, gros foie",
   "Douleur au mollet"
  ],
  "a": 0,
  "e": "IC gauche = le sang reflue vers les POUMONS : dyspnée, orthopnée, crépitants, œdème pulmonaire. IC droite = reflue vers le corps : jugulaires, foie, œdèmes MI."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quels signes évoquent surtout une insuffisance cardiaque DROITE ?",
  "opts": [
   "Turgescence jugulaire, hépatomégalie, œdèmes des membres inférieurs",
   "Orthopnée et crépitants",
   "Toux sèche isolée"
  ],
  "a": 0,
  "e": "Droite = congestion systémique. Astuce : Gauche → poumons (G comme Gonflement des poumons), Droite → corps."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "L'orthopnée, c'est :",
  "opts": [
   "Une dyspnée en position allongée, soulagée assis",
   "Une dyspnée seulement à l'effort intense",
   "Une pause respiratoire la nuit"
  ],
  "a": 0,
  "e": "Allongé, le sang revient plus au cœur et aux poumons → essoufflement. Le patient dort avec plusieurs oreillers. Signe d'IC gauche."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Fraction d'éjection (FEVG) normale :",
  "opts": [
   "Environ 55-70 %",
   "Environ 20-30 %",
   "100 %"
  ],
  "a": 0,
  "e": "FEVG normale ≥ 50-55 %. IC à FE réduite : < 40 %. IC à FE préservée : ≥ 50 % (problème de remplissage)."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La classification NYHA sert à :",
  "opts": [
   "Classer la dyspnée selon l'effort (I à IV)",
   "Mesurer la troponine",
   "Classer les valvulopathies"
  ],
  "a": 0,
  "e": "NYHA I : pas de gêne. II : gêne aux efforts habituels. III : gêne aux petits efforts. IV : gêne au repos. Utile en kiné pour doser l'effort."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Chez un patient IC, une prise de poids rapide (> 2 kg en 2-3 jours) fait penser à :",
  "opts": [
   "Une rétention d'eau, décompensation",
   "Une bonne réponse au traitement",
   "Une prise de muscle"
  ],
  "a": 0,
  "e": "Poids quotidien = surveillance clé : +2 kg en quelques jours = œdèmes qui reviennent → prévenir le médecin."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "L'exercice en rééducation chez l'IC stable est :",
  "opts": [
   "Recommandé, progressif et surveillé",
   "Contre-indiqué à vie",
   "Seulement en NYHA IV"
  ],
  "a": 0,
  "e": "Réadaptation : améliore la capacité d'effort et la qualité de vie. Contre-indiqué si IC décompensée (aiguë)."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La valve mitrale sépare :",
  "opts": [
   "L'oreillette gauche et le ventricule gauche",
   "Le ventricule gauche et l'aorte",
   "L'oreillette droite et le ventricule droit"
  ],
  "a": 0,
  "e": "Mitrale : OG → VG. Aortique : VG → aorte. Tricuspide : OD → VD. Pulmonaire : VD → artère pulmonaire."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Sténose (rétrécissement) d'une valve = …",
  "opts": [
   "La valve s'ouvre mal, le sang passe difficilement",
   "La valve ferme mal, le sang reflue",
   "La valve est absente"
  ],
  "a": 0,
  "e": "Sténose = ouverture insuffisante (obstacle). Insuffisance = fermeture incomplète (fuite, reflux)."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Triade classique du rétrécissement aortique serré :",
  "opts": [
   "Angor, syncope d'effort, dyspnée",
   "Fièvre, toux, frissons",
   "Œdèmes, ascite, ictère"
  ],
  "a": 0,
  "e": "RA serré : angor + syncope d'effort + dyspnée. Prudence en kiné : pas d'effort intense, risque de syncope et mort subite."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Cause la plus fréquente du rétrécissement aortique chez la personne âgée :",
  "opts": [
   "Dégénérative (calcification)",
   "Infection virale récente",
   "Traumatisme"
  ],
  "a": 0,
  "e": "RA du sujet âgé = calcification dégénérative. Chez le plus jeune : bicuspidie, rhumatisme articulaire aigu."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le rétrécissement mitral peut se compliquer de :",
  "opts": [
   "Fibrillation auriculaire (OG dilatée) et embolies",
   "Bloc de branche droit isolé",
   "Hypotension orthostatique uniquement"
  ],
  "a": 0,
  "e": "Le sang stagne dans l'OG → elle se dilate → FA → caillots → embolie (AVC). Souvent séquelle de rhumatisme articulaire aigu."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Un souffle cardiaque est dû :",
  "opts": [
   "À un flux sanguin turbulent (valve rétrécie ou qui fuit)",
   "À l'air dans les poumons",
   "Au frottement des côtes"
  ],
  "a": 0,
  "e": "Souffle = turbulence. Systolique (entre B1 et B2) : RA, insuffisance mitrale. Diastolique (après B2) : insuffisance aortique, RM."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Après un remplacement valvulaire mécanique, le patient prend à vie :",
  "opts": [
   "Un anticoagulant (anti-vitamine K)",
   "Un antibiotique",
   "Rien"
  ],
  "a": 0,
  "e": "Valve mécanique = durable mais thrombogène → AVK à vie. Valve biologique = moins durable, pas d'AVK à vie. Kiné : attention aux hématomes."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "À l'ECG, la fibrillation auriculaire se reconnaît par :",
  "opts": [
   "Absence d'ondes P et rythme irrégulier",
   "PR long et constant",
   "QRS larges et réguliers"
  ],
  "a": 0,
  "e": "FA : pas de vraies P (trémulations), QRS irrégulièrement irréguliers. Arythmie la plus fréquente."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La complication majeure d'une FA non anticoagulée :",
  "opts": [
   "AVC embolique",
   "Infarctus inférieur",
   "Insuffisance rénale"
  ],
  "a": 0,
  "e": "Les oreillettes ne se contractent plus → sang stagne (auricule gauche) → caillot → AVC. D'où l'anticoagulation."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le flutter auriculaire donne à l'ECG :",
  "opts": [
   "Des ondes en « dents de scie »",
   "Une ligne plate",
   "Des ondes P normales"
  ],
  "a": 0,
  "e": "Flutter : activité auriculaire régulière rapide (~300/min) en dents de scie, souvent conduite 2:1 → FC ~150."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Tachycardie = FC > … ; bradycardie = FC < …",
  "opts": [
   "100 / 60",
   "120 / 40",
   "80 / 50"
  ],
  "a": 0,
  "e": "Rythme sinusal normal : 60 à 100/min. > 100 tachycardie, < 60 bradycardie (normale chez le sportif)."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Arythmie qui provoque un arrêt cardiaque et se traite par défibrillation :",
  "opts": [
   "Fibrillation ventriculaire",
   "Bloc AV du 1er degré",
   "Extrasystole auriculaire isolée"
  ],
  "a": 0,
  "e": "FV = ventricules qui « tremblent », aucun débit → arrêt cardiaque → RCP + défibrillation. La TV sans pouls aussi."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Un QRS large et bizarre qui arrive trop tôt, puis une pause, c'est :",
  "opts": [
   "Une extrasystole ventriculaire",
   "Une extrasystole auriculaire",
   "Un bloc AV 3e degré"
  ],
  "a": 0,
  "e": "ESV : battement prématuré né du ventricule → QRS large, pas de P avant, pause compensatoire. ESA : P précoce, QRS fin."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Traitement d'un bloc AV complet symptomatique :",
  "opts": [
   "Pacemaker",
   "Antibiotiques",
   "Repos seul"
  ],
  "a": 0,
  "e": "BAV 3e degré = ventricules trop lents → syncope → pacemaker. Kiné : éviter les gestes amples du bras du côté du boîtier les premières semaines."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Chez qui l'infarctus peut-il passer « silencieux » ?",
  "opts": [
   "Le diabétique",
   "Le jeune sportif",
   "L'asthmatique"
  ],
  "a": 0,
  "e": "Neuropathie diabétique → douleur peu ressentie."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La plaque d'athérome la plus dangereuse a :",
  "opts": [
   "Une chape fibreuse fine et un gros cœur lipidique",
   "Une chape épaisse calcifiée",
   "Une petite taille stable"
  ],
  "a": 0,
  "e": "Plaque instable → rupture → thrombose → syndrome coronarien aigu."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "B1 (premier bruit du cœur) correspond à la fermeture des valves :",
  "opts": [
   "Mitrale et tricuspide",
   "Aortique et pulmonaire",
   "Mitrale et aortique"
  ],
  "a": 0,
  "e": "B1 = fermeture des valves auriculo-ventriculaires (mitrale + tricuspide), début de la systole. B2 = aortique + pulmonaire."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Insuffisance cardiaque GAUCHE : le sang reflue vers…",
  "opts": [
   "Les poumons (dyspnée, orthopnée, crépitants)",
   "Le corps (jugulaires, foie, œdèmes MI)",
   "Le cerveau"
  ],
  "a": 0,
  "e": "Gauche → poumons. Droite → corps. Tu les as inversées 2 fois."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Un infarctus « silencieux », sans douleur, se voit surtout chez :",
  "opts": [
   "Le patient diabétique",
   "Le sportif jeune",
   "Le patient asthmatique"
  ],
  "a": 0,
  "e": "Neuropathie diabétique → douleur absente ou atypique. Raté 2 fois : à retenir !"
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Sus-décalage ST en II, III, aVF : quelle artère ?",
  "opts": [
   "Coronaire droite (infarctus inférieur)",
   "IVA (antérieur)",
   "Circonflexe (latéral)"
  ],
  "a": 0,
  "e": "II, III, aVF = face inférieure = coronaire droite."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Une cardiopathie congénitale avec shunt gauche-droite est :",
  "opts": [
   "Acyanotique, avec hyperdébit pulmonaire",
   "Cyanotique, avec hypodébit pulmonaire",
   "Toujours une tétralogie de Fallot"
  ],
  "a": 0,
  "e": "Shunt G→D (CIA, CIV, canal artériel) = non cyanotique, hyperdébit pulmonaire → à long terme HTA pulmonaire. Shunt D→G = cyanotique."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La cardiopathie congénitale la plus fréquente (après la bicuspidie aortique) :",
  "opts": [
   "La CIV",
   "La CIA",
   "La transposition des gros vaisseaux"
  ],
  "a": 0,
  "e": "CIV : le sang passe du VG au VD. Souffle systolique."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Les 4 anomalies de la tétralogie de Fallot :",
  "opts": [
   "Sténose pulmonaire, hypertrophie VD, CIV, aorte à cheval",
   "CIA, CIV, canal artériel, coarctation",
   "Sténose aortique, hypertrophie VG, CIA, CIV"
  ],
  "a": 0,
  "e": "Fallot = cardiopathie cyanotique la plus fréquente. Pentalogie = tétralogie + CIA."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Canal artériel persistant : à l'auscultation on entend :",
  "opts": [
   "Un souffle continu",
   "Un souffle diastolique seul",
   "Rien"
  ],
  "a": 0,
  "e": "CAP = shunt G→D à débit continu → souffle continu (foyer pulmonaire)."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La douleur de péricardite est soulagée quand le patient :",
  "opts": [
   "Se penche en avant",
   "S'allonge sur le dos",
   "Fait un effort"
  ],
  "a": 0,
  "e": "Péricardite : douleur soulagée penché en avant + frottement péricardique + sus-décalage ST diffus et concave (sauf V1 et aVR). 2 critères sur 3."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Cause la plus fréquente de myocardite :",
  "opts": [
   "Virale",
   "Bactérienne",
   "Auto-immune"
  ],
  "a": 0,
  "e": "Souvent un épisode viral avant. Évolution : de asymptomatique à IC ou choc."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Un anévrisme de l'aorte abdominale a un risque important de rupture au-delà de :",
  "opts": [
   "5 cm",
   "2 cm",
   "10 cm"
  ],
  "a": 0,
  "e": "AAA : cause = athérosclérose, asymptomatique sauf rupture. > 5 cm = risque important."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Syndrome aortique sur l'aorte ASCENDANTE :",
  "opts": [
   "Urgence chirurgicale",
   "Urgence médicale seulement",
   "Simple surveillance"
  ],
  "a": 0,
  "e": "Ta note de diapo : ascendante = urgence chirurgicale, descendante = urgence médicale."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Ischémie artérielle aiguë d'un membre (embolie) :",
  "opts": [
   "Douleur, pâleur, froideur, absence de pouls",
   "Rougeur, chaleur, œdème",
   "Œdème blanc indolore"
  ],
  "a": 0,
  "e": "Embolie artérielle = occlusion soudaine. Traitement : embolectomie."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La triade de Virchow :",
  "opts": [
   "Hypercoagulabilité, lésion endothéliale, stase veineuse",
   "Douleur, rougeur, chaleur",
   "Hypertension, tachycardie, dyspnée"
  ],
  "a": 0,
  "e": "Stase = immobilisation, paralysie… Hypercoag = cancer, grossesse, œstrogènes (ta note). Lésion = chirurgie, cathéter."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "TVP en phase aiguë, pour le kiné :",
  "opts": [
   "On ne manipule pas le membre",
   "On masse pour drainer le caillot",
   "On fait des étirements intenses"
  ],
  "a": 0,
  "e": "Risque d'embolie pulmonaire. Traitement : anticoagulant 3-6 mois, bas de compression, surélévation."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le furosémide agit sur :",
  "opts": [
   "L'anse de Henle (diurétique de l'anse, le plus puissant)",
   "Le tubule distal",
   "Le canal collecteur"
  ],
  "a": 0,
  "e": "Ta note « lieu d'action » : proximal = anhydrase carbonique, anse = furosémide, distal = thiazidiques, collecteur = spironolactone / amiloride."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Bêtabloquants : effets ?",
  "opts": [
   "FC ↓, contractilité ↓, PA ↓",
   "FC ↑, contractilité ↑",
   "Vasoconstriction seulement"
  ],
  "a": 0,
  "e": "Pour le kiné : la FC monte mal à l'effort → utiliser l'échelle de Borg."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Les IECA (énalapril, captopril) :",
  "opts": [
   "Bloquent la formation d'angiotensine II → vasodilatation",
   "Bloquent les récepteurs β",
   "Augmentent la contractilité"
  ],
  "a": 0,
  "e": "ARA II (losartan) : bloquent le récepteur de l'angiotensine II. Effet indésirable IECA : toux sèche."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Inotrope de choix dans l'insuffisance cardiaque décompensée et le choc cardiogénique :",
  "opts": [
   "Dobutamine",
   "Propranolol",
   "Furosémide"
  ],
  "a": 0,
  "e": "Dobutamine = surtout β1 : contractilité ↑, légère vasodilatation."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Antagonistes de la vitamine K (Sintrom, warfarine) : on surveille :",
  "opts": [
   "L'INR",
   "La glycémie",
   "La kaliémie seulement"
  ],
  "a": 0,
  "e": "ACOD (apixaban, rivaroxaban = Xa ; dabigatran = thrombine) : pas de surveillance de routine. Tous : risque de saignement."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Ta note de la dernière diapo : chez le patient cardiaque, on évite :",
  "opts": [
   "Valsalva et isométrie",
   "La marche",
   "La respiration lente"
  ],
  "a": 0,
  "e": "Ils font monter fortement la pression et la post-charge."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Compressions thoraciques de qualité :",
  "opts": [
   "100-120/min, 5 à 6 cm",
   "60-80/min, 2 à 3 cm",
   "150/min, 8 cm"
  ],
  "a": 0,
  "e": "Réexpansion complète, interruptions minimales, changer de secouriste toutes les 2 min. 30:2."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Adulte conscient qui s'étouffe (obstruction sévère) :",
  "opts": [
   "Alterner 5 claques dans le dos et 5 compressions abdominales",
   "Fouiller la bouche avec les doigts",
   "Commencer la RCP tout de suite"
  ],
  "a": 0,
  "e": "Jamais fouiller à l'aveugle. S'il perd connaissance → RCP. Nourrisson : claques + compressions thoraciques, pas abdominales."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Évaluer la respiration et le pouls : pas plus de…",
  "opts": [
   "10 secondes",
   "30 secondes",
   "1 minute"
  ],
  "a": 0,
  "e": "Chaque minute sans RCP fait perdre 7 à 10 % de survie."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Spironolactone : c'est…",
  "opts": [
   "Un antagoniste de l'aldostérone (diurétique épargneur de potassium)",
   "Un diurétique de l'anse",
   "Un bêtabloquant"
  ],
  "a": 0,
  "e": "Agit sur le canal collecteur. Garde le potassium (risque d'hyperkaliémie). Furosémide et thiazidiques font perdre du K+."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Les antagonistes du calcium (amlodipine, vérapamil) :",
  "opts": [
   "Bloquent l'entrée de calcium → relaxation vasculaire",
   "Bloquent l'angiotensine II",
   "Augmentent la FC"
  ],
  "a": 0,
  "e": "Vérapamil et diltiazem ralentissent aussi le cœur (classe IV des antiarythmiques)."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Classification de Vaughan Williams : l'amiodarone est en classe…",
  "opts": [
   "III (bloqueurs des canaux potassiques)",
   "I (canaux sodiques)",
   "II (bêtabloquants)"
  ],
  "a": 0,
  "e": "I = Na+ (flécaïnide), II = bêtabloquants, III = K+ (amiodarone, sotalol), IV = Ca2+ (vérapamil, diltiazem)."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Insuffisance cardiaque aiguë : le diurétique de base est…",
  "opts": [
   "Le furosémide",
   "La spironolactone",
   "L'aspirine"
  ],
  "a": 0,
  "e": "IC aiguë : furosémide (congestion), nitroglycérine (précharge), dobutamine (contractilité), O2 ± VNI."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Patient sous bêtabloquant : comment doser l'effort ?",
  "opts": [
   "Avec l'échelle de Borg et la dyspnée, pas avec la FC",
   "Avec la FC max théorique",
   "Sans aucune surveillance"
  ],
  "a": 0,
  "e": "La FC monte mal à l'effort : elle ne reflète plus l'intensité."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Diurétiques, IECA, nitrates : quel risque en séance ?",
  "opts": [
   "Hypotension orthostatique au lever",
   "Hypertension à l'effort",
   "Hyperglycémie"
  ],
  "a": 0,
  "e": "Changer de position doucement, prendre la tension avant et après."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Rapport compressions / ventilations chez l'adulte :",
  "opts": [
   "30 : 2",
   "15 : 2",
   "5 : 1"
  ],
  "a": 0,
  "e": "Nourrisson avec 2 secouristes pros : 15:2. Seul : 30:2."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Avec une voie aérienne avancée :",
  "opts": [
   "Compressions continues + 1 ventilation toutes les 6 s",
   "On arrête les compressions pour ventiler",
   "30:2 comme avant"
  ],
  "a": 0,
  "e": "Chaque ventilation dure 1 s, avec soulèvement visible du thorax. Éviter l'hyperventilation."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Après un choc du défibrillateur :",
  "opts": [
   "On reprend la RCP immédiatement",
   "On vérifie le pouls pendant 30 s",
   "On attend l'ambulance"
  ],
  "a": 0,
  "e": "Allumer, patchs, analyse, s'éloigner, choc, RCP tout de suite."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Différence DESA / DEA (dans ton cours) :",
  "opts": [
   "Le DESA ne délivre le choc que si on appuie sur le bouton",
   "Le DESA délivre le choc tout seul",
   "Aucune différence"
  ],
  "a": 0,
  "e": "DEA = choc automatique. DESA = semi-automatique, on appuie."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Chaîne de survie AHA 2025 : nouveauté ?",
  "opts": [
   "Même chaîne pour l'adulte et l'enfant",
   "Plus de défibrillation",
   "On n'appelle plus le 112"
  ],
  "a": 0,
  "e": "6 maillons : détection, 112, RCP de qualité, défibrillation, soins avancés, soins post-arrêt."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Erreur fréquente en RCP :",
  "opts": [
   "L'hyperventilation",
   "Changer de secouriste toutes les 2 min",
   "Laisser le thorax se réexpandre"
  ],
  "a": 0,
  "e": "Aussi : compressions trop lentes, superficielles, interruptions longues, mains mal placées."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Dispositifs mécaniques (LUCAS) :",
  "opts": [
   "Pas en routine, utiles en ambulance ou si RCP manuelle difficile",
   "Recommandés pour tous les arrêts",
   "Interdits"
  ],
  "a": 0,
  "e": "Pas de meilleure survie prouvée vs RCP manuelle de qualité."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le VG lâche. Le sang reste coincé :",
  "opts": [
   "Dans les poumons",
   "Dans le corps (jambes, foie)",
   "Dans l'aorte",
   "Nulle part"
  ],
  "a": 0,
  "e": "Le sang reste coincé AVANT le ventricule qui lâche. Avant le VG = les poumons."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le VD lâche. Le sang reste coincé :",
  "opts": [
   "Dans le corps (veines, foie, jambes)",
   "Dans les poumons",
   "Dans l'aorte",
   "Dans les coronaires"
  ],
  "a": 0,
  "e": "Avant le VD = les veines du corps → jugulaires, foie, œdèmes MI."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Orthopnée + crépitants aux bases :",
  "opts": [
   "IC gauche",
   "IC droite",
   "TVP",
   "Insuffisance veineuse"
  ],
  "a": 0,
  "e": "Signes pulmonaires = gauche."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Œdèmes des chevilles + jugulaires gonflées :",
  "opts": [
   "IC droite",
   "IC gauche",
   "Angor",
   "Péricardite"
  ],
  "a": 0,
  "e": "Signes du corps = droite."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Hépatomégalie (gros foie) chez un IC :",
  "opts": [
   "Signe d'IC droite",
   "Signe d'IC gauche",
   "Signe d'infarctus",
   "Normal"
  ],
  "a": 0,
  "e": "Le foie est sur le trajet veineux, avant le VD."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "L'IVP vient le plus souvent de :",
  "opts": [
   "La coronaire droite",
   "La coronaire gauche",
   "La circonflexe",
   "L'IVA"
  ],
  "a": 0,
  "e": "Droite = Postérieure. Gauche = IVA + circonflexe."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "II, III, aVF :",
  "opts": [
   "Inférieur, coronaire droite",
   "Latéral, circonflexe",
   "Antérieur, IVA",
   "Septal"
  ],
  "a": 0,
  "e": "aVF = Foot = en bas."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "I, aVL, V5, V6 :",
  "opts": [
   "Latéral, circonflexe",
   "Inférieur, coronaire droite",
   "Antérieur, IVA",
   "Septal, IVA"
  ],
  "a": 0,
  "e": "Latéral = côté gauche du cœur = Cx (Côté)."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "V1 à V4 :",
  "opts": [
   "Antérieur (+ septum), IVA",
   "Inférieur, CD",
   "Latéral, Cx",
   "Postérieur"
  ],
  "a": 0,
  "e": "IVA = Antérieur."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Phase 0 :",
  "opts": [
   "Na+ entre → dépolarisation (QRS)",
   "K+ sort → onde T",
   "Ca2+ entre → plateau",
   "Repos"
  ],
  "a": 0,
  "e": "0 = Na (sodium), le départ."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Phase 3 (onde T) :",
  "opts": [
   "K+ sort → repolarisation",
   "Na+ entre",
   "Ca2+ entre",
   "Rien"
  ],
  "a": 0,
  "e": "Ordre : 0 Na+ → 2 Ca2+ → 3 K+. « Na-Ca-K »."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Pompe du mollet, respiration, pression résiduelle agissent sur :",
  "opts": [
   "Le retour veineux = la précharge",
   "La postcharge",
   "La FC",
   "La contractilité"
  ],
  "a": 0,
  "e": "Précharge = ce qui REMPLIT le cœur. Postcharge = ce contre quoi il POUSSE (PA)."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La postcharge du VG, c'est :",
  "opts": [
   "La pression artérielle contre laquelle il éjecte",
   "Le sang qui revient au cœur",
   "La FC",
   "Le volume des oreillettes"
  ],
  "a": 0,
  "e": "Post = après le cœur (artères). Pré = avant (veines)."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Pour faire baisser le CO2 :",
  "opts": [
   "Augmenter VT ou FR (ventilation minute)",
   "Augmenter la FiO2",
   "Augmenter la PEEP",
   "Baisser la FR"
  ],
  "a": 0,
  "e": "CO2 = VT × FR. Oxygène = FiO2 + PEEP."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Pour améliorer l'oxygénation :",
  "opts": [
   "FiO2 et PEEP",
   "VT et FR",
   "Baisser la PEEP",
   "Rien"
  ],
  "a": 0,
  "e": "O2 = FiO2 + PEEP."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Rétrécissement aortique :",
  "opts": [
   "Souffle systolique",
   "Souffle diastolique",
   "Souffle continu",
   "Aucun"
  ],
  "a": 0,
  "e": "Le VG pousse à travers une aorte étroite pendant la systole."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Rétrécissement mitral :",
  "opts": [
   "Souffle diastolique + claquement d'ouverture",
   "Souffle systolique",
   "Souffle continu",
   "Aucun"
  ],
  "a": 0,
  "e": "Le sang passe OG → VG en diastole à travers une mitrale étroite."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Insuffisance mitrale :",
  "opts": [
   "Souffle systolique",
   "Souffle diastolique",
   "Souffle continu",
   "Claquement seul"
  ],
  "a": 0,
  "e": "La mitrale fuit quand le VG pousse = systole. Insuffisance = fuite, rétrécissement = obstacle."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le RAA commence par :",
  "opts": [
   "Une angine à streptocoque A",
   "Un virus",
   "Un staphylocoque",
   "L'athérome"
  ],
  "a": 0,
  "e": "Strepto A → 2-4 sem → cardite → valvulopathie (surtout mitrale)."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Rythmes choquables :",
  "opts": [
   "FV et TV sans pouls",
   "Asystolie et AESP",
   "FA et flutter",
   "BAV"
  ],
  "a": 0,
  "e": "Asystolie / AESP : RCP + chercher la cause, pas de choc."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Patient qui fait des gasps :",
  "opts": [
   "Arrêt cardiaque → RCP",
   "Respiration normale",
   "Crise d'angoisse",
   "Il dort"
  ],
  "a": 0,
  "e": "Gasps ≠ respiration normale."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Douleur de repos, pas de sus-ST, troponine élevée :",
  "opts": [
   "NSTEMI",
   "Angor instable",
   "Angor stable",
   "Péricardite"
  ],
  "a": 0,
  "e": "Troponine ↑ = nécrose = infarctus."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Infarctus sans douleur, chez qui ?",
  "opts": [
   "Le diabétique",
   "Le sportif",
   "Le jeune fumeur",
   "L'hypertendu"
  ],
  "a": 0,
  "e": "Neuropathie diabétique."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Pas d'onde P, QRS fins irréguliers :",
  "opts": [
   "FA",
   "TV",
   "FV",
   "BAV 3"
  ],
  "a": 0,
  "e": "TV = QRS larges."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Pendant la systole ventriculaire, les artères coronaires :",
  "opts": [
   "Se remplissent peu, car le myocarde contracté les écrase",
   "Se remplissent au maximum",
   "Ne reçoivent plus du tout de sang, à gauche comme à droite",
   "Se remplissent uniquement à gauche"
  ],
  "a": 0,
  "e": "Les coronaires se remplissent surtout en diastole : en systole, le muscle contracté les comprime."
 },
 {
  "ch": "T10 · Anatomie-physio",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La paroi du ventricule gauche est plus épaisse que celle du droit parce que :",
  "opts": [
   "Il éjecte dans la circulation systémique, à haute pression",
   "Il reçoit plus de sang que le ventricule droit",
   "Il éjecte un volume plus grand à chaque battement",
   "Il se contracte avant le ventricule droit"
  ],
  "a": 0,
  "e": "Le VG travaille contre une pression bien plus élevée (aorte) que le VD (artère pulmonaire). Les deux éjectent le même volume."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Papier à 25 mm/s : il y a 1,5 grand carreau entre deux ondes R. La FC est d'environ :",
  "opts": [
   "200 /min",
   "150 /min",
   "100 /min",
   "300 /min"
  ],
  "a": 0,
  "e": "FC = 300 / nombre de grands carreaux = 300 / 1,5 = 200 /min."
 },
 {
  "ch": "T11 · ECG et examens",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Sus-décalage du ST de V1 à V4 : quel territoire, quelle artère ?",
  "opts": [
   "Antérieur (antéro-septal), IVA",
   "Inférieur, coronaire droite",
   "Latéral, circonflexe",
   "Postérieur, coronaire droite"
  ],
  "a": 0,
  "e": "V1-V2 = septum, V3-V4 = antérieur → IVA (interventriculaire antérieure)."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Comment le tabac favorise-t-il l'athérosclérose ?",
  "opts": [
   "Il abîme l'endothélium (dysfonction endothéliale)",
   "Il augmente le HDL",
   "Il dilate durablement les artères",
   "Il diminue la coagulation"
  ],
  "a": 0,
  "e": "Le tabac lèse l'endothélium : c'est la 1re étape de l'athérosclérose. Il baisse aussi le HDL et favorise la thrombose."
 },
 {
  "ch": "T12 · Athérosclérose et FDR",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quel bilan lipidique protège le plus contre l'athérosclérose ?",
  "opts": [
   "LDL bas et HDL élevé",
   "LDL élevé et HDL bas",
   "LDL élevé et HDL élevé",
   "LDL bas et HDL bas"
  ],
  "a": 0,
  "e": "LDL = « mauvais », se dépose dans la paroi. HDL = « bon », ramène le cholestérol vers le foie."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Douleur thoracique au repos depuis 30 min, pas soulagée par la trinitrine. ECG sans sus-décalage, troponine élevée. C'est :",
  "opts": [
   "Un infarctus sans sus-décalage (NSTEMI)",
   "Un angor stable",
   "Un angor instable",
   "Une péricardite"
  ],
  "a": 0,
  "e": "Troponine élevée = nécrose = infarctus. Sans sus-décalage du ST = NSTEMI. Dans l'angor instable, la troponine reste normale."
 },
 {
  "ch": "T13 · Cardiopathie ischémique",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "En réadaptation post-infarctus, ton patient a une douleur thoracique pendant l'effort. Tu :",
  "opts": [
   "Arrêtes l'effort, le mets au repos, préviens l'équipe (trinitrine s'il en a une prescrite)",
   "Baisses l'intensité et continues la séance",
   "Le fais respirer profondément puis reprends",
   "L'allonges 2 min puis reprends au même niveau"
  ],
  "a": 0,
  "e": "Une douleur thoracique à l'effort = critère d'arrêt. On n'insiste jamais."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Patient insuffisant cardiaque en classe NYHA III :",
  "opts": [
   "Dyspnée pour des efforts minimes de la vie quotidienne, pas au repos",
   "Dyspnée au repos",
   "Dyspnée seulement pour des efforts intenses",
   "Aucune limitation"
  ],
  "a": 0,
  "e": "NYHA I = aucune limitation, II = efforts importants, III = efforts minimes, IV = au repos."
 },
 {
  "ch": "T14 · Insuffisance cardiaque",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Ton patient IC a pris 2,5 kg en 3 jours et ses chevilles gonflent. Tu :",
  "opts": [
   "Ne fais pas l'effort prévu et préviens le médecin (décompensation)",
   "Augmentes l'effort pour « éliminer »",
   "Fais un drainage et la séance normale",
   "Ne changes rien, c'est fréquent"
  ],
  "a": 0,
  "e": "Prise de poids rapide + œdèmes = rétention d'eau = décompensation possible. On alerte."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Femme de 78 ans : souffle cardiaque, syncope à l'effort, angor. Tu penses à :",
  "opts": [
   "Un rétrécissement aortique serré",
   "Une insuffisance mitrale",
   "Un rétrécissement mitral",
   "Une CIV"
  ],
  "a": 0,
  "e": "Triade du RA serré : angor, syncope d'effort, dyspnée. Cause fréquente chez la personne âgée : calcification."
 },
 {
  "ch": "T15 · Valvulopathies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Dans l'insuffisance mitrale, le sang :",
  "opts": [
   "Reflue du VG vers l'OG pendant la systole",
   "Passe mal de l'OG au VG pendant la diastole",
   "Reflue de l'aorte vers le VG pendant la diastole",
   "Reflue du VD vers l'OD"
  ],
  "a": 0,
  "e": "Insuffisance = la valve fuit. La mitrale fuit quand le VG se contracte → retour vers l'OG."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "ECG : pas d'onde P, rythme complètement irrégulier, FC 130. C'est :",
  "opts": [
   "Une fibrillation auriculaire",
   "Un flutter auriculaire",
   "Une tachycardie ventriculaire",
   "Une tachycardie sinusale"
  ],
  "a": 0,
  "e": "FA = pas de P + irrégulier. Flutter = dents de scie. Sinusale = P normales."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quel rythme d'arrêt cardiaque est défibrillable ?",
  "opts": [
   "La fibrillation ventriculaire",
   "L'asystolie",
   "La fibrillation auriculaire",
   "Le bloc AV du 3e degré"
  ],
  "a": 0,
  "e": "Défibrillables : FV et TV sans pouls. L'asystolie ne se choque pas."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Quelle cardiopathie congénitale est cyanogène (enfant bleu) ?",
  "opts": [
   "La tétralogie de Fallot",
   "La CIV",
   "La CIA",
   "Le canal artériel persistant"
  ],
  "a": 0,
  "e": "Fallot = shunt droite-gauche → cyanose. CIV, CIA et canal artériel = shunt gauche-droite, acyanotiques."
 },
 {
  "ch": "T17 · Autres patho CV",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Après une chirurgie, ton patient a un mollet gonflé, chaud et douloureux. Tu :",
  "opts": [
   "Suspectes une TVP : tu ne mobilises pas le membre et tu préviens",
   "Fais un drainage lymphatique",
   "Étires le mollet",
   "Le fais marcher vite pour relancer la circulation"
  ],
  "a": 0,
  "e": "Triade de Virchow (stase post-op). TVP aiguë = on ne manipule pas, risque d'embolie pulmonaire."
 },
 {
  "ch": "T18 · Pharmacologie",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Patient sous AVK avec un INR à 5. Le risque principal :",
  "opts": [
   "L'hémorragie",
   "La thrombose",
   "L'hypertension",
   "Aucun, c'est la cible"
  ],
  "a": 0,
  "e": "La cible habituelle est INR 2-3. À 5, le sang est trop anticoagulé → risque de saignement."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Adulte inconscient qui fait des « gasps » (respiration rare et bruyante) :",
  "opts": [
   "C'est un arrêt cardiaque : j'appelle et je commence la RCP",
   "Je le mets en PLS, il respire",
   "J'attends 1 min pour voir",
   "Je cherche le pouls pendant 30 s"
  ],
  "a": 0,
  "e": "Les gasps ne sont PAS une respiration normale → arrêt cardiaque. Évaluation en 10 s max."
 },
 {
  "ch": "T19 · RCP",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Le DEA arrive pendant la RCP :",
  "opts": [
   "Je l'allume et je suis ses instructions, en limitant les pauses de compressions",
   "Je finis 5 cycles avant de le poser",
   "Je l'utilise seulement si je sens un pouls",
   "J'arrête la RCP 1 min pour chercher le pouls"
  ],
  "a": 0,
  "e": "On pose le DEA dès qu'il arrive. Pauses courtes, reprise de la RCP tout de suite après le choc."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Cible de SpO2 habituelle sous oxygène chez un patient BPCO hypercapnique :",
  "opts": [
   "88-92 %",
   "94-98 %",
   "100 %",
   "80-85 %"
  ],
  "a": 0,
  "e": "Chez le BPCO hypercapnique on vise 88-92 % (trop d'O2 → risque d'hypercapnie). Sinon la cible est 94-98 %."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Cible de SpO2 habituelle sous oxygène chez un patient sans risque d'hypercapnie :",
  "opts": [
   "94-98 %",
   "88-92 %",
   "100 % obligatoire",
   "Peu importe"
  ],
  "a": 0,
  "e": "Hors BPCO hypercapnique : 94-98 %."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La PEEP sert surtout à :",
  "opts": [
   "Garder les alvéoles ouvertes en fin d'expiration et améliorer l'oxygénation",
   "Augmenter la fréquence respiratoire",
   "Diminuer la FiO2 directement",
   "Évacuer le CO2 uniquement"
  ],
  "a": 0,
  "e": "PEEP = pression positive de fin d'expiration : recrutement alvéolaire, meilleure oxygénation."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Sous ventilation, pour faire baisser le CO2 (hypercapnie), on augmente plutôt :",
  "opts": [
   "La fréquence respiratoire ou le volume courant (ventilation minute)",
   "La FiO2",
   "La PEEP seule",
   "Rien, le CO2 ne dépend pas du respirateur"
  ],
  "a": 0,
  "e": "Le CO2 dépend de la ventilation minute (FR × volume courant). L'oxygénation dépend surtout de FiO2 et PEEP."
 },
 {
  "ch": "T20 · Ventilation et O2",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Volume courant protecteur chez l'adulte ventilé :",
  "opts": [
   "6-8 ml/kg de poids idéal",
   "15 ml/kg de poids réel",
   "2-3 ml/kg",
   "Le plus grand possible"
  ],
  "a": 0,
  "e": "6-8 ml/kg de poids idéal (prédit) pour éviter le volotraumatisme."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "Bloc auriculo-ventriculaire du 1er degré :",
  "opts": [
   "PR allongé (> 0,20 s), toutes les P sont suivies d'un QRS",
   "Des P bloquées au hasard",
   "Aucune relation entre P et QRS",
   "QRS larges"
  ],
  "a": 0,
  "e": "BAV 1 = simple allongement du PR. BAV 3 = dissociation complète P/QRS."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "BAV du 3e degré (complet) :",
  "opts": [
   "Les oreillettes et les ventricules battent chacun à leur rythme (dissociation)",
   "PR simplement long",
   "PR qui s'allonge puis une P bloquée",
   "Rythme normal"
  ],
  "a": 0,
  "e": "BAV 3 = aucune P n'est conduite → dissociation auriculo-ventriculaire, souvent pacemaker."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La tachycardie ventriculaire se reconnaît par :",
  "opts": [
   "Des QRS larges et rapides",
   "Des QRS fins et irréguliers sans P",
   "Un PR long",
   "Une onde T pointue isolée"
  ],
  "a": 0,
  "e": "TV = QRS larges (> 0,12 s) et rapides. Sans pouls → choquable."
 },
 {
  "ch": "T16 · Arythmies",
  "label": "Mémos du cours",
  "type": "direct",
  "q": "La fibrillation ventriculaire :",
  "opts": [
   "Est un arrêt cardiaque : RCP + choc du DEA",
   "Se traite par repos et surveillance",
   "Est bénigne chez le sportif",
   "N'est pas choquable"
  ],
  "a": 0,
  "e": "FV = activité électrique anarchique, aucun débit → arrêt cardiaque, rythme choquable."
 }
];

window.QCPATHOIII_BANK = [
 {
  "q": "Q1. Homme 58 ans, diabétique, fumeur, LDL élevé. Douleur thoracique depuis 30 min avec sueurs. ECG : sus-décalage ST en II, III et aVF.  a) Quel territoire, quelle artère ?  b) Quel diagnostic, quel marqueur sanguin le confirme ? Pourquoi son diabète est un piège ?  c) 3 facteurs de risque modifiables chez lui + 1 conseil de prévention pour chacun :",
  "r": "a) Inférieur, coronaire droite. b) Infarctus avec sus-ST (STEMI) ; troponine. Diabète = neuropathie → infarctus parfois silencieux / douleur atypique. c) Tabac (arrêt), LDL (alimentation, statine, activité), diabète (équilibre glycémique), + activité physique régulière, poids, HTA à contrôler.",
  "kind": "grande"
 },
 {
  "q": "Q2. Femme 75 ans, ancienne valvulopathie, essoufflée la nuit et quand elle s'allonge, chevilles gonflées.  a) Cause n°1 de l'IC et différence IC gauche / IC droite (où reflue le sang) :  b) 2 signes d'IC gauche et 2 signes d'IC droite :  c) Rôle du kiné : 3 choses que tu surveilles ou adaptes en séance :",
  "r": "a) Cardiopathie ischémique. Gauche → poumons ; droite → corps. b) G : dyspnée, orthopnée, DPN, crépitants. D : jugulaires, hépatomégalie, œdèmes MI, prise de poids. c) Borg / dyspnée (NYHA), poids quotidien (+2 kg en 2-3 j = alerte), TA et lever lent (hypotension orthostatique), pas de Valsalva ni d'isométrie, effort progressif.",
  "kind": "grande"
 },
 {
  "q": "Q1. En salle de rééducation, un patient s'effondre. Il ne répond pas et fait des gasps.  a) Les gasps = respiration normale ou pas ? Tes 3 premières actions :  b) Paramètres des compressions (fréquence, profondeur, rapport) :  c) Le DEA analyse : quels rythmes il choque, et que fais-tu juste après le choc ?",
  "r": "a) Gasps = arrêt cardiaque (pas une respiration normale). Sécurité / stimuler, appeler 112 + demander DEA, commencer la RCP (≤ 10 s pour évaluer). b) 100-120/min, 5-6 cm, réexpansion complète, 30 : 2, relais toutes les 2 min. c) FV et TV sans pouls. On reprend la RCP immédiatement après le choc.",
  "kind": "grande"
 },
 {
  "q": "Q2. Patient BPCO en exacerbation, pH 7,32, PaCO2 élevée.  a) Quels paramètres agissent sur le CO2, lesquels sur l'oxygénation ?  b) Quelle ventilation en 1re intention ? Si elle échoue ?  c) IPAP, EPAP, pression de soutien : définis-les :",
  "r": "a) CO2 : VT et FR (ventilation minute = VT × FR). Oxygénation : FiO2 et PEEP. b) VNI (acidose respiratoire modérée pH > 7,30, BPCO = indication acceptée). Échec → VM invasive (IOT). c) IPAP = pression inspiratoire (l'assistance). EPAP = pression expiratoire (↑ CRF, ↓ hypoxémie, ≈ PEEP). Pression de soutien = IPAP − EPAP.",
  "kind": "grande"
 },
 {
  "q": "Q1. Homme 72 ans, souffle systolique au foyer aortique, syncope en montant les escaliers.  a) Valvulopathie probable et sa triade :  b) Causes selon l'âge (sujet âgé / jeune) + lien avec le RAA :  c) Il reçoit une valve mécanique : traitement, surveillance et 2 précautions kiné :",
  "r": "a) Rétrécissement aortique serré : angor, syncope d'effort, dyspnée. b) > 65 ans : dégénérative (calcification). Jeune : bicuspidie. RAA : angine strepto A → valvulopathie rhumatismale (surtout mitrale, aussi aortique). c) AVK à vie, INR ; attention hématomes (pas de massages appuyés, mobilisations douces), surveiller signes d'endocardite (fièvre), effort progressif, Borg.",
  "kind": "grande"
 },
 {
  "q": "Q2. Femme 64 ans, infarctus antérieur il y a 3 semaines (stent), sous bêtabloquant, en réadaptation.  a) Dérivations où se voyait l'infarctus et artère en cause :  b) Comment tu doses l'effort et pourquoi pas avec la FC ?  c) 4 signes qui font arrêter la séance + ta conduite si elle perd connaissance sans pouls :",
  "r": "a) V1-V4 (antérieur), IVA. b) Échelle de Borg + dyspnée (parler possible), car le bêtabloquant empêche la FC de monter. c) Douleur thoracique, dyspnée disproportionnée, malaise / vertige, chute de TA à l'effort, arythmie / palpitations, pâleur, sueurs. Sans pouls : 112 + DEA, RCP 30 : 2, 100-120/min, 5-6 cm, choc si FV/TV sans pouls puis reprise immédiate.",
  "kind": "grande"
 },
 {
  "q": "Q1. Femme 55 ans, douleur thoracique au repos qui dure, ECG : sus-décalage en V1 à V4.  a) Territoire, artère, et pourquoi c'est grave :  b) 3 autres causes de douleur thoracique à éliminer (DD) avec leur caractéristique :  c) Quel examen montre les coronaires et permet de les déboucher ?",
  "r": "a) Antérieur (+ septum), IVA : grande partie du VG → risque d'IC, d'arythmie. b) Péricardique (penché en avant, sus-ST diffus), aortique (dos, déchirante), pleurale (inspiration, latérale), mécanique (palpation), œsophagienne (spasme, nitrés). c) Coronarographie + angioplastie / stent.",
  "kind": "grande"
 },
 {
  "q": "Q2. Retour veineux et signes d'alerte.  a) Les 3 mécanismes du retour veineux :  b) Signes de TVP, et ce que tu fais :  c) Signes d'embolie pulmonaire :",
  "r": "a) Vis a tergo (pression résiduelle), vis a fronte (respiration), pompe musculaire (mollet). b) Mollet douloureux, œdème unilatéral, chaleur, rougeur → arrêt, pas de manipulation, avis médical. c) Dyspnée brutale, douleur thoracique, tachycardie, malaise, toux / hémoptysie → urgence.",
  "kind": "grande"
 },
 {
  "q": "Q1. Électrophysiologie et ECG.  a) Les phases 0, 2 et 3 du potentiel d'action (ion + ce qu'on voit à l'ECG) :  b) Les automatismes et leurs fréquences (sinusal, AV, Purkinje) :  c) Indications du Holter ECG et de la MAPA :",
  "r": "a) 0 : Na+ entre, dépolarisation (QRS). 2 : plateau Ca2+ (contraction, segment ST). 3 : K+ sort, repolarisation (onde T). b) Sinusal 60-100, AV 40-60, His 40-60, Purkinje 25-40. c) Holter : arythmies intermittentes (palpitations, syncope), relier symptôme et rythme. MAPA : PA sur 24 h (HTA).",
  "kind": "grande"
 },
 {
  "q": "Q2. Patient intubé en réanimation.  a) VM : traitement ou soutien ? Objectif principal :  b) 2 paramètres pour le CO2, 2 pour l'oxygénation :  c) Mode contrôlé vs mode spontané (PSV) : 1 avantage, 1 inconvénient chacun :",
  "r": "a) Soutien, pas un traitement : garder en vie le temps de traiter la cause. Objectif : échange gazeux adéquat (SpO2 88-95 %). b) CO2 : VT, FR. O2 : FiO2, PEEP. c) Contrôlé (VCV) : VT fixe / pression haute, patient passif. PSV : confortable / n'assure pas le VT.",
  "kind": "grande"
 },
 {
  "q": "Q1. Valvulopathies.  a) Sténose vs insuffisance : définition :  b) Souffle systolique : 2 valvulopathies. Souffle diastolique : 2 valvulopathies :  c) RAA : mécanisme et valvulopathie typique de l'adulte :",
  "r": "a) Sténose = s'ouvre mal (obstacle). Insuffisance = se ferme mal (fuite). b) Systolique : RA, insuffisance mitrale (et RP, IT). Diastolique : RM (+ claquement d'ouverture), insuffisance aortique. c) Angine strepto A → 2-4 sem → anticorps qui attaquent le cœur (cardite) → adulte : RM surtout (80 % des RM).",
  "kind": "grande"
 },
 {
  "q": "Q2. Patient IC stable en réadaptation, sous bêtabloquant, diurétique et IECA.  a) Inotrope et chronotrope : définition + 1 exemple d'inotrope :  b) 3 précautions kiné liées à son traitement :  c) 3 signes de décompensation qui font arrêter / prévenir :",
  "r": "a) Inotrope = force de contraction (dobutamine). Chronotrope = fréquence. b) Borg (FC monte mal), lever lent + TA (hypotension orthostatique), pas de Valsalva / isométrie, surveiller le poids. c) +2 kg en 2-3 j, dyspnée qui augmente / orthopnée, œdèmes, crépitants, fatigue inhabituelle, SpO2 qui baisse.",
  "kind": "grande"
 },
 {
  "q": "Q1. Homme 66 ans, HTA, LDL élevé, sédentaire. Douleur à l'effort qui cède au repos depuis 2 mois. Ce matin, douleur au repos depuis 40 min.  a) Ce qu'il avait depuis 2 mois et ce qu'il a ce matin (avec le mécanisme de la plaque) :  b) Comment tu distingues angor instable, NSTEMI et STEMI :  c) Après stent, réadaptation : 3 paramètres surveillés + 3 conseils de prévention :",
  "r": "a) Angor stable (plaque stable). Ce matin : SCA par rupture d'une plaque instable → thrombose. b) STEMI = sus-ST ; NSTEMI = pas de sus-ST, troponine ↑ ; angor instable = pas de sus-ST, troponine normale. c) FC, TA, SpO2, Borg / dyspnée, douleur. Prévention : activité physique régulière, arrêt tabac, alimentation (LDL), contrôle TA, poids, diabète.",
  "kind": "grande"
 },
 {
  "q": "Q2. Arrêt cardiaque d'un patient intubé en réanimation.  a) Compressions : fréquence, profondeur, et ventilation avec voie aérienne avancée :  b) Rythmes choquables / non choquables et conduite pour chacun :  c) 2 erreurs fréquentes en RCP :",
  "r": "a) 100-120 /min, 5-6 cm, réexpansion complète ; compressions continues + 1 ventilation toutes les 6 s. b) FV, TV sans pouls → choc puis RCP immédiate. Asystolie, AESP → RCP + chercher la cause. c) Hyperventilation, compressions trop lentes / superficielles, interruptions longues, mains mal placées.",
  "kind": "grande"
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Cite les 2 branches de la coronaire gauche et le territoire principal de chacune.",
  "r": "IVA (interventriculaire antérieure) → paroi antérieure + septum. Circonflexe → paroi latérale."
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Quelle artère vascularise le plus souvent le nœud sinusal et la paroi inférieure ?",
  "r": "La coronaire droite (dominance droite ≈ 85 %)."
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Pourquoi le myocarde est surtout perfusé pendant la diastole ? Conséquence quand la FC augmente ?",
  "r": "En systole, le muscle qui se contracte écrase les coronaires (surtout à gauche). Si la FC monte, la diastole raccourcit → moins de perfusion alors que le besoin en O2 augmente → risque d'ischémie."
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Donne 3 déterminants de la consommation d'O2 du myocarde.",
  "r": "FC, contractilité, tension pariétale (précharge/postcharge, donc TA). Produit FC × TA systolique = bon reflet."
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Cite 3 mécanismes qui aident le retour veineux des membres inférieurs.",
  "r": "Pompe musculaire du mollet, valvules veineuses anti-reflux, semelle plantaire de Lejars, pompe respiratoire (inspiration), aspiration cardiaque (diastole)."
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Phases 0, 2 et 3 du potentiel d'action ventriculaire : quel ion pour chacune ?",
  "r": "Phase 0 : entrée Na+ (dépolarisation). Phase 2 : plateau, entrée Ca2+. Phase 3 : sortie K+ (repolarisation)."
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Donne dans l'ordre le trajet normal de l'influx électrique du cœur.",
  "r": "Nœud sinusal → oreillettes → nœud auriculo-ventriculaire → faisceau de His → branches droite et gauche → réseau de Purkinje."
 },
 {
  "kind": "courte",
  "ch": "T10 · Anatomie-physio",
  "q": "Pourquoi le nœud AV ralentit-il l'influx ? À quoi ça correspond sur l'ECG ?",
  "r": "Pour laisser les oreillettes finir de remplir les ventricules avant leur contraction. C'est le segment/intervalle PR (normal 0,12-0,20 s)."
 },
 {
  "kind": "courte",
  "ch": "T11 · ECG et examens",
  "q": "Associe chaque groupe de dérivations à son territoire : II-III-aVF ; V1-V4 ; DI-aVL-V5-V6.",
  "r": "II, III, aVF = inférieur (coronaire droite). V1-V4 = antérieur/septal (IVA). DI, aVL, V5-V6 = latéral (circonflexe)."
 },
 {
  "kind": "courte",
  "ch": "T11 · ECG et examens",
  "q": "Cas : sus-décalage ST de V1 à V4. Quel territoire et quelle artère ?",
  "r": "Antéro-septal → IVA (interventriculaire antérieure), branche de la coronaire gauche."
 },
 {
  "kind": "courte",
  "ch": "T11 · ECG et examens",
  "q": "Donne les valeurs normales : FC au repos, durée du PR, durée du QRS.",
  "r": "FC 60-100/min. PR 0,12-0,20 s. QRS < 0,12 s (< 0,10 s)."
 },
 {
  "kind": "courte",
  "ch": "T11 · ECG et examens",
  "q": "Comment reconnaît-on une fibrillation auriculaire à l'ECG ? (2 éléments)",
  "r": "Pas d'ondes P (trémulations de la ligne de base) et rythme totalement irrégulier (RR irréguliers)."
 },
 {
  "kind": "courte",
  "ch": "T11 · ECG et examens",
  "q": "Donne 2 indications d'un Holter ECG.",
  "r": "Palpitations, malaises ou syncopes inexpliquées, recherche d'arythmie (FA paroxystique), contrôle d'un traitement anti-arythmique ou d'un pacemaker."
 },
 {
  "kind": "courte",
  "ch": "T11 · ECG et examens",
  "q": "Test d'effort : cite 2 critères d'arrêt.",
  "r": "Douleur thoracique, sous-décalage ST important, chute de TA à l'effort, arythmie grave, dyspnée/épuisement, malaise."
 },
 {
  "kind": "courte",
  "ch": "T13 · Cardiopathie ischémique",
  "q": "Cas : en séance, ton patient a une douleur dans la poitrine qui serre, irradie au bras gauche, avec sueurs, depuis 20 min. Que fais-tu ?",
  "r": "Arrêt de l'effort, patient au repos (assis/demi-assis), appel du 112, surveillance (conscience, respiration, pouls), DEA à proximité, pas de nourriture/boisson. Suspicion de syndrome coronarien aigu."
 },
 {
  "kind": "courte",
  "ch": "T13 · Cardiopathie ischémique",
  "q": "Cite 4 signes qui te font arrêter une séance chez un patient cardiaque.",
  "r": "Douleur thoracique, dyspnée disproportionnée, malaise/vertige/syncope, chute de TA à l'effort, arythmie/palpitations, pâleur et sueurs, FC trop haute ou qui ne monte pas."
 },
 {
  "kind": "courte",
  "ch": "T13 · Cardiopathie ischémique",
  "q": "Donne 3 causes de douleur thoracique à ne pas rater (urgences) autres que l'infarctus.",
  "r": "Dissection aortique, embolie pulmonaire, pneumothorax (aussi péricardite avec tamponnade)."
 },
 {
  "kind": "courte",
  "ch": "T13 · Cardiopathie ischémique",
  "q": "Angor stable vs infarctus : 2 différences.",
  "r": "Angor stable : à l'effort, < 20 min, cède au repos ou à la trinitrine. Infarctus : douleur > 20 min, au repos possible, ne cède pas à la trinitrine, sueurs/nausées, troponine qui monte."
 },
 {
  "kind": "courte",
  "ch": "T13 · Cardiopathie ischémique",
  "q": "Cas : douleur thoracique qui augmente à l'inspiration et diminue quand le patient se penche en avant. Ton hypothèse ?",
  "r": "Péricardite."
 },
 {
  "kind": "courte",
  "ch": "T17 · Autres patho CV",
  "q": "Cas : mollet rouge, chaud, gonflé, douloureux, 5 jours après une prothèse de hanche. Hypothèse et conduite ?",
  "r": "Thrombose veineuse profonde. Pas de massage ni de mobilisation forcée du membre, prévenir le médecin (écho-doppler). Risque : embolie pulmonaire."
 },
 {
  "kind": "courte",
  "ch": "T17 · Autres patho CV",
  "q": "Cite la triade de Virchow.",
  "r": "Stase veineuse, lésion de la paroi (endothélium), hypercoagulabilité."
 },
 {
  "kind": "courte",
  "ch": "T17 · Autres patho CV",
  "q": "Quels signes te font penser à une embolie pulmonaire ? (3)",
  "r": "Dyspnée brutale, douleur thoracique (souvent à l'inspiration), tachycardie, désaturation, malaise, hémoptysie."
 },
 {
  "kind": "courte",
  "ch": "T12 · Athérosclérose et FDR",
  "q": "Cite 4 facteurs de risque cardiovasculaires modifiables.",
  "r": "Tabac, HTA, LDL élevé (dyslipidémie), diabète, sédentarité, obésité (abdominale), stress, alcool."
 },
 {
  "kind": "courte",
  "ch": "T12 · Athérosclérose et FDR",
  "q": "Cite 3 facteurs de risque non modifiables.",
  "r": "Âge, sexe masculin (femme après ménopause), antécédents familiaux, génétique."
 },
 {
  "kind": "courte",
  "ch": "T12 · Athérosclérose et FDR",
  "q": "Cas : homme 50 ans, fume 1 paquet/jour, sédentaire, LDL élevé. Donne un conseil de prévention concret pour chaque facteur.",
  "r": "Tabac : arrêt (aide au sevrage). Sédentarité : activité physique régulière (ex. 150 min/semaine d'intensité modérée). LDL : alimentation pauvre en graisses saturées, + statine si prescrite."
 },
 {
  "kind": "courte",
  "ch": "T12 · Athérosclérose et FDR",
  "q": "Décris en 3 étapes la formation d'une plaque d'athérome.",
  "r": "1) Lésion de l'endothélium + LDL qui entrent dans la paroi et s'oxydent. 2) Macrophages qui mangent les LDL → cellules spumeuses (strie lipidique). 3) Chape fibreuse autour d'un cœur lipidique = plaque, qui grossit."
 },
 {
  "kind": "courte",
  "ch": "T12 · Athérosclérose et FDR",
  "q": "Cite 2 complications de la plaque d'athérome.",
  "r": "Rupture de plaque → thrombose (infarctus, AVC), sténose progressive (angor, claudication), embolie, anévrisme."
 },
 {
  "kind": "courte",
  "ch": "T12 · Athérosclérose et FDR",
  "q": "Quelle plaque est la plus dangereuse et pourquoi ?",
  "r": "Une plaque à gros cœur lipidique avec chape fibreuse fine : elle se rompt facilement → thrombose brutale."
 },
 {
  "kind": "courte",
  "ch": "T13 · Cardiopathie ischémique",
  "q": "Cas : femme diabétique de 70 ans, fatigue et essoufflement brutal, sans douleur. Pourquoi penser à un infarctus ?",
  "r": "Chez le diabétique (neuropathie), la personne âgée et la femme, l'infarctus peut être silencieux ou atypique (sans douleur)."
 },
 {
  "kind": "courte",
  "ch": "T13 · Cardiopathie ischémique",
  "q": "Quel marqueur sanguin confirme l'infarctus ?",
  "r": "La troponine (qui monte)."
 },
 {
  "kind": "courte",
  "ch": "T14 · Insuffisance cardiaque",
  "q": "Quelle est la cause n°1 de l'insuffisance cardiaque ?",
  "r": "La cardiopathie ischémique (puis HTA, valvulopathies)."
 },
 {
  "kind": "courte",
  "ch": "T14 · Insuffisance cardiaque",
  "q": "IC gauche : vers où reflue le sang ? Donne 2 signes.",
  "r": "Vers les poumons. Dyspnée, orthopnée, dyspnée paroxystique nocturne, crépitants, toux, œdème pulmonaire."
 },
 {
  "kind": "courte",
  "ch": "T14 · Insuffisance cardiaque",
  "q": "IC droite : vers où reflue le sang ? Donne 2 signes.",
  "r": "Vers le corps (veines). Œdèmes des membres inférieurs, turgescence jugulaire, hépatomégalie, prise de poids."
 },
 {
  "kind": "courte",
  "ch": "T14 · Insuffisance cardiaque",
  "q": "Cas : patient insuffisant cardiaque, +2,5 kg en 3 jours et chevilles plus gonflées. Que fais-tu ?",
  "r": "Signe de décompensation (rétention d'eau) : pas d'effort intense, prévenir le médecin. Surveiller dyspnée, SpO2, œdèmes."
 },
 {
  "kind": "courte",
  "ch": "T14 · Insuffisance cardiaque",
  "q": "Donne les 4 stades NYHA en une phrase chacun.",
  "r": "I : pas de gêne à l'effort habituel. II : gêne à l'effort habituel (marche rapide, escaliers). III : gêne au moindre effort. IV : gêne au repos."
 },
 {
  "kind": "courte",
  "ch": "T15 · Valvulopathies",
  "q": "Souffle systolique au foyer aortique qui irradie aux carotides : quelle valvulopathie ?",
  "r": "Rétrécissement aortique."
 },
 {
  "kind": "courte",
  "ch": "T15 · Valvulopathies",
  "q": "Souffle systolique au foyer mitral qui irradie vers l'aisselle : quelle valvulopathie ?",
  "r": "Insuffisance mitrale."
 },
 {
  "kind": "courte",
  "ch": "T15 · Valvulopathies",
  "q": "B1 et B2 : quelles valves se ferment ?",
  "r": "B1 = fermeture mitrale + tricuspide (début de systole). B2 = fermeture aortique + pulmonaire (début de diastole)."
 },
 {
  "kind": "courte",
  "ch": "T15 · Valvulopathies",
  "q": "Qu'est-ce que le RAA et quel lien avec les valves ?",
  "r": "Rhumatisme articulaire aigu : réaction inflammatoire après une angine à streptocoque A non traitée. Il peut abîmer les valves (surtout mitrale) → valvulopathie des années plus tard."
 },
 {
  "kind": "courte",
  "ch": "T15 · Valvulopathies",
  "q": "Comment prévenir le RAA ?",
  "r": "Traiter les angines à streptocoque par antibiotique (pénicilline)."
 },
 {
  "kind": "courte",
  "ch": "T15 · Valvulopathies",
  "q": "Prothèse valvulaire mécanique vs biologique : 1 avantage et 1 inconvénient de chaque.",
  "r": "Mécanique : dure très longtemps, mais anticoagulant (AVK) à vie. Biologique : pas d'anticoagulant à vie, mais s'use (10-15 ans) → réintervention."
 },
 {
  "kind": "courte",
  "ch": "T15 · Valvulopathies",
  "q": "Patient porteur d'une valve mécanique sous AVK : quel examen biologique on surveille et pourquoi c'est important pour le kiné ?",
  "r": "L'INR. Risque de saignement : attention aux massages appuyés, chutes, hématomes."
 },
 {
  "kind": "courte",
  "ch": "T16 · Arythmies",
  "q": "Quel est le risque principal de la fibrillation auriculaire et le traitement qui va avec ?",
  "r": "Formation de caillots dans l'oreillette → AVC (embolie). Traitement anticoagulant."
 },
 {
  "kind": "courte",
  "ch": "T16 · Arythmies",
  "q": "Cas : patient avec pacemaker. 2 précautions en kiné.",
  "r": "Pas d'électrothérapie (TENS, ondes courtes…) près du boîtier, pas de mouvement ample et répété du bras du côté du boîtier les premières semaines, attention à la FC fixée (effort dosé au Borg)."
 },
 {
  "kind": "courte",
  "ch": "T18 · Pharmacologie",
  "q": "Donne un inotrope positif et son effet.",
  "r": "Dobutamine (ou digoxine, adrénaline) : augmente la force de contraction du cœur (débit cardiaque)."
 },
 {
  "kind": "courte",
  "ch": "T18 · Pharmacologie",
  "q": "Patient sous bêtabloquant : pourquoi ne pas doser l'effort avec la FC ? Avec quoi alors ?",
  "r": "Le bêtabloquant freine la FC, elle ne monte plus normalement à l'effort. On dose avec l'échelle de Borg (essoufflement/fatigue perçue) et les signes cliniques."
 },
 {
  "kind": "courte",
  "ch": "T18 · Pharmacologie",
  "q": "Diurétiques, IECA, nitrates : quel risque en séance et quelle précaution ?",
  "r": "Hypotension (orthostatique) : lever progressif, surveiller TA et malaise."
 },
 {
  "kind": "courte",
  "ch": "T18 · Pharmacologie",
  "q": "Quel est le rôle du kiné le plus important chez le patient cardiaque ?",
  "r": "Réentraînement à l'effort sécurisé et éducation (activité physique, facteurs de risque, reconnaître les signes d'alerte), avec surveillance FC/TA/SpO2/Borg."
 },
 {
  "kind": "courte",
  "ch": "T18 · Pharmacologie",
  "q": "Pourquoi éviter le Valsalva et les efforts isométriques chez le patient cardiaque ?",
  "r": "Ils font monter brutalement la TA et la charge du cœur (postcharge) → risque d'ischémie ou d'arythmie."
 },
 {
  "kind": "courte",
  "ch": "T19 · RCP",
  "q": "Donne les paramètres des compressions thoraciques chez l'adulte.",
  "r": "100-120/min, 5-6 cm de profondeur, relâchement complet, rapport 30:2, relais toutes les 2 min, interruptions < 10 s."
 },
 {
  "kind": "courte",
  "ch": "T19 · RCP",
  "q": "Quels rythmes sont choquables par le DEA ?",
  "r": "Fibrillation ventriculaire et tachycardie ventriculaire sans pouls."
 },
 {
  "kind": "courte",
  "ch": "T19 · RCP",
  "q": "Cas : un patient s'effondre, ne répond pas, respire de façon anormale (gasps). Tes 3 premières actions ?",
  "r": "Appeler à l'aide / 112 et demander un DEA, commencer tout de suite les compressions, poser le DEA dès qu'il arrive."
 },
 {
  "kind": "courte",
  "ch": "T19 · RCP",
  "q": "Que fais-tu juste après un choc du DEA ?",
  "r": "On reprend directement les compressions (2 min) sans chercher le pouls, puis le DEA réanalyse."
 },
 {
  "kind": "courte",
  "ch": "T20 · Ventilation et O2",
  "q": "Cite 4 paramètres de réglage d'un respirateur.",
  "r": "Volume courant (6-8 ml/kg de poids idéal), fréquence respiratoire, FiO2, PEEP (+ pression inspiratoire, débit, rapport I/E, trigger)."
 },
 {
  "kind": "courte",
  "ch": "T20 · Ventilation et O2",
  "q": "À quoi sert la PEEP ?",
  "r": "Garder une pression positive en fin d'expiration : évite que les alvéoles se ferment (recrutement) et améliore l'oxygénation."
 },
 {
  "kind": "courte",
  "ch": "T20 · Ventilation et O2",
  "q": "Volume contrôlé vs pression contrôlée : qu'est-ce qui est fixé dans chaque mode ?",
  "r": "Volume contrôlé : on fixe le volume, la pression varie. Pression contrôlée : on fixe la pression, le volume varie."
 },
 {
  "kind": "courte",
  "ch": "T20 · Ventilation et O2",
  "q": "Cas : patient ventilé, la SpO2 baisse. 2 réglages que le médecin peut augmenter.",
  "r": "La FiO2 et la PEEP."
 },
 {
  "kind": "grande",
  "q": "Q1. Patient de 62 ans, 10 jours après un infarctus, en réadaptation.  a) 4 paramètres que tu surveilles pendant la séance :  b) 2 signes qui te font arrêter l'effort :",
  "r": "Surveillance : FC, TA, SpO2, dyspnée / Borg (aussi : douleur thoracique, ECG si télémétrie). Arrêt : douleur thoracique, dyspnée disproportionnée, chute de TA à l'effort, malaise / vertige, arythmie, pâleur ou sueurs."
 },
 {
  "kind": "grande",
  "q": "Q2. Insuffisance cardiaque gauche vs droite.  a) IC gauche, le sang reflue vers :  b) 2 signes d'IC gauche :  c) IC droite, le sang reflue vers :  d) 2 signes d'IC droite :",
  "r": "IC gauche → les poumons : dyspnée, orthopnée, crépitants aux bases (toux, œdème pulmonaire). IC droite → le corps (circulation veineuse) : œdèmes des MI, turgescence jugulaire, hépatomégalie, prise de poids."
 },
 {
  "kind": "grande",
  "q": "Q. Homme 64 ans, HTA, fumeur, 3 semaines après un infarctus antérieur, en réadaptation cardiaque.  a) Quelle artère est probablement atteinte (et dérivations ECG concernées) ?  b) 4 paramètres que tu surveilles en séance :  c) Il est sous bêtabloquant : comment tu doses l'effort ?  d) 2 conseils de prévention secondaire :",
  "r": "a) IVA ; V1-V4. b) FC, TA, SpO2, Borg/dyspnée (+ douleur, ECG si télémétrie). c) Échelle de Borg + signes cliniques (la FC est freinée). d) Arrêt du tabac, contrôle de la TA, activité physique régulière, alimentation/LDL, observance du traitement."
 },
 {
  "kind": "grande",
  "q": "Q. Femme 68 ans, ancienne angine mal soignée dans l'enfance, essoufflée à l'effort. Souffle systolique au foyer mitral irradiant à l'aisselle.  a) Quelle valvulopathie ?  b) Quel est le lien avec son angine d'enfance ?  c) On lui pose une valve mécanique : quel traitement à vie et quelle surveillance biologique ?  d) 1 précaution pour le kiné liée à ce traitement :",
  "r": "a) Insuffisance mitrale. b) RAA après angine à streptocoque → atteinte valvulaire (surtout mitrale). c) Anticoagulant AVK, surveillance de l'INR. d) Risque hémorragique : pas de massage appuyé, prévention des chutes, surveiller hématomes."
 },
 {
  "kind": "grande",
  "q": "Q. Patient 75 ans hospitalisé : dyspnée, orthopnée, crépitants aux bases, œdèmes des chevilles, jugulaires turgescentes.  a) Quels signes viennent du cœur gauche et lesquels du cœur droit ?  b) Cause la plus fréquente de l'insuffisance cardiaque :  c) 2 médicaments de l'IC et 1 effet à surveiller en séance :  d) Stade NYHA s'il est essoufflé au moindre effort :",
  "r": "a) Gauche : dyspnée, orthopnée, crépitants. Droite : œdèmes, jugulaires. b) Cardiopathie ischémique. c) Diurétique (furosémide), IECA, bêtabloquant → hypotension orthostatique, fatigue, FC freinée. d) NYHA III."
 },
 {
  "kind": "grande",
  "q": "Q. En réanimation, patient intubé et ventilé après un arrêt cardiaque.  a) Lors de l'arrêt : 2 rythmes choquables et paramètres des compressions :  b) 4 paramètres réglés sur le respirateur :  c) Rôle de la PEEP :  d) La SpO2 baisse : 2 réglages possibles :",
  "r": "a) FV et TV sans pouls. 100-120/min, 5-6 cm, 30:2, relâchement complet. b) Volume courant, fréquence, FiO2, PEEP. c) Garder les alvéoles ouvertes en fin d'expiration, meilleure oxygénation. d) Augmenter FiO2 et/ou PEEP."
 },
 {
  "kind": "grande",
  "q": "Q. Femme 55 ans, 4 jours après une chirurgie du genou, alitée. Mollet droit gonflé, chaud et douloureux. Puis elle devient brutalement essoufflée.  a) Ta première hypothèse pour le mollet ? Pour l'essoufflement ?  b) La triade de Virchow, et ce qui la concerne ici :  c) Ta conduite immédiate en séance :  d) 2 moyens de prévention :",
  "r": "a) TVP, puis embolie pulmonaire. b) Stase (alitement), lésion de paroi (chirurgie), hypercoagulabilité (post-op). c) Arrêt de la séance, patient au repos demi-assis, alerter le médecin/112, surveiller SpO2, FC, conscience. d) Lever précoce, mobilisation active des chevilles, bas de contention, anticoagulant préventif."
 },
 {
  "kind": "grande",
  "q": "Q. Homme 58 ans, diabétique depuis 15 ans, LDL élevé. Douleur dans le mollet à la marche qui cède à l'arrêt.  a) Quelle pathologie et quel mécanisme ?  b) 3 étapes de la formation de la plaque d'athérome :  c) Pourquoi son diabète le rend plus à risque d'infarctus « silencieux » ?  d) Rôle du kiné : quel type de travail et pourquoi ?",
  "r": "a) Artériopathie oblitérante des MI (claudication) due à l'athérome. b) LDL dans la paroi + oxydation → macrophages/cellules spumeuses → plaque avec chape fibreuse. c) Neuropathie diabétique → douleur atténuée ou absente. d) Marche régulière jusqu'à la douleur (réentraînement) pour développer la circulation collatérale + éducation aux facteurs de risque."
 }
];
