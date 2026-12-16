/* =========================================================
   View — rendu HTML des écrans
   ========================================================= */
(function () {
  "use strict";

  const NH = window.NH;
  const esc = NH.esc;

  const MODE_INFO = {
    training: { fr: "Entraînement", ar: "التدريب", glyph: "◎", href: "#/setup/training" },
    exam: { fr: "Examen", ar: "الامتحان", glyph: "◷", href: "#/setup/exam" },
    duel: { fr: "Duel", ar: "المبارزة", glyph: "⚔", href: "#/setup/duel" },
    multi: { fr: "Multijoueur", ar: "متعدد اللاعبين", glyph: "❖", href: "#/setup/multi" },
    daily: { fr: "Défi du jour", ar: "تحدي اليوم", glyph: "☀", href: "#/setup/daily" },
    atelier: { fr: "L'atelier", ar: "الورشة", glyph: "✦", href: "#/atelier" },
    review: { fr: "Révision ciblée", ar: "مراجعة موجّهة", glyph: "✎", href: "#/codex" }
  };

  const SETUP = {
    training: { counts: [10, 15, 20], count: 10, source: true, level: true, timer: false, players: 0, name: true },
    exam: { counts: [20, 30], count: 20, source: true, level: true, timer: true, timerOn: true, players: 0, name: true },
    duel: { counts: [6, 10, 14], count: 10, source: true, level: true, timer: true, timerOn: false, players: 2, name: false },
    multi: { counts: [12, 18, 24], count: 12, source: true, level: true, timer: true, timerOn: false, players: 3, multi: true, name: false },
    daily: { fixed: 7, source: false, level: false, timer: false, players: 0, name: true }
  };

  function lang() { return NH.getLang(); }
  function t(fr, ar) { return lang() === "ar" ? ar : fr; }
  function bi(fr, ar) {
    return '<span class="bi"><span class="bi__fr">' + esc(fr) + '</span><span class="bi__ar" lang="ar" dir="rtl">' + esc(ar) + "</span></span>";
  }
  function biInline(fr, ar) {
    return '<span class="bi bi--inline"><span class="bi__fr">' + esc(fr) + '</span><span class="bi__ar" lang="ar" dir="rtl">' + esc(ar) + "</span></span>";
  }
  function nf(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); }
  function norm(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A")
      .replace(/\u0629/g, "\u0647")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }
  function shorts(s, n) {
    s = String(s || "");
    return s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;
  }
  function kindLabel(k) {
    const m = {
      concept: t("Concept", "مفهوم"),
      rule: t("Règle", "قاعدة"),
      irab: t("I'rab", "إعراب"),
      haraka: t("Harakât", "حركات"),
      fill: t("Compléter", "أكمل"),
      tf: t("Vrai / Faux", "صحيح / خطأ"),
      vocab: t("Vocabulaire", "مفردات")
    };
    return m[k] || t("Question", "سؤال");
  }
  function todayFr(key) {
    if (!key) return "";
    const p = key.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }

  /* ---------- Modals ---------- */
  function ruleModal(n) {
    const r = NH.rule(n);
    if (!r) return "";
    const st = NH.stationOfRule(n);
    const verses = (r.vs || []).map(function (v) {
      return '<li><p class="ar">' + esc(v.ar) + '</p><p class="fr" dir="ltr" lang="fr">' + esc(v.fr) + '</p><p class="ref" dir="ltr">' + esc(v.ref) + "</p></li>";
    }).join("");
    const exs = (r.ex || []).map(function (x) {
      return '<li><span class="ar">' + esc(x.ar) + '</span><span class="fr" dir="ltr" lang="fr">' + esc(x.fr) + "</span></li>";
    }).join("");
    return '<div class="rule-detail">' +
      '<div class="rule-detail__top"><span class="chip chip--gold">' + t("Règle", "القاعدة") + " " + r.n + '</span><span class="chip">' + esc(st.glyph) + " " + esc(t(st.fr, st.ar)) + "</span></div>" +
      '<h2 class="rule-detail__title" id="modalTitle" dir="ltr" lang="fr">' + esc(r.fr) + "</h2>" +
      '<p class="rule-detail__ar">' + esc(r.ar) + "</p>" +
      '<div class="rule-detail__block"><p class="rule-detail__label">' + t("La règle", "القاعدة") + '</p><p class="rule-detail__def" dir="ltr" lang="fr">' + esc(r.def) + "</p></div>" +
      (exs ? '<div class="rule-detail__block"><p class="rule-detail__label">' + t("Exemples", "أمثلة") + '</p><ul class="ex-list">' + exs + "</ul></div>" : "") +
      (verses ? '<div class="rule-detail__block"><p class="rule-detail__label">' + t("Dans le Coran", "في القرآن") + '</p><ul class="verse-list">' + verses + "</ul></div>" : "") +
      (r.note ? '<div class="rule-detail__block"><p class="rule-detail__label">' + t("Remarque", "ملاحظة") + '</p><p class="rule-detail__note" dir="ltr" lang="fr">' + esc(r.note) + "</p></div>" : "") +
      '<div class="rule-detail__actions"><button type="button" class="btn btn--gold" data-action="start-rule" data-rule="' + r.n + '">' +
      t("S'entraîner sur cette règle", "تدرّب على هذه القاعدة") + '</button><a class="btn btn--ghost" href="#/codex">' + t("Codex", "الشفرة") + "</a></div>" +
      "</div>";
  }

  function stationModal(st) {
    const arabic = lang() === "ar";
    const rules = st.rules.map(function (n) {
      const r = NH.rule(n);
      return r ? '<button type="button" class="rule-card" data-action="open-rule" data-n="' + n + '">' +
        '<span class="rule-card__n">' + n + '</span><span><span class="rule-card__title' + (arabic ? " rule-card__title--ar" : "") + '">' + esc(arabic ? r.ar : r.fr) + "</span>" +
        '<span class="' + (arabic ? "rule-card__fr" : "rule-card__ar") + '">' + esc(arabic ? r.fr : r.ar) + "</span></span></button>" : "";
    }).join("");
    return '<div class="rule-detail">' +
      '<div class="rule-detail__top"><span class="chip chip--gold">' + t("Station", "محطة") + " " + esc(st.glyph) + "</span></div>" +
      '<h2 class="rule-detail__title" id="modalTitle"' + (arabic ? ' lang="ar" dir="rtl"' : "") + ">" + esc(arabic ? st.ar : st.fr) + "</h2>" +
      (arabic
        ? '<p class="rule-detail__ar rule-detail__ar--fr" dir="ltr" lang="fr">' + esc(st.fr) + "</p>"
        : '<p class="rule-detail__ar">' + esc(st.ar) + "</p>") +
      '<div class="rule-detail__block"><p class="rule-detail__label">' + t("Les règles de la station", "قواعد المحطة") + "</p>" +
      '<div class="rule-grid" style="grid-template-columns:1fr">' + rules + "</div></div>" +
      '<div class="rule-detail__actions"><button type="button" class="btn btn--gold" data-action="start-station" data-station="' + st.id + '">' +
      t("S'entraîner", "تدرّب") + '</button><a class="btn btn--ghost" href="#/atelier">' + t("Atelier", "الورشة") + "</a></div>" +
      "</div>";
  }

  /* ---------- Home ---------- */
  function home() {
    const progress = NH.progress();
    const totalQ = NH.allQuestions().length;
    const words = NH.LEX.reduce(function (a, l) { return a + l.w.length; }, 0);
    const passed = NH.STATIONS.filter(function (s) { return NH.stationPassed(s); }).length;
    const done = NH.dailyDone();
    const daily = NH.load().daily || {};
    const coverage = totalQ ? Math.min(100, Math.round((progress.answered / totalQ) * 100)) : 0;
    const seals = NH.STATIONS.map(function (s) {
      return '<span class="seal' + (NH.stationPassed(s) ? " is-passed" : "") + '" title="' + esc(s.fr) + '">' + esc(s.glyph) + "</span>";
    }).join("");

    return '<section class="screen">' +
      '<div class="hero"><div class="hero__body">' +
      '<p class="eyebrow">' + biInline("Tome 1 de Médine · Grammaire & vocabulaire", "الجزء الأول من المدينة · نحو ومفردات") + "</p>" +
      '<h1 class="h1">' + bi("La Clé de l'arabe", "مِفتاحُ العربية") + "</h1>" +
      '<p class="lead">' + t(
        "42 règles de grammaire, 23 leçons de vocabulaire, un seul jeu. Chaque réponse ouvre une explication, un exemple vocalisé et, quand il existe, un verset qui illustre la règle.",
        "٤٢ قاعدة نحوية و٢٣ درسًا من المفردات في لعبة واحدة. كل جواب يفتح شرحًا ومثالًا مشكولًا وآية تُبيّن القاعدة."
      ) + "</p>" +
      '<div class="hero__actions">' +
      '<a class="btn btn--gold" href="#/play">' + t("Commencer à jouer", "ابدأ اللعب") + ' <span class="arrow">→</span></a>' +
      '<a class="btn" href="#/atelier">' + t("Suivre l'atelier", "تابع الورشة") + "</a>" +
      '<a class="btn btn--ghost" href="#/setup/daily">' + t("Défi du jour", "تحدي اليوم") + "</a>" +
      "</div>" +
      '<ul class="hero__facts"><li>' + t("42 fiches", "٤٢ بطاقة") + "</li><li>" + t("23 leçons", "٢٣ درسًا") + "</li><li>" +
      t("FR / ع", "فرنسي / عربي") + "</li><li>" + t("Sans compte", "بلا حساب") + "</li></ul>" +
      "</div>" +
      '<div class="seal-ornament" aria-hidden="true">' +
      '<div class="seal-ornament__ring"></div><div class="seal-ornament__ring seal-ornament__ring--2"></div>' +
      '<div class="seal-ornament__core"><span><span class="seal-ornament__ar">اقْرَأْ</span><span class="seal-ornament__n">42 · ' + t("RÈGLES", "قاعدة") + "</span></span></div>" +
      "</div></div>" +

      '<div class="stats">' +
      '<div class="stat"><span class="stat__n">42</span><span class="stat__l">' + t("Règles", "قاعدة") + "</span></div>" +
      '<div class="stat"><span class="stat__n">23</span><span class="stat__l">' + t("Leçons", "درسًا") + "</span></div>" +
      '<div class="stat"><span class="stat__n">' + nf(words) + '</span><span class="stat__l">' + t("Mots", "كلمة") + "</span></div>" +
      '<div class="stat"><span class="stat__n">' + nf(totalQ) + '</span><span class="stat__l">' + t("Questions", "سؤالًا") + "</span></div>" +
      "</div>" +

      '<section class="section"><div class="split">' +
      '<div class="daily-card">' +
      '<div class="mode-card__top"><span class="chip chip--gold">' + t("Défi du jour", "تحدي اليوم") + '</span><span class="chip">' + todayFr(NH.todayKey()) + "</span></div>" +
      '<h2 class="h2" style="margin-top:8px">' + (done ? t("Défi terminé", "أُنجز التحدي") : t("7 questions pour aujourd'hui", "٧ أسئلة لليوم")) + "</h2>" +
      '<p class="lead" style="margin-top:0">' + (done
        ? t("Revenez demain pour un nouveau tirage, ou rejouez pour le plaisir.", "عُد غدًا لتحدٍّ جديد، أو أعد اللعب للمتعة.")
        : t("Sept questions tirées de la date du jour, tous niveaux et tout le programme confondus.", "سبعة أسئلة مأخوذة من تاريخ اليوم، من كل المستويات والبرنامج.")
      ) + "</p>" +
      (done && daily.score != null ? '<p class="small gold" style="margin:6px 0 0">' + t("Meilleur score", "أفضل نتيجة") + " : " + nf(daily.score) + " " + t("points", "نقطة") + "</p>" : "") +
      '<div class="hero__actions" style="margin-top:auto;padding-top:16px"><a class="btn ' + (done ? "btn--ghost" : "btn--gold") + '" href="#/setup/daily">' +
      (done ? t("Rejouer le défi", "أعد التحدي") : t("Relever le défi", "اقبل التحدي")) + ' <span class="arrow">→</span></a></div>' +
      "</div>" +

      '<div class="card">' +
      '<div class="progress__head"><h3 class="h3">' + t("Ma progression", "تقدّمي") + '</h3><span class="progress__n">' + coverage + "%</span></div>" +
      '<p class="small muted" style="margin:-4px 0 12px">' + t("du programme couvert", "من البرنامج") + "</p>" +
      '<div class="progress__bar"><span class="progress__fill" style="width:' + coverage + '%"></span></div>' +
      '<div class="progress__meta"><span>' + nf(progress.answered) + " / " + nf(totalQ) + " " + t("questions répondues", "سؤالًا أجبت عنه") + "</span><span>" + t("Réussite", "نسبة الصحيح") + " : " + progress.pct + "%</span></div>" +
      '<div class="seal-row" aria-label="' + t("Stations validées", "المحطات المجازة") + '">' + seals + "</div>" +
      '<p class="small muted" style="margin:14px 0 0">' + passed + " / 8 " + t("stations validées", "محطات مُجازة") + "</p>" +
      '<a class="btn btn--sm btn--ghost" style="margin-top:14px" href="#/atelier">' + t("Ouvrir l'atelier", "افتح الورشة") + "</a>" +
      "</div>" +
      "</div></section>" +

      '<section class="section"><div class="section__head"><div><p class="eyebrow">' + t("Explorer", "استكشف") + '</p><h2 class="h2">' + bi("Les trois portes", "الأبواب الثلاثة") + "</h2></div></div>" +
      '<div class="grid grid--3">' +
      '<a class="card card--link" href="#/codex"><span class="chip chip--gold">' + t("Codex", "الشفرة") + '</span><h3 class="h3">' + bi("Les 42 fiches", "البطاقات ٤٢") + '</h3><p class="small muted" style="margin:0">' + t("La règle résumée, des exemples vocalisés et deux versets avec leur référence.", "خلاصة القاعدة وأمثلة مشكولة وآيتان مع المرجع.") + '</p><span class="mode-card__go">' + t("Parcourir", "تصفّح") + ' <span class="arrow">→</span></span></a>' +
      '<a class="card card--link" href="#/lexique"><span class="chip chip--blue">' + t("Lexique", "المعجم") + '</span><h3 class="h3">' + bi("Les 23 leçons", "الدروس ٢٣") + '</h3><p class="small muted" style="margin:0">' + t("Les mots du manuel, leur pluriel et leur glose, en liste ou en cartes.", "كلمات الكتاب وجمعها وترجمتها، في قائمة أو بطاقات.") + '</p><span class="mode-card__go">' + t("Parcourir", "تصفّح") + ' <span class="arrow">→</span></span></a>' +
      '<a class="card card--link" href="#/setup/duel"><span class="chip">' + t("Duel", "المبارزة") + '</span><h3 class="h3">' + bi("À deux ou à plusieurs", "ثنائي أو جماعي") + '</h3><p class="small muted" style="margin:0">' + t("Questions alternées, scores séparés : révisez en famille ou entre amis.", "أسئلة متناوبة ونتائج منفصلة: راجع مع الأهل أو الأصدقاء.") + '</p><span class="mode-card__go">' + t("Défier", "تحدَّ") + ' <span class="arrow">→</span></span></a>' +
      "</div></section>" +
      "</section>";
  }

  /* ---------- Play ---------- */
  function play() {
    const list = ["training", "exam", "duel", "multi", "daily", "atelier"];
    const desc = {
      training: [t("Sans pression, explication après chaque réponse.", "بلا ضغط، شرح بعد كل جواب."), t("10 à 20 questions", "١٠ إلى ٢٠ سؤالًا")],
      exam: [t("20 ou 30 questions, chronomètre optionnel.", "٢٠ أو ٣٠ سؤالًا، مؤقّت اختياري."), t("20 à 30 questions", "٢٠ إلى ٣٠ سؤالًا")],
      duel: [t("Deux joueurs, questions alternées.", "لاعبان، أسئلة متناوبة."), t("2 joueurs", "لاعبان")],
      multi: [t("2 à 6 joueurs sur le même écran.", "من ٢ إلى ٦ لاعبين على الشاشة."), t("2 à 6 joueurs", "من ٢ إلى ٦ لاعبين")],
      daily: [t("7 questions tirées de la date du jour.", "٧ أسئلة من تاريخ اليوم."), t("7 questions", "٧ أسئلة")],
      atelier: [t("Huit stations, 42 règles, progression guidée.", "ثماني محطات، ٤٢ قاعدة، تقدّم موجّه."), t("Parcours guidé", "مسار موجّه")]
    };
    const cards = list.map(function (id) {
      const m = MODE_INFO[id];
      const d = desc[id];
      const href = id === "atelier" ? "#/atelier" : (id === "daily" ? "#/setup/daily" : "#/setup/" + id);
      const done = id === "daily" && NH.dailyDone();
      return '<a class="mode-card" href="' + href + '" data-glyph="' + m.glyph + '">' +
        '<div class="mode-card__top"><span class="mode-card__glyph">' + m.glyph + "</span>" +
        (done ? '<span class="chip chip--green">' + t("Fait", "تم") + "</span>" : '<span class="chip">' + d[1] + "</span>") + "</div>" +
        '<h2 class="mode-card__title">' + esc(t(m.fr, m.ar)) + "</h2>" +
        '<span class="mode-card__ar ar" style="font-size:.92rem;color:var(--gold-3)">' + esc(m.ar) + "</span>" +
        '<p class="mode-card__desc">' + d[0] + "</p>" +
        '<span class="mode-card__go">' + t("Ouvrir", "افتح") + ' <span class="arrow">→</span></span></a>';
    }).join("");
    return '<section class="screen">' +
      '<div class="page-head"><p class="eyebrow">' + t("Jouer", "العب") + '</p><h1 class="h1" style="font-size:clamp(2rem,4.4vw,3.2rem)">' +
      bi("Choisissez votre mode", "اختر نمط اللعب") + '</h1><p class="lead">' +
      t("Entraînement libre, examen chronométré, duel à deux, partie à plusieurs, défi quotidien ou parcours guidé : la même banque de questions, six façons de l'aborder.",
        "تدريب حر، امتحان مؤقّت، مبارزة ثنائية، جولة جماعية، تحدٍّ يومي أو مسار موجّه: بنك الأسئلة نفسه بست طرق.") +
      "</p></div>" +
      '<div class="mode-grid">' + cards + "</div>" +
      "</section>";
  }

  /* ---------- Setup ---------- */
  function setup(mode, draft) {
    const cfg = SETUP[mode];
    const m = MODE_INFO[mode];
    if (!cfg || !m) return notFound();
    draft = draft || {};
    const src = draft.source || "all";
    const lvl = draft.level != null ? +draft.level : 0;
    const count = draft.count != null ? +draft.count : cfg.count;
    const timerOn = draft.timer != null ? !!draft.timer : !!cfg.timerOn;
    const name = draft.name || "";
    const pcount = draft.pcount || (cfg.players || 2);
    const players = draft.players || [];

    function segRadio(group, value, label, checked) {
      return '<label class="seg"><input type="radio" name="' + group + '" value="' + value + '"' + (checked ? " checked" : "") + "><span>" + label + "</span></label>";
    }

    const rows = [];

    if (cfg.source) {
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Contenu", "المحتوى") + '</div><div><div class="segmented">' +
        segRadio("source", "all", t("Tout le programme", "كل البرنامج"), src === "all") +
        segRadio("source", "gram", t("Grammaire seulement", "النحو فقط"), src === "gram") +
        segRadio("source", "lex", t("Vocabulaire seulement", "المفردات فقط"), src === "lex") +
        "</div></div></div>");
    }

    if (cfg.level) {
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Niveau", "المستوى") + '</div><div><div class="segmented">' +
        segRadio("level", "0", t("Tous les niveaux", "كل المستويات"), lvl === 0) +
        NH.LEVELS.map(function (l) {
          return segRadio("level", String(l.id), esc(l.fr), lvl === l.id);
        }).join("") +
        "</div></div></div>");
    }

    if (cfg.counts) {
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Nombre de questions", "عدد الأسئلة") + '</div><div><div class="segmented">' +
        cfg.counts.map(function (c) { return segRadio("count", String(c), c + " " + t("questions", "سؤالًا"), count === c); }).join("") +
        "</div></div></div>");
    }

    if (cfg.fixed) {
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Format", "الصيغة") + '</div><div><p style="margin:0" class="small muted">' +
        t("7 questions tirées de la date du jour, tous niveaux et tout le programme confondus. Le tirage change chaque jour.",
          "٧ أسئلة مأخوذة من تاريخ اليوم، من كل المستويات والبرنامج. يتغيّر التوزيع كل يوم.") + "</p></div></div>");
    }

    if (cfg.timer) {
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Chronomètre", "المؤقّت") + '</div><div><div class="segmented">' +
        segRadio("timer", "on", t("45 s par question", "٤٥ ثانية لكل سؤال"), timerOn) +
        segRadio("timer", "off", t("Sans limite", "بلا حد"), !timerOn) +
        "</div></div></div>");
    }

    if (cfg.multi) {
      const pcSegs = [2, 3, 4, 5, 6].map(function (n) {
        return segRadio("pcount", String(n), n + " " + t("joueurs", "لاعبين"), pcount === n);
      }).join("");
      const inputs = [];
      for (let i = 0; i < pcount; i++) {
        const v = players[i] || t("Joueur", "لاعب") + " " + (i + 1);
        inputs.push('<input class="input" type="text" name="player" maxlength="24" value="' + esc(v) + '" aria-label="' + t("Joueur", "لاعب") + " " + (i + 1) + '">');
      }
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Joueurs", "اللاعبون") + '</div><div><div class="segmented" id="pcountSeg">' + pcSegs +
        '</div><div class="setup-players" id="playerInputs" style="margin-top:12px">' + inputs.join("") + "</div></div></div>");
    } else if (cfg.players === 2) {
      const inputs = [0, 1].map(function (i) {
        const v = players[i] || t("Joueur", "لاعب") + " " + (i + 1);
        return '<input class="input" type="text" name="player" maxlength="24" value="' + esc(v) + '" aria-label="' + t("Joueur", "لاعب") + " " + (i + 1) + '">';
      }).join("");
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Joueurs", "اللاعبون") + '</div><div><div class="setup-players">' + inputs + "</div></div></div>");
    } else if (cfg.name) {
      rows.push('<div class="setup-row"><div class="setup-row__label">' + t("Votre nom", "اسمك") + '</div><div><input class="input" type="text" name="name" maxlength="24" value="' + esc(name) +
        '" placeholder="' + t("Facultatif — pour le classement local", "اختياري — للترتيب المحلي") + '"></div></div>');
    }

    const avail = cfg.fixed ? 7 : NH.available({ source: src, level: lvl || null });
    return '<section class="screen screen--narrow">' +
      '<div class="breadcrumb"><a href="#/play">' + t("Jouer", "العب") + "</a><span>/</span><span>" + esc(m.fr) + "</span></div>" +
      '<div class="page-head"><p class="eyebrow">' + t("Préparer la partie", "إعداد الجولة") + '</p><h1 class="h1" style="font-size:clamp(1.9rem,4vw,2.9rem)">' +
      esc(t(m.fr, m.ar)) + '</h1><p class="lead">' + esc(m.ar) + " · " + t(setupLead(mode), setupLeadAr(mode)) + "</p></div>" +
      '<div class="panel"><form id="setupForm" class="setup" data-mode="' + mode + '" novalidate>' +
      rows.join("") +
      '<div class="setup-actions"><button class="btn btn--gold" type="submit">' + t("Lancer la partie", "ابدأ الجولة") +
      ' <span class="arrow">→</span></button><p class="setup-hint" id="setupHint"><strong id="availCount">' + nf(avail) + "</strong> " +
      t("questions disponibles", "سؤالًا متاحًا") + "</p></div>" +
      "</form></div>" +
      "</section>";
  }
  function setupLead(mode) {
    return {
      training: "Sans chronomètre, avec une explication après chaque réponse.",
      exam: "Une série longue, avec chronomètre si vous le souhaitez.",
      duel: "Deux joueurs, une question chacun à tour de rôle.",
      multi: "Deux à six joueurs sur le même écran, scores séparés.",
      daily: "Le tirage du jour, le même pour tout le monde.",
      atelier: "Une station à la fois."
    }[mode] || "";
  }
  function setupLeadAr(mode) {
    return {
      training: "بلا مؤقّت، مع شرح بعد كل جواب.",
      exam: "سلسلة طويلة، بمؤقّت إن شئت.",
      duel: "لاعبان، سؤال لكل واحد بالتناوب.",
      multi: "من لاعبين إلى ستة على الشاشة نفسها، ونتائج منفصلة.",
      daily: "توزيع اليوم، نفسه للجميع.",
      atelier: "محطة واحدة في كل مرة."
    }[mode] || "";
  }

  /* ---------- Quiz ---------- */
  function quiz(qz) {
    if (!qz) return notFound();
    const q = qz.items[qz.idx];
    if (!q) return notFound();
    const answered = qz.phase === "answered";
    const total = qz.items.length;
    const doneCount = qz.idx + (answered ? 1 : 0);
    const pct = Math.round((doneCount / total) * 100);
    const pIdx = qz.idx % qz.players.length;
    const player = qz.players[pIdx];
    const r = q.r ? NH.rule(q.r) : null;
    const les = q.lx ? NH.lesson(q.lx) : null;
    const chosen = qz.chosen;
    const ok = answered && chosen === q.a;

    const chips = [];
    if (q.k !== "rule") chips.push('<span class="chip">' + esc(kindLabel(q.k)) + "</span>");
    if (q.r) chips.push('<span class="chip chip--gold">' + t("Règle", "قاعدة") + " " + q.r + "</span>");
    if (q.lx) chips.push('<span class="chip chip--blue">' + t("Leçon", "درس") + " " + q.lx + "</span>");

    const opts = q.o.map(function (o, i) {
      let cls = "opt";
      if (answered) {
        if (i === q.a) cls += " is-correct";
        else if (i === chosen) cls += " is-wrong";
        else cls += " is-dim";
      }
      return '<button type="button" class="' + cls + '" data-action="answer" data-i="' + i + '"' + (answered ? " disabled" : "") + '>' +
        '<span class="opt__key">' + (i + 1) + '</span><span class="opt__text mix" dir="auto">' + esc(o) + "</span></button>";
    }).join("");

    let explain = "";
    if (answered) {
      const verse = r && r.vs && r.vs[0];
      explain = '<div class="explain' + (ok ? "" : " is-bad") + '">' +
        '<div class="explain__head"><span class="dot"></span><span>' + (ok ? t("Bonne réponse", "إجابة صحيحة") : t("Réponse incorrecte", "إجابة خاطئة")) +
        (!ok ? ' — ' + t("la bonne réponse était", "الجواب الصحيح هو") + ' <b class="gold mix">' + esc(q.o[q.a]) + "</b>" : "") + "</span></div>" +
        '<p class="explain__body mix" dir="ltr">' + esc(q.e) + "</p>" +
        (verse ? '<p class="explain__verse">' + esc(verse.ar) + '<small dir="ltr" lang="fr">' + esc(verse.ref) + " — " + esc(verse.fr) + "</small></p>" : "") +
        '<div class="explain__foot">' +
        (r ? '<a class="explain__link" href="#/codex/' + r.n + '" data-action="open-rule" data-n="' + r.n + '">' + t("Fiche", "بطاقة") + " " + r.n + " — " + esc(shorts(r.fr, 40)) + "</a>" : "") +
        (les ? '<a class="explain__link" href="#/lexique/' + les.n + '">' + t("Leçon", "درس") + " " + les.n + " — " + esc(shorts(les.fr, 34)) + "</a>" : "") +
        "</div></div>";
    }

    const playersRow = qz.players.length > 1 ? '<div class="players">' + qz.players.map(function (p, i) {
      return '<span class="player' + (i === pIdx ? " is-turn" : "") + '"><span class="player__n">' + esc(p.name) + '</span><span class="player__s">' + nf(p.score) + "</span></span>";
    }).join("") + "</div>" : "";

    return '<section class="screen quiz">' +
      '<div class="quiz__bar">' +
      '<button type="button" class="quiz__quit" data-action="quit">✕ ' + t("Quitter", "خروج") + "</button>" +
      '<div class="quiz__progress"><div class="quiz__progress-text"><span>' + t("Question", "السؤال") + " " + (qz.idx + 1) + " " + t("sur", "من") + " " + total +
      '</span><span>' + pct + '%</span></div><div class="quiz__progress-bar"><span class="quiz__progress-fill" style="width:' + pct + '%"></span></div></div>' +
      '<div class="quiz__score"><span class="chip">' + t("Score", "النقاط") + '</span><span class="quiz__score-n">' + nf(player.score) + "</span>" +
      (player.streak > 1 ? '<span class="quiz__streak">×' + player.streak + "</span>" : "") + "</div>" +
      (qz.timer ? '<span class="timer" id="quizTimer">45 s</span>' : "") +
      "</div>" +
      playersRow +
      '<div class="qcard">' +
      '<div class="qcard__head">' + chips.join("") + '<span class="qcard__meta">' + (qz.players.length > 1 ? t("Au tour de", "دور") + " " + esc(player.name) : "") + "</span></div>" +
      '<p class="qtext mix" dir="ltr">' + esc(q.q) + "</p>" +
      '<div class="options">' + opts + "</div>" +
      explain +
      '<div class="quiz__actions">' +
      (answered ? '<button type="button" class="btn btn--gold" data-action="next">' +
        (qz.idx + 1 >= total ? t("Voir le résultat", "عرض النتيجة") : t("Question suivante", "السؤال التالي")) + ' <span class="arrow">→</span></button>' : "") +
      "</div></div>" +
      "</section>";
  }

  /* ---------- Results ---------- */
  function results(qz) {
    if (!qz) return notFound();
    const total = qz.items.length;
    const correct = qz.answers.filter(function (a) { return a.correct; }).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const best = qz.players.slice().sort(function (a, b) { return b.score - a.score; });
    const score = qz.players.length > 1 ? best[0].score : qz.players[0].score;
    const msg = pct === 100 ? t("Sans faute, mâ shâ Allâh !", "بلا خطأ، ما شاء الله!")
      : pct >= 80 ? t("Excellent — la leçon est solide.", "ممتاز — الدرس راسخ.")
        : pct >= 60 ? t("Bien. Quelques points à consolider.", "جيد. بقيت نقاط لتثبيتها.")
          : pct >= 40 ? t("Les bases sont là, il faut réviser.", "الأساس موجود، ويحتاج الأمر إلى مراجعة.")
            : t("Ne lâchez rien : reprenez les fiches, puis revenez.", "لا تستسلم: راجع البطاقات ثم عُد.");

    const rank = qz.players.length > 1 ? '<div class="ranking">' + best.map(function (p, i) {
      return '<div class="rank-row' + (i === 0 ? " is-first" : "") + '"><span class="rank-row__pos">' + (i + 1) + '</span><span class="rank-row__name">' + esc(p.name) +
        '</span><span class="rank-row__score">' + nf(p.score) + "</span></div>";
    }).join("") + "</div>" : "";

    const review = qz.answers.map(function (a) {
      const q = a.q;
      return '<div class="review__item"><span class="review__mark ' + (a.correct ? "ok" : "no") + '">' + (a.correct ? "✓" : "✕") + "</span>" +
        '<div><div class="review__q mix" dir="ltr">' + esc(q.q) + '</div><div class="review__a" dir="ltr">' + t("Réponse", "الجواب") + ' : <b class="mix">' + (a.chosen < 0 ? t("temps écoulé", "انتهى الوقت") : esc(q.o[a.chosen])) + "</b>" +
        (!a.correct ? " · " + t("attendu", "المتوقع") + ' : <b class="mix">' + esc(q.o[q.a]) + "</b>" : "") + "</div></div>" +
        (q.r ? '<a class="review__ref chip chip--gold" href="#/codex/' + q.r + '" data-action="open-rule" data-n="' + q.r + '">' + t("Règle", "قاعدة") + " " + q.r + "</a>" : '<span class="review__ref chip chip--blue">' + t("Leçon", "درس") + " " + q.lx + "</span>") +
        "</div>";
    }).join("");

    const hasWrong = qz.answers.some(function (a) { return !a.correct; });

    return '<section class="screen screen--narrow">' +
      '<div class="result-hero">' +
      '<p class="eyebrow" style="justify-content:center">' + t("Bilan de la partie", "حصيلة الجولة") + "</p>" +
      '<div class="result-hero__score">' + nf(score) + "</div>" +
      '<p class="result-hero__sub">' + t("points", "نقطة") + "</p>" +
      '<p class="result-hero__msg">' + msg + "</p>" +
      '<div class="result-hero__actions">' +
      '<button type="button" class="btn btn--gold" data-action="replay">' + t("Rejouer", "أعد اللعب") + "</button>" +
      (hasWrong ? '<button type="button" class="btn" data-action="retry-weak">' + t("Réviser mes erreurs", "راجع أخطائي") + "</button>" : "") +
      '<a class="btn btn--ghost" href="#/">' + t("Accueil", "الرئيسية") + "</a>" +
      '<a class="btn btn--ghost" href="#/leaderboard">' + t("Classement", "الترتيب") + "</a>" +
      "</div></div>" +
      '<div class="result-grid">' +
      '<div class="result-cell"><span class="result-cell__n">' + correct + " / " + total + '</span><span class="result-cell__l">' + t("Réponses justes", "إجابات صحيحة") + "</span></div>" +
      '<div class="result-cell"><span class="result-cell__n">' + pct + '%</span><span class="result-cell__l">' + t("Précision", "الدقة") + "</span></div>" +
      '<div class="result-cell"><span class="result-cell__n">' + nf(qz.players.length > 1 ? best[0].score : qz.players[0].score) + '</span><span class="result-cell__l">' + (qz.players.length > 1 ? t("Meilleur score", "أفضل نتيجة") : t("Score", "النقاط")) + "</span></div>" +
      "</div>" +
      (qz.players.length > 1 ? '<section class="section"><h2 class="h2">' + t("Classement de la partie", "ترتيب الجولة") + "</h2>" + rank + "</section>" : "") +
      '<section class="section"><div class="section__head"><h2 class="h2">' + t("Revue des questions", "مراجعة الأسئلة") + "</h2><span class=\"chip\">" + total + "</span></div>" +
      '<div class="review">' + review + "</div></section>" +
      "</section>";
  }

  /* ---------- Atelier ---------- */
  function atelier() {
    const passed = NH.STATIONS.filter(function (s) { return NH.stationPassed(s); }).length;
    const arabic = lang() === "ar";
    const cards = NH.STATIONS.map(function (s, i) {
      const unlocked = NH.stationUnlocked(s);
      const done = NH.stationPassed(s);
      const st = NH.stationState(s);
      const prev = i > 0 ? NH.STATIONS[i - 1] : null;
      const rulesN = s.rules.length;
      const side = !unlocked
        ? '<span class="chip">' + t("Verrouillée", "مقفلة") + "</span>"
        : '<button type="button" class="btn btn--sm btn--ghost" data-action="open-station" data-station="' + s.id + '">' + t("Ouvrir", "افتح") + "</button>" +
        '<button type="button" class="btn btn--sm ' + (done ? "btn--ghost" : "btn--gold") + '" data-action="start-station" data-station="' + s.id + '">' +
        (done ? t("Rejouer", "أعد") : t("S'entraîner", "تدرّب")) + "</button>";
      return '<article class="station ' + (!unlocked ? "is-locked" : done ? "is-passed is-open" : "is-open") + '">' +
        '<div class="station__glyph">' + esc(s.glyph) + "</div>" +
        '<div><h3 class="station__title">' + esc(arabic ? s.ar : s.fr) + ' <span class="' + (arabic ? "station__fr" : "station__ar") + '">' + esc(arabic ? s.fr : s.ar) + "</span></h3>" +
        '<p class="station__desc">' + esc(s.desc) + "</p>" +
        '<div class="station__meta"><span>' + rulesN + " " + t("règles", "قاعدة") + "</span><span>" + t("Meilleur score", "أفضل نتيجة") + ' : <b>' + (st ? st.pct + "%" : "—") + "</b></span>" +
        (done ? '<span class="chip chip--gold">✓ ' + t("validée", "مُجازة") + "</span>" : "") + "</div></div>" +
        '<div class="station__side">' + side + "</div></article>";
    }).join("");

    return '<section class="screen">' +
      '<div class="page-head"><p class="eyebrow">' + t("Parcours guidé", "مسار موجّه") + '</p><h1 class="h1" style="font-size:clamp(2rem,4.4vw,3.2rem)">' +
      bi("L'atelier", "الورشة") + '</h1><p class="lead">' +
      t("Huit stations, 42 règles. Chaque station se compose de 10 questions ; validez-la avec 70 % de réussite pour ouvrir la suivante.",
        "ثماني محطات و٤٢ قاعدة. تتكوّن كل محطة من ١٠ أسئلة؛ أجزها بنسبة ٧٠٪ لتفتح ما بعدها.") + "</p>" +
      '<div class="seal-row" style="margin-top:16px">' + NH.STATIONS.map(function (s) {
        return '<span class="seal' + (NH.stationPassed(s) ? " is-passed" : "") + '">' + esc(s.glyph) + "</span>";
      }).join("") + '<span class="chip chip--gold" style="margin-left:8px">' + passed + " / 8</span></div></div>" +
      '<div class="path">' + cards + "</div>" +
      "</section>";
  }

  /* ---------- Codex ---------- */
  function codex(st) {
    st = st || {};
    const activeStation = st.codexStation || "all";
    const arabic = lang() === "ar";
    const filters = '<button type="button" class="filter' + (activeStation === "all" ? " is-active" : "") + '" data-action="codex-station" data-station="all">' + t("Toutes", "الكل") + "</button>" +
      NH.STATIONS.map(function (s) {
        return '<button type="button" class="filter' + (activeStation === s.id ? " is-active" : "") + '" data-action="codex-station" data-station="' + s.id + '">' + esc(s.glyph) + " " + esc(t(s.fr, s.ar)) + "</button>";
      }).join("");

    const cards = NH.RULES.map(function (r) {
      const stn = NH.stationOfRule(r.n);
      const search = norm(r.n + " " + r.fr + " " + r.ar + " " + (r.short || "") + " " + r.def + " " + stn.fr);
      const title = arabic ? r.ar : r.fr;
      const sub = arabic ? r.fr : r.ar;
      return '<button type="button" class="rule-card" data-action="open-rule" data-n="' + r.n + '" data-filter-station="' + stn.id + '" data-search="' + esc(search) + '">' +
        '<span class="rule-card__n">' + r.n + "</span>" +
        '<span style="min-width:0"><span class="rule-card__title' + (arabic ? " rule-card__title--ar" : "") + '">' + esc(title) + "</span>" +
        '<span class="' + (arabic ? "rule-card__fr" : "rule-card__ar") + '">' + esc(sub) + "</span>" +
        '<span class="rule-card__short">' + esc(r.short || "") + "</span></span></button>";
    }).join("");

    return '<section class="screen">' +
      '<div class="page-head"><p class="eyebrow">' + t("Codex", "الشفرة") + '</p><h1 class="h1" style="font-size:clamp(2rem,4.4vw,3.2rem)">' +
      bi("Le Codex des 42 règles", "شفرة القواعد الـ٤٢") + '</h1><p class="lead">' +
      t("Chaque fiche : la règle résumée, des exemples vocalisés et deux versets avec leur référence. Cliquez sur une règle pour l'ouvrir.",
        "كل بطاقة: خلاصة القاعدة، أمثلة مشكولة، وآيتان مع المرجع. انقر على قاعدة لفتحها.") + "</p></div>" +
      '<div class="toolbar">' +
      '<label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input type="search" id="codexSearch" value="' + esc(st.codexQuery || "") + '" placeholder="' + t("Chercher une règle…", "ابحث عن قاعدة…") + '" aria-label="' + t("Chercher une règle", "ابحث عن قاعدة") + '"></label>' +
      '<div class="filters">' + filters + "</div></div>" +
      '<div class="rule-grid" id="ruleGrid">' + cards + "</div>" +
      '<p class="small muted center" id="codexEmpty" hidden style="padding:30px 0">' + t("Aucune règle ne correspond à cette recherche.", "لا قاعدة تطابق هذا البحث.") + "</p>" +
      "</section>";
  }

  /* ---------- Lexique ---------- */
  function lex(st) {
    st = st || {};
    const arabic = lang() === "ar";
    const cards = NH.LEX.map(function (l) {
      const sample = l.w.slice(0, 4).map(function (w) { return w.ar; }).join(" · ");
      const search = norm(l.n + " " + l.fr + " " + l.ar + " " + l.w.map(function (w) { return w.ar + " " + w.fr; }).join(" "));
      return '<a class="lesson-card" href="#/lexique/' + l.n + '" data-search="' + esc(search) + '">' +
        '<div class="lesson-card__top"><span class="lesson-card__n">' + t("Leçon", "درس") + " " + l.n + '</span><span class="lesson-card__count">' + l.w.length + " " + t("mots", "كلمة") + "</span></div>" +
        '<h3 class="lesson-card__title">' + esc(arabic ? l.ar : l.fr) + "</h3>" +
        '<span class="' + (arabic ? "lesson-card__fr" : "lesson-card__ar") + '">' + esc(arabic ? l.fr : l.ar) + "</span>" +
        '<span class="lesson-card__words ar" style="font-size:.9rem;color:var(--muted)">' + esc(sample) + "…</span></a>";
    }).join("");

    return '<section class="screen">' +
      '<div class="page-head"><p class="eyebrow">' + t("Lexique", "المعجم") + '</p><h1 class="h1" style="font-size:clamp(2rem,4.4vw,3.2rem)">' +
      bi("Le Lexique du Tome 1", "معجم الجزء الأول") + '</h1><p class="lead">' +
      t("23 leçons, 314 mots du manuel avec leur pluriel et leur glose française. Ouvrez une leçon pour la liste ou les cartes.",
        "٢٣ درسًا و٣١٤ كلمة من الكتاب مع جمعها وترجمتها. افتح درسًا للقائمة أو البطاقات.") + "</p></div>" +
      '<div class="toolbar"><label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input type="search" id="lexSearch" value="' + esc(st.lexQuery || "") + '" placeholder="' + t("Chercher un mot ou une leçon…", "ابحث عن كلمة أو درس…") + '" aria-label="' + t("Chercher dans le lexique", "ابحث في المعجم") + '"></label></div>' +
      '<div class="lesson-grid" id="lessonGrid">' + cards + "</div>" +
      '<p class="small muted center" id="lexEmpty" hidden style="padding:30px 0">' + t("Aucun mot ne correspond à cette recherche.", "لا كلمة تطابق هذا البحث.") + "</p>" +
      "</section>";
  }

  function lexLesson(n, st) {
    st = st || {};
    const l = NH.lesson(n);
    if (!l) return notFound();
    const arabic = lang() === "ar";
    const mode = st.lexMode || "list";
    const idx = Math.min(Math.max(0, st.flashIdx || 0), l.w.length - 1);
    const w = l.w[idx];
    const flip = !!st.flashFlip;

    const list = '<div class="word-list">' +
      '<div class="word-row word-head"><span>' + t("Arabe", "العربية") + "</span><span>" + t("Français", "الفرنسية") + "</span><span>" + t("Pluriel", "الجمع") + "</span></div>" +
      l.w.map(function (x) {
        return '<div class="word-row"><span class="word-row__ar">' + esc(x.ar) + '</span><span class="word-row__fr">' + esc(x.fr) + '</span><span class="word-row__pl">' + esc(x.pl || "—") + "</span></div>";
      }).join("") + "</div>";

    const flash = '<div class="flash-wrap">' +
      '<div class="flash" data-action="flip" role="button" tabindex="0" aria-label="' + t("Retourner la carte", "اقلب البطاقة") + '">' +
      '<div class="flash__ar">' + esc(w.ar) + "</div>" +
      (w.pl ? '<div class="flash__pl">' + t("pluriel", "الجمع") + " : " + esc(w.pl) + "</div>" : "") +
      (flip ? '<div class="flash__fr">' + esc(w.fr) + "</div>" : '<div class="flash__hint">' + t("Cliquez pour révéler", "انقر للكشف") + "</div>") +
      "</div>" +
      '<div class="flash-nav"><button type="button" class="btn btn--sm btn--ghost" data-action="flash-prev">← ' + t("Précédent", "السابق") + "</button>" +
      '<span class="flash-count">' + (idx + 1) + " / " + l.w.length + "</span>" +
      '<button type="button" class="btn btn--sm btn--ghost" data-action="flash-next">' + t("Suivant", "التالي") + ' →</button></div>' +
      '<p class="small muted" style="margin:0">' + t("Cliquez sur la carte pour voir la traduction.", "انقر على البطاقة لرؤية الترجمة.") + "</p></div>";

    return '<section class="screen screen--narrow">' +
      '<div class="breadcrumb"><a href="#/lexique">' + t("Lexique", "المعجم") + "</a><span>/</span><span>" + t("Leçon", "درس") + " " + l.n + "</span></div>" +
      '<div class="page-head"><p class="eyebrow">' + t("Leçon", "درس") + " " + l.n + " · " + l.w.length + " " + t("mots", "كلمة") + "</p>" +
      '<h1 class="h1" style="font-size:clamp(1.9rem,4vw,2.9rem)">' + esc(arabic ? l.ar : l.fr) + "</h1>" +
      (arabic
        ? '<p class="lead lex-secondary" dir="ltr" lang="fr">' + esc(l.fr) + "</p>"
        : '<p class="lead ar" style="font-size:1.35rem">' + esc(l.ar) + "</p>") + "</div>" +
      '<div class="toolbar"><div class="filters">' +
      '<button type="button" class="filter' + (mode === "list" ? " is-active" : "") + '" data-action="lex-mode" data-mode="list">' + t("Liste", "قائمة") + "</button>" +
      '<button type="button" class="filter' + (mode === "flash" ? " is-active" : "") + '" data-action="lex-mode" data-mode="flash">' + t("Cartes", "بطاقات") + "</button>" +
      "</div><button type=\"button\" class=\"btn btn--sm btn--gold\" style=\"margin-left:auto\" data-action=\"start-lesson\" data-lesson=\"" + l.n + "\">" +
      t("Tester cette leçon", "اختبر هذا الدرس") + ' <span class="arrow">→</span></button></div>' +
      (mode === "flash" ? flash : list) +
      "</section>";
  }

  /* ---------- Compte ---------- */
  function dateFr(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear();
  }
  function initialsOf(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }
  function modeLabel(m) {
    const info = MODE_INFO[m];
    return info ? t(info.fr, info.ar) : m;
  }
  function cloudApi() {
    const C = window.NH_CLOUD;
    return C && typeof C.available === "function" && C.available() ? C : null;
  }
  function timeFr(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function account() {
    const p = NH.profile();
    const head = '<div class="page-head"><p class="eyebrow">' + t("Compte", "الحساب") + '</p><h1 class="h1" style="font-size:clamp(2rem,4.4vw,3.2rem)">' +
      bi("Mon compte", "حسابي") + '</h1><p class="lead">' +
      t("Votre progression, vos scores et vos sauvegardes.", "تقدّمك ونتائجك ونسخك الاحتياطية.") + "</p></div>";
    return '<section class="screen screen--narrow">' + head + (p ? accountDashboard(p) : accountSignedOut()) + "</section>";
  }

  function accountSignedOut() {
    const prog = NH.progress();
    const cloud = cloudApi();
    const cloudConfigured = !!(window.NH_CLOUD && typeof window.NH_CLOUD.configured === "function" && window.NH_CLOUD.configured());
    const guest = prog.answered
      ? '<p class="auth-guest">' + t(
          "Votre progression actuelle sur cet appareil (" + nf(prog.answered) + " questions) sera rattachée au profil créé.",
          "سيُربط تقدّمك الحالي على هذا الجهاز (" + nf(prog.answered) + " سؤالًا) بالحساب الذي تنشئه."
        ) + "</p>"
      : "";

    const googleNote = cloud
      ? t("Vous serez redirigé vers Google, puis ramené automatiquement sur le jeu.", "ستُحوَّل إلى Google ثم تُعاد تلقائيًا إلى اللعبة.")
      : (cloudConfigured
        ? t("La connexion cloud est configurée mais nécessite une adresse https (GitHub Pages, Netlify…). En local, utilisez le profil par e-mail ci-contre.", "الدخول السحابي مُهيّأ لكنه يتطلب عنوان https. محليًا، استعمل الحساب بالبريد المجاور.")
        : t("Bientôt disponible : la connexion cloud s'active dès que le jeu est publié en ligne avec Supabase (voir GUIDE.md).", "قريبًا: يُفعَّل الدخول السحابي عند نشر اللعبة على الإنترنت مع Supabase (انظر GUIDE.md)."));

    const googleBtn = cloud
      ? '<button type="button" class="btn btn--gold auth-google" data-action="cloud-google">' +
        '<span class="auth-google__g" aria-hidden="true">G</span> ' + t("Connexion Google", "الدخول بحساب Google") + "</button>"
      : '<button type="button" class="btn btn--ghost auth-google" data-action="account-google">' +
        '<span class="auth-google__g" aria-hidden="true">G</span> ' + t("Connexion Google", "الدخول بحساب Google") + "</button>";

    const emailCard = cloud
      ? '<p class="small muted">' + t("Connectez-vous avec votre e-mail et votre mot de passe, ou créez un compte en quelques secondes.", "سجّل الدخول ببريدك وكلمة المرور، أو أنشئ حسابًا في ثوانٍ.") + "</p>" +
        '<form id="cloudAuthForm" class="auth-form" novalidate>' +
        '<label class="auth-field"><span>' + t("Nom affiché (à la création)", "الاسم الظاهر (عند الإنشاء)") + '</span>' +
        '<input class="input" name="name" maxlength="40" autocomplete="name" placeholder="' + esc(t("Votre prénom", "اسمك")) + '" /></label>' +
        '<label class="auth-field"><span>' + t("Adresse e-mail", "البريد الإلكتروني") + '</span>' +
        '<input class="input" name="email" type="email" inputmode="email" autocomplete="email" required placeholder="vous@exemple.com" /></label>' +
        '<label class="auth-field"><span>' + t("Mot de passe", "كلمة المرور") + '</span>' +
        '<input class="input" name="password" type="password" minlength="6" autocomplete="current-password" required placeholder="' + esc(t("6 caractères minimum", "٦ أحرف على الأقل")) + '" /></label>' +
        '<div class="auth-actions">' +
        '<button type="submit" name="intent" value="signin" class="btn btn--gold">' + t("Se connecter", "تسجيل الدخول") + "</button>" +
        '<button type="submit" name="intent" value="signup" class="btn btn--ghost">' + t("Créer un compte", "إنشاء حساب") + "</button>" +
        "</div>" +
        '<p class="auth-error" id="authError" hidden></p>' +
        '<p class="auth-info" id="authInfo" hidden></p>' +
        "</form>" +
        '<p class="auth-note">' + t("Connexion sécurisée et progression synchronisée sur tous vos appareils.", "دخول آمن ومزامنة للتقدّم على كل أجهزتك.") + "</p>"
      : '<p class="small muted">' + t("Créez ou retrouvez votre profil local, sans mot de passe.", "أنشئ حسابك المحلي أو استعده، بلا كلمة مرور.") + "</p>" +
        '<form id="localAuthForm" class="auth-form" novalidate>' +
        '<label class="auth-field"><span>' + t("Nom affiché", "الاسم الظاهر") + '</span>' +
        '<input class="input" name="name" maxlength="40" autocomplete="name" placeholder="' + esc(t("Votre prénom", "اسمك")) + '" /></label>' +
        '<label class="auth-field"><span>' + t("Adresse e-mail", "البريد الإلكتروني") + '</span>' +
        '<input class="input" name="email" type="email" inputmode="email" autocomplete="email" required placeholder="vous@exemple.com" /></label>' +
        '<button type="submit" class="btn btn--gold">' + t("Continuer", "متابعة") + "</button>" +
        '<p class="auth-error" id="authError" hidden></p>' +
        "</form>" +
        '<p class="auth-note">' + t("Le nom n'est demandé qu'à la première connexion. Aucune donnée ne quitte cet appareil.", "لا يُطلب الاسم إلا عند أول دخول. لا تغادر أي بيانات هذا الجهاز.") + "</p>";

    const helpNote = cloud
      ? '<div class="panel account-note">' +
        '<h3 class="h3">' + t("Un compte, tous vos appareils", "حساب واحد، كل أجهزتك") + '</h3>' +
        '<ul class="account-list">' +
        "<li>" + t("Votre progression est enregistrée dans votre compte et retrouvée sur tout appareil connecté.", "يُحفظ تقدّمك في حسابك وتجده على كل جهاز متصل.") + "</li>" +
        "<li>" + t("Choisissez Google en un clic, ou un e-mail avec mot de passe.", "اختر Google بنقرة، أو بريدًا إلكترونيًا مع كلمة مرور.") + "</li>" +
        "<li>" + t("Vous pouvez exporter vos données ou les supprimer à tout moment depuis le tableau de bord.", "يمكنك تصدير بياناتك أو حذفها في أي وقت من لوحة التقدّم.") + "</li>" +
        "</ul></div>"
      : '<div class="panel account-note">' +
        '<h3 class="h3">' + t("Pourquoi un profil local ?", "لماذا حساب محلي؟") + '</h3>' +
        '<ul class="account-list">' +
        "<li>" + t("Retrouvez votre progression après avoir fermé le navigateur.", "استعد تقدّمك بعد إغلاق المتصفح.") + "</li>" +
        "<li>" + t("Exportez un fichier de sauvegarde et importez-le sur un autre appareil.", "صدّر ملف نسخة احتياطية واستورده على جهاز آخر.") + "</li>" +
        "<li>" + t("La connexion Google et la synchronisation automatique s'activent en publiant le jeu avec Supabase.", "يُفعَّل الدخول بحساب Google والمزامنة التلقائية بنشر اللعبة مع Supabase.") + "</li>" +
        "</ul></div>";

    return '<div class="auth-grid">' +
      '<div class="auth-card">' +
      '<span class="auth-card__badge auth-card__badge--google" aria-hidden="true">G</span>' +
      '<h2 class="h3">' + t("Continuer avec Google", "المتابعة بحساب Google") + '</h2>' +
      '<p class="small muted">' + t("Connexion en un clic et progression synchronisée entre vos appareils.", "دخول بنقرة واحدة ومزامنة التقدّم بين أجهزتك.") + '</p>' +
      googleBtn +
      '<p class="auth-note">' + googleNote + "</p>" +
      "</div>" +
      '<div class="auth-card">' +
      '<span class="auth-card__badge" aria-hidden="true">@</span>' +
      '<h2 class="h3">' + t("Continuer avec mon e-mail", "المتابعة بالبريد الإلكتروني") + '</h2>' +
      emailCard +
      "</div>" +
      "</div>" +
      guest +
      helpNote;
  }

  function accountDashboard(p) {
    const st = NH.accountStats();
    const passed = st.stations.filter(function (s) { return s.passed; }).length;
    const dailyDone = st.daily && st.daily.done === NH.todayKey();
    const dailyTxt = dailyDone ? nf(st.daily.score || 0) + " " + t("points", "نقطة") : t("À faire", "لم يُنجز");
    const since = dateFr(p.createdAt);
    const C = window.NH_CLOUD;
    const ci = C && typeof C.signedIn === "function" && C.signedIn() ? C.info() : null;
    const syncMeta = ci
      ? (ci.error
        ? t("Compte cloud — synchronisation à reprendre", "حساب سحابي — المزامنة للاستئناف")
        : t("Compte synchronisé", "حساب متزامن") + (ci.lastSync ? " · " + t("dernière synchro à ", "آخر مزامنة ") + timeFr(ci.lastSync) : ""))
      : t("Profil local", "حساب محلي") + (since ? " · " + t("depuis le ", "منذ ") + since : "");
    const headActions =
      (ci ? '<span class="chip chip--green">☁ ' + t("Synchronisé", "متزامن") + "</span>" : '<span class="chip">' + t("Local", "محلي") + "</span>") +
      (ci ? '<button type="button" class="btn btn--sm btn--ghost" data-action="account-sync">' + t("Synchroniser", "مزامنة") + "</button>" : "") +
      '<button type="button" class="btn btn--sm btn--ghost" data-action="account-signout">' + t("Se déconnecter", "تسجيل الخروج") + "</button>";
    const cloudNote = ci
      ? '<div class="account-cloud"><span class="chip chip--green">☁ Cloud</span><p>' +
        t("Votre progression est sauvegardée dans votre compte et se synchronise automatiquement après chaque réponse. Connectez-vous avec le même compte (Google ou e-mail) sur un autre appareil pour la retrouver.",
          "يُحفظ تقدّمك في حسابك ويُزامَن تلقائيًا بعد كل إجابة. سجّل الدخول بالحساب نفسه (Google أو البريد) على جهاز آخر لتجده.") +
        "</p></div>"
      : '<div class="account-cloud"><span class="chip chip--blue">Cloud</span><p>' +
        t("La synchronisation automatique entre appareils (Google et e-mail) s'active en publiant le jeu avec Supabase. En attendant, le fichier d'export est votre sauvegarde portable.",
          "تُفعَّل المزامنة التلقائية بين الأجهزة (Google والبريد) بنشر اللعبة مع Supabase. حتى ذلك الحين، ملف التصدير هو نسختك المحمولة.") +
        "</p></div>";

    const kpis = [
      { n: st.coverage + "%", l: t("Programme couvert", "من البرنامج"), meta: nf(st.answered) + " / " + nf(st.total) + " " + t("questions", "سؤالًا") },
      { n: st.pct + "%", l: t("Taux de réussite", "نسبة الصحيح"), meta: nf(st.ok) + " " + t("bonnes réponses", "إجابة صحيحة") },
      { n: nf(st.points), l: t("Points cumulés", "مجموع النقاط"), meta: t("meilleur score", "أفضل نتيجة") + " : " + nf(st.bestScore) },
      { n: nf(st.games), l: t("Parties enregistrées", "جولات محفوظة"), meta: t("40 dernières", "آخر ٤٠") },
      { n: passed + " / 8", l: t("Stations validées", "محطات مُجازة"), meta: t("seuil de 70 %", "عتبة ٧٠٪") },
      { n: dailyTxt, l: t("Défi du jour", "تحدي اليوم"), meta: dailyDone ? t("terminé", "مُنجز") : t("7 questions", "٧ أسئلة") }
    ].map(function (k) {
      return '<div class="account-kpi"><span class="account-kpi__n">' + k.n + '</span><span class="account-kpi__l">' + k.l + "</span><span class=\"account-kpi__meta\">" + k.meta + "</span></div>";
    }).join("");

    const stationRows = st.stations.map(function (s) {
      const pctSeen = s.total ? Math.round((s.seen / s.total) * 100) : 0;
      const badge = s.best == null
        ? '<span class="chip">' + t("Non jouée", "لم تُلعب") + "</span>"
        : '<span class="chip ' + (s.passed ? "chip--green" : "chip--gold") + '">' + s.best + " %</span>";
      return '<div class="account-station">' +
        '<span class="account-station__glyph" aria-hidden="true">' + esc(s.glyph) + "</span>" +
        '<div class="account-station__body">' +
        '<div class="account-station__head"><b>' + esc(t(s.fr, s.ar)) + "</b><span>" + nf(s.seen) + " / " + nf(s.total) + " " + t("questions vues", "سؤالًا") + "</span></div>" +
        '<div class="progress__bar"><span class="progress__fill" style="width:' + pctSeen + '%"></span></div>' +
        "</div>" + badge + "</div>";
    }).join("");

    const kinds = [
      { key: "grammar", label: t("Grammaire", "النحو") },
      { key: "vocab", label: t("Vocabulaire", "المفردات") }
    ].map(function (k) {
      const d = st.byKind[k.key];
      const pct = d.total ? Math.round((d.seen / d.total) * 100) : 0;
      return '<div class="account-kind"><div class="account-kind__head"><span>' + k.label + "</span><span>" + nf(d.seen) + " / " + nf(d.total) + "</span></div>" +
        '<div class="progress__bar"><span class="progress__fill" style="width:' + pct + '%"></span></div></div>';
    }).join("");

    const modeKeys = Object.keys(st.modes).sort(function (a, b) { return st.modes[b].count - st.modes[a].count; });
    const modeRows = modeKeys.length ? modeKeys.map(function (m) {
      const d = st.modes[m];
      return "<tr><td>" + esc(modeLabel(m)) + '</td><td class="score">' + nf(d.count) + "</td><td>" + nf(d.best) + "</td><td>" + nf(Math.round(d.sum / d.count)) + "</td></tr>";
    }).join("") : '<tr><td colspan="4"><div class="empty"><p>' + t("Aucune partie enregistrée pour l'instant.", "لا جولة محفوظة بعد.") + "</p></div></td></tr>";

    const recentRows = st.recent.length ? st.recent.map(function (e) {
      return "<tr><td>" + esc(modeLabel(e.mode)) + '</td><td class="score">' + nf(e.score) + "</td><td>" + (e.pct || 0) + '%</td><td class="date">' + todayFr(e.date) + "</td></tr>";
    }).join("") : "";

    return '<div class="account-head">' +
      '<div class="account-avatar" aria-hidden="true">' + esc(initialsOf(p.name)) + "</div>" +
      '<div class="account-head__body"><h2 class="h2">' + esc(p.name) + "</h2>" +
      '<p class="account-head__mail" dir="ltr">' + esc(p.email) + "</p>" +
      '<p class="account-head__meta">' + esc(syncMeta) + "</p>" +
      (ci && ci.error ? '<p class="auth-error">' + t("La synchronisation a échoué. Vos données restent sur cet appareil ; réessayez avec « Synchroniser ».", "فشلت المزامنة. بياناتك باقية على هذا الجهاز؛ أعد المحاولة بـ«مزامنة».") + "</p>" : "") +
      "</div>" +
      '<div class="account-head__actions">' + headActions + "</div></div>" +

      '<div class="account-kpis">' + kpis + "</div>" +

      '<div class="account-grid">' +
      '<div class="panel account-panel"><h3 class="h3">' + t("Par station", "حسب المحطة") + '</h3><div class="account-stations">' + stationRows + "</div></div>" +
      '<div class="panel account-panel"><h3 class="h3">' + t("Par contenu", "حسب المحتوى") + '</h3><div class="account-kinds">' + kinds + "</div>" +
      '<div class="account-kinds__meta"><span>' + t("Questions vues", "أسئلة شوهدت") + " : <b>" + nf(st.answered) + "</b></span><span>" + t("Réussite", "الصحيح") + " : <b>" + st.pct + "%</b></span></div>" +
      '<a class="btn btn--sm btn--ghost" style="margin-top:14px" href="#/atelier">' + t("Ouvrir l'atelier", "افتح الورشة") + "</a></div>" +
      "</div>" +

      '<div class="panel account-panel"><div class="account-panel__head"><h3 class="h3">' + t("Par mode de jeu", "حسب نمط اللعب") + '</h3><span class="small muted">' + t("40 dernières parties", "آخر ٤٠ جولة") + '</span></div>' +
      '<div style="overflow-x:auto"><table class="board-table"><thead><tr><th>' + t("Mode", "النمط") + "</th><th>" + t("Parties", "جولات") + "</th><th>" + t("Meilleur score", "أفضل نتيجة") + "</th><th>" + t("Moyenne", "المتوسط") + "</th></tr></thead><tbody>" + modeRows + "</tbody></table></div></div>" +

      (recentRows ? '<div class="panel account-panel"><div class="account-panel__head"><h3 class="h3">' + t("Dernières parties", "آخر الجولات") + '</h3><a class="small" href="#/leaderboard">' + t("Tout le classement", "كل الترتيب") + " →</a></div>" +
        '<div style="overflow-x:auto"><table class="board-table"><thead><tr><th>' + t("Mode", "النمط") + "</th><th>" + t("Score", "النقاط") + "</th><th>" + t("Précision", "الدقة") + "</th><th>" + t("Date", "التاريخ") + "</th></tr></thead><tbody>" + recentRows + "</tbody></table></div></div>" : "") +

      '<div class="panel account-panel account-tools">' +
      '<div><h3 class="h3">' + t("Sauvegarde et données", "النسخ والبيانات") + '</h3>' +
      '<p class="small muted">' + t("Exportez votre progression dans un fichier JSON, ou restaurez une sauvegarde. La fusion conserve ce qui existe déjà.", "صدّر تقدّمك في ملف JSON أو استعد نسخة. يحتفظ الدمج بما هو موجود.") + "</p></div>" +
      '<div class="account-tools__actions">' +
      '<button type="button" class="btn btn--sm btn--gold" data-action="account-export">' + t("Exporter", "تصدير") + "</button>" +
      '<button type="button" class="btn btn--sm btn--ghost" data-action="account-import">' + t("Importer", "استيراد") + "</button>" +
      '<button type="button" class="btn btn--sm btn--ghost account-danger" data-action="account-reset">' + t("Réinitialiser", "تصفير") + "</button>" +
      "</div>" +
      '<input type="file" id="importFile" accept=".json,application/json" hidden />' +
      "</div>" +

      cloudNote;
  }

  function importModal(info) {
    const c = info.counts || {};
    const lines = [];
    if (c.seen) lines.push(nf(c.seen) + " " + t("questions répondues", "سؤالًا مُجابًا"));
    if (c.stations) lines.push(nf(c.stations) + " " + t("stations renseignées", "محطة مسجلة"));
    if (c.board) lines.push(nf(c.board) + " " + t("parties", "جولة"));
    if (c.daily) lines.push(t("défi du jour", "تحدي اليوم"));
    return '<div class="rule-detail">' +
      '<div class="rule-detail__top"><span class="chip chip--gold">' + t("Sauvegarde", "نسخة احتياطية") + "</span></div>" +
      '<h2 class="rule-detail__title" id="modalTitle">' + t("Importer une sauvegarde", "استيراد نسخة احتياطية") + "</h2>" +
      '<p class="rule-detail__def">' + t("Le fichier contient :", "يحتوي الملف على:") + " " + lines.join(" · ") + "</p>" +
      '<p class="rule-detail__note">' + t("« Fusionner » ajoute la sauvegarde à votre progression actuelle. « Remplacer » écrase la progression de ce profil.", "«دمج» يضيف النسخة إلى تقدّمك الحالي. «استبدال» يمحو تقدّم هذا الحساب.") + "</p>" +
      '<div class="rule-detail__actions">' +
      '<button type="button" class="btn btn--gold" data-action="import-merge">' + t("Fusionner", "دمج") + "</button>" +
      '<button type="button" class="btn btn--ghost" data-action="import-replace">' + t("Remplacer", "استبدال") + "</button>" +
      "</div></div>";
  }

  function confirmModal(opts) {
    return '<div class="rule-detail">' +
      '<h2 class="rule-detail__title" id="modalTitle">' + esc(opts.title) + "</h2>" +
      '<p class="rule-detail__def">' + esc(opts.text) + "</p>" +
      '<div class="rule-detail__actions">' +
      '<button type="button" class="btn ' + (opts.danger ? "btn--ghost account-danger" : "btn--gold") + '" data-action="' + esc(opts.action) + '">' + esc(opts.label) + "</button>" +
      '<button type="button" class="btn btn--ghost" data-action="close-modal">' + t("Annuler", "إلغاء") + "</button>" +
      "</div></div>";
  }

  /* ---------- Leaderboard ---------- */
  function leaderboard() {
    const rows = NH.board();
    const body = rows.length ? rows.map(function (e, i) {
      const m = MODE_INFO[e.mode] ? MODE_INFO[e.mode].fr : e.mode;
      return "<tr><td>" + (i + 1) + '</td><td class="mode">' + esc(m) + '</td><td>' + esc(e.name || t("Solo", "فردي")) +
        '</td><td class="score">' + nf(e.score) + '</td><td class="date">' + todayFr(e.date) + "</td></tr>";
    }).join("") : '<tr><td colspan="5"><div class="empty"><span class="empty__glyph">◇</span><p>' + t("Aucun score enregistré pour l'instant.", "لا نتيجة محفوظة بعد.") + "</p></div></td></tr>";

    return '<section class="screen screen--narrow">' +
      '<div class="page-head"><p class="eyebrow">' + t("Classement", "الترتيب") + '</p><h1 class="h1" style="font-size:clamp(2rem,4.4vw,3.2rem)">' +
      bi("Classement local", "الترتيب المحلي") + '</h1><p class="lead">' +
      t("Les scores sont enregistrés sur cet appareil uniquement, sans compte ni réseau.", "تُحفظ النتائج على هذا الجهاز فقط، بلا حساب ولا شبكة.") + "</p></div>" +
      '<div class="panel" style="padding:6px 6px 2px;overflow-x:auto"><table class="board-table"><thead><tr><th>#</th><th>' + t("Mode", "النمط") + "</th><th>" +
      t("Nom", "الاسم") + "</th><th>" + t("Score", "النقاط") + "</th><th>" + t("Date", "التاريخ") + "</th></tr></thead><tbody>" + body + "</tbody></table></div>" +
      (rows.length ? '<div style="margin-top:16px"><button type="button" class="btn btn--sm btn--ghost" data-action="reset-board">' + t("Réinitialiser le classement", "تصفير الترتيب") + "</button></div>" : "") +
      "</section>";
  }

  /* ---------- About ---------- */
  function about() {
    const totalQ = NH.allQuestions().length;
    return '<section class="screen screen--narrow">' +
      '<div class="page-head"><p class="eyebrow">' + t("À propos", "حول") + '</p><h1 class="h1" style="font-size:clamp(2rem,4.4vw,3.2rem)">' +
      bi("À propos du jeu", "حول اللعبة") + "</h1></div>" +
      '<div class="panel prose">' +
      '<p class="fr-text" dir="ltr" lang="fr">' + esc(NH.T["about.p1"].fr) + '</p><p class="ar-text ar">' + esc(NH.T["about.p1"].ar) + "</p>" +
      "<h3>" + t("Les 42 fiches", "البطاقات ٤٢") + "</h3>" +
      '<p class="fr-text" dir="ltr" lang="fr">' + esc(NH.T["about.p2"].fr) + '</p><p class="ar-text ar">' + esc(NH.T["about.p2"].ar) + "</p>" +
      "<h3>" + t("Le lexique", "المعجم") + "</h3>" +
      '<p class="fr-text" dir="ltr" lang="fr">' + esc(NH.T["about.p3"].fr) + '</p><p class="ar-text ar">' + esc(NH.T["about.p3"].ar) + "</p>" +
      "<h3>" + t("Exactitude", "الدقة") + "</h3>" +
      '<p class="fr-text" dir="ltr" lang="fr">' + esc(NH.T["about.p4"].fr) + '</p><p class="ar-text ar">' + esc(NH.T["about.p4"].ar) + "</p>" +
      "<h3>" + t("Contenu en chiffres", "المحتوى بالأرقام") + "</h3>" +
      '<div class="stats" style="margin-top:0"><div class="stat"><span class="stat__n">42</span><span class="stat__l">' + t("Règles", "قاعدة") + "</span></div>" +
      '<div class="stat"><span class="stat__n">23</span><span class="stat__l">' + t("Leçons", "درسًا") + "</span></div>" +
      '<div class="stat"><span class="stat__n">314</span><span class="stat__l">' + t("Mots", "كلمة") + "</span></div>" +
      '<div class="stat"><span class="stat__n">' + nf(totalQ) + '</span><span class="stat__l">' + t("Questions", "سؤالًا") + "</span></div></div>" +
      "<h3>" + t("Sources", "المصادر") + "</h3>" +
      '<ul class="source-list"><li><b>' + t("Grammaire", "النحو") + " :</b> " +
      t("« Les règles de grammaire de la méthode de Médine (Tome 1) — 42 fiches », arabereussite.com, v4.2 (avril 2022).",
        "«قواعد النحو لمنهج المدينة (الجزء الأول) — ٤٢ بطاقة»، arabereussite.com، الإصدار ٤٫٢ (أبريل ٢٠٢٢).") + "</li>" +
      '<li><b>' + t("Vocabulaire", "المفردات") + " :</b> " +
      t("Listes de vocabulaire du « Tome 1 de Médine — Livre de grammaire », transcrites et regroupées par leçon.",
        "قوائم مفردات «الجزء الأول من المدينة — كتاب النحو»، منقولة ومجمّعة حسب الدروس.") + "</li></ul>" +
      "<h3>" + t("Clavier", "لوحة المفاتيح") + "</h3>" +
      '<p><span class="kbd">1</span>–<span class="kbd">4</span> ' + t("pour répondre", "للجواب") + " · <span class=\"kbd\">Entrée</span> " +
      t("pour continuer", "للمتابعة") + ' · <span class="kbd">Échap</span> ' + t("pour fermer", "للإغلاق") + ".</p>" +
      "<h3>" + t("Indépendance", "الاستقلالية") + "</h3>" +
      '<p class="small muted">' + t("Jeu éducatif indépendant, sans affiliation institutionnelle. Il ne remplace ni le cours d'un professeur ni l'étude du manuel.",
        "لعبة تعليمية مستقلة، غير مرتبطة بمؤسسة. لا تغني عن درس الأستاذ ولا عن دراسة الكتاب.") + "</p>" +
      "</div></section>";
  }

  function notFound() {
    return '<section class="screen screen--narrow"><div class="empty"><span class="empty__glyph">◇</span>' +
      "<h1 class=\"h2\">" + t("Page introuvable", "الصفحة غير موجودة") + "</h1><p>" + t("Le lien demandé n'existe pas.", "الرابط المطلوب غير موجود.") + "</p>" +
      '<a class="btn btn--gold" href="#/">' + t("Retour à l'accueil", "العودة إلى الرئيسية") + "</a></div></section>";
  }

  window.NH_VIEW = {
    MODE_INFO: MODE_INFO, SETUP: SETUP,
    home: home, play: play, setup: setup, quiz: quiz, results: results,
    atelier: atelier, codex: codex, lex: lex, lexLesson: lexLesson,
    leaderboard: leaderboard, account: account, about: about, notFound: notFound,
    ruleModal: ruleModal, stationModal: stationModal,
    importModal: importModal, confirmModal: confirmModal,
    norm: norm, t: t, bi: bi
  };
})();
