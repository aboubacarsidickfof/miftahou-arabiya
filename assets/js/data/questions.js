/* =========================================================
   Banque de questions de grammaire — 168 questions
   Chaque question est rattachée à une des 42 fiches (r: 1-42).
   k = type : concept | rule | irab | haraka | fill | tf
   l = 1 (découverte) · 2 (application) · 3 (maîtrise)
   ========================================================= */
window.NH_QUESTIONS = [
  /* ---------- 1. Pronoms démonstratifs ---------- */
  { i:"g1-1", r:1, k:"rule", l:1, q:"Dans « ذَلِكَ كِتَابٌ », pourquoi emploie-t-on ذَلِكَ et non هَذَا ?", o:["Parce que l'objet désigné est éloigné","Parce que le nom est féminin","Parce que le nom est défini","Parce que la phrase est interrogative"], a:0, e:"هَذَا désigne ce qui est proche ; ذَلِكَ désigne ce qui est éloigné." },
  { i:"g1-2", r:1, k:"fill", l:1, q:"Complète : « ___ بَيْتٌ » (cette maison-ci est proche).", o:["هَذَا","ذَلِكَ","هَذِهِ","تِلْكَ"], a:0, e:"بَيْتٌ est masculin singulier et proche : on emploie هَذَا." },
  { i:"g1-3", r:1, k:"irab", l:2, q:"Dans « هَذَا قَلَمٌ », quelle est la fonction de هَذَا ?", o:["مُبْتَدَأ (sujet)","خَبَر (information)","نَعْت (qualificatif)","مُضَاف إِلَيْه (annexant)"], a:0, e:"Le démonstratif occupe ici la place du مُبْتَدَأ ; قَلَمٌ est le خَبَر." },
  { i:"g1-4", r:1, k:"tf", l:1, q:"Vrai ou faux : le démonstratif s'accorde en genre avec le nom qu'il désigne.", o:["Vrai","Faux"], a:0, e:"هَذَا pour un nom masculin, هَذِهِ pour un nom féminin." },

  /* ---------- 2. مَنْ / مَا ---------- */
  { i:"g2-1", r:2, k:"fill", l:1, q:"Complète : « ___ هَذَا؟ — هَذَا طَالِبٌ ».", o:["مَنْ","مَا","أَيْنَ","كَمْ"], a:0, e:"On interroge sur une personne douée de raison avec مَنْ." },
  { i:"g2-2", r:2, k:"concept", l:1, q:"Pour interroger sur une chose non douée de raison, on emploie :", o:["مَا","مَنْ","مَتَى","هَلْ"], a:0, e:"مَنْ pour les personnes, مَا pour les choses, animaux et objets." },
  { i:"g2-3", r:2, k:"rule", l:2, q:"Dans « مَا هَذَا؟ », l'interrogation porte sur :", o:["la nature d'une chose","l'identité d'une personne","le lieu","le temps"], a:0, e:"مَا interroge sur la nature ou la chose ; مَنْ interroge sur la personne." },
  { i:"g2-4", r:2, k:"tf", l:1, q:"Vrai ou faux : on emploie مَا pour interroger sur un animal.", o:["Vrai","Faux"], a:0, e:"L'animal n'est pas doué de raison : on emploie مَا." },

  /* ---------- 3. Hamza d'interrogation ---------- */
  { i:"g3-1", r:3, k:"rule", l:1, q:"Quelle particule donne un sens interrogatif à « هَذَا بَيْتٌ » ?", o:["أَ","هَلْ seulement","مَنْ","يَا"], a:0, e:"La hamza أَ se place en tête de phrase : أَهَذَا بَيْتٌ ؟" },
  { i:"g3-2", r:3, k:"fill", l:1, q:"Complète : « ___ هَذَا سَرِيرٌ؟ »", o:["أَ","مَنْ","يَا","لَا"], a:0, e:"أَ est la hamza d'interrogation, distincte de مَنْ et de يَا." },
  { i:"g3-3", r:3, k:"concept", l:1, q:"La réponse affirmative à une question introduite par أَ commence par :", o:["نَعَمْ","لَا","بَلْ","مَا"], a:0, e:"نَعَمْ (oui) répond affirmativement ; لَا (non) négativement ; بَلْ rectifie." },
  { i:"g3-4", r:3, k:"tf", l:1, q:"Vrai ou faux : « لَا » est une réponse négative.", o:["Vrai","Faux"], a:0, e:"لَا = non, par opposition à نَعَمْ = oui." },

  /* ---------- 4. Article défini ---------- */
  { i:"g4-1", r:4, k:"rule", l:1, q:"En ajoutant الْـ à بَيْتٌ, on obtient :", o:["الْبَيْتُ","الْبَيْتٌ","بَيْتُ","بِالْبَيْتِ"], a:0, e:"Le nom défini perd le tanwîn : بَيْتٌ → الْبَيْتُ." },
  { i:"g4-2", r:4, k:"concept", l:1, q:"Un nom précédé de الْـ perd :", o:["le tanwîn","la damma","sa première lettre","son genre"], a:0, e:"الْـ rend le nom défini : il ne porte plus la voyelle double finale." },
  { i:"g4-3", r:4, k:"fill", l:2, q:"Complète : « أَنَا فِي ___ » (dans la maison).", o:["الْبَيْتِ","بَيْتٌ","الْبَيْتُ","بَيْتًا"], a:0, e:"Après فِي, le nom défini est au cas indirect : الْبَيْتِ." },
  { i:"g4-4", r:4, k:"tf", l:1, q:"Vrai ou faux : الْـ se place au début du nom.", o:["Vrai","Faux"], a:0, e:"C'est une particule préfixée au nom." },

  /* ---------- 5. Lettres lunaires / solaires ---------- */
  { i:"g5-1", r:5, k:"rule", l:2, q:"Dans الشَّمْسُ, le ل de l'article :", o:["n'est pas prononcé et la première lettre est doublée","est prononcé avec un soukoun","devient une kasra","disparaît à l'écrit"], a:0, e:"ش est une lettre solaire : assimilation du ل et redoublement de la lettre." },
  { i:"g5-2", r:5, k:"concept", l:2, q:"La lettre ق est une lettre :", o:["lunaire","solaire","de liaison","muette"], a:0, e:"الْقَمَرُ : on prononce le ل, donc ق est lunaire." },
  { i:"g5-3", r:5, k:"rule", l:2, q:"Dans lequel de ces mots le ل de l'article se prononce-t-il ?", o:["الْقَلَمُ","الشَّمْسُ","الدَّرْسُ","الرَّجُلُ"], a:0, e:"ق est lunaire ; ش، د، ر sont solaires." },
  { i:"g5-4", r:5, k:"tf", l:2, q:"Vrai ou faux : avec une lettre solaire, on ne prononce pas le ل de l'article.", o:["Vrai","Faux"], a:0, e:"C'est le principe de l'assimilation : الشَّمْسُ se prononce « ach-chams »." },

  /* ---------- 6. Phrase nominale 1 ---------- */
  { i:"g6-1", r:6, k:"concept", l:1, q:"La phrase nominale est celle qui commence par :", o:["un nom","un verbe","une préposition","une particule d'interrogation"], a:0, e:"Elle s'oppose à la phrase verbale, qui commence par un verbe." },
  { i:"g6-2", r:6, k:"irab", l:1, q:"Dans « الْقَلَمُ مَكْسُورٌ », quelle est la fonction de مَكْسُورٌ ?", o:["خَبَر","مُبْتَدَأ","نَعْت","بَدَل"], a:0, e:"مَكْسُورٌ apporte l'information sur le مُبْتَدَأ : c'est le خَبَر." },
  { i:"g6-3", r:6, k:"irab", l:1, q:"Dans « الْبَابُ مَفْتُوحٌ », quelle est la fonction de الْبَابُ ?", o:["مُبْتَدَأ","خَبَر","مُضَاف إِلَيْه","ظَرْف"], a:0, e:"الْبَابُ est ce dont on parle : le مُبْتَدَأ." },
  { i:"g6-4", r:6, k:"tf", l:2, q:"Vrai ou faux : dans la phrase nominale, le verbe « être » au présent est exprimé.", o:["Vrai","Faux"], a:1, e:"Faux : en arabe, الْبَيْتُ كَبِيرٌ se traduit « la maison est grande » sans verbe." },

  /* ---------- 7. Mubtada / khabar ---------- */
  { i:"g7-1", r:7, k:"haraka", l:2, q:"Quelle est la terminaison habituelle du مُبْتَدَأ au cas régulier ?", o:["ـُ (damma)","ـَ (fatha)","ـِ (kasra)","سكون"], a:0, e:"Le cas régulier (الرَّفْع) se marque habituellement par la damma." },
  { i:"g7-2", r:7, k:"rule", l:1, q:"Le خَبَر s'accorde avec le مُبْتَدَأ en :", o:["genre","nombre seulement","définition","case uniquement"], a:0, e:"الطَّالِبُ جَالِسٌ / الطَّالِبَةُ جَالِسَةٌ : accord en genre." },
  { i:"g7-3", r:7, k:"fill", l:1, q:"Complète : « الطَّالِبَةُ ___ ».", o:["جَالِسَةٌ","جَالِسٌ","جَالِسًا","جَالِسٍ"], a:0, e:"Le sujet est féminin : le خَبَر prend le ـة." },
  { i:"g7-4", r:7, k:"concept", l:2, q:"Le cas « régulier » de la déclinaison s'appelle :", o:["الرَّفْع","الْجَرّ","النَّصْب","الْجَزْم"], a:0, e:"الرَّفْع (marque ـُ), الْجَرّ (marque ـِ), النَّصْب (marque ـَ)." },

  /* ---------- 8. Prépositions 1 ---------- */
  { i:"g8-1", r:8, k:"haraka", l:2, q:"Dans « فِي الْبَيْتِ », pourquoi الْبَيْتِ porte-t-il une kasra ?", o:["À cause de la préposition فِي (cas indirect)","Parce qu'il est défini","Parce qu'il est féminin","Parce que c'est un duel"], a:0, e:"La préposition fait passer le nom au cas indirect (الْجَرّ), marqué par la kasra." },
  { i:"g8-2", r:8, k:"concept", l:1, q:"La marque habituelle du cas indirect est :", o:["ـِ (kasra)","ـُ (damma)","ـَ (fatha)","ـٌ (tanwîn)"], a:0, e:"الْجَرّ se marque habituellement par la kasra." },
  { i:"g8-3", r:8, k:"fill", l:1, q:"Complète : « الْكِتَابُ ___ الْمَكْتَبِ » (sur le bureau).", o:["عَلَى","فِي","مِنْ","إِلَى"], a:0, e:"عَلَى = sur ; فِي = dans ; مِنْ = de ; إِلَى = vers." },
  { i:"g8-4", r:8, k:"irab", l:2, q:"Dans « هَدِيَّةٌ مِنْ خَالِدٍ », quelle est la fonction de خَالِدٍ ?", o:["nom au cas indirect après une préposition","مُبْتَدَأ","خَبَر","نَعْت"], a:0, e:"مِنْ est une préposition : خَالِدٍ est au cas indirect (kasra)." },

  /* ---------- 9. Masculin / féminin ---------- */
  { i:"g9-1", r:9, k:"rule", l:2, q:"Lequel de ces noms est féminin sans en porter la marque ?", o:["شَمْسٌ","بَيْتٌ","قَلَمٌ","كِتَابٌ"], a:0, e:"Certains féminins n'ont aucun signe : شَمْسٌ، يَدٌ، دَارٌ. On les reconnaît à l'usage." },
  { i:"g9-2", r:9, k:"concept", l:1, q:"Quelle terminaison est typique du féminin ?", o:["ـة","ـُونَ","ـَانِ","ـًا"], a:0, e:"ـة (et aussi ـى، ـاء) marque souvent le féminin." },
  { i:"g9-3", r:9, k:"fill", l:1, q:"Complète : « ___ سَيَّارَةٌ ».", o:["هَذِهِ","هَذَا","ذَلِكَ","هَؤُلَاءِ"], a:0, e:"سَيَّارَةٌ est féminin singulier : هَذِهِ." },
  { i:"g9-4", r:9, k:"tf", l:1, q:"Vrai ou faux : le genre d'un nom arabe est toujours le même qu'en français.", o:["Vrai","Faux"], a:1, e:"Faux — d'où l'avertissement répété des fiches : il faut apprendre le genre avec le mot." },

  /* ---------- 10. Pronoms isolés 1 ---------- */
  { i:"g10-1", r:10, k:"fill", l:1, q:"Complète : « ___ طَالِبٌ » (il est étudiant).", o:["هُوَ","هِيَ","أَنَا","هُمْ"], a:0, e:"هُوَ = il ; هِيَ = elle ; أَنَا = je." },
  { i:"g10-2", r:10, k:"concept", l:2, q:"Un pronom personnel isolé qui occupe la fonction de مُبْتَدَأ s'appelle :", o:["ضَمِير مُنْفَصِل","ضَمِير مُتَّصِل","نَعْت","بَدَل"], a:0, e:"مُنْفَصِل = séparé (isolé) ; مُتَّصِل = attaché (suffixe)." },
  { i:"g10-3", r:10, k:"irab", l:2, q:"Dans « هُوَ طَالِبٌ », quelle est la fonction de هُوَ ?", o:["مُبْتَدَأ","خَبَر","نَعْت","فَاعِل"], a:0, e:"Le pronom isolé remplace le nom sujet : مُبْتَدَأ." },
  { i:"g10-4", r:10, k:"tf", l:1, q:"Vrai ou faux : les pronoms personnels isolés sont invariables.", o:["Vrai","Faux"], a:0, e:"Ils ne changent pas de terminaison selon la fonction." },

  /* ---------- 11. Interdit de tanwîn 1 ---------- */
  { i:"g11-1", r:11, k:"rule", l:2, q:"Lequel de ces noms refuse le tanwîn ?", o:["مَرْيَمُ","كِتَابٌ","بَيْتٌ","قَلَمٌ"], a:0, e:"مَرْيَمُ est un nom propre féminin : il ne prend pas de tanwîn." },
  { i:"g11-2", r:11, k:"concept", l:2, q:"Lequel est un nom propre d'origine non arabe, donc interdit de tanwîn ?", o:["إِبْرَاهِيمُ","مُحَمَّدٌ","عَلِيٌّ","حَامِدٌ"], a:0, e:"إِبْرَاهِيمُ est d'origine non arabe ; مُحَمَّدٌ et عَلِيٌّ acceptent le tanwîn." },
  { i:"g11-3", r:11, k:"rule", l:3, q:"أَحْمَدُ refuse le tanwîn parce que :", o:["sa forme est أَفْعَل","il est féminin","il est défini","il est au duel"], a:0, e:"La forme أَفْعَل (أَحْمَرُ، أَنْوَرُ، أَحْمَدُ) est interdite de tanwîn." },
  { i:"g11-4", r:11, k:"tf", l:2, q:"Vrai ou faux : زَيْنَبُ accepte le tanwîn.", o:["Vrai","Faux"], a:1, e:"Faux : زَيْنَبُ est un nom propre interdit de tanwîn." },

  /* ---------- 12. النداء ---------- */
  { i:"g12-1", r:12, k:"fill", l:1, q:"Complète : « ___ خَالِدُ ».", o:["يَا","أَ","مَنْ","هَلْ"], a:0, e:"يَا est la particule d'interpellation." },
  { i:"g12-2", r:12, k:"haraka", l:2, q:"Dans « يَا خَالِدُ », quelle est la terminaison du nom interpellé ?", o:["ـُ (damma) sans tanwîn","ـٌ (damma + tanwîn)","ـِ (kasra)","ـَ (fatha)"], a:0, e:"Le nom interpellé perd le tanwîn : يَا خَالِدُ." },
  { i:"g12-3", r:12, k:"concept", l:1, q:"يَا sert à :", o:["interpeller quelqu'un","interroger","nier","annexer"], a:0, e:"On l'emploie pour appeler ou attirer l'attention." },
  { i:"g12-4", r:12, k:"tf", l:2, q:"Vrai ou faux : le nom interpellé garde le tanwîn.", o:["Vrai","Faux"], a:1, e:"Faux : il le perd (يَا شَيْخُ, non يَا شَيْخٌ)." },

  /* ---------- 13. Idafa ---------- */
  { i:"g13-1", r:13, k:"irab", l:2, q:"Dans « كِتَابُ حَامِدٍ », quelle est la fonction de حَامِدٍ ?", o:["مُضَاف إِلَيْه","مُضَاف","نَعْت","بَدَل"], a:0, e:"حَامِدٍ est annexé au premier terme : مُضَاف إِلَيْه, au cas indirect." },
  { i:"g13-2", r:13, k:"rule", l:2, q:"Le مُضَاف (premier terme de l'annexion) :", o:["ne prend ni الْـ ni tanwîn","prend toujours الْـ","porte toujours le tanwîn","est toujours au cas indirect"], a:0, e:"Deux interdits : pas d'article, pas de tanwîn sur le مُضَاف." },
  { i:"g13-3", r:13, k:"fill", l:1, q:"Complète : « مِفْتَاحُ ___ » (la clé de la porte).", o:["الْبَابِ","بَابٌ","الْبَابُ","بَابًا"], a:0, e:"L'annexant est au cas indirect : الْبَابِ." },
  { i:"g13-4", r:13, k:"haraka", l:2, q:"Dans « كِتَابُ حَامِدٍ », la terminaison de حَامِدٍ est :", o:["ـِ (kasra)","ـُ (damma)","ـَ (fatha)","tanwîn"], a:0, e:"Le مُضَاف إِلَيْه est toujours au cas indirect (kasra), sauf exception." },

  /* ---------- 14. Déclinable / invariable ---------- */
  { i:"g14-1", r:14, k:"concept", l:2, q:"Un mot déclinable (مُعْرَب) est un mot dont :", o:["la terminaison change selon la fonction","la première lettre change","le sens change","le genre change"], a:0, e:"La déclinaison (إِعْرَاب) modifie la voyelle finale selon la fonction." },
  { i:"g14-2", r:14, k:"rule", l:1, q:"Les particules (حُرُوف) sont :", o:["invariables","déclinables","toujours au cas indirect","toujours définies"], a:0, e:"Toutes les particules sont مَبْنِيّ (invariables)." },
  { i:"g14-3", r:14, k:"rule", l:2, q:"Lequel de ces mots est invariable ?", o:["مَنْ","كِتَابٌ","بَيْتٌ","طَالِبٌ"], a:0, e:"مَنْ est un pronom interrogatif : invariable." },
  { i:"g14-4", r:14, k:"tf", l:3, q:"Vrai ou faux : tous les noms sont déclinables.", o:["Vrai","Faux"], a:1, e:"Faux : les pronoms, les démonstratifs et certains noms sont invariables." },

  /* ---------- 15. Hamza de liaison ---------- */
  { i:"g15-1", r:15, k:"concept", l:2, q:"En début de phrase, la hamza de liaison :", o:["est prononcée avec une voyelle","n'est jamais prononcée","devient un soukoun","se transforme en madda"], a:0, e:"On ne peut pas commencer par une lettre sans voyelle : on prononce اِ." },
  { i:"g15-2", r:15, k:"fill", l:1, q:"Complète : « ___ زَيْدٌ » (mon nom est Zayd).", o:["اِسْمِي","اِسْمٌ","سِمِي","اِسْمًا"], a:0, e:"اِسْمِي = mon nom, avec la hamza de liaison prononcée en début de phrase." },
  { i:"g15-3", r:15, k:"rule", l:2, q:"En milieu de phrase, la hamza de liaison :", o:["est liée à la voyelle du mot précédent","est toujours prononcée اِ","devient أَ","disparaît à l'écrit"], a:0, e:"On fait la liaison : هُوَ ابْنُ زَيْدٍ se prononce « huwa-bnu Zayd ».", },
  { i:"g15-4", r:15, k:"tf", l:2, q:"Vrai ou faux : اِبْنٌ commence par une hamza de liaison.", o:["Vrai","Faux"], a:0, e:"Vrai : le ا de اِبْنٌ ne porte pas de hamza (ء)." },

  /* ---------- 16. Badal ---------- */
  { i:"g16-1", r:16, k:"irab", l:2, q:"Dans « هَذَا الْكِتَابُ جَدِيدٌ », quelle est la fonction de الْكِتَابُ ?", o:["بَدَل","مُبْتَدَأ","خَبَر","نَعْت"], a:0, e:"Le nom défini qui suit le démonstratif en est le substitut : بَدَل." },
  { i:"g16-2", r:16, k:"concept", l:2, q:"Le بَدَل et le démonstratif qui le précède :", o:["désignent la même chose","désignent deux choses différentes","sont toujours séparés par un verbe","ne s'accordent jamais"], a:0, e:"L'un des deux peut être supprimé sans changer le sens." },
  { i:"g16-3", r:16, k:"fill", l:3, q:"Complète : « هَذَا ___ جَدِيدٌ » (ce livre est neuf).", o:["الْكِتَابُ","كِتَابٌ","كِتَابًا","الْكِتَابِ"], a:0, e:"Le substitut est défini (avec الْـ) et au cas régulier." },
  { i:"g16-4", r:16, k:"tf", l:2, q:"Vrai ou faux : on peut supprimer le démonstratif sans changer le sens de la phrase.", o:["Vrai","Faux"], a:0, e:"Vrai : هَذَا الْكِتَابُ جَدِيدٌ = الْكِتَابُ جَدِيدٌ." },

  /* ---------- 17. Prépositions 2 ---------- */
  { i:"g17-1", r:17, k:"concept", l:2, q:"Quelles prépositions sont formées d'une seule lettre ?", o:["بِـ et لِـ","مِنْ et إِلَى","فِي et عَلَى","عَنْ et مَعَ"], a:0, e:"On les nomme par leur lettre : الْبَاء et اللَّام." },
  { i:"g17-2", r:17, k:"fill", l:1, q:"Complète : « الْقَلَمُ ___ حَامِدٍ » (le crayon est à Hamid).", o:["لِـ","بِـ","مِنْ","عَلَى"], a:0, e:"لِـ exprime ici la possession." },
  { i:"g17-3", r:17, k:"rule", l:2, q:"Une préposition d'une seule lettre s'écrit :", o:["attachée au nom suivant","toujours isolée","après le nom","avec un tanwîn"], a:0, e:"Elle ne peut pas s'écrire seule : بِالْجَامِعَةِ, لِحَامِدٍ." },
  { i:"g17-4", r:17, k:"haraka", l:1, q:"Dans « بِالْجَامِعَةِ », la terminaison est :", o:["ـِ (kasra)","ـُ (damma)","ـَ (fatha)","tanwîn"], a:0, e:"Le nom après بِـ est au cas indirect." },

  /* ---------- 18. Nom en alif ---------- */
  { i:"g18-1", r:18, k:"concept", l:2, q:"Un nom terminé par alif :", o:["ne porte pas de voyelle sur l'alif","prend toujours une damma sur l'alif","devient invariable","perd son genre"], a:0, e:"L'alif n'accepte aucune voyelle." },
  { i:"g18-2", r:18, k:"rule", l:3, q:"La marque de déclinaison d'un nom terminé par alif est :", o:["sous-entendue","supprimée définitivement","remplacée par le tanwîn","toujours la fatha"], a:0, e:"Elle existe mais ne s'écrit pas : on parle de marque « sous-entendue »." },
  { i:"g18-3", r:18, k:"fill", l:1, q:"Complète : « هَذَا ___ » (un hôpital).", o:["مُسْتَشْفًى","مُسْتَشْفَى","مُسْتَشْفٌ","مُسْتَشْفِين"], a:0, e:"مُسْتَشْفًى se termine par alif maqsûra." },
  { i:"g18-4", r:18, k:"tf", l:3, q:"Vrai ou faux : un nom terminé par alif est indéclinable.", o:["Vrai","Faux"], a:1, e:"Faux : il reste déclinable, mais la marque est sous-entendue." },

  /* ---------- 19. Na't 1 ---------- */
  { i:"g19-1", r:19, k:"irab", l:1, q:"Dans « هَذَا طَالِبٌ جَدِيدٌ », quelle est la fonction de جَدِيدٌ ?", o:["نَعْت","خَبَر","مُبْتَدَأ","بَدَل"], a:0, e:"جَدِيدٌ qualifie طَالِبٌ : c'est le نَعْت." },
  { i:"g19-2", r:19, k:"rule", l:1, q:"Le نَعْت se place :", o:["après le nom qualifié","avant le nom qualifié","au début de la phrase","à la fin de la phrase"], a:0, e:"L'arabe place le qualificatif après le nom qualifié." },
  { i:"g19-3", r:19, k:"fill", l:1, q:"Complète : « هَذِهِ طَالِبَةٌ ___ ».", o:["جَدِيدَةٌ","جَدِيدٌ","جَدِيدًا","جَدِيدٍ"], a:0, e:"Accord en genre : طَالِبَةٌ (fém.) → جَدِيدَةٌ." },
  { i:"g19-4", r:19, k:"concept", l:2, q:"Le نَعْت s'accorde avec le nom qualifié en :", o:["genre (et en définition et en nombre)","genre seulement","temps","personne"], a:0, e:"L'accord porte sur le genre, la définition, la déclinaison et le nombre." },

  /* ---------- 20. Na't 2 ---------- */
  { i:"g20-1", r:20, k:"rule", l:2, q:"Dans « الدَّرْسُ الْجَدِيدُ », le نَعْت est défini parce que :", o:["le nom qualifié est défini","il est au féminin","il est au pluriel","il suit une préposition"], a:0, e:"L'accord en définition : défini avec défini, indéfini avec indéfini." },
  { i:"g20-2", r:20, k:"haraka", l:2, q:"Dans « لِلطَّالِبِ الْجَدِيدِ », la terminaison de الْجَدِيدِ est :", o:["ـِ (kasra)","ـُ (damma)","ـَ (fatha)","tanwîn"], a:0, e:"Le نَعْت suit la déclinaison du nom qualifié : cas indirect." },
  { i:"g20-3", r:20, k:"fill", l:1, q:"Complète : « هَذَا دَرْسٌ ___ ».", o:["جَدِيدٌ","جَدِيدَةٌ","الْجَدِيدُ","جَدِيدًا"], a:0, e:"Les deux termes sont indéfinis : دَرْسٌ جَدِيدٌ." },
  { i:"g20-4", r:20, k:"tf", l:3, q:"Vrai ou faux : le نَعْت peut être défini alors que le nom qualifié est indéfini.", o:["Vrai","Faux"], a:1, e:"Faux : l'accord en définition est obligatoire ici." },

  /* ---------- 21. Zarf ---------- */
  { i:"g21-1", r:21, k:"irab", l:2, q:"Dans « السَّيَّارَةُ أَمَامَ الْبَيْتِ », quelle est la fonction de أَمَامَ ?", o:["ظَرْف مَكَان","مُبْتَدَأ","خَبَر","نَعْت"], a:0, e:"أَمَامَ indique le lieu : complément de lieu (ظَرْف مَكَان)." },
  { i:"g21-2", r:21, k:"rule", l:2, q:"Dans « بَعْدَ الصَّلَاةِ », بَعْدَ est :", o:["ظَرْف زَمَان","ظَرْف مَكَان","مُبْتَدَأ","نَعْت"], a:0, e:"بَعْدَ indique le moment : complément de temps." },
  { i:"g21-3", r:21, k:"fill", l:1, q:"Complète : « الدَّرْسُ ___ الصَّلَاةِ » (après la prière).", o:["بَعْدَ","أَمَامَ","فَوْقَ","بَيْنَ"], a:0, e:"بَعْدَ = après (temps)." },
  { i:"g21-4", r:21, k:"concept", l:2, q:"La plupart des ظُرُوف sont :", o:["annexés à un autre nom","invariables","toujours définis","toujours au pluriel"], a:0, e:"Ils sont annexés (مُضَاف) au nom qui précise le temps ou le lieu." },

  /* ---------- 22. Relatifs ---------- */
  { i:"g22-1", r:22, k:"fill", l:1, q:"Complète : « الطَّالِبُ ___ أَمَامَ الْمَكْتَبَةِ ».", o:["الَّذِي","الَّتِي","الَّذِينَ","اللَّاتِي"], a:0, e:"الطَّالِبُ est masculin singulier : الَّذِي." },
  { i:"g22-2", r:22, k:"fill", l:1, q:"Complète : « الطَّالِبَةُ ___ عَمُّهَا طَبِيبٌ ».", o:["الَّتِي","الَّذِي","الَّذِينَ","اللَّذَانِ"], a:0, e:"الطَّالِبَةُ est féminin singulier : الَّتِي." },
  { i:"g22-3", r:22, k:"rule", l:2, q:"Le pronom relatif s'accorde avec le nom qu'il représente en :", o:["genre","cas seulement","définition","temps"], a:0, e:"الَّذِي / الَّتِي / الَّذِينَ / اللَّاتِي selon le genre et le nombre." },
  { i:"g22-4", r:22, k:"concept", l:2, q:"Le pronom relatif relie un nom à :", o:["une phrase qui le qualifie","un verbe à l'accompli","une préposition","un nombre"], a:0, e:"Cette phrase (ou pseudo-phrase) joue le rôle de qualificatif." },

  /* ---------- 23. Pronoms suffixes 1 ---------- */
  { i:"g23-1", r:23, k:"rule", l:1, q:"« قَلَمُ حَامِدٍ » devient, avec un pronom suffixe :", o:["قَلَمُهُ","قَلَمُكَ","قَلَمِي","قَلَمُهَا"], a:0, e:"ـهُ renvoie à Hamid (3e pers. masc. sing.)." },
  { i:"g23-2", r:23, k:"fill", l:1, q:"Complète : « هَذَا ___ » (c'est à moi).", o:["لِي","لَهُ","لَكَ","لَنَا"], a:0, e:"لِـ + ـِي donnent لِي (avec assimilation)." },
  { i:"g23-3", r:23, k:"concept", l:2, q:"Un pronom personnel suffixe s'attache :", o:["à la fin du mot précédent","au début du mot suivant","isolément","à la préposition seulement"], a:0, e:"C'est un مُتَّصِل : il ne s'écrit pas séparément." },
  { i:"g23-4", r:23, k:"tf", l:1, q:"Vrai ou faux : le suffixe ـهُ signifie « son, à lui ».", o:["Vrai","Faux"], a:0, e:"Vrai : قَلَمُهُ = son crayon." },

  /* ---------- 24. عِنْدَ ---------- */
  { i:"g24-1", r:24, k:"fill", l:1, q:"Complète : « ___ قَلَمٌ » (j'ai un crayon).", o:["عِنْدِي","عِنْدَ","عِنْدَكَ","عِنْدَهُ"], a:0, e:"عِنْدَ + ـِي = عِنْدِي : « auprès de moi » = j'ai." },
  { i:"g24-2", r:24, k:"rule", l:2, q:"Pour nier la possession, on :", o:["ajoute مَا devant عِنْدَ","ajoute لَا après عِنْدَ","supprime عِنْدَ","met le nom au duel"], a:0, e:"مَا عِنْدِي قَلَمٌ = je n'ai pas de crayon." },
  { i:"g24-3", r:24, k:"fill", l:2, q:"Complète : « مَا ___ قَلَمٌ » (je n'ai pas de crayon).", o:["عِنْدِي","لِي","مَعِي","بِي"], a:0, e:"La négation de la possession se fait avec مَا + عِنْدَ." },
  { i:"g24-4", r:24, k:"concept", l:2, q:"Pour exprimer la possession d'un membre de la famille, on emploie :", o:["لِـ","عِنْدَ","فِي","عَلَى"], a:0, e:"On dit لَهُ أُخْتٌ (il a une sœur), non عِنْدَهُ أُخْتٌ." },

  /* ---------- 25. Préposition + pronom ---------- */
  { i:"g25-1", r:25, k:"rule", l:3, q:"عَلَى + كَ donnent :", o:["عَلَيْكَ","عَلَكَ","عَلَيَّ","عَلَيْكِ"], a:0, e:"L'alif final devient يَـ devant le suffixe : عَلَيْكَ." },
  { i:"g25-2", r:25, k:"rule", l:3, q:"إِلَى + هَا donnent :", o:["إِلَيْهَا","إِلَهَا","إِلَيْهِي","إِلَيْهُمَا"], a:0, e:"Même transformation : إِلَى → إِلَيْـ + هَا." },
  { i:"g25-3", r:25, k:"fill", l:1, q:"Complète : « السَّلَامُ ___ » (que la paix soit sur toi).", o:["عَلَيْكَ","عَلَيْهِ","عَلَيَّ","عَلَيْكِ"], a:0, e:"Formule d'adresse à un homme : عَلَيْكَ." },
  { i:"g25-4", r:25, k:"tf", l:2, q:"Vrai ou faux : لِـ + هُ donnent لَهُ.", o:["Vrai","Faux"], a:0, e:"Vrai : la kasra du ل disparaît devant le suffixe." },

  /* ---------- 26. Accompli 1 ---------- */
  { i:"g26-1", r:26, k:"concept", l:1, q:"L'accompli (الْمَاضِي) exprime :", o:["une action terminée","une action future","un ordre","une interrogation"], a:0, e:"C'est le temps du passé / de l'action achevée." },
  { i:"g26-2", r:26, k:"fill", l:1, q:"Complète : « ___ » (je suis parti).", o:["ذَهَبْتُ","ذَهَبَ","ذَهَبْتَ","ذَهَبُوا"], a:0, e:"ـْتُ marque la 1re personne du singulier." },
  { i:"g26-3", r:26, k:"rule", l:2, q:"Le verbe à l'accompli se construit en ajoutant :", o:["un pronom personnel suffixe à la racine","un préfixe à la racine","l'article الْـ","le tanwîn"], a:0, e:"أَخَذَ → أَخَذْتُ, أَخَذْتَ, أَخَذُوا…" },
  { i:"g26-4", r:26, k:"tf", l:3, q:"Vrai ou faux : le pronom personnel apparaît à la fin de ذَهَبَ.", o:["Vrai","Faux"], a:1, e:"Faux : à la 3e pers. masc. sing., le pronom n'apparaît pas." },

  /* ---------- 27. Deux soukouns ---------- */
  { i:"g27-1", r:27, k:"rule", l:2, q:"Dans « خَرَجَتِ الْمُدِيرَةُ », le ت a pris une kasra parce que :", o:["deux lettres sans voyelle se suivent","le mot suivant est féminin","le verbe est au pluriel","la phrase est interrogative"], a:0, e:"On ne peut prononcer deux soukouns de suite : on vocalise le premier." },
  { i:"g27-2", r:27, k:"fill", l:1, q:"Complète : « خَرَجَتْ ___ » (Fatima est sortie).", o:["فَاطِمَةُ","الْمُدِيرَةُ","فَاطِمَةٍ","فَاطِمَةً"], a:0, e:"Pas de rencontre de deux soukouns : le ت reste avec soukoun." },
  { i:"g27-3", r:27, k:"concept", l:2, q:"L'arabe ne permet pas de prononcer :", o:["deux lettres sans voyelle de suite","deux voyelles longues","trois consonnes dans un mot","un mot sans article"], a:0, e:"C'est le principe de اِلْتِقَاءُ السَّاكِنَيْنِ." },
  { i:"g27-4", r:27, k:"tf", l:2, q:"Vrai ou faux : dans « خَرَجَتْ فَاطِمَةُ », il y a une modification de voyelle.", o:["Vrai","Faux"], a:1, e:"Faux : aucune rencontre de deux soukouns, donc aucune modification." },

  /* ---------- 28. Pluriel sain ---------- */
  { i:"g28-1", r:28, k:"rule", l:1, q:"Le pluriel régulier masculin s'obtient en ajoutant :", o:["ـُونَ","ـَاتٌ","ـَانِ","ـٍ"], a:0, e:"مُسْلِمٌ → مُسْلِمُونَ ; au cas indirect : ـِينَ." },
  { i:"g28-2", r:28, k:"rule", l:1, q:"Le pluriel régulier féminin s'obtient en ajoutant :", o:["ـَاتٌ","ـُونَ","ـَانِ","ـَيْنِ"], a:0, e:"مُسْلِمَةٌ → مُسْلِمَاتٌ (le ـة disparaît)." },
  { i:"g28-3", r:28, k:"fill", l:1, q:"Complète : « مُسْلِمٌ → ___ ».", o:["مُسْلِمُونَ","مُسْلِمَاتٌ","مُسْلِمَانِ","مُسْلِمِينَ"], a:0, e:"Pluriel régulier masculin au cas régulier : ـُونَ." },
  { i:"g28-4", r:28, k:"concept", l:2, q:"Le pluriel désigne :", o:["plus de deux éléments","exactement deux éléments","un seul élément","zéro élément"], a:0, e:"Deux éléments = duel (الْمُثَنَّى) ; trois et plus = pluriel." },

  /* ---------- 29. Démonstratifs pluriels ---------- */
  { i:"g29-1", r:29, k:"fill", l:1, q:"Complète : « ___ مُدَرِّسُونَ » (ce sont des enseignants, ici).", o:["هَؤُلَاءِ","أُولَئِكَ","هَذِهِ","هَذَا"], a:0, e:"هَؤُلَاءِ = ceux-ci (proche), pour des êtres doués de raison." },
  { i:"g29-2", r:29, k:"fill", l:1, q:"Complète : « ___ طُلَّابٌ » (ce sont des étudiants, là-bas).", o:["أُولَئِكَ","هَؤُلَاءِ","تِلْكَ","ذَلِكَ"], a:0, e:"أُولَئِكَ = ceux-là (éloigné)." },
  { i:"g29-3", r:29, k:"rule", l:2, q:"هَؤُلَاءِ s'emploie pour :", o:["les êtres doués de raison","les objets et animaux","le duel seulement","le féminin seulement"], a:0, e:"Pour les non-doués de raison au pluriel, on emploie هَذِهِ (fiche 34)." },
  { i:"g29-4", r:29, k:"tf", l:3, q:"Vrai ou faux : au pluriel, le démonstratif distingue le masculin et le féminin.", o:["Vrai","Faux"], a:1, e:"Faux : هَؤُلَاءِ et أُولَئِكَ servent aux deux genres." },

  /* ---------- 30. Pluriel brisé ---------- */
  { i:"g30-1", r:30, k:"rule", l:1, q:"« كِتَابٌ → كُتُبٌ » est un pluriel :", o:["brisé (irrégulier)","régulier masculin","régulier féminin","duel"], a:0, e:"La forme du singulier est modifiée : pluriel brisé." },
  { i:"g30-2", r:30, k:"concept", l:1, q:"Le pluriel brisé se forme :", o:["en modifiant la forme du singulier","en ajoutant ـُونَ","en ajoutant ـَاتٌ","en ajoutant ـَانِ"], a:0, e:"Par changement de voyelles, suppression ou ajout de lettres." },
  { i:"g30-3", r:30, k:"fill", l:2, q:"Complète : « أَسَدٌ → ___ ».", o:["أُسُدٌ","أَسَدُونَ","أَسَدَاتٌ","أَسَدَانِ"], a:0, e:"Pluriel brisé par changement de voyelles." },
  { i:"g30-4", r:30, k:"tf", l:2, q:"Vrai ou faux : le pluriel brisé ne concerne que les noms masculins.", o:["Vrai","Faux"], a:1, e:"Faux : il concerne aussi les noms féminins." },

  /* ---------- 31. Pronoms isolés 2 ---------- */
  { i:"g31-1", r:31, k:"fill", l:1, q:"Complète : « ___ طُلَّابٌ » (ils sont étudiants).", o:["هُمْ","هُنَّ","أَنْتُمْ","نَحْنُ"], a:0, e:"هُمْ = ils (masc. plur.)." },
  { i:"g31-2", r:31, k:"fill", l:1, q:"Complète : « ___ طَالِبَاتٌ » (nous sommes étudiantes).", o:["نَحْنُ","هُمْ","أَنْتُنَّ","هُنَّ"], a:0, e:"نَحْنُ sert au masculin comme au féminin." },
  { i:"g31-3", r:31, k:"concept", l:1, q:"Que signifie أَنْتُمْ ?", o:["vous (masc. plur.)","vous (fém. plur.)","ils","nous"], a:0, e:"أَنْتُمْ = vous (masc.) ; أَنْتُنَّ = vous (fém.)." },
  { i:"g31-4", r:31, k:"tf", l:1, q:"Vrai ou faux : هُنَّ signifie « elles ».", o:["Vrai","Faux"], a:0, e:"Vrai : هُنَّ = elles (3e pers. fém. plur.)." },

  /* ---------- 32. Accompli 2 ---------- */
  { i:"g32-1", r:32, k:"fill", l:1, q:"Complète : « ذَهَبَ → ___ » (ils sont partis).", o:["ذَهَبُوا","ذَهَبْنَ","ذَهَبْتُمْ","ذَهَبْنَا"], a:0, e:"ـُوا = 3e pers. masc. pluriel." },
  { i:"g32-2", r:32, k:"fill", l:1, q:"Complète : « ذَهَبَ → ___ » (elles sont parties).", o:["ذَهَبْنَ","ذَهَبُوا","ذَهَبْتُنَّ","ذَهَبْنَا"], a:0, e:"ـْنَ = 3e pers. fém. pluriel." },
  { i:"g32-3", r:32, k:"rule", l:2, q:"La terminaison ـُوا marque :", o:["la 3e personne masculin pluriel","la 3e personne féminin pluriel","la 1re personne pluriel","la 2e personne singulier"], a:0, e:"ذَهَبُوا = ils sont partis." },
  { i:"g32-4", r:32, k:"tf", l:2, q:"Vrai ou faux : ذَهَبْنَ signifie « ils sont partis ».", o:["Vrai","Faux"], a:1, e:"Faux : ذَهَبْنَ = elles sont parties ; « ils » = ذَهَبُوا." },

  /* ---------- 33. Pronoms suffixes 2 ---------- */
  { i:"g33-1", r:33, k:"fill", l:2, q:"Complète : « أَقْلَامُ ___ » (leurs crayons, masc.).", o:["هُمْ","هُنَّ","نَا","كُمْ"], a:0, e:"أَقْلَامُهُمْ = leurs crayons (à eux)." },
  { i:"g33-2", r:33, k:"fill", l:2, q:"Complète : « الدَّفَاتِرُ ___ » (les cahiers sont à nous).", o:["لَنَا","لَكُمْ","لَهُمْ","لَهُنَّ"], a:0, e:"لِـ + ـنَا = لَنَا." },
  { i:"g33-3", r:33, k:"concept", l:2, q:"Que signifie le suffixe ـكُمْ ?", o:["votre, à vous (masc. plur.)","notre","leur","mon"], a:0, e:"كِتَابُكُمْ = votre livre." },
  { i:"g33-4", r:33, k:"tf", l:1, q:"Vrai ou faux : ـنَا signifie « notre ».", o:["Vrai","Faux"], a:0, e:"Vrai : كِتَابُنَا = notre livre." },

  /* ---------- 34. Démonstratifs non doués de raison ---------- */
  { i:"g34-1", r:34, k:"fill", l:2, q:"Complète : « ___ كُتُبٌ » (ce sont des livres, ici).", o:["هَذِهِ","هَؤُلَاءِ","هَذَا","هَذَانِ"], a:0, e:"Pluriel non doué de raison : on emploie le féminin singulier هَذِهِ." },
  { i:"g34-2", r:34, k:"fill", l:2, q:"Complète : « ___ بُيُوتٌ » (ce sont des maisons, là-bas).", o:["تِلْكَ","أُولَئِكَ","ذَلِكَ","تِلْكَانِ"], a:0, e:"تِلْكَ = celle-là (féminin singulier) pour un pluriel d'objets." },
  { i:"g34-3", r:34, k:"rule", l:3, q:"Pour un pluriel non doué de raison, on emploie :", o:["le démonstratif féminin singulier","le démonstratif masculin pluriel","le duel","le démonstratif masculin singulier"], a:0, e:"هَذِهِ كُتُبٌ / تِلْكَ بُيُوتٌ." },
  { i:"g34-4", r:34, k:"tf", l:3, q:"Vrai ou faux : on dit هَؤُلَاءِ كُتُبٌ.", o:["Vrai","Faux"], a:1, e:"Faux : هَؤُلَاءِ est réservé aux êtres doués de raison." },

  /* ---------- 35. Phrase nominale 3 ---------- */
  { i:"g35-1", r:35, k:"rule", l:3, q:"Dans « الْكُتُبُ جَدِيدَةٌ », le خَبَر est au féminin singulier parce que :", o:["le sujet est un pluriel non doué de raison","le sujet est féminin singulier","le verbe est à l'accompli","le nom est défini"], a:0, e:"Règle de l'accord avec un pluriel d'objets." },
  { i:"g35-2", r:35, k:"fill", l:2, q:"Complète : « الْمُدَرِّسُونَ ___ » (les professeurs sont nouveaux).", o:["جُدُدٌ","جَدِيدٌ","جَدِيدَةٌ","جَدِيدَانِ"], a:0, e:"Pluriel d'êtres doués de raison : le خَبَر se met au pluriel." },
  { i:"g35-3", r:35, k:"concept", l:2, q:"Le خَبَر s'accorde avec le مُبْتَدَأ en :", o:["nombre","définition","temps","personne"], a:0, e:"Singulier, duel ou pluriel selon le sujet." },
  { i:"g35-4", r:35, k:"tf", l:2, q:"Vrai ou faux : « الْكِتَابُ جَدِيدَةٌ » est correct.", o:["Vrai","Faux"], a:1, e:"Faux : الْكِتَابُ est masculin singulier → جَدِيدٌ." },

  /* ---------- 36. Na't 3 ---------- */
  { i:"g36-1", r:36, k:"fill", l:2, q:"Complète : « هَذِهِ كُتُبٌ ___ » (de nouveaux livres).", o:["جَدِيدَةٌ","جَدِيدٌ","جُدُدٌ","جَدِيدَانِ"], a:0, e:"Nom qualifié = pluriel d'objets → qualificatif au féminin singulier." },
  { i:"g36-2", r:36, k:"rule", l:3, q:"Avec un pluriel non doué de raison, le نَعْت est :", o:["au féminin singulier","au masculin pluriel","au duel","au masculin singulier"], a:0, e:"هَذِهِ كُتُبٌ جَدِيدَةٌ." },
  { i:"g36-3", r:36, k:"fill", l:2, q:"Complète : « هَؤُلَاءِ طُلَّابٌ ___ » (de nouveaux étudiants).", o:["جُدُدٌ","جَدِيدَةٌ","جَدِيدٌ","جَدِيدُونَ"], a:0, e:"Êtres doués de raison au pluriel : le qualificatif suit le pluriel." },
  { i:"g36-4", r:36, k:"tf", l:2, q:"Vrai ou faux : le نَعْت s'accorde en nombre avec le nom qualifié.", o:["Vrai","Faux"], a:0, e:"Vrai, avec la nuance du pluriel non doué de raison." },

  /* ---------- 37. كَمْ ---------- */
  { i:"g37-1", r:37, k:"fill", l:1, q:"Complète : « ___ طَالِبًا؟ » (combien d'étudiants ?).", o:["كَمْ","مَنْ","مَا","أَيْنَ"], a:0, e:"كَمْ interroge sur la quantité." },
  { i:"g37-2", r:37, k:"haraka", l:3, q:"Dans « كَمْ طَالِبًا », la terminaison du nom est :", o:["ـَ (fatha)","ـِ (kasra)","ـُ (damma)","tanwîn"], a:0, e:"Après كَمْ, le nom est au cas direct, marqué par la fatha." },
  { i:"g37-3", r:37, k:"concept", l:2, q:"Après كَمْ, le nom compté est :", o:["singulier indéfini","pluriel défini","duel","pluriel indéfini"], a:0, e:"كَمْ دَفْتَرًا : singulier indéfini au cas direct." },
  { i:"g37-4", r:37, k:"tf", l:1, q:"Vrai ou faux : كَمْ est un pronom invariable.", o:["Vrai","Faux"], a:0, e:"Vrai : sa forme ne change pas." },

  /* ---------- 38. Duel ---------- */
  { i:"g38-1", r:38, k:"fill", l:1, q:"Complète : « ___ قَلَمَانِ » (ce sont deux crayons).", o:["هَذَانِ","هَذَا","هَذِهِ","هَؤُلَاءِ"], a:0, e:"Démonstratif du duel masculin : هَذَانِ." },
  { i:"g38-2", r:38, k:"rule", l:1, q:"Le duel se marque par la terminaison :", o:["ـَانِ","ـُونَ","ـَاتٌ","ـٍ"], a:0, e:"Au cas indirect, elle devient ـَيْنِ." },
  { i:"g38-3", r:38, k:"haraka", l:3, q:"Au cas indirect, la terminaison du duel devient :", o:["ـَيْنِ","ـَانِ","ـِينَ","ـَاتٍ"], a:0, e:"قَلَمَانِ → قَلَمَيْنِ." },
  { i:"g38-4", r:38, k:"concept", l:1, q:"Le duel désigne :", o:["deux éléments","trois éléments et plus","un seul élément","aucun élément"], a:0, e:"C'est le nombre intermédiaire entre singulier et pluriel." },

  /* ---------- 39. Nombres 1 ---------- */
  { i:"g39-1", r:39, k:"rule", l:2, q:"À partir de trois unités, l'objet dénombré est :", o:["au pluriel indéfini","au singulier indéfini","au duel","au pluriel défini"], a:0, e:"ثَلَاثَةُ طُلَّابٍ : nombre annexé + dénombré au pluriel indéfini." },
  { i:"g39-2", r:39, k:"fill", l:2, q:"Complète : « هَؤُلَاءِ ___ طُلَّابٍ » (voici trois étudiants).", o:["ثَلَاثَةُ","ثَلَاثُ","ثَالِثُ","ثَلَاثَةً"], a:0, e:"Le nombre est annexé au dénombré : pas de tanwîn." },
  { i:"g39-3", r:39, k:"concept", l:1, q:"Pour compter une seule unité, on emploie :", o:["le singulier","le duel","le pluriel","le nombre وَاحِدٌ obligatoirement"], a:0, e:"On dit طَالِبٌ, sans nombre." },
  { i:"g39-4", r:39, k:"tf", l:2, q:"Vrai ou faux : pour deux unités, on emploie le duel sans nombre.", o:["Vrai","Faux"], a:0, e:"Vrai : طَالِبَانِ = deux étudiants." },

  /* ---------- 40. Nombres 2 ---------- */
  { i:"g40-1", r:40, k:"rule", l:3, q:"Entre 3 et 10, le nombre prend :", o:["le genre opposé du nom dénombré","le même genre que le dénombré","toujours le féminin","toujours le masculin"], a:0, e:"ثَلَاثَةُ طُلَّابٍ (nombre en ـة / masculin) ; أَرْبَعُ طَالِبَاتٍ." },
  { i:"g40-2", r:40, k:"fill", l:3, q:"Complète : « ___ طَالِبَاتٍ » (quatre étudiantes).", o:["أَرْبَعُ","أَرْبَعَةُ","أَرْبَعًا","رَابِعُ"], a:0, e:"Dénombré féminin → nombre sans ـة." },
  { i:"g40-3", r:40, k:"fill", l:2, q:"Complète : « ___ طُلَّابٍ » (trois étudiants).", o:["ثَلَاثَةُ","ثَلَاثُ","ثَلَاثَةً","ثَالِثُ"], a:0, e:"Dénombré masculin → nombre avec ـة." },
  { i:"g40-4", r:40, k:"tf", l:3, q:"Vrai ou faux : « ثَلَاثَةُ طَالِبَاتٍ » est correct.", o:["Vrai","Faux"], a:1, e:"Faux : il faut ثَلَاثُ طَالِبَاتٍ (genre opposé)." },

  /* ---------- 41. Interdit de tanwîn 2 ---------- */
  { i:"g41-1", r:41, k:"rule", l:3, q:"أَحْمَرُ refuse le tanwîn parce que :", o:["c'est un adjectif de forme أَفْعَل","il est féminin","il est défini","il est au duel"], a:0, e:"Les adjectifs de forme أَفْعَل (couleurs, défauts) sont interdits de tanwîn." },
  { i:"g41-2", r:41, k:"rule", l:3, q:"مَسَاجِدُ refuse le tanwîn parce que :", o:["c'est un pluriel de forme مَفَاعِل","c'est un nom propre","il est féminin","il est terminé par alif"], a:0, e:"Certaines formes de pluriel brisé sont interdites de tanwîn." },
  { i:"g41-3", r:41, k:"concept", l:2, q:"أَبْيَضُ est :", o:["un adjectif interdit de tanwîn","un verbe à l'accompli","un nom duel","une préposition"], a:0, e:"Forme أَفْعَل : أَبْيَضُ، أَسْوَدُ، أَحْمَرُ…" },
  { i:"g41-4", r:41, k:"tf", l:3, q:"Vrai ou faux : tous les pluriels brisés refusent le tanwîn.", o:["Vrai","Faux"], a:1, e:"Faux : seules certaines formes (مَفَاعِل، مَفَاعِيل، أَفْعِلَاء، فُعَلَاء…) sont concernées." },

  /* ---------- 42. Interdit de tanwîn 3 ---------- */
  { i:"g42-1", r:42, k:"haraka", l:3, q:"Dans « مَرَرْتُ بِأَحْمَدَ », la terminaison de أَحْمَدَ est :", o:["ـَ (fatha)","ـِ (kasra)","ـُ (damma)","tanwîn"], a:0, e:"Un nom interdit de tanwîn prend la fatha au cas indirect." },
  { i:"g42-2", r:42, k:"rule", l:3, q:"Au cas indirect, un nom interdit de tanwîn prend :", o:["la fatha au lieu de la kasra","la kasra au lieu de la fatha","le tanwîn","le soukoun"], a:0, e:"C'est la déclinaison irrégulière de l'interdit de tanwîn." },
  { i:"g42-3", r:42, k:"fill", l:3, q:"Complète : « بِقَلَمٍ ___ » (avec un crayon bleu).", o:["أَزْرَقَ","أَزْرَقُ","أَزْرَقِ","أَزْرَقٌ"], a:0, e:"Le qualificatif suit la déclinaison du nom : fatha." },
  { i:"g42-4", r:42, k:"tf", l:3, q:"Vrai ou faux : avec l'article, un nom interdit de tanwîn reprend une déclinaison régulière.", o:["Vrai","Faux"], a:0, e:"Vrai : بِالْقَلَمِ الْأَزْرَقِ." }
];
