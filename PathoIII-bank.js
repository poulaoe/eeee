// Banque Patho III (cardio T10-T20), alignée sur la liste de points de la prof.
// Format moteur sandbox.js : { ch, label, type, q, opts, a, e } + questions courtes { q, r }.
window.PATHOIII_BANK = [
 {
  "ch": "Anatomie coronaire",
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
  "ch": "Potentiel d'action",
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
  "ch": "Signes d'alerte",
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
  "ch": "Perfusion myocarde",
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
  "ch": "DD douleur thoracique",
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
  "ch": "Retour veineux",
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
  "ch": "Signes d'alerte veineux",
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
  "ch": "ECG et territoires",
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
  "ch": "ECG et territoires",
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
  "ch": "Holter et examens",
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
  "ch": "Facteurs de risque",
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
  "ch": "Athérome",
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
  "ch": "Ventilation mécanique",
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
  "ch": "IC",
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
  "ch": "IC droite / gauche",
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
  "ch": "Souffles",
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
  "ch": "RAA",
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
  "ch": "Prothèses",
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
  "ch": "Pharmaco et rôle du kiné",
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
  "ch": "RCP",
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
  "ch": "Anatomie coronaire",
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
  "ch": "Conduction",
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
  "ch": "Potentiel d'action",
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
  "ch": "Potentiel d'action",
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
  "ch": "Signes d'alerte",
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
  "ch": "Perfusion myocarde",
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
  "ch": "DD douleur thoracique",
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
  "ch": "Retour veineux",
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
  "ch": "Signes d'alerte veineux",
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
  "ch": "ECG et territoires",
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
  "ch": "Holter et examens",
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
  "ch": "Ventilation mécanique",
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
  "ch": "Facteurs de risque",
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
  "ch": "Athérome",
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
  "ch": "IC droite / gauche",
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
  "ch": "Souffles",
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
  "ch": "RAA",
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
  "ch": "Prothèses",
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
  "ch": "Pharmaco : inotropes",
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
  "ch": "RCP",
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
  "ch": "ECG et territoires",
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
  "ch": "Conduction",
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
  "ch": "Potentiel d'action",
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
  "ch": "Perfusion myocarde",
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
  "ch": "Signes d'alerte",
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
  "ch": "DD douleur thoracique",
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
  "ch": "Retour veineux",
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
  "ch": "Signes d'alerte veineux",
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
  "ch": "ECG",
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
  "ch": "Holter et examens",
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
  "ch": "Facteurs de risque",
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
  "ch": "Athérome",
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
  "ch": "IC",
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
  "ch": "IC droite / gauche",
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
  "ch": "Souffles",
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
  "ch": "Souffles",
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
  "ch": "RAA",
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
  "ch": "Prothèses",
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
  "ch": "Pharmaco et rôle du kiné",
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
  "ch": "RCP",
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
  "ch": "Anatomie coronaire",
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
  "ch": "Conduction",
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
  "ch": "Potentiel d'action",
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
  "ch": "Signes d'alerte",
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
  "ch": "Perfusion myocarde",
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
  "ch": "DD douleur thoracique",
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
  "ch": "Retour veineux",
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
  "ch": "Signes d'alerte veineux",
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
  "ch": "ECG et territoires",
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
  "ch": "ECG",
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
  "ch": "Holter et examens",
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
  "ch": "Facteurs de risque",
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
  "ch": "Athérome",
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
  "ch": "IC",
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
  "ch": "IC droite / gauche",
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
  "ch": "Souffles",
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
  "ch": "RAA",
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
  "ch": "Prothèses",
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
  "ch": "Pharmaco et rôle du kiné",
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
  "ch": "Ventilation mécanique",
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
  "ch": "Anatomie coronaire",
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
  "ch": "Conduction",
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
  "ch": "Potentiel d'action",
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
  "ch": "Signes d'alerte",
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
  "ch": "Perfusion myocarde",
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
  "ch": "DD douleur thoracique",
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
  "ch": "Retour veineux",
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
  "ch": "Signes d'alerte veineux",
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
  "ch": "ECG et territoires",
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
  "ch": "ECG",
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
  "ch": "Holter et examens",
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
  "ch": "Facteurs de risque",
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
  "ch": "Athérome",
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
  "ch": "IC",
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
  "ch": "IC droite / gauche",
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
  "ch": "Souffles",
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
  "ch": "RAA",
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
  "ch": "Prothèses",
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
  "ch": "Pharmaco : inotropes",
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
  "ch": "RCP",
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
  "ch": "ECG et territoires",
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
  "ch": "Anatomie coronaire",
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
  "ch": "Conduction",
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
  "ch": "Potentiel d'action",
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
  "ch": "Perfusion myocarde",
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
  "ch": "Signes d'alerte",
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
  "ch": "DD douleur thoracique",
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
  "ch": "Retour veineux",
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
  "ch": "Signes d'alerte veineux",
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
  "ch": "ECG",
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
  "ch": "Holter et examens",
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
  "ch": "Facteurs de risque",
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
  "ch": "Athérome",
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
  "ch": "IC",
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
  "ch": "IC droite / gauche",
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
  "ch": "Souffles",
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
  "ch": "RAA",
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
  "ch": "Prothèses",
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
  "ch": "Ventilation mécanique",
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
  "ch": "RCP",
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
  "ch": "Anatomie coronaire",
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
  "ch": "Conduction",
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
  "ch": "Potentiel d'action",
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
  "ch": "Perfusion myocarde",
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
  "ch": "Signes d'alerte",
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
  "ch": "DD douleur thoracique",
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
  "ch": "Retour veineux",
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
  "ch": "Signes d'alerte veineux",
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
  "ch": "ECG et territoires",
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
  "ch": "ECG",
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
  "ch": "Holter et examens",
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
  "ch": "Facteurs de risque",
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
  "ch": "Athérome",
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
  "ch": "IC",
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
  "ch": "IC droite / gauche",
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
  "ch": "Souffles",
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
  "ch": "RAA",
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
  "ch": "Prothèses",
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
  "ch": "Ventilation mécanique",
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
  "ch": "RCP",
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
 }
];
window.QCPATHOIII_BANK = [
 {
  "q": "Q1. Homme 58 ans, diabétique, fumeur, LDL élevé. Douleur thoracique depuis 30 min avec sueurs. ECG : sus-décalage ST en II, III et aVF.  a) Quel territoire, quelle artère ?  b) Quel diagnostic, quel marqueur sanguin le confirme ? Pourquoi son diabète est un piège ?  c) 3 facteurs de risque modifiables chez lui + 1 conseil de prévention pour chacun :",
  "r": "a) Inférieur, coronaire droite. b) Infarctus avec sus-ST (STEMI) ; troponine. Diabète = neuropathie → infarctus parfois silencieux / douleur atypique. c) Tabac (arrêt), LDL (alimentation, statine, activité), diabète (équilibre glycémique), + activité physique régulière, poids, HTA à contrôler."
 },
 {
  "q": "Q2. Femme 75 ans, ancienne valvulopathie, essoufflée la nuit et quand elle s'allonge, chevilles gonflées.  a) Cause n°1 de l'IC et différence IC gauche / IC droite (où reflue le sang) :  b) 2 signes d'IC gauche et 2 signes d'IC droite :  c) Rôle du kiné : 3 choses que tu surveilles ou adaptes en séance :",
  "r": "a) Cardiopathie ischémique. Gauche → poumons ; droite → corps. b) G : dyspnée, orthopnée, DPN, crépitants. D : jugulaires, hépatomégalie, œdèmes MI, prise de poids. c) Borg / dyspnée (NYHA), poids quotidien (+2 kg en 2-3 j = alerte), TA et lever lent (hypotension orthostatique), pas de Valsalva ni d'isométrie, effort progressif."
 },
 {
  "q": "Q1. En salle de rééducation, un patient s'effondre. Il ne répond pas et fait des gasps.  a) Les gasps = respiration normale ou pas ? Tes 3 premières actions :  b) Paramètres des compressions (fréquence, profondeur, rapport) :  c) Le DEA analyse : quels rythmes il choque, et que fais-tu juste après le choc ?",
  "r": "a) Gasps = arrêt cardiaque (pas une respiration normale). Sécurité / stimuler, appeler 112 + demander DEA, commencer la RCP (≤ 10 s pour évaluer). b) 100-120/min, 5-6 cm, réexpansion complète, 30 : 2, relais toutes les 2 min. c) FV et TV sans pouls. On reprend la RCP immédiatement après le choc."
 },
 {
  "q": "Q2. Patient BPCO en exacerbation, pH 7,32, PaCO2 élevée.  a) Quels paramètres agissent sur le CO2, lesquels sur l'oxygénation ?  b) Quelle ventilation en 1re intention ? Si elle échoue ?  c) IPAP, EPAP, pression de soutien : définis-les :",
  "r": "a) CO2 : VT et FR (ventilation minute = VT × FR). Oxygénation : FiO2 et PEEP. b) VNI (acidose respiratoire modérée pH > 7,30, BPCO = indication acceptée). Échec → VM invasive (IOT). c) IPAP = pression inspiratoire (l'assistance). EPAP = pression expiratoire (↑ CRF, ↓ hypoxémie, ≈ PEEP). Pression de soutien = IPAP − EPAP."
 },
 {
  "q": "Q1. Homme 72 ans, souffle systolique au foyer aortique, syncope en montant les escaliers.  a) Valvulopathie probable et sa triade :  b) Causes selon l'âge (sujet âgé / jeune) + lien avec le RAA :  c) Il reçoit une valve mécanique : traitement, surveillance et 2 précautions kiné :",
  "r": "a) Rétrécissement aortique serré : angor, syncope d'effort, dyspnée. b) > 65 ans : dégénérative (calcification). Jeune : bicuspidie. RAA : angine strepto A → valvulopathie rhumatismale (surtout mitrale, aussi aortique). c) AVK à vie, INR ; attention hématomes (pas de massages appuyés, mobilisations douces), surveiller signes d'endocardite (fièvre), effort progressif, Borg."
 },
 {
  "q": "Q2. Femme 64 ans, infarctus antérieur il y a 3 semaines (stent), sous bêtabloquant, en réadaptation.  a) Dérivations où se voyait l'infarctus et artère en cause :  b) Comment tu doses l'effort et pourquoi pas avec la FC ?  c) 4 signes qui font arrêter la séance + ta conduite si elle perd connaissance sans pouls :",
  "r": "a) V1-V4 (antérieur), IVA. b) Échelle de Borg + dyspnée (parler possible), car le bêtabloquant empêche la FC de monter. c) Douleur thoracique, dyspnée disproportionnée, malaise / vertige, chute de TA à l'effort, arythmie / palpitations, pâleur, sueurs. Sans pouls : 112 + DEA, RCP 30 : 2, 100-120/min, 5-6 cm, choc si FV/TV sans pouls puis reprise immédiate."
 },
 {
  "q": "Q1. Femme 55 ans, douleur thoracique au repos qui dure, ECG : sus-décalage en V1 à V4.  a) Territoire, artère, et pourquoi c'est grave :  b) 3 autres causes de douleur thoracique à éliminer (DD) avec leur caractéristique :  c) Quel examen montre les coronaires et permet de les déboucher ?",
  "r": "a) Antérieur (+ septum), IVA : grande partie du VG → risque d'IC, d'arythmie. b) Péricardique (penché en avant, sus-ST diffus), aortique (dos, déchirante), pleurale (inspiration, latérale), mécanique (palpation), œsophagienne (spasme, nitrés). c) Coronarographie + angioplastie / stent."
 },
 {
  "q": "Q2. Retour veineux et signes d'alerte.  a) Les 3 mécanismes du retour veineux :  b) Signes de TVP, et ce que tu fais :  c) Signes d'embolie pulmonaire :",
  "r": "a) Vis a tergo (pression résiduelle), vis a fronte (respiration), pompe musculaire (mollet). b) Mollet douloureux, œdème unilatéral, chaleur, rougeur → arrêt, pas de manipulation, avis médical. c) Dyspnée brutale, douleur thoracique, tachycardie, malaise, toux / hémoptysie → urgence."
 },
 {
  "q": "Q1. Électrophysiologie et ECG.  a) Les phases 0, 2 et 3 du potentiel d'action (ion + ce qu'on voit à l'ECG) :  b) Les automatismes et leurs fréquences (sinusal, AV, Purkinje) :  c) Indications du Holter ECG et de la MAPA :",
  "r": "a) 0 : Na+ entre, dépolarisation (QRS). 2 : plateau Ca2+ (contraction, segment ST). 3 : K+ sort, repolarisation (onde T). b) Sinusal 60-100, AV 40-60, His 40-60, Purkinje 25-40. c) Holter : arythmies intermittentes (palpitations, syncope), relier symptôme et rythme. MAPA : PA sur 24 h (HTA)."
 },
 {
  "q": "Q2. Patient intubé en réanimation.  a) VM : traitement ou soutien ? Objectif principal :  b) 2 paramètres pour le CO2, 2 pour l'oxygénation :  c) Mode contrôlé vs mode spontané (PSV) : 1 avantage, 1 inconvénient chacun :",
  "r": "a) Soutien, pas un traitement : garder en vie le temps de traiter la cause. Objectif : échange gazeux adéquat (SpO2 88-95 %). b) CO2 : VT, FR. O2 : FiO2, PEEP. c) Contrôlé (VCV) : VT fixe / pression haute, patient passif. PSV : confortable / n'assure pas le VT."
 },
 {
  "q": "Q1. Valvulopathies.  a) Sténose vs insuffisance : définition :  b) Souffle systolique : 2 valvulopathies. Souffle diastolique : 2 valvulopathies :  c) RAA : mécanisme et valvulopathie typique de l'adulte :",
  "r": "a) Sténose = s'ouvre mal (obstacle). Insuffisance = se ferme mal (fuite). b) Systolique : RA, insuffisance mitrale (et RP, IT). Diastolique : RM (+ claquement d'ouverture), insuffisance aortique. c) Angine strepto A → 2-4 sem → anticorps qui attaquent le cœur (cardite) → adulte : RM surtout (80 % des RM)."
 },
 {
  "q": "Q2. Patient IC stable en réadaptation, sous bêtabloquant, diurétique et IECA.  a) Inotrope et chronotrope : définition + 1 exemple d'inotrope :  b) 3 précautions kiné liées à son traitement :  c) 3 signes de décompensation qui font arrêter / prévenir :",
  "r": "a) Inotrope = force de contraction (dobutamine). Chronotrope = fréquence. b) Borg (FC monte mal), lever lent + TA (hypotension orthostatique), pas de Valsalva / isométrie, surveiller le poids. c) +2 kg en 2-3 j, dyspnée qui augmente / orthopnée, œdèmes, crépitants, fatigue inhabituelle, SpO2 qui baisse."
 },
 {
  "q": "Q1. Homme 66 ans, HTA, LDL élevé, sédentaire. Douleur à l'effort qui cède au repos depuis 2 mois. Ce matin, douleur au repos depuis 40 min.  a) Ce qu'il avait depuis 2 mois et ce qu'il a ce matin (avec le mécanisme de la plaque) :  b) Comment tu distingues angor instable, NSTEMI et STEMI :  c) Après stent, réadaptation : 3 paramètres surveillés + 3 conseils de prévention :",
  "r": "a) Angor stable (plaque stable). Ce matin : SCA par rupture d'une plaque instable → thrombose. b) STEMI = sus-ST ; NSTEMI = pas de sus-ST, troponine ↑ ; angor instable = pas de sus-ST, troponine normale. c) FC, TA, SpO2, Borg / dyspnée, douleur. Prévention : activité physique régulière, arrêt tabac, alimentation (LDL), contrôle TA, poids, diabète."
 },
 {
  "q": "Q2. Arrêt cardiaque d'un patient intubé en réanimation.  a) Compressions : fréquence, profondeur, et ventilation avec voie aérienne avancée :  b) Rythmes choquables / non choquables et conduite pour chacun :  c) 2 erreurs fréquentes en RCP :",
  "r": "a) 100-120 /min, 5-6 cm, réexpansion complète ; compressions continues + 1 ventilation toutes les 6 s. b) FV, TV sans pouls → choc puis RCP immédiate. Asystolie, AESP → RCP + chercher la cause. c) Hyperventilation, compressions trop lentes / superficielles, interruptions longues, mains mal placées."
 }
];
