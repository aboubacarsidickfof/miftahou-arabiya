/* =========================================================
   Core — données dérivées, i18n, stockage, tirage, barème
   ========================================================= */
(function () {
  "use strict";

  const RULES = window.NH_RULES || [];
  const LEX = window.NH_LEX || [];
  const QS = window.NH_QUESTIONS || [];

  /* ---------- Les 8 stations de l'atelier ---------- */
  const STATIONS = [
    { id: "s1", fr: "Fondations", ar: "الأُسُس", glyph: "◈", desc: "Montrer, interroger, définir : les premiers outils.", rules: [1, 2, 3, 4, 5, 9, 15] },
    { id: "s2", fr: "La phrase nominale", ar: "الْجُمْلَةُ الاِسْمِيَّة", glyph: "❖", desc: "Sujet, information, substitut : la phrase de base.", rules: [6, 7, 14, 16, 35] },
    { id: "s3", fr: "Le cas indirect", ar: "الْجَرّ", glyph: "⚖", desc: "Prépositions, annexion et marques de la kasra.", rules: [8, 13, 17, 18, 21, 42] },
    { id: "s4", fr: "Décrire", ar: "النَّعْت", glyph: "✦", desc: "Qualifier un nom et accorder le qualificatif.", rules: [19, 20, 36] },
    { id: "s5", fr: "Les pronoms", ar: "الضَّمَائِر", glyph: "☾", desc: "Isolés, suffixes, possession.", rules: [10, 23, 24, 25, 31, 33] },
    { id: "s6", fr: "Nombre et genre", ar: "الْعَدَدُ وَالْجِنْس", glyph: "❧", desc: "Duel, pluriels, interdits de tanwîn.", rules: [11, 28, 29, 30, 34, 38, 41] },
    { id: "s7", fr: "Relier et conjuguer", ar: "الرَّبْطُ وَالْفِعْل", glyph: "⌘", desc: "Relatifs, interpellation, accompli, soukouns.", rules: [12, 22, 26, 27, 32] },
    { id: "s8", fr: "Compter", ar: "الْأَعْدَاد", glyph: "۩", desc: "كَمْ, nombres et objet dénombré.", rules: [37, 39, 40] }
  ];

  const LEVELS = [
    { id: 1, fr: "Découverte", ar: "تَمْهِيدِيّ" },
    { id: 2, fr: "Application", ar: "تَطْبِيقِيّ" },
    { id: 3, fr: "Maîtrise", ar: "إِتْقَان" }
  ];

  /* ---------- i18n ---------- */
  const T = {
    "nav.play": { fr: "Jouer", ar: "العب" },
    "nav.atelier": { fr: "Atelier", ar: "الورشة" },
    "nav.codex": { fr: "Codex", ar: "الشفرة" },
    "nav.lexique": { fr: "Lexique", ar: "المعجم" },
    "nav.leaderboard": { fr: "Classement", ar: "الترتيب" },
    "nav.about": { fr: "À propos", ar: "حول" },
    "nav.account": { fr: "Compte", ar: "الحساب" },
    "nav.home": { fr: "Accueil", ar: "الرئيسية" },
    "footer.note": { fr: "Contenu issu du Tome 1 et des 42 fiches de grammaire", ar: "محتوى مأخوذ من الجزء الأول والبطاقات الاثنتين والأربعين" },

    "home.eyebrow": { fr: "Tome 1 de Médine · Grammaire & vocabulaire", ar: "الجزء الأول من المدينة · نحو ومفردات" },
    "home.subtitle": { fr: "La Clé de l'arabe", ar: "مِفتاحُ العربية" },
    "home.desc": {
      fr: "42 règles de grammaire, 23 leçons de vocabulaire, un seul jeu. Chaque réponse ouvre une explication, un exemple vocalisé et, quand il existe, un verset qui illustre la règle.",
      ar: "٤٢ قاعدة نحوية و٢٣ درسًا من المفردات في لعبة واحدة. كل جواب يفتح شرحًا ومثالًا مشكولًا، وآية تُبيّن القاعدة متى وُجدت."
    },
    "home.start": { fr: "Commencer à jouer", ar: "ابدأ اللعب" },
    "home.atelier": { fr: "Suivre l'atelier", ar: "تابع الورشة" },
    "home.daily": { fr: "Défi du jour", ar: "تحدي اليوم" },
    "home.stats.rules": { fr: "Règles", ar: "قاعدة" },
    "home.stats.lessons": { fr: "Leçons", ar: "درسًا" },
    "home.stats.words": { fr: "Mots", ar: "كلمة" },
    "home.stats.questions": { fr: "Questions", ar: "سؤالًا" },
    "home.progress": { fr: "Ma progression", ar: "تقدّمي" },
    "home.progress.none": { fr: "Aucune question répondue. Commencez par l'atelier ou l'entraînement.", ar: "لم تُجب عن أي سؤال. ابدأ بالورشة أو التدريب." },
    "home.answered": { fr: "questions répondues", ar: "سؤالًا أجبت عنه" },
    "home.accuracy": { fr: "de réussite", ar: "نسبة الصحيح" },
    "home.daily.done": { fr: "Défi du jour terminé", ar: "أُنجز تحدّي اليوم" },
    "home.daily.new": { fr: "7 nouvelles questions vous attendent", ar: "٧ أسئلة جديدة تنتظرك" },

    "modes.title": { fr: "Choisissez votre mode", ar: "اختر نمط اللعب" },
    "modes.desc": { fr: "Six façons d'apprendre : guidée, libre, chronométrée, à deux, à plusieurs, ou au jour le jour.", ar: "ست طرق للتعلّم: موجّهة، حرّة، مؤقّتة، ثنائية، جماعية، أو يومية." },
    "mode.training": { fr: "Entraînement", ar: "التدريب" },
    "mode.training.d": { fr: "Sans pression, explication après chaque réponse.", ar: "بلا ضغط، شرح بعد كل جواب." },
    "mode.exam": { fr: "Examen", ar: "الامتحان" },
    "mode.exam.d": { fr: "20 ou 30 questions, chronomètre optionnel.", ar: "٢٠ أو ٣٠ سؤالًا، مؤقّت اختياري." },
    "mode.duel": { fr: "Duel", ar: "المبارزة" },
    "mode.duel.d": { fr: "Deux joueurs, questions alternées.", ar: "لاعبان، أسئلة متناوبة." },
    "mode.multi": { fr: "Multijoueur", ar: "متعدد اللاعبين" },
    "mode.multi.d": { fr: "2 à 6 joueurs sur le même écran.", ar: "من ٢ إلى ٦ لاعبين على الشاشة." },
    "mode.daily": { fr: "Défi du jour", ar: "التحدي اليومي" },
    "mode.daily.d": { fr: "7 questions tirées de la date du jour.", ar: "٧ أسئلة من تاريخ اليوم." },
    "mode.review": { fr: "Révision ciblée", ar: "مراجعة مُوجّهة" },
    "mode.review.d": { fr: "Une fiche ou une leçon, à la demande.", ar: "بطاقة أو درس، عند الطلب." },

    "setup.title": { fr: "Préparer la partie", ar: "إعداد الجولة" },
    "setup.source": { fr: "Contenu", ar: "المحتوى" },
    "setup.all": { fr: "Tout le programme", ar: "كل البرنامج" },
    "setup.gram": { fr: "Grammaire seulement", ar: "النحو فقط" },
    "setup.lex": { fr: "Vocabulaire seulement", ar: "المفردات فقط" },
    "setup.rule": { fr: "Règle", ar: "قاعدة" },
    "setup.rulesAll": { fr: "Les 42 règles", ar: "القواعد ٤٢" },
    "setup.lesson": { fr: "Leçon", ar: "درس" },
    "setup.lessonsAll": { fr: "Les 23 leçons", ar: "الدروس ٢٣" },
    "setup.level": { fr: "Niveau", ar: "المستوى" },
    "setup.levelsAll": { fr: "Tous les niveaux", ar: "كل المستويات" },
    "setup.length": { fr: "Nombre de questions", ar: "عدد الأسئلة" },
    "setup.players": { fr: "Joueurs", ar: "اللاعبون" },
    "setup.player": { fr: "Joueur", ar: "اللاعب" },
    "setup.timer": { fr: "Chronomètre", ar: "المؤقّت" },
    "setup.timer.on": { fr: "45 s par question", ar: "٤٥ ثانية" },
    "setup.timer.off": { fr: "Sans limite", ar: "بلا حد" },
    "setup.launch": { fr: "Lancer la partie", ar: "ابدأ الجولة" },
    "setup.available": { fr: "questions disponibles", ar: "سؤالًا متاحًا" },
    "setup.empty": { fr: "Aucune question dans cette sélection.", ar: "لا سؤال في هذا الاختيار." },
    "setup.name": { fr: "Votre nom", ar: "اسمك" },

    "quiz.question": { fr: "Question", ar: "السؤال" },
    "quiz.of": { fr: "sur", ar: "من" },
    "quiz.score": { fr: "Score", ar: "النقاط" },
    "quiz.correct": { fr: "Bonnes", ar: "صحيحة" },
    "quiz.wrong": { fr: "Erreurs", ar: "خاطئة" },
    "quiz.streak": { fr: "Série", ar: "المتتالية" },
    "quiz.bonus": { fr: "Série de 5 : bonus +20 !", ar: "خمس متتالية: مكافأة +٢٠!" },
    "quiz.good": { fr: "Bonne réponse", ar: "إجابة صحيحة" },
    "quiz.bad": { fr: "Réponse incorrecte", ar: "إجابة خاطئة" },
    "quiz.rule": { fr: "Règle", ar: "القاعدة" },
    "quiz.lesson": { fr: "Leçon", ar: "الدرس" },
    "quiz.next": { fr: "Question suivante", ar: "السؤال التالي" },
    "quiz.finish": { fr: "Voir le résultat", ar: "عرض النتيجة" },
    "quiz.quit": { fr: "Quitter", ar: "خروج" },
    "quiz.player": { fr: "Au tour de", ar: "دور" },

    "res.title": { fr: "Bilan de la partie", ar: "حصيلة الجولة" },
    "res.score": { fr: "points", ar: "نقطة" },
    "res.review": { fr: "Revue des questions", ar: "مراجعة الأسئلة" },
    "res.weak": { fr: "À retravailler", ar: "يحتاج مراجعة" },
    "res.replay": { fr: "Rejouer", ar: "أعد اللعب" },
    "res.home": { fr: "Accueil", ar: "الرئيسية" },
    "res.perfect": { fr: "Sans faute, mâ shâ Allâh !", ar: "بلا خطأ، ما شاء الله!" },
    "res.empty": { fr: "Aucune question répondue.", ar: "لم يُجب عن أي سؤال." },
    "res.retryWeak": { fr: "Réviser mes erreurs", ar: "راجع أخطائي" },

    "atelier.title": { fr: "L'atelier", ar: "الورشة" },
    "atelier.desc": { fr: "Huit stations, 42 règles. Chaque station se débloque avec 70 % de réussite.", ar: "ثماني محطات، ٤٢ قاعدة. تُفتح كل محطة بنسبة ٧٠٪." },
    "atelier.locked": { fr: "Terminez la station précédente pour débloquer.", ar: "أكمل المحطة السابقة لفتحها." },
    "atelier.open": { fr: "Ouvrir", ar: "افتح" },
    "atelier.play": { fr: "S'entraîner", ar: "تدرّب" },
    "atelier.rules": { fr: "règles", ar: "قاعدة" },
    "atelier.best": { fr: "Meilleur score", ar: "أفضل نتيجة" },
    "atelier.pass": { fr: "Station validée", ar: "محطة مُجازة" },
    "atelier.cleared": { fr: "validée", ar: "مُجازة" },

    "codex.title": { fr: "Le Codex des 42 règles", ar: "شفرة القواعد الـ٤٢" },
    "codex.desc": { fr: "Chaque fiche : la règle résumée, des exemples vocalisés et deux versets avec leur référence.", ar: "كل بطاقة: خلاصة القاعدة، أمثلة مشكولة، وآيتان مع المرجع." },
    "codex.search": { fr: "Chercher une règle…", ar: "ابحث عن قاعدة…" },
    "codex.all": { fr: "Toutes", ar: "الكل" },
    "codex.def": { fr: "La règle", ar: "القاعدة" },
    "codex.ex": { fr: "Exemples", ar: "أمثلة" },
    "codex.vs": { fr: "Dans le Coran", ar: "في القرآن" },
    "codex.note": { fr: "Remarque", ar: "ملاحظة" },
    "codex.train": { fr: "S'entraîner sur cette règle", ar: "تدرّب على هذه القاعدة" },
    "codex.close": { fr: "Fermer", ar: "إغلاق" },

    "lex.title": { fr: "Le Lexique", ar: "المعجم" },
    "lex.desc": { fr: "23 leçons, les mots du manuel avec leur pluriel et leur glose française.", ar: "٢٣ درسًا، كلمات الكتاب مع جمعها وترجمتها الفرنسية." },
    "lex.search": { fr: "Chercher un mot (arabe ou français)…", ar: "ابحث عن كلمة…" },
    "lex.flash": { fr: "Mode flashcards", ar: "بطاقات" },
    "lex.list": { fr: "Liste", ar: "قائمة" },
    "lex.words": { fr: "mots", ar: "كلمة" },
    "lex.plural": { fr: "Pluriel", ar: "الجمع" },
    "lex.quiz": { fr: "Tester cette leçon", ar: "اختبر هذا الدرس" },
    "lex.flip": { fr: "Retourner", ar: "اقلب" },
    "lex.next": { fr: "Suivant", ar: "التالي" },
    "lex.prev": { fr: "Précédent", ar: "السابق" },

    "board.title": { fr: "Classement local", ar: "الترتيب المحلي" },
    "board.desc": { fr: "Les scores sont enregistrés sur cet appareil uniquement.", ar: "تُحفظ النتائج على هذا الجهاز فقط." },
    "board.empty": { fr: "Aucun score enregistré pour l'instant.", ar: "لا نتيجة محفوظة بعد." },
    "board.reset": { fr: "Réinitialiser", ar: "تصفير" },
    "board.mode": { fr: "Mode", ar: "النمط" },
    "board.date": { fr: "Date", ar: "التاريخ" },

    "about.title": { fr: "À propos", ar: "حول" },
    "about.p1": { fr: "مفتاح العربية est un jeu éducatif indépendant, sans affiliation institutionnelle, consacré au Tome 1 de la méthode de Médine.", ar: "«مفتاح العربية» لعبة تعليمية مستقلة، غير مرتبطة بمؤسسة، مخصّصة للجزء الأول من منهج المدينة." },
    "about.p2": { fr: "Les 42 fiches de grammaire, leurs exemples et leurs versets proviennent du document « Les règles de grammaire de la méthode de Médine (Tome 1) » (arabereussite.com). Les versets sont cités avec leur sourate et leur numéro ; les traductions françaises sont des traductions de sens.", ar: "البطاقات الاثنتان والأربعون وأمثلتها وآياتها مأخوذة من وثيقة قواعد النحو لمنهج المدينة (الجزء الأول). تُذكر الآيات بسورها وأرقامها، والترجمة الفرنسية ترجمة معنى." },
    "about.p3": { fr: "Le lexique est la transcription des listes de vocabulaire du manuel, regroupées par leçon ; les gloses françaises sont des traductions pédagogiques et ne remplacent pas un dictionnaire.", ar: "المعجم هو نقل لقوائم مفردات الكتاب مجموعة حسب الدروس، والترجمة الفرنسية تعليمية لا تغني عن المعجم." },
    "about.p4": { fr: "Aucune citation n'est inventée : tout élément renvoie à une page du document source. Ce jeu ne remplace ni le cours d'un professeur ni l'étude du manuel.", ar: "لا اقتباس مُختلق: كل عنصر يعود إلى صفحة من المصدر. لا تغني اللعبة عن درس الأستاذ ولا عن دراسة الكتاب." },
    "about.stats": { fr: "Contenu", ar: "المحتوى" },
    "about.keys": { fr: "Clavier : 1–4 pour répondre, Entrée pour continuer, Échap pour fermer.", ar: "لوحة المفاتيح: ١-٤ للجواب، Enter للمتابعة، Esc للإغلاق." }
  };

  /* ---------- Utilitaires ---------- */
  const AR_RE = /[\u0600-\u06FF]/;
  function hasAr(s) { return AR_RE.test(String(s || "")); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, seed) {
    const r = rng(seed || 7), a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  /* ---------- Stockage ---------- */
  const KEY = "nh.v1";
  const DATA_KEYS = ["seen", "ok", "stations", "board", "daily", "lexSeen"];

  function blankData() {
    return { seen: {}, ok: {}, stations: {}, board: [], daily: {}, lexSeen: {} };
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  const DEFAULTS = {
    lang: "dual",
    sound: false,
    active: null,          // e-mail du profil connecté (profil local)
    profiles: {},          // { "email": { name, email, createdAt, data } }
    guest: blankData(),    // progression de l'invité
    seen: {}, ok: {}, stations: {}, board: [], daily: {}, lexSeen: {}
  };
  let ST = null;

  function load() {
    if (ST) return ST;
    ST = clone(DEFAULTS);
    let hasGuest = false;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const p = JSON.parse(raw);
        Object.keys(DEFAULTS).forEach(k => { if (p[k] != null) ST[k] = p[k]; });
        hasGuest = p.guest != null;
      }
    } catch (e) { /* stockage indisponible */ }

    /* Migration : la progression existante devient celle de l'invité */
    if (!hasGuest || !ST.guest || typeof ST.guest !== "object" || Array.isArray(ST.guest)) {
      ST.guest = pickData(ST);
    }
    if (!ST.profiles || typeof ST.profiles !== "object" || Array.isArray(ST.profiles)) ST.profiles = {};
    if (ST.active && !ST.profiles[ST.active]) ST.active = null;
    return ST;
  }
  function save() {
    mirror();
    try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { /* ignore */ }
    /* Si un compte cloud est connecté, planifie l'envoi de la progression */
    if (window.NH_CLOUD && typeof window.NH_CLOUD.onLocalSave === "function") {
      try { window.NH_CLOUD.onLocalSave(); } catch (e) { /* ignore */ }
    }
  }

  function pickData(src) {
    const d = blankData();
    DATA_KEYS.forEach(function (k) { if (src && src[k] != null) d[k] = clone(src[k]); });
    return d;
  }
  /* Recopie la progression active dans le profil connecté ou dans l'invité */
  function mirror() {
    if (!ST) return;
    const d = pickData(ST);
    if (ST.active && ST.profiles[ST.active]) ST.profiles[ST.active].data = d;
    else ST.guest = d;
  }
  function applyData(d) {
    const s = load();
    const base = blankData();
    DATA_KEYS.forEach(function (k) {
      s[k] = d && d[k] != null ? clone(d[k]) : base[k];
    });
  }
  function setLang(l) { load().lang = l; save(); }
  function getLang() { return load().lang || "dual"; }

  function markAnswer(qid, correct) {
    const s = load();
    s.seen[qid] = (s.seen[qid] || 0) + 1;
    if (correct) s.ok[qid] = 1; else delete s.ok[qid];
    save();
  }
  function progress() {
    const s = load();
    const ids = Object.keys(s.seen);
    const ok = ids.filter(k => s.ok[k]).length;
    return { answered: ids.length, ok: ok, pct: ids.length ? Math.round((ok / ids.length) * 100) : 0 };
  }

  /* ---------- Compte local ---------- */
  function normalizeEmail(v) { return String(v == null ? "" : v).trim().toLowerCase(); }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  function profile() {
    const s = load();
    if (!s.active) return null;
    return s.profiles[s.active] || null;
  }
  function profileList() {
    const s = load();
    return Object.keys(s.profiles).map(function (k) {
      const p = s.profiles[k];
      return { key: k, name: p.name, email: p.email, createdAt: p.createdAt };
    }).sort(function (a, b) { return String(a.createdAt) < String(b.createdAt) ? -1 : 1; });
  }

  function signIn(email, name) {
    const s = load();
    const key = normalizeEmail(email);
    if (!validEmail(key)) return { ok: false, error: "email" };

    mirror();
    let p = s.profiles[key];
    let created = false;
    if (!p) {
      p = {
        name: String(name == null ? "" : name).trim().slice(0, 40) || key.split("@")[0],
        email: String(email).trim(),
        createdAt: new Date().toISOString(),
        data: clone(s.guest)
      };
      s.profiles[key] = p;
      /* La progression invitée est rattachée au nouveau profil */
      s.guest = blankData();
      created = true;
    } else if (name && String(name).trim()) {
      p.name = String(name).trim().slice(0, 40);
    }
    s.active = key;
    applyData(p.data);
    save();
    return { ok: true, created: created, profile: p };
  }

  function signOut() {
    const s = load();
    mirror();
    s.active = null;
    applyData(s.guest);
    save();
    return true;
  }

  function resetProgress() {
    const s = load();
    const base = blankData();
    DATA_KEYS.forEach(function (k) { s[k] = clone(base[k]); });
    save();
  }

  function exportData() {
    const s = load();
    mirror();
    const p = profile();
    return {
      app: "miftah-al-arabiya",
      version: 1,
      exportedAt: new Date().toISOString(),
      profile: p ? { name: p.name, email: p.email, createdAt: p.createdAt } : null,
      data: pickData(s)
    };
  }

  function sanitizeData(src) {
    if (!src || typeof src !== "object" || Array.isArray(src)) return null;
    const d = blankData();
    if (src.seen && typeof src.seen === "object" && !Array.isArray(src.seen)) {
      Object.keys(src.seen).slice(0, 6000).forEach(function (k) {
        const v = Math.floor(+src.seen[k]);
        if (isFinite(v) && v > 0) d.seen[String(k).slice(0, 80)] = Math.min(v, 9999);
      });
    }
    if (src.ok && typeof src.ok === "object" && !Array.isArray(src.ok)) {
      Object.keys(src.ok).forEach(function (k) { if (src.ok[k] && d.seen[k]) d.ok[k] = 1; });
    }
    if (src.stations && typeof src.stations === "object" && !Array.isArray(src.stations)) {
      STATIONS.forEach(function (st) {
        const v = src.stations[st.id];
        if (!v || typeof v !== "object") return;
        const pct = Math.max(0, Math.min(100, Math.round(+v.pct)));
        if (!isFinite(pct)) return;
        d.stations[st.id] = {
          pct: pct,
          date: /^\d{4}-\d{2}-\d{2}$/.test(v.date) ? v.date : todayKey()
        };
      });
    }
    if (Array.isArray(src.board)) {
      src.board.slice(0, 40).forEach(function (e) {
        if (!e || typeof e !== "object") return;
        const total = Math.max(0, Math.floor(+e.total || 0));
        const correct = Math.max(0, Math.min(total, Math.floor(+e.correct || 0)));
        d.board.push({
          date: /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? e.date : todayKey(),
          mode: String(e.mode || "training").slice(0, 20),
          name: String(e.name || "").slice(0, 40),
          score: Math.max(0, Math.floor(+e.score || 0)),
          total: total,
          correct: correct,
          pct: Math.max(0, Math.min(100, Math.round(+e.pct || 0)))
        });
      });
    }
    const day = src.daily;
    if (day && typeof day === "object" && /^\d{4}-\d{2}-\d{2}$/.test(day.done)) {
      d.daily = {
        done: day.done,
        score: Math.max(0, Math.floor(+day.score || 0)),
        pct: Math.max(0, Math.min(100, Math.round(+day.pct || 0)))
      };
    }
    if (src.lexSeen && typeof src.lexSeen === "object" && !Array.isArray(src.lexSeen)) {
      Object.keys(src.lexSeen).forEach(function (k) { if (src.lexSeen[k]) d.lexSeen[String(k).slice(0, 80)] = 1; });
    }
    return d;
  }

  function mergeData(a, b) {
    a = a || blankData();
    b = b || blankData();
    const out = blankData();
    [a, b].forEach(function (d) {
      Object.keys(d.seen || {}).forEach(function (k) {
        out.seen[k] = Math.max(out.seen[k] || 0, d.seen[k] || 0);
      });
    });
    Object.keys(out.seen).forEach(function (k) {
      if ((a.ok && a.ok[k]) || (b.ok && b.ok[k])) out.ok[k] = 1;
    });
    STATIONS.forEach(function (st) {
      const x = a.stations && a.stations[st.id];
      const y = b.stations && b.stations[st.id];
      const pick = !x ? y : !y ? x : (y.pct > x.pct ? y : x);
      if (pick) out.stations[st.id] = { pct: pick.pct, date: pick.date || todayKey() };
    });
    const seenEntry = {};
    (a.board || []).concat(b.board || []).forEach(function (e) {
      const k = [e.mode, e.name, e.score, e.total, e.correct, e.pct, e.date].join("|");
      if (!seenEntry[k]) { seenEntry[k] = 1; out.board.push(e); }
    });
    out.board = out.board.slice(0, 40);
    const da = a.daily || {}, db = b.daily || {};
    if (da.done && db.done) {
      if (da.done > db.done) out.daily = da;
      else if (db.done > da.done) out.daily = db;
      else out.daily = { done: da.done, score: Math.max(da.score || 0, db.score || 0), pct: Math.max(da.pct || 0, db.pct || 0) };
    } else {
      out.daily = da.done ? da : db;
    }
    [a, b].forEach(function (d) {
      Object.keys(d.lexSeen || {}).forEach(function (k) { out.lexSeen[k] = 1; });
    });
    return out;
  }

  function inspectImport(payload) {
    const src = payload && payload.data ? payload.data : payload;
    const clean = sanitizeData(src);
    if (!clean) return { ok: false, error: "format" };
    const counts = {
      seen: Object.keys(clean.seen).length,
      ok: Object.keys(clean.ok).length,
      stations: Object.keys(clean.stations).length,
      board: clean.board.length,
      daily: !!clean.daily.done
    };
    if (!counts.seen && !counts.stations && !counts.board && !counts.daily) {
      return { ok: false, error: "empty" };
    }
    return { ok: true, counts: counts };
  }

  function importData(payload, mode) {
    const src = payload && payload.data ? payload.data : payload;
    const clean = sanitizeData(src);
    if (!clean) return { ok: false, error: "format" };
    const target = mode === "replace" ? clean : mergeData(pickData(load()), clean);
    applyData(target);
    save();
    return { ok: true, mode: mode === "replace" ? "replace" : "merge" };
  }

  function accountStats() {
    const s = load();
    const qs = allQuestions();
    const total = qs.length;
    const ids = Object.keys(s.seen);
    const answered = ids.length;
    const ok = ids.filter(function (k) { return s.ok[k]; }).length;

    const byKind = {
      grammar: { seen: 0, total: 0 },
      vocab: { seen: 0, total: 0 }
    };
    qs.forEach(function (q) {
      const kind = q.k === "vocab" ? "vocab" : "grammar";
      byKind[kind].total += 1;
      if (s.seen[q.i]) byKind[kind].seen += 1;
    });

    const stations = STATIONS.map(function (st) {
      const list = qs.filter(function (q) { return st.rules.indexOf(q.r) !== -1; });
      const seen = list.filter(function (q) { return s.seen[q.i]; }).length;
      const rec = s.stations[st.id];
      return {
        id: st.id, fr: st.fr, ar: st.ar, glyph: st.glyph,
        seen: seen, total: list.length,
        best: rec ? rec.pct : null,
        passed: !!(rec && rec.pct >= 70)
      };
    });

    const modes = {};
    s.board.forEach(function (e) {
      const m = e.mode || "training";
      if (!modes[m]) modes[m] = { count: 0, best: 0, sum: 0 };
      modes[m].count += 1;
      modes[m].best = Math.max(modes[m].best, e.score || 0);
      modes[m].sum += e.score || 0;
    });

    const points = s.board.reduce(function (a, e) { return a + (e.score || 0); }, 0);
    const bestScore = s.board.reduce(function (a, e) { return Math.max(a, e.score || 0); }, 0);

    return {
      answered: answered, ok: ok,
      pct: answered ? Math.round((ok / answered) * 100) : 0,
      coverage: total ? Math.round((answered / total) * 100) : 0,
      total: total,
      byKind: byKind,
      stations: stations,
      modes: modes,
      points: points,
      bestScore: bestScore,
      games: s.board.length,
      daily: s.daily || {},
      recent: s.board.slice(0, 6)
    };
  }


  /* ---------- Règles / leçons ---------- */
  function rule(n) {
    for (let i = 0; i < RULES.length; i++) if (RULES[i].n === n) return RULES[i];
    return null;
  }
  function lesson(n) {
    for (let i = 0; i < LEX.length; i++) if (LEX[i].n === n) return LEX[i];
    return null;
  }
  function stationOfRule(n) {
    for (let i = 0; i < STATIONS.length; i++) if (STATIONS[i].rules.indexOf(n) !== -1) return STATIONS[i];
    return STATIONS[0];
  }

  /* ---------- Questions ---------- */
  function vocabQuestions() {
    const out = [];
    LEX.forEach(function (les) {
      const pool = les.w;
      pool.forEach(function (w, idx) {
        const seedA = hashStr("a" + les.n + "-" + idx);
        const wrongFr = sampleOther(pool, idx, "fr", seedA).slice(0, 3);
        out.push({
          i: "v" + les.n + "-" + idx + "-a", lx: les.n, k: "vocab", l: 1,
          q: "Que signifie « " + w.ar + " » ?",
          o: shuffle([w.fr].concat(wrongFr), seedA),
          a: -1, ans: w.fr,
          e: "« " + w.ar + " » = " + w.fr + " (leçon " + les.n + " — " + les.fr + ")."
        });
        const seedB = hashStr("b" + les.n + "-" + idx);
        const wrongAr = sampleOther(pool, idx, "ar", seedB).slice(0, 3);
        out.push({
          i: "v" + les.n + "-" + idx + "-b", lx: les.n, k: "vocab", l: 1,
          q: "Comment dit-on « " + w.fr + " » ?",
          o: shuffle(wrongAr.concat([w.ar]), seedB),
          a: -1, ans: w.ar,
          e: "« " + w.ar + " » = " + w.fr + " (leçon " + les.n + " — " + les.fr + ")."
        });
        if (w.pl) {
          const withPl = pool.filter(function (x) { return x.pl && x.pl !== w.pl; });
          const seedC = hashStr("c" + les.n + "-" + idx);
          const wrongPl = shuffle(withPl, seedC).slice(0, 3).map(function (x) { return x.pl; });
          let opts = [w.pl].concat(wrongPl);
          if (opts.length === 4) {
            out.push({
              i: "v" + les.n + "-" + idx + "-c", lx: les.n, k: "vocab", l: 2,
              q: "Quel est le pluriel de « " + w.ar + " » ?",
              o: shuffle(opts, seedC), a: -1, ans: w.pl,
              e: "Le pluriel de " + w.ar + " est " + w.pl + "."
            });
          }
        }
      });
    });
    return out;
  }
  function sampleOther(pool, idx, field, seed) {
    const r = rng(seed);
    const others = pool.filter(function (x, j) { return j !== idx && x[field]; })
      .map(function (x) { return x[field]; });
    const uniq = [];
    others.forEach(function (v) { if (uniq.indexOf(v) === -1) uniq.push(v); });
    for (let i = uniq.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = uniq[i]; uniq[i] = uniq[j]; uniq[j] = t;
    }
    return uniq;
  }

  let VOCAB = null;
  function allQuestions() {
    if (!VOCAB) VOCAB = vocabQuestions();
    return QS.concat(VOCAB);
  }

  /* ---------- Sélection ---------- */
  function filterPool(opt) {
    opt = opt || {};
    const all = allQuestions().filter(function (q) {
      if (opt.source === "gram" && q.k === "vocab") return false;
      if (opt.source === "lex" && q.k !== "vocab") return false;
      if (opt.rule && q.r !== opt.rule) return false;
      if (opt.rules && opt.rules.length && (!q.r || opt.rules.indexOf(q.r) === -1)) return false;
      if (opt.lesson && q.lx !== opt.lesson) return false;
      if (opt.level && q.l !== opt.level) return false;
      return true;
    });
    return all;
  }
  // Mélange les propositions et recalcule l'index de la bonne réponse.
  function prepare(q, seed) {
    const correct = q.ans != null ? q.ans : q.o[q.a];
    const r = rng(seed || hashStr(q.i));
    const opts = q.o.slice();
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = opts[i]; opts[i] = opts[j]; opts[j] = t;
    }
    let ansIndex = opts.indexOf(correct);
    if (ansIndex === -1) ansIndex = 0;
    return { i: q.i, r: q.r, lx: q.lx, k: q.k, l: q.l, q: q.q, o: opts, a: ansIndex, e: q.e, ans: correct };
  }
  function buildQuiz(opt) {
    opt = opt || {};
    const pool = filterPool(opt);
    const count = Math.min(opt.count || 10, pool.length);
    const base = opt.seed || Date.now() % 100000;
    return shuffle(pool, base).slice(0, count).map(function (q, i) {
      return prepare(q, hashStr(String(base) + "#" + q.i + "#" + i));
    });
  }
  function available(opt) { return filterPool(opt).length; }

  /* ---------- Barème ---------- */
  function points(q) { return q && q.l === 3 ? 20 : 10; }

  /* ---------- Défi du jour ---------- */
  function dailyQuiz() {
    const key = todayKey();
    const seed = hashStr("daily-" + key);
    const pool = allQuestions();
    const picks = shuffle(pool, seed).slice(0, 7).map(function (q) {
      return prepare(q, hashStr(key + q.i));
    });
    return { key: key, items: picks };
  }
  function dailyDone() { return load().daily.done === todayKey(); }
  function markDaily(score, pct) {
    const s = load();
    const key = todayKey();
    if (s.daily.done === key) {
      s.daily.score = Math.max(s.daily.score || 0, score || 0);
      s.daily.pct = Math.max(s.daily.pct || 0, pct || 0);
    } else {
      s.daily.score = score || 0;
      s.daily.pct = pct || 0;
    }
    s.daily.done = key;
    save();
  }

  /* ---------- Atelier ---------- */
  function stationState(st) {
    const s = load();
    return s.stations[st.id] || null;
  }
  function stationPassed(st) { const r = stationState(st); return !!(r && r.pct >= 70); }
  function stationUnlocked(st) {
    const i = STATIONS.findIndex(function (x) { return x.id === st.id; });
    if (i <= 0) return true;
    return stationPassed(STATIONS[i - 1]);
  }
  function recordStation(st, pct) {
    const s = load();
    const prev = s.stations[st.id];
    if (!prev || pct > prev.pct) s.stations[st.id] = { pct: pct, date: todayKey() };
    else s.stations[st.id] = { pct: prev.pct, date: todayKey() };
    save();
  }

  /* ---------- Classement ---------- */
  function addScore(entry) {
    const s = load();
    s.board.unshift(Object.assign({ date: todayKey() }, entry));
    s.board = s.board.slice(0, 40);
    save();
  }
  function board() { return load().board || []; }
  function resetBoard() { const s = load(); s.board = []; save(); }

  /* ---------- i18n ---------- */
  function t(key) {
    const e = T[key];
    if (!e) return key;
    const l = getLang();
    if (l === "fr") return e.fr;
    if (l === "ar") return e.ar;
    return e.fr;
  }
  function tt(obj) {
    if (!obj) return "";
    const l = getLang();
    if (l === "ar") return obj.ar || obj.fr || "";
    return obj.fr || obj.ar || "";
  }

  function sound(freq, dur) {
    if (!load().sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = freq || 660;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (dur || 0.18));
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + (dur || 0.18) + 0.02);
      setTimeout(function () { ctx.close(); }, 600);
    } catch (e) { /* audio indisponible */ }
  }

  window.NH = {
    STATIONS: STATIONS, LEVELS: LEVELS, RULES: RULES, LEX: LEX, QS: QS, T: T,
    hasAr: hasAr, esc: esc, rng: rng, shuffle: shuffle, todayKey: todayKey, hashStr: hashStr,
    load: load, save: save, setLang: setLang, getLang: getLang,
    markAnswer: markAnswer, progress: progress,
    rule: rule, lesson: lesson, stationOfRule: stationOfRule,
    allQuestions: allQuestions, filterPool: filterPool, buildQuiz: buildQuiz, available: available, prepare: prepare,
    points: points, dailyQuiz: dailyQuiz, dailyDone: dailyDone, markDaily: markDaily,
    stationState: stationState, stationPassed: stationPassed, stationUnlocked: stationUnlocked, recordStation: recordStation,
    addScore: addScore, board: board, resetBoard: resetBoard,
    profile: profile, profileList: profileList, signIn: signIn, signOut: signOut, resetProgress: resetProgress,
    exportData: exportData, inspectImport: inspectImport, importData: importData, accountStats: accountStats,
    t: t, tt: tt, sound: sound
  };
})();
