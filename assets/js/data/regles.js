/* =========================================================
   Les 42 règles de grammaire du Tome 1 de Médine
   Source : « LES RÈGLES DE GRAMMAIRE DE LA MÉTHODE DE MÉDINE
   (TOME 1) — 42 fiches », arabereussite.com, v4.2 (avril 2022).
   Les exemples et les versets proviennent de ces fiches ;
   les traductions françaises des versets sont des traductions
   de sens (Hamidullah, rév. complexe du Roi Fahd).
   ========================================================= */
window.NH_RULES = [
  {
    n: 1, ar: "أَسْمَاءُ الإِشَارَةِ", fr: "Les pronoms démonstratifs",
    short: "هَذَا / ذَلِكَ",
    def: "On utilise un pronom démonstratif pour désigner, montrer une personne ou une chose. Le mot choisi dépend de la proximité : هَذَا pour ce qui est proche, ذَلِكَ pour ce qui est éloigné.",
    ex: [
      { ar: "هَذَا قَلَمٌ", fr: "Ceci est un crayon (proche)" },
      { ar: "ذَلِكَ كِتَابٌ", fr: "C'est un livre (là-bas)" }
    ],
    vs: [
      { ar: "قَالَ أَنَا يُوسُفُ وَهَذَا أَخِي", fr: "Il dit : « Je suis Joseph, et voici mon frère. »", ref: "Yousouf 12:90" },
      { ar: "ذَٰلِكَ مَتَاعُ الْحَيَاةِ الدُّنْيَا", fr: "Tout cela est jouissance de la vie présente.", ref: "Âl ʿImrân 3:14" }
    ],
    note: "Certains noms désignés par هَذَا ou ذَلِكَ dans le Coran ne sont pas matériels (voie droite, jour du jugement…) : la nuance n'est donc pas toujours liée à la distance."
  },
  {
    n: 2, ar: "أَدَوَاتُ الإِسْتِفْهَامِ (١)", fr: "Les pronoms interrogatifs — 1",
    short: "مَنْ / مَا",
    def: "Pour interroger sur une chose ou sur sa nature, on choisit le mot selon que l'être est doué de raison (humain) ou non : مَنْ pour les personnes, مَا pour les choses, les animaux, les objets.",
    ex: [
      { ar: "مَنْ هَذَا؟ هَذَا طَالِبٌ", fr: "Qui est-ce ? C'est un étudiant." },
      { ar: "مَا هَذَا؟ هَذَا كِتَابٌ", fr: "Qu'est-ce que c'est ? C'est un livre." }
    ],
    vs: [
      { ar: "مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ", fr: "Qui peut intercéder auprès de Lui sans Sa permission ?", ref: "al-Baqara 2:255" },
      { ar: "إِذْ قَالَ لِبَنِيهِ مَا تَعْبُدُونَ مِن بَعْدِي", fr: "Quand il dit à ses fils : « Qu'adorerez-vous après moi ? »", ref: "al-Baqara 2:133" }
    ],
    note: "Autres outils de la même famille : أَيْنَ (où ?), مَتَى (quand ?)."
  },
  {
    n: 3, ar: "هَمْزَةُ الإِسْتِفْهَامِ", fr: "La hamza d'interrogation",
    short: "أَ … ؟",
    def: "La hamza أَ se place au début d'une phrase pour lui donner un sens interrogatif. La réponse commence par نَعَمْ (oui), لَا (non) ou بَلْ (au contraire).",
    ex: [
      { ar: "أَهَذَا بَيْتٌ؟ نَعَمْ، هَذَا بَيْتٌ", fr: "Est-ce que c'est une maison ? Oui, c'est une maison." },
      { ar: "أَهَذَا سَرِيرٌ؟ لَا، هَذَا كُرْسِيٌّ", fr: "Est-ce que c'est un lit ? Non, c'est une chaise." }
    ],
    vs: [
      { ar: "أَإِلَٰهٌ مَّعَ اللَّهِ", fr: "Y a-t-il donc une divinité avec Allah ?", ref: "an-Naml 27:61" },
      { ar: "قَالُوا أَأَنتَ فَعَلْتَ هَٰذَا بِآلِهَتِنَا يَا إِبْرَاهِيمُ", fr: "Ils dirent : « Est-ce toi qui as fait cela à nos divinités, Abraham ? »", ref: "al-Anbiyâ 21:62" }
    ]
  },
  {
    n: 4, ar: "أَدَاةُ التَّعْرِيفِ (ال)", fr: "L'article défini",
    short: "الْـ",
    def: "L'article الْـ s'ajoute au début du nom pour le rendre défini. Le nom perd alors le tanwîn (la voyelle double) de sa terminaison.",
    ex: [
      { ar: "بَيْتٌ ← الْبَيْتُ", fr: "une maison → la maison" },
      { ar: "الْبَيْتُ الْجَدِيدُ", fr: "la maison neuve" }
    ],
    vs: [
      { ar: "وَهَٰذَا كِتَابٌ أَنزَلْنَاهُ مُبَارَكٌ", fr: "Et voici un Livre béni que Nous avons fait descendre.", ref: "al-Anʿâm 6:155" },
      { ar: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ", fr: "C'est le Livre au sujet duquel il n'y a aucun doute.", ref: "al-Baqara 2:2" }
    ],
    note: "La lettre ا de l'article sert de support à une hamza de liaison : elle n'est prononcée qu'en début de phrase ou après une pause."
  },
  {
    n: 5, ar: "الْحُرُوفُ الْقَمَرِيَّةُ وَالشَّمْسِيَّةُ", fr: "Les lettres lunaires et solaires",
    short: "الْقَمَر / الشَّمْس",
    def: "L'article défini se prononce de deux façons. Avec une lettre lunaire, le ل est prononcé avec un soukoun. Avec une lettre solaire, le ل n'est pas prononcé et la première lettre du mot est doublée.",
    ex: [
      { ar: "الْقَمَرُ", fr: "la lune — lettre lunaire : le lâm est prononcé" },
      { ar: "الشَّمْسُ", fr: "le soleil — lettre solaire : le lâm est assimilé" }
    ],
    vs: [
      { ar: "إِذَا الشَّمْسُ كُوِّرَتْ وَإِذَا النُّجُومُ انكَدَرَتْ", fr: "Quand le soleil sera obscurci et que les étoiles deviendront ternes.", ref: "at-Takwîr 81:1-2" },
      { ar: "وَإِذَا الْجِبَالُ سُيِّرَتْ", fr: "Et quand les montagnes seront mises en marche.", ref: "at-Takwîr 81:3" }
    ],
    note: "Lettres lunaires : ء ب ج ح خ ع غ ف ق ك م هـ و ي. Lettres solaires : ت ث د ذ ر ز س ش ص ض ط ظ ل ن."
  },
  {
    n: 6, ar: "الْجُمْلَةُ الإِسْمِيَّةُ (١)", fr: "La phrase nominale — 1",
    short: "مُبْتَدَأ + خَبَر",
    def: "La phrase nominale est celle qui commence par un nom. Elle comporte au moins deux termes : le مُبْتَدَأ (ce dont on parle) et le خَبَر (l'information donnée sur lui). En arabe, le verbe « être » au présent n'est pas exprimé.",
    ex: [
      { ar: "الْقَلَمُ مَكْسُورٌ", fr: "Le crayon est cassé" },
      { ar: "الْبَابُ مَفْتُوحٌ", fr: "La porte est ouverte" }
    ],
    vs: [
      { ar: "وَيُبَيِّنُ اللَّهُ لَكُمُ الْآيَاتِ وَاللَّهُ عَلِيمٌ حَكِيمٌ", fr: "Allah vous expose clairement les versets ; et Allah est Omniscient et Sage.", ref: "an-Nour 24:18" },
      { ar: "وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ", fr: "Alors que l'au-delà est meilleur et plus durable.", ref: "al-Aʿlâ 87:17" }
    ]
  },
  {
    n: 7, ar: "الْمُبْتَدَأُ وَالْخَبَرُ", fr: "La phrase nominale — 2",
    short: "accord en genre",
    def: "Le مُبْتَدَأ et le خَبَر sont au cas « régulier » (الرَّفْع) : leur terminaison habituelle est la damma ـُ. Le خَبَر s'accorde avec le مُبْتَدَأ en genre.",
    ex: [
      { ar: "الطَّالِبُ جَالِسٌ", fr: "L'étudiant est assis (masc.)" },
      { ar: "الطَّالِبَةُ جَالِسَةٌ", fr: "L'étudiante est assise (fém.)" }
    ],
    vs: [
      { ar: "طَائِفَةٌ تُقَاتِلُ فِي سَبِيلِ اللَّهِ وَأُخْرَىٰ كَافِرَةٌ", fr: "L'une combattait dans le sentier d'Allah et l'autre était mécréante.", ref: "Âl ʿImrân 3:13" },
      { ar: "وَاللَّهُ رَءُوفٌ بِالْعِبَادِ", fr: "Et Allah est Compatissant envers Ses serviteurs.", ref: "al-Baqara 2:207" }
    ]
  },
  {
    n: 8, ar: "حُرُوفُ الْجَرِّ (١)", fr: "Les prépositions — 1",
    short: "فِي · عَلَى · مِنْ · إِلَى",
    def: "Les prépositions sont des particules qui précèdent les noms et les font passer au cas « indirect » (الْجَرّ). Leur terminaison habituelle est alors la kasra ـِ.",
    ex: [
      { ar: "فِي الْبَيْتِ", fr: "dans la maison" },
      { ar: "عَلَى الْمَكْتَبِ", fr: "sur le bureau" }
    ],
    vs: [
      { ar: "إِنَّ اللَّهَ لَا يَخْفَىٰ عَلَيْهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ", fr: "Rien, vraiment, ne se cache d'Allah de ce qui existe sur la terre ou dans le ciel.", ref: "Âl ʿImrân 3:5" },
      { ar: "وَاللَّهُ يَدْعُو إِلَىٰ دَارِ السَّلَامِ", fr: "Allah appelle à la demeure de la paix.", ref: "Younous 10:25" }
    ],
    note: "Certains noms précédés d'une préposition n'ont pas la kasra : ce sont les exceptions (nom terminé par alif, duel, pluriel régulier masculin, nom interdit de tanwîn)."
  },
  {
    n: 9, ar: "الْمُذَكَّرُ وَالْمُؤَنَّثُ", fr: "Le masculin et le féminin",
    short: "ـة · ـى · ـاء",
    def: "En arabe, tout nom a un genre. La plupart des noms féminins se reconnaissent à leur terminaison ـة, ـى ou ـاء ; d'autres n'ont aucun signe distinctif et se reconnaissent à l'usage (شَمْس، يَد، دَار…). Le démonstratif s'accorde en genre avec le nom désigné.",
    ex: [
      { ar: "هَذِهِ سَيَّارَةٌ", fr: "C'est une voiture (proche)" },
      { ar: "تِلْكَ مَدْرَسَةٌ", fr: "C'est une école (là-bas)" }
    ],
    vs: [
      { ar: "هَٰذِهِ نَاقَةُ اللَّهِ لَكُمْ آيَةً", fr: "Voici la chamelle d'Allah, un signe pour vous.", ref: "al-Aʿrâf 7:73" },
      { ar: "تِلْكَ أُمَّةٌ قَدْ خَلَتْ", fr: "Voilà une génération bel et bien révolue.", ref: "al-Baqara 2:134" }
    ],
    note: "Le genre d'un nom arabe n'est pas toujours celui du mot français : attention aux faux amis."
  },
  {
    n: 10, ar: "الضَّمَائِرُ الْمُنْفَصِلَةُ (١)", fr: "Les pronoms personnels isolés — 1",
    short: "أَنَا · أَنْتَ · هُوَ",
    def: "Les pronoms personnels remplacent un nom connu pour éviter la répétition. Ils sont invariables et s'écrivent séparément quand ils occupent la fonction de مُبْتَدَأ.",
    ex: [
      { ar: "هُوَ طَالِبٌ", fr: "Il est étudiant" },
      { ar: "أَنَا طَالِبَةٌ", fr: "Je suis étudiante" }
    ],
    vs: [
      { ar: "قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا", fr: "Dis : « Rien ne nous atteindra en dehors de ce qu'Allah a prescrit pour nous. »", ref: "at-Tawba 9:51" },
      { ar: "قُلْ إِنَّمَا الْعِلْمُ عِندَ اللَّهِ", fr: "Dis : « Allah seul en a la connaissance. »", ref: "al-Moulk 67:26" }
    ],
    note: "Trois personnes : 3e (الغَائِب), 2e (الْمُخَاطَب), 1re (الْمُتَكَلِّم)."
  },
  {
    n: 11, ar: "الْمَمْنُوعُ مِنَ الصَّرْفِ (١)", fr: "L'interdit de tanwîn — 1",
    short: "noms propres",
    def: "Certains noms n'acceptent pas la voyelle double (tanwîn) à leur terminaison. C'est le cas de nombreux noms propres : ceux qui terminent par ـة, ceux d'origine non arabe, ceux de forme أَفْعَل, et ceux qui terminent par ـَان.",
    ex: [
      { ar: "مَرْيَمُ · زَيْنَبُ · حَمْزَةُ · طَلْحَةُ", fr: "noms propres terminés par ـة" },
      { ar: "إِبْرَاهِيمُ · بَارِيسُ", fr: "noms propres d'origine non arabe" }
    ],
    vs: [
      { ar: "فَعَصَىٰ فِرْعَوْنُ الرَّسُولَ فَأَخَذْنَاهُ أَخْذًا وَبِيلًا", fr: "Pharaon désobéit alors au Messager ; Nous le saisîmes donc rudement.", ref: "al-Mouzammil 73:16" },
      { ar: "يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ", fr: "Ô mon fils, ne donne pas d'associé à Allah.", ref: "Luqmân 31:13" }
    ],
    note: "Autres cas : أَحْمَدُ، أَنْوَرُ (forme أَفْعَل) ; عُثْمَانُ، سُفْيَانُ (terminaison ـَان)."
  },
  {
    n: 12, ar: "حَرْفُ النِّدَاءِ", fr: "La particule d'interpellation",
    short: "يَا",
    def: "يَا sert à attirer l'attention d'une personne, à l'interpeller. Le nom interpellé (الْمُنَادَى) perd le tanwîn : s'il est défini ou s'il s'agit d'un nom propre, il se termine par la damma.",
    ex: [
      { ar: "يَا خَالِدُ", fr: "Hé ! Khalid !" },
      { ar: "يَا شَيْخُ", fr: "Ô cheikh !" }
    ],
    vs: [
      { ar: "قَالُوا يَا صَالِحُ قَدْ كُنتَ فِينَا مَرْجُوًّا", fr: "Ils dirent : « Ô Sâlih, tu étais auparavant un espoir pour nous. »", ref: "Houd 11:62" },
      { ar: "قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ", fr: "Nous dîmes : « Ô feu, sois pour Abraham une fraîcheur salutaire. »", ref: "al-Anbiyâ 21:69" }
    ]
  },
  {
    n: 13, ar: "الإِضَافَةُ", fr: "L'annexion",
    short: "مُضَاف + مُضَاف إِلَيْه",
    def: "L'annexion consiste à joindre un nom à un autre pour exprimer l'appartenance, la relation ou la spécification. Le nom annexé (مُضَاف) précède toujours l'annexant (مُضَاف إِلَيْه), qui est au cas indirect.",
    ex: [
      { ar: "كِتَابُ حَامِدٍ", fr: "Le livre de Hamid" },
      { ar: "مِفْتَاحُ الْبَابِ", fr: "La clé de la porte" }
    ],
    vs: [
      { ar: "كَذَّبَتْ قَبْلَهُمْ قَوْمُ نُوحٍ وَأَصْحَابُ الرَّسِّ وَثَمُودُ", fr: "Avant eux, le peuple de Noé, les gens d'Ar-Rass et les Thamoud crièrent au mensonge.", ref: "Qâf 50:12" },
      { ar: "لَهُمْ دَارُ السَّلَامِ عِندَ رَبِّهِمْ", fr: "Pour eux la maison du Salut auprès de leur Seigneur.", ref: "al-Anʿâm 6:127" }
    ],
    note: "Deux interdits : le مُضَاف ne porte jamais l'article الْـ et ne prend jamais de tanwîn. Aucun mot ne peut s'intercaler entre les deux termes."
  },
  {
    n: 14, ar: "الْمُعْرَبُ وَالْمَبْنِيُّ", fr: "Le déclinable et l'invariable",
    short: "إِعْرَاب",
    def: "Les mots déclinables (مُعْرَب) sont ceux dont la terminaison change selon la fonction. Les autres sont invariables (مَبْنِي). Toutes les particules sont invariables ; les noms le sont sauf certaines catégories (pronoms personnels, démonstratifs, interrogatifs…).",
    ex: [
      { ar: "مَنْ ذَلِكَ؟", fr: "Qui est-ce (là-bas) ? — مَنْ et ذَلِكَ sont invariables" },
      { ar: "هَذَا الْكِتَابُ جَدِيدٌ", fr: "Ce livre est neuf — الْكِتَابُ est déclinable" }
    ],
    vs: [
      { ar: "ذَٰلِكَ تَخْفِيفٌ مِّن رَّبِّكُمْ وَرَحْمَةٌ", fr: "Ceci est un allégement de la part de votre Seigneur et une miséricorde.", ref: "al-Baqara 2:178" },
      { ar: "إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ", fr: "L'homme est, certes, ingrat envers son Seigneur.", ref: "al-ʿÂdiyât 100:6" }
    ]
  },
  {
    n: 15, ar: "هَمْزَةُ الْوَصْلِ", fr: "La hamza de liaison",
    short: "اِسْم · اِبْن",
    def: "Quand un mot commence par ا sans hamza (ء), on ne prononce une voyelle courte qu'en début de phrase ou après une pause. En milieu de phrase, on fait la liaison avec la voyelle du mot précédent.",
    ex: [
      { ar: "اِسْمِي زَيْدٌ", fr: "Mon nom est Zayd (en début de phrase : on prononce le i)" },
      { ar: "هُوَ ابْنُ زَيْدٍ", fr: "C'est le fils de Zayd (liaison : on ne prononce pas le i)" }
    ],
    vs: [
      { ar: "مَّا الْمَسِيحُ ابْنُ مَرْيَمَ إِلَّا رَسُولٌ", fr: "Le Messie, fils de Marie, n'était qu'un Messager.", ref: "al-Mâʾida 5:75" },
      { ar: "الْحَجُّ أَشْهُرٌ مَّعْلُومَاتٌ", fr: "Le pèlerinage a lieu dans des mois connus.", ref: "al-Baqara 2:197" }
    ]
  },
  {
    n: 16, ar: "الْبَدَلُ", fr: "Le substitut",
    short: "هَذَا الْكِتَابُ",
    def: "Quand un nom précédé de l'article suit un pronom démonstratif, il en devient le « substitut » (بَدَل). Les deux termes désignent la même chose : l'un peut être supprimé sans changer le sens.",
    ex: [
      { ar: "هَذَا الْكِتَابُ جَدِيدٌ", fr: "Ce livre est neuf" },
      { ar: "هَذَا جَدِيدٌ = الْكِتَابُ جَدِيدٌ", fr: "Ceci est neuf = Le livre est neuf" }
    ],
    vs: [
      { ar: "وَيَقُولُونَ مَتَىٰ هَٰذَا الْوَعْدُ إِن كُنتُمْ صَادِقِينَ", fr: "Et ils disent : « À quand cette promesse, si vous êtes véridiques ? »", ref: "al-Moulk 67:25" },
      { ar: "يَا قَوْمِ إِنَّمَا هَٰذِهِ الْحَيَاةُ الدُّنْيَا مَتَاعٌ", fr: "Ô mon peuple, cette vie n'est que jouissance temporaire.", ref: "Ghâfir 40:39" }
    ]
  },
  {
    n: 17, ar: "حُرُوفُ الْجَرِّ (٢)", fr: "Les prépositions — 2",
    short: "بِـ · لِـ",
    def: "Certaines prépositions ne comptent qu'une seule lettre : بِـ et لِـ. On les nomme par le nom de leur lettre (الْبَاء، اللَّام). Elles ne s'écrivent jamais isolées : elles s'attachent au nom qui suit.",
    ex: [
      { ar: "أَنَا طَالِبٌ بِالْجَامِعَةِ", fr: "Je suis étudiant à l'université (بِـ = lieu)" },
      { ar: "الْقَلَمُ لِحَامِدٍ", fr: "Le crayon est à Hamid (لِـ = possession)" }
    ],
    vs: [
      { ar: "اقْرَأْ وَرَبُّكَ الْأَكْرَمُ الَّذِي عَلَّمَ بِالْقَلَمِ", fr: "Lis ! Ton Seigneur est le Très Noble, qui a enseigné par la plume.", ref: "al-ʿAlaq 96:3-4" },
      { ar: "إِنَّ الشَّيْطَانَ لِلْإِنسَانِ عَدُوٌّ مُّبِينٌ", fr: "Le Diable est certainement pour l'homme un ennemi déclaré.", ref: "Yousouf 12:5" }
    ],
    note: "Le sens d'une préposition varie selon le contexte : بِـ peut marquer le lieu, l'instrument ou l'accompagnement."
  },
  {
    n: 18, ar: "الاِسْمُ الْمَقْصُورُ", fr: "Le nom terminé par alif",
    short: "ـَا / ـَى",
    def: "La lettre alif (ا ou ى) ne porte jamais de voyelle, même à la fin d'un mot déclinable. La marque de déclinaison est alors « sous-entendue » : elle existe mais ne s'écrit pas.",
    ex: [
      { ar: "هَذِهِ مُسْتَشْفًى", fr: "C'est un hôpital (marque de déclinaison sous-entendue)" },
      { ar: "حَامِدٌ مِنْ فَرَنْسَا", fr: "Hamid vient de France" }
    ],
    vs: [
      { ar: "وَاتَّخَذَ قَوْمُ مُوسَىٰ مِن بَعْدِهِ مِنْ حُلِيِّهِمْ عِجْلًا جَسَدًا", fr: "Le peuple de Moïse adopta après lui un veau, fait de leurs parures.", ref: "al-Aʿrâf 7:148" },
      { ar: "قَالَ أَلْقِهَا يَا مُوسَىٰ", fr: "Il dit : « Jette-le, ô Moïse. »", ref: "Tâ-Hâ 20:19" }
    ]
  },
  {
    n: 19, ar: "النَّعْتُ وَالْمَنْعُوتُ (١)", fr: "Le qualificatif et le qualifié — 1",
    short: "طَالِبٌ جَدِيدٌ",
    def: "Le نَعْت (qualificatif) apporte un détail sur un autre nom (الْمَنْعُوت) et permet de l'identifier. Il se place toujours après le nom qualifié et s'accorde avec lui en genre.",
    ex: [
      { ar: "هَذَا طَالِبٌ جَدِيدٌ", fr: "C'est un nouvel étudiant" },
      { ar: "هَذِهِ طَالِبَةٌ جَدِيدَةٌ", fr: "C'est une nouvelle étudiante" }
    ],
    vs: [
      { ar: "وَلَعَبْدٌ مُّؤْمِنٌ خَيْرٌ مِّن مُّشْرِكٍ", fr: "Un esclave croyant vaut mieux qu'un polythéiste.", ref: "al-Baqara 2:221" },
      { ar: "وَلَأَمَةٌ مُّؤْمِنَةٌ خَيْرٌ مِّن مُّشْرِكَةٍ", fr: "Une esclave croyante vaut mieux qu'une polythéiste.", ref: "al-Baqara 2:221" }
    ]
  },
  {
    n: 20, ar: "النَّعْتُ وَالْمَنْعُوتُ (٢)", fr: "Le qualificatif et le qualifié — 2",
    short: "accord en définition",
    def: "Le نَعْت s'accorde en outre avec le nom qualifié en définition (défini / indéfini) et en déclinaison (cas et voyelle finale).",
    ex: [
      { ar: "الدَّرْسُ الْجَدِيدُ سَهْلٌ", fr: "La nouvelle leçon est facile (les deux définis)" },
      { ar: "هَذَا دَرْسٌ جَدِيدٌ", fr: "C'est une nouvelle leçon (les deux indéfinis)" }
    ],
    vs: [
      { ar: "وَلَا تَتَّبِعُوا خُطُوَاتِ الشَّيْطَانِ إِنَّهُ لَكُمْ عَدُوٌّ مُّبِينٌ", fr: "Ne suivez pas les pas du diable : il est pour vous un ennemi déclaré.", ref: "al-Baqara 2:208" },
      { ar: "وَالْكِتَابِ الْمُبِينِ إِنَّا جَعَلْنَاهُ قُرْآنًا عَرَبِيًّا", fr: "Par le Livre explicite ! Nous en avons fait un Coran arabe.", ref: "az-Zoukhrouf 43:2-3" }
    ]
  },
  {
    n: 21, ar: "ظُرُوفُ الزَّمَانِ وَالْمَكَانِ", fr: "Les compléments de temps et de lieu",
    short: "أَمَامَ · بَعْدَ",
    def: "Le ظَرْف est un nom qui indique le moment ou le lieu d'une action ou d'une situation. La plupart sont annexés à un autre nom qui précise ce moment ou ce lieu ; d'autres ne le sont pas (هُنَا، الْآنَ).",
    ex: [
      { ar: "السَّيَّارَةُ أَمَامَ الْبَيْتِ", fr: "La voiture est devant la maison (lieu)" },
      { ar: "الدَّرْسُ بَعْدَ الصَّلَاةِ", fr: "Le cours est après la prière (temps)" }
    ],
    vs: [
      { ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تَرْفَعُوا أَصْوَاتَكُمْ فَوْقَ صَوْتِ النَّبِيِّ", fr: "Ô vous qui avez cru ! N'élevez pas vos voix au-dessus de la voix du Prophète.", ref: "al-Houjourât 49:2" },
      { ar: "وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ الشَّمْسِ وَقَبْلَ غُرُوبِهَا", fr: "Célèbre Sa louange avant le lever du soleil et avant son coucher.", ref: "Tâ-Hâ 20:130" }
    ]
  },
  {
    n: 22, ar: "الأَسْمَاءُ الْمَوْصُولَةُ", fr: "Les pronoms relatifs",
    short: "الَّذِي / الَّتِي",
    def: "Le pronom relatif relie un nom à une phrase (ou pseudo-phrase) qui le qualifie et permet de l'identifier. Il s'accorde en genre avec ce nom et se place après lui.",
    ex: [
      { ar: "الطَّالِبُ الَّذِي أَمَامَ الْمَكْتَبَةِ مِنَ الْيَمَنِ", fr: "L'étudiant qui est devant la librairie est du Yémen" },
      { ar: "الطَّالِبَةُ الَّتِي عَمُّهَا طَبِيبٌ مُجْتَهِدَةٌ", fr: "L'étudiante dont l'oncle est médecin est studieuse" }
    ],
    vs: [
      { ar: "وَهُوَ الَّذِي فِي السَّمَاءِ إِلَٰهٌ وَفِي الْأَرْضِ إِلَٰهٌ", fr: "C'est Lui qui est Dieu dans le ciel et Dieu sur terre.", ref: "az-Zoukhrouf 43:84" },
      { ar: "إِذْ قَالَ لِأَبِيهِ وَقَوْمِهِ مَا هَٰذِهِ التَّمَاثِيلُ الَّتِي أَنتُمْ لَهَا عَاكِفُونَ", fr: "Quand il dit à son père et à son peuple : « Que sont ces statues auxquelles vous vous attachez ? »", ref: "al-Anbiyâ 21:52" }
    ]
  },
  {
    n: 23, ar: "الضَّمَائِرُ الْمُتَّصِلَةُ (١)", fr: "Les pronoms personnels suffixes — 1",
    short: "قَلَمِي · قَلَمُكَ · قَلَمُهُ",
    def: "Quand un pronom personnel remplace un nom au cas indirect, il change de forme et s'attache à la fin du mot qui le précède : ـي (moi), ـكَ (toi), ـهُ (lui)…",
    ex: [
      { ar: "قَلَمُ حَامِدٍ ← قَلَمُهُ", fr: "le crayon de Hamid → son crayon" },
      { ar: "هَذَا لِي · هَذَا لَكِ", fr: "C'est à moi · C'est à toi (fém.)" }
    ],
    vs: [
      { ar: "قَالُوا هَٰذَا مَا وَعَدَنَا اللَّهُ وَرَسُولُهُ", fr: "Ils dirent : « Voilà ce qu'Allah et Son messager nous avaient promis. »", ref: "al-Ahzâb 33:22" },
      { ar: "اسْكُنْ أَنتَ وَزَوْجُكَ الْجَنَّةَ", fr: "Ô Adam, habite le Paradis toi et ton épouse.", ref: "al-Baqara 2:35" }
    ]
  },
  {
    n: 24, ar: "عِنْدَ + ضَمِير", fr: "Exprimer la possession",
    short: "عِنْدِي · عِنْدَكَ",
    def: "Pour exprimer la possession, on utilise le nom عِنْدَ annexé à un pronom suffixe, suivi de l'objet possédé. Pour nier, on place la négation مَا devant عِنْدَ.",
    ex: [
      { ar: "عِنْدِي قَلَمٌ", fr: "J'ai un crayon" },
      { ar: "مَا عِنْدِي قَلَمٌ", fr: "Je n'ai pas de crayon" }
    ],
    vs: [
      { ar: "قُل لَّا أَقُولُ لَكُمْ عِندِي خَزَائِنُ اللَّهِ", fr: "Dis : « Je ne vous dis pas que je détiens les trésors d'Allah. »", ref: "al-Anʿâm 6:50" },
      { ar: "وَعِندَهُ عِلْمُ السَّاعَةِ", fr: "Il détient la science de l'Heure.", ref: "az-Zoukhrouf 43:85" }
    ],
    note: "Pour la famille, on utilise la préposition لِـ et non عِنْدَ : لَهُ أُخْتٌ كَبِيرَةٌ (il a une grande sœur)."
  },
  {
    n: 25, ar: "حُرُوفُ الْجَرِّ + ضَمِير", fr: "Prépositions + pronom personnel",
    short: "عَلَيْكَ · لَهَا",
    def: "Les prépositions subissent parfois des modifications lorsqu'elles précèdent un pronom personnel : عَلَى + كَ devient عَلَيْكَ, إِلَى + هَا devient إِلَيْهَا, لِـ + هُ devient لَهُ.",
    ex: [
      { ar: "السَّلَامُ عَلَيْكَ", fr: "Que la paix soit sur toi !" },
      { ar: "هَذِهِ الرِّسَالَةُ إِلَيْهَا", fr: "Cette lettre est pour elle" }
    ],
    vs: [
      { ar: "إِنِ امْرُؤٌ هَلَكَ لَيْسَ لَهُ وَلَدٌ وَلَهُ أُخْتٌ فَلَهَا نِصْفُ مَا تَرَكَ", fr: "Si quelqu'un meurt sans enfant et a une sœur, à celle-ci revient la moitié de ce qu'il laisse.", ref: "an-Nisâʾ 4:176" }
    ]
  },
  {
    n: 26, ar: "الْفِعْلُ الْمَاضِي (١)", fr: "Le verbe à l'accompli — 1",
    short: "ذَهَبَ · ذَهَبْتَ",
    def: "L'accompli (الْمَاضِي) décrit une action terminée au moment où l'on parle. On le construit en ajoutant à la racine du verbe un pronom personnel suffixe.",
    ex: [
      { ar: "ذَهَبَ", fr: "Il est parti" },
      { ar: "ذَهَبْتُ", fr: "Je suis parti(e)" }
    ],
    vs: [
      { ar: "قَالُوا مَن فَعَلَ هَٰذَا بِآلِهَتِنَا إِنَّهُ لَمِنَ الظَّالِمِينَ", fr: "Ils dirent : « Qui a fait cela à nos divinités ? Il est certes parmi les injustes. »", ref: "al-Anbiyâ 21:59" }
    ],
    note: "Le pronom personnel n'apparaît pas à la fin de هُوَ (3e pers. masc. sing.) ni de هُمْ (3e pers. masc. plur.)."
  },
  {
    n: 27, ar: "اِلْتِقَاءُ السَّاكِنَيْنِ", fr: "La succession de deux soukoun",
    short: "خَرَجَتِ الْمُدِيرَةُ",
    def: "En arabe, on ne peut pas prononcer successivement deux lettres sans voyelle. Quand ce cas se présente, la première lettre reçoit une voyelle (souvent une kasra) pour permettre la prononciation.",
    ex: [
      { ar: "خَرَجَتْ فَاطِمَةُ", fr: "Fatima est sortie (pas de modification)" },
      { ar: "خَرَجَتِ الْمُدِيرَةُ", fr: "La directrice est sortie (تْ + الـ → تِ)" }
    ],
    vs: [
      { ar: "وَإِذْ قَالَتِ الْمَلَائِكَةُ يَا مَرْيَمُ إِنَّ اللَّهَ اصْطَفَاكِ", fr: "(Rappelle-toi) quand les Anges dirent : « Ô Marie, certes Allah t'a élue. »", ref: "Âl ʿImrân 3:42" },
      { ar: "الْحَقُّ مِن رَّبِّكَ فَلَا تَكُونَنَّ مِنَ الْمُمْتَرِينَ", fr: "La vérité vient de ton Seigneur. Ne sois donc pas de ceux qui doutent.", ref: "al-Baqara 2:147" }
    ],
    note: "Les règles précises du choix de la voyelle sont détaillées dans le tome 2."
  },
  {
    n: 28, ar: "الْجَمْعُ السَّالِمُ", fr: "Le pluriel régulier",
    short: "مُسْلِمُونَ · مُسْلِمَاتٌ",
    def: "Le pluriel désigne plus de deux éléments. Il est régulier quand on l'obtient en ajoutant une terminaison sans modifier la forme du singulier : ـُونَ pour le masculin, ـَاتٌ pour le féminin (le ـة du singulier disparaît).",
    ex: [
      { ar: "مُسْلِمٌ ← مُسْلِمُونَ", fr: "un musulman → des musulmans" },
      { ar: "مُسْلِمَةٌ ← مُسْلِمَاتٌ", fr: "une musulmane → des musulmanes" }
    ],
    vs: [
      { ar: "وَمَن يُسْلِمْ وَجْهَهُ إِلَى اللَّهِ وَهُوَ مُحْسِنٌ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَىٰ", fr: "Quiconque soumet son être à Allah, tout en étant bienfaisant, s'accroche à l'anse la plus ferme.", ref: "Luqmân 31:22" },
      { ar: "إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ", fr: "Allah est avec ceux qui ont craint avec piété et ceux qui sont bienfaisants.", ref: "an-Nahl 16:128" }
    ],
    note: "Au cas indirect, ـُونَ devient ـِينَ."
  },
  {
    n: 29, ar: "أَسْمَاءُ الإِشَارَةِ لِلْجَمْعِ", fr: "Les pronoms démonstratifs pluriels",
    short: "هَؤُلَاءِ · أُولَئِكَ",
    def: "Au pluriel, on utilise les mêmes démonstratifs pour le masculin et le féminin : هَؤُلَاءِ (proche) et أُولَئِكَ (éloigné), à condition que le nom désigné soit doué de raison.",
    ex: [
      { ar: "هَؤُلَاءِ مُدَرِّسُونَ", fr: "Ce sont des enseignants (ici)" },
      { ar: "أُولَئِكَ طُلَّابٌ", fr: "Ce sont des étudiants (là-bas)" }
    ],
    vs: [
      { ar: "وَيَقُولُونَ هَٰؤُلَاءِ شُفَعَاؤُنَا عِندَ اللَّهِ", fr: "Et ils disent : « Ceux-ci sont nos intercesseurs auprès d'Allah. »", ref: "Younous 10:18" },
      { ar: "أُولَٰئِكَ هُمُ الْفَائِزُونَ", fr: "Voilà ceux qui récoltent le succès.", ref: "an-Nour 24:52" }
    ]
  },
  {
    n: 30, ar: "جَمْعُ التَّكْسِيرِ", fr: "Le pluriel irrégulier (brisé)",
    short: "كِتَابٌ ← كُتُبٌ",
    def: "Le pluriel est irrégulier quand il est construit en modifiant la forme du singulier : par un changement de voyelles (أَسَد ← أُسُد), par la suppression d'une lettre (كِتَاب ← كُتُب), ou par l'ajout d'une ou plusieurs lettres (ضَيْف ← ضُيُوف).",
    ex: [
      { ar: "أَسَدٌ ← أُسُدٌ", fr: "un lion → des lions (changement de voyelles)" },
      { ar: "كِتَابٌ ← كُتُبٌ", fr: "un livre → des livres (suppression d'une lettre)" }
    ],
    vs: [
      { ar: "وَجَاءَ مِنْ أَقْصَى الْمَدِينَةِ رَجُلٌ يَسْعَىٰ", fr: "Et du bout de la ville, un homme vint en toute hâte.", ref: "Yâ-Sîn 36:20" },
      { ar: "مِّنَ الْمُؤْمِنِينَ رِجَالٌ صَدَقُوا مَا عَاهَدُوا اللَّهَ عَلَيْهِ", fr: "Parmi les croyants, des hommes ont été sincères dans leur engagement envers Allah.", ref: "al-Ahzâb 33:23" }
    ]
  },
  {
    n: 31, ar: "الضَّمَائِرُ الْمُنْفَصِلَةُ (٢)", fr: "Les pronoms personnels isolés — 2",
    short: "هُمْ · هُنَّ · نَحْنُ",
    def: "Au pluriel, les pronoms personnels isolés sont : هُمْ (ils), هُنَّ (elles), أَنْتُمْ (vous, masc.), أَنْتُنَّ (vous, fém.), نَحْنُ (nous).",
    ex: [
      { ar: "هُمْ طُلَّابٌ", fr: "Ils sont étudiants" },
      { ar: "نَحْنُ طَالِبَاتٌ", fr: "Nous sommes étudiantes" }
    ],
    vs: [
      { ar: "يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ", fr: "Ô hommes, vous êtes les indigents ayant besoin d'Allah.", ref: "Fâtir 35:15" },
      { ar: "قَالَ الْحَوَارِيُّونَ نَحْنُ أَنصَارُ اللَّهِ", fr: "Les apôtres dirent : « Nous sommes les alliés d'Allah. »", ref: "Âl ʿImrân 3:52" }
    ]
  },
  {
    n: 32, ar: "الْفِعْلُ الْمَاضِي (٢)", fr: "Le verbe à l'accompli — 2",
    short: "ذَهَبُوا · ذَهَبْنَ",
    def: "Au pluriel, l'accompli se construit toujours en ajoutant à la racine un pronom personnel suffixe : ـُوا (ils), ـْنَ (elles), ـْتُمْ (vous masc.), ـْتُنَّ (vous fém.), ـْنَا (nous).",
    ex: [
      { ar: "ذَهَبُوا", fr: "Ils sont partis" },
      { ar: "ذَهَبْنَ", fr: "Elles sont parties" }
    ],
    vs: [
      { ar: "قَالَ هَلْ عَلِمْتُم مَّا فَعَلْتُم بِيُوسُفَ وَأَخِيهِ", fr: "Il dit : « Savez-vous ce que vous avez fait de Joseph et de son frère ? »", ref: "Yousouf 12:89" }
    ]
  },
  {
    n: 33, ar: "الضَّمَائِرُ الْمُتَّصِلَةُ (٢)", fr: "Les pronoms personnels suffixes — 2",
    short: "ـهُمْ · ـكُمْ · ـنَا",
    def: "Au pluriel, les pronoms suffixes sont : ـهُمْ (leur, masc.), ـهُنَّ (leur, fém.), ـكُمْ (votre, masc.), ـكُنَّ (votre, fém.), ـنَا (notre).",
    ex: [
      { ar: "أَقْلَامُهُمْ", fr: "leurs crayons (masc.)" },
      { ar: "الدَّفَاتِرُ لَنَا", fr: "Les cahiers sont à nous" }
    ],
    vs: [
      { ar: "يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ", fr: "De ramener sur elles leurs grands voiles.", ref: "al-Ahzâb 33:59" },
      { ar: "لَكُمْ دِينُكُمْ وَلِيَ دِينِ", fr: "À vous votre religion, et à moi ma religion.", ref: "al-Kâfiroun 109:6" }
    ]
  },
  {
    n: 34, ar: "أَسْمَاءُ الإِشَارَةِ لِغَيْرِ الْعَاقِلِ", fr: "Démonstratifs et pluriels non doués de raison",
    short: "هَذِهِ كُتُبٌ",
    def: "Quand le nom désigné est au pluriel mais non doué de raison (objets, animaux), on emploie les démonstratifs féminins singuliers : هَذِهِ (proche) et تِلْكَ (éloigné).",
    ex: [
      { ar: "هَذِهِ كُتُبٌ", fr: "Ce sont des livres (ici)" },
      { ar: "تِلْكَ بُيُوتٌ", fr: "Ce sont des maisons (là-bas)" }
    ],
    vs: [
      { ar: "تِلْكَ آيَاتُ اللَّهِ نَتْلُوهَا عَلَيْكَ بِالْحَقِّ", fr: "Voilà les versets d'Allah, que Nous te récitons avec la vérité.", ref: "al-Baqara 2:252" },
      { ar: "مَا هَٰذِهِ التَّمَاثِيلُ الَّتِي أَنتُمْ لَهَا عَاكِفُونَ", fr: "Que sont ces statues auxquelles vous vous attachez ?", ref: "al-Anbiyâ 21:52" }
    ]
  },
  {
    n: 35, ar: "الْجُمْلَةُ الإِسْمِيَّةُ (٣)", fr: "La phrase nominale — 3",
    short: "accord en nombre",
    def: "Le خَبَر s'accorde avec le مُبْتَدَأ en nombre. Si le sujet est le pluriel d'un non-doué de raison, l'information s'accorde généralement au féminin singulier.",
    ex: [
      { ar: "الْمُدَرِّسُ جَدِيدٌ · الْمُدَرِّسُونَ جُدُدٌ", fr: "Le professeur est nouveau · Les professeurs sont nouveaux" },
      { ar: "الْكِتَابُ جَدِيدٌ · الْكُتُبُ جَدِيدَةٌ", fr: "Le livre est neuf · Les livres sont neufs" }
    ],
    vs: [
      { ar: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ", fr: "Les croyants ne sont que des frères.", ref: "al-Houjourât 49:10" },
      { ar: "فِي جَنَّةٍ عَالِيَةٍ قُطُوفُهَا دَانِيَةٌ", fr: "Dans un jardin haut placé, dont les fruits sont à portée de la main.", ref: "al-Hâqqa 69:22-23" }
    ]
  },
  {
    n: 36, ar: "النَّعْتُ وَالْمَنْعُوتُ (٣)", fr: "Le qualificatif et le qualifié — 3",
    short: "accord en nombre",
    def: "Le نَعْت s'accorde aussi avec le nom qualifié en nombre. Si le nom qualifié est le pluriel d'un non-doué de raison, le qualificatif est généralement au féminin singulier.",
    ex: [
      { ar: "هَؤُلَاءِ طُلَّابٌ جُدُدٌ", fr: "Ce sont de nouveaux étudiants" },
      { ar: "هَذِهِ كُتُبٌ جَدِيدَةٌ", fr: "Ce sont de nouveaux livres" }
    ],
    vs: [
      { ar: "وَلَوْلَا رِجَالٌ مُّؤْمِنُونَ وَنِسَاءٌ مُّؤْمِنَاتٌ", fr: "S'il n'y avait pas eu des hommes croyants et des femmes croyantes.", ref: "al-Fath 48:25" },
      { ar: "فِيهَا سُرُرٌ مَّرْفُوعَةٌ وَأَكْوَابٌ مَّوْضُوعَةٌ", fr: "Là il y aura des divans élevés et des coupes posées.", ref: "al-Ghâshiya 88:13-14" }
    ]
  },
  {
    n: 37, ar: "كَمْ", fr: "L'interrogatif de quantité",
    short: "كَمْ طَالِبًا؟",
    def: "Pour interroger sur la quantité, on emploie كَمْ suivi de l'objet à dénombrer. Ce nom est au singulier indéfini et au cas direct, marqué par la fatha ـَ.",
    ex: [
      { ar: "كَمْ طَالِبًا؟", fr: "Combien d'étudiants ?" },
      { ar: "كَمْ دَفْتَرًا؟", fr: "Combien de cahiers ?" }
    ],
    vs: [
      { ar: "كَمْ لَبِثْتَ", fr: "Combien de temps as-tu demeuré ainsi ?", ref: "al-Baqara 2:259" }
    ],
    note: "كَمْ est un pronom invariable. Le nom qui le suit est au singulier indéfini."
  },
  {
    n: 38, ar: "الْمُثَنَّى", fr: "Le duel",
    short: "ـَانِ / ـَيْنِ",
    def: "Le duel désigne exactement deux éléments. On l'obtient en ajoutant la terminaison ـَانِ au singulier ; au cas indirect, elle devient ـَيْنِ. Les démonstratifs du duel sont هَذَانِ / هَاتَانِ et هُمَا.",
    ex: [
      { ar: "هَذَانِ قَلَمَانِ", fr: "Ce sont deux crayons" },
      { ar: "هُمَا لِزَيْدٍ", fr: "Ils (les deux) sont à Zayd" }
    ],
    vs: [
      { ar: "وَإِن طَائِفَتَانِ مِنَ الْمُؤْمِنِينَ اقْتَتَلُوا فَأَصْلِحُوا بَيْنَهُمَا", fr: "Si deux groupes de croyants se combattent, faites la conciliation entre eux.", ref: "al-Houjourât 49:9" },
      { ar: "إِذْ هُمَا فِي الْغَارِ إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", fr: "Quand ils étaient dans la grotte et qu'il disait à son compagnon : « Ne t'afflige pas, Allah est avec nous. »", ref: "at-Tawba 9:40" }
    ]
  },
  {
    n: 39, ar: "الْأَعْدَادُ (١)", fr: "Les nombres — 1",
    short: "١ · ٢ · ثَلَاثَة",
    def: "Pour compter une ou deux unités, on emploie le singulier puis le duel, sans nombre. À partir de trois, on fait suivre le nombre de l'objet dénombré (الْمَعْدُود), qui est alors au pluriel indéfini et au cas indirect car annexé.",
    ex: [
      { ar: "حَامِدٌ طَالِبٌ · زَيْدٌ وَعَلِيٌّ طَالِبَانِ", fr: "Hamid est un étudiant · Zayd et Ali sont deux étudiants" },
      { ar: "هَؤُلَاءِ ثَلَاثَةُ طُلَّابٍ", fr: "Voici trois étudiants" }
    ],
    vs: [
      { ar: "فَإِن لَّمْ يَكُونَا رَجُلَيْنِ فَرَجُلٌ وَامْرَأَتَانِ", fr: "Et à défaut de deux hommes, un homme et deux femmes.", ref: "al-Baqara 2:282" },
      { ar: "فَمَن لَّمْ يَجِدْ فَصِيَامُ ثَلَاثَةِ أَيَّامٍ", fr: "Quiconque n'en trouve pas les moyens devra jeûner trois jours.", ref: "al-Mâʾida 5:89" }
    ]
  },
  {
    n: 40, ar: "الْأَعْدَادُ (٢)", fr: "Les nombres — 2",
    short: "genre opposé",
    def: "Entre trois et dix, le nombre prend le genre opposé du nom dénombré : un nombre en ـة (féminin en apparence) s'emploie avec un dénombré masculin, et inversement.",
    ex: [
      { ar: "ثَلَاثَةُ طُلَّابٍ", fr: "Trois étudiants (nombre en ـة + dénombré masc.)" },
      { ar: "أَرْبَعُ طَالِبَاتٍ", fr: "Quatre étudiantes (nombre sans ـة + dénombré fém.)" }
    ],
    vs: [
      { ar: "فَكَفَّارَتُهُ إِطْعَامُ عَشَرَةِ مَسَاكِينَ", fr: "L'expiation en sera de nourrir dix pauvres.", ref: "al-Mâʾida 5:89" },
      { ar: "فَأْتُوا بِعَشْرِ سُوَرٍ مِّثْلِهِ", fr: "Apportez donc dix sourates semblables à ceci.", ref: "Houd 11:13" }
    ],
    note: "Les nombres après dix sont étudiés dans le tome 2."
  },
  {
    n: 41, ar: "الْمَمْنُوعُ مِنَ الصَّرْفِ (٢)", fr: "L'interdit de tanwîn — 2",
    short: "أَحْمَرُ · مَسَاجِدُ",
    def: "Certaines catégories d'adjectifs et de pluriels refusent aussi le tanwîn : les adjectifs de forme أَفْعَل (couleurs et défauts : أَحْمَرُ، أَبْيَضُ، جَوْعَانُ) et les pluriels brisés de formes مَفَاعِل، مَفَاعِيل، أَفْعِلَاء، فُعَلَاء، فَعَالِل.",
    ex: [
      { ar: "أَحْمَرُ · أَبْيَضُ · أَسْوَدُ · أَزْرَقُ", fr: "rouge · blanc · noir · bleu (adjectifs de forme أَفْعَل)" },
      { ar: "عُلَمَاءُ · مَسَاجِدُ · مَفَاتِيحُ", fr: "savants · mosquées · clés (pluriels brisés)" }
    ],
    vs: [
      { ar: "لَخَلْقُ السَّمَاوَاتِ وَالْأَرْضِ أَكْبَرُ مِنْ خَلْقِ النَّاسِ", fr: "La création des cieux et de la terre est plus grande que la création des gens.", ref: "Ghâfir 40:57" },
      { ar: "إِنَّ اللَّهَ فَقِيرٌ وَنَحْنُ أَغْنِيَاءُ", fr: "« Allah est pauvre et nous sommes riches. »", ref: "Âl ʿImrân 3:181" }
    ]
  },
  {
    n: 42, ar: "الْمَمْنُوعُ مِنَ الصَّرْفِ (٣)", fr: "L'interdit de tanwîn — 3",
    short: "fatha au cas indirect",
    def: "Les noms interdits de tanwîn ont une déclinaison irrégulière : au cas indirect, leur terminaison est la fatha ـَ au lieu de la kasra ـِ. Ils reprennent une déclinaison régulière lorsqu'ils sont annexés ou précédés de l'article.",
    ex: [
      { ar: "مَرَرْتُ بِأَحْمَدَ", fr: "Je suis passé devant Ahmad (fatha au lieu de kasra)" },
      { ar: "بِقَلَمٍ أَزْرَقَ", fr: "avec un crayon bleu (qualificatif accordé)" }
    ],
    vs: [
      { ar: "وَقَالَتِ امْرَأَتُ فِرْعَوْنَ قُرَّتُ عَيْنٍ لِّي وَلَكَ", fr: "Et la femme de Pharaon dit : « (Cet enfant) réjouira mon œil et le tien ! »", ref: "al-Qasas 28:9" },
      { ar: "وَمَا كَانَ لَهُم مِّنْ أَوْلِيَاءَ يَنصُرُونَهُم مِّن دُونِ اللَّهِ", fr: "Ils n'auront pas de protecteur en dehors d'Allah pour les secourir.", ref: "ash-Shûrâ 42:46" }
    ],
    note: "À l'annexion ou avec l'article, la déclinaison redevient régulière : كِتَابُ زَيْدٍ، بِالْقَلَمِ الْأَزْرَقِ."
  }
];
