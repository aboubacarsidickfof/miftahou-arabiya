/* =========================================================
   App — routeur, moteur de partie, interactions
   ========================================================= */
(function () {
  "use strict";

  const NH = window.NH;
  const V = window.NH_VIEW;
  const appEl = document.getElementById("app");
  const modalEl = document.getElementById("modal");
  const toastBox = document.getElementById("toasts");

  const state = {
    route: { name: "home", seg: [], params: new URLSearchParams("") },
    quiz: null,
    timerId: null,
    codexStation: "all",
    codexQuery: "",
    lexQuery: "",
    lexMode: "list",
    flashIdx: 0,
    flashFlip: false,
    importPayload: null,
    drafts: {}
  };

  function t(fr, ar) { return V.t(fr, ar); }

  /* ---------- Toasts ---------- */
  function toast(msg, type) {
    if (!toastBox) return;
    const el = document.createElement("div");
    el.className = "toast" + (type ? " toast--" + type : "");
    el.textContent = msg;
    toastBox.appendChild(el);
    setTimeout(function () { el.classList.add("is-out"); }, 2600);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3000);
  }

  /* ---------- Langue ---------- */
  function applyLang() {
    const l = NH.getLang();
    document.body.classList.remove("lang-dual", "lang-fr", "lang-ar");
    document.body.classList.add("lang-" + l);
    document.documentElement.lang = l === "ar" ? "ar" : "fr";
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.lang === l);
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = NH.t(el.dataset.i18n);
    });
    const snd = document.getElementById("soundToggle");
    if (snd) snd.setAttribute("aria-pressed", String(!!NH.load().sound));
  }

  /* ---------- Modales ---------- */
  function openModal(html, label) {
    if (!modalEl) return;
    modalEl.innerHTML =
      '<div class="modal__backdrop" data-action="close-modal"></div>' +
      '<div class="modal__panel" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-label="' + NH.esc(label || "") + '">' +
      '<button type="button" class="modal__close" data-action="close-modal" aria-label="' + t("Fermer", "إغلاق") + '">✕</button>' +
      html + "</div>";
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    const btn = modalEl.querySelector(".modal__close");
    if (btn) btn.focus();
  }
  function hideModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    modalEl.innerHTML = "";
    document.body.classList.remove("modal-open");
  }
  function closeModal() {
    if (!modalEl || modalEl.hidden) return;
    hideModal();
    if (state.route.name === "codex" && state.route.seg[1]) {
      history.replaceState(null, "", "#/codex");
      state.route.seg = ["codex"];
    }
  }

  /* ---------- Timer ---------- */
  function stopTimer() {
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }
  function updateTimerDom() {
    const el = document.getElementById("quizTimer");
    if (!el || !state.quiz) return;
    const left = Math.max(0, state.quiz.timeLeft);
    el.textContent = left + " s";
    el.classList.toggle("is-low", left <= 10);
  }
  function startTimer() {
    stopTimer();
    const qz = state.quiz;
    if (!qz || !qz.timer || qz.phase !== "ask") return;
    updateTimerDom();
    state.timerId = setInterval(function () {
      const q = state.quiz;
      if (!q || q.phase !== "ask") { stopTimer(); return; }
      q.timeLeft -= 1;
      updateTimerDom();
      if (q.timeLeft <= 0) {
        stopTimer();
        answer(-1);
      }
    }, 1000);
  }

  /* ---------- Construction d'une partie ---------- */
  function randSeed() { return Math.floor(Math.random() * 1000000000); }

  function itemsFor(cfg) {
    if (cfg.weakItems && cfg.weakItems.length) {
      return cfg.weakItems.map(function (q, i) {
        return NH.prepare(q, NH.hashStr("weak" + (cfg.seed || 1) + "#" + q.i + "#" + i));
      });
    }
    if (cfg.mode === "daily") return NH.dailyQuiz().items;
    if (cfg.mode === "atelier") {
      const st = NH.STATIONS.filter(function (s) { return s.id === cfg.station; })[0];
      return st ? NH.buildQuiz({ rules: st.rules, count: cfg.count || 10, seed: cfg.seed }) : [];
    }
    if (cfg.rule) return NH.buildQuiz({ rule: cfg.rule, count: cfg.count || 10, level: cfg.level || null, seed: cfg.seed });
    if (cfg.lesson) return NH.buildQuiz({ lesson: cfg.lesson, count: cfg.count || 10, seed: cfg.seed });
    return NH.buildQuiz({
      source: cfg.source || "all",
      level: cfg.level || null,
      count: cfg.count || 10,
      seed: cfg.seed
    });
  }

  function makeQuiz(cfg, sig) {
    const items = itemsFor(cfg);
    if (!items.length) return null;
    const names = (cfg.players && cfg.players.length ? cfg.players : [cfg.name || t("Vous", "أنت")]);
    const qz = {
      mode: cfg.mode || "training",
      items: items,
      idx: 0,
      phase: "ask",
      chosen: null,
      players: names.map(function (n) {
        return { name: (n || t("Joueur", "لاعب")).replace(/~/g, "-"), score: 0, streak: 0, correct: 0, answered: 0 };
      }),
      answers: [],
      timer: !!cfg.timer,
      timeLeft: 45,
      station: cfg.station || "",
      playerName: cfg.name || "",
      saved: false,
      sig: sig
    };
    qz.replayConfig = {
      mode: qz.mode,
      source: cfg.source,
      level: cfg.level,
      count: cfg.count,
      rule: cfg.rule,
      lesson: cfg.lesson,
      station: cfg.station,
      players: names.slice(),
      name: cfg.name,
      timer: cfg.timer,
      weakItems: cfg.weakItems || null
    };
    return qz;
  }

  function paramsFor(cfg, seed) {
    const p = new URLSearchParams();
    p.set("mode", cfg.mode || "training");
    p.set("seed", String(seed));
    if (cfg.count) p.set("count", String(cfg.count));
    if (cfg.source) p.set("source", cfg.source);
    if (cfg.level) p.set("level", String(cfg.level));
    if (cfg.rule) p.set("rule", String(cfg.rule));
    if (cfg.lesson) p.set("lesson", String(cfg.lesson));
    if (cfg.station) p.set("station", cfg.station);
    if (cfg.timer) p.set("timer", "1");
    if (cfg.players && cfg.players.length) p.set("players", cfg.players.join("~"));
    if (cfg.name) p.set("name", cfg.name);
    return p;
  }

  function startQuiz(cfg) {
    const seed = cfg.seed || randSeed();
    cfg.seed = seed;
    const qs = paramsFor(cfg, seed).toString();
    const sig = "#/quiz?" + qs;
    let qz;
    if (cfg.weakItems) {
      qz = makeQuiz(cfg, sig + "&weak=1");
    } else {
      qz = makeQuiz(cfg, sig);
    }
    if (!qz) {
      toast(t("Aucune question dans cette sélection.", "لا سؤال في هذا الاختيار."), "bad");
      return;
    }
    state.quiz = qz;
    location.hash = qz.sig;
    if (location.hash === qz.sig) router(false);
  }

  function quizFromParams(params, raw) {
    const cfg = {
      mode: params.get("mode") || "training",
      seed: +(params.get("seed") || 0) || randSeed(),
      count: +(params.get("count") || 10),
      source: params.get("source") || "all",
      level: +(params.get("level") || 0) || 0,
      rule: params.get("rule") ? +params.get("rule") : null,
      lesson: params.get("lesson") ? +params.get("lesson") : null,
      station: params.get("station") || "",
      timer: params.get("timer") === "1",
      players: (params.get("players") || "").split("~").filter(Boolean),
      name: params.get("name") || ""
    };
    const qz = makeQuiz(cfg, raw);
    if (qz) state.quiz = qz;
    return qz;
  }

  /* ---------- Réponse / suite ---------- */
  function answer(choice) {
    const qz = state.quiz;
    if (!qz || qz.phase !== "ask") return;
    const q = qz.items[qz.idx];
    if (!q) return;
    const correct = choice === q.a;
    const turn = qz.idx % qz.players.length;
    const player = qz.players[turn];
    let pts = 0;
    let bonus = false;
    if (correct) {
      player.streak += 1;
      pts = NH.points(q);
      if (player.streak % 5 === 0) { pts += 20; bonus = true; }
      player.score += pts;
      player.correct += 1;
    } else {
      player.streak = 0;
    }
    player.answered += 1;
    qz.answers.push({ q: q, chosen: choice, correct: correct, player: turn, pts: pts });
    qz.phase = "answered";
    qz.chosen = choice;
    NH.markAnswer(q.i, correct);
    stopTimer();
    NH.sound(correct ? 880 : 196, correct ? 0.16 : 0.26);
    paintQuiz();
    if (bonus) toast(t("Série de 5 : bonus +20 !", "خمس متتالية: مكافأة +٢٠!"), "ok");
  }

  function nextQuestion() {
    const qz = state.quiz;
    if (!qz || qz.phase !== "answered") return;
    if (qz.idx + 1 < qz.items.length) {
      qz.idx += 1;
      qz.phase = "ask";
      qz.chosen = null;
      qz.timeLeft = 45;
      paintQuiz();
      startTimer();
    } else {
      finishQuiz();
    }
  }

  function paintQuiz() {
    if (!state.quiz) return;
    appEl.innerHTML = V.quiz(state.quiz);
    setNav("play");
    startTimer();
  }

  function finishQuiz() {
    const qz = state.quiz;
    if (!qz) return;
    stopTimer();
    const total = qz.items.length;
    const correct = qz.answers.filter(function (a) { return a.correct; }).length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const best = qz.players.slice().sort(function (a, b) { return b.score - a.score; })[0];
    const solo = qz.players.length === 1;

    if (qz.mode === "atelier" && qz.station) {
      const st = NH.STATIONS.filter(function (s) { return s.id === qz.station; })[0];
      if (st) {
        const was = NH.stationPassed(st);
        NH.recordStation(st, pct);
        if (pct >= 70 && !was) toast(t("Station validée ! La suivante est ouverte.", "أُجيزت المحطة! التالية مفتوحة."), "ok");
      }
    }
    if (qz.mode === "daily") NH.markDaily(best.score, pct);
    if (!qz.saved) {
      NH.addScore({
        mode: qz.mode,
        name: solo ? (qz.playerName || t("Solo", "فردي")) : best.name,
        score: best.score,
        total: total,
        correct: correct,
        pct: pct
      });
      qz.saved = true;
    }
    location.hash = "#/results";
    if (location.hash === "#/results") router(false);
  }

  function quitQuiz() {
    stopTimer();
    state.quiz = null;
    toast(t("Partie quittée.", "تمت مغادرة الجولة."));
    go("#/play");
  }

  function retryWeak() {
    const qz = state.quiz;
    if (!qz) return;
    const wrong = qz.answers.filter(function (a) { return !a.correct; }).map(function (a) { return a.q; });
    if (!wrong.length) { toast(t("Aucune erreur à réviser.", "لا خطأ للمراجعة."), "ok"); return; }
    startQuiz({
      mode: "review",
      count: Math.min(10, wrong.length),
      weakItems: wrong.slice(0, 10),
      players: qz.players.map(function (p) { return p.name; }),
      name: qz.playerName,
      timer: false,
      seed: randSeed()
    });
  }

  /* ---------- Lecture du formulaire ---------- */
  function readDraft(form) {
    const fd = new FormData(form);
    const mode = form.dataset.mode;
    const d = {
      source: fd.get("source") || "all",
      level: +(fd.get("level") || 0),
      count: +(fd.get("count") || 0),
      timer: fd.get("timer") === "on",
      name: fd.get("name") || "",
      pcount: +(fd.get("pcount") || 0),
      players: fd.getAll("player").map(function (x) { return String(x || ""); })
    };
    if (mode === "daily") { d.source = "all"; d.level = 0; d.count = 7; }
    return d;
  }

  function updateAvailability(form) {
    const hint = form.querySelector("#availCount");
    if (!hint) return;
    const fd = new FormData(form);
    const mode = form.dataset.mode;
    if (mode === "daily") { hint.textContent = "7"; return; }
    const source = fd.get("source") || "all";
    const level = +(fd.get("level") || 0);
    const n = NH.available({ source: source, level: level || null });
    hint.textContent = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.setAttribute("aria-disabled", n ? "false" : "true");
  }

  function bindSetup() {
    const form = document.getElementById("setupForm");
    if (!form) return;
    updateAvailability(form);
  }

  function launchSetup(form) {
    const mode = form.dataset.mode;
    const d = readDraft(form);
    state.drafts[mode] = d;
    const cfg = {
      mode: mode,
      source: d.source,
      level: d.level || 0,
      count: d.count || (V.SETUP[mode] ? V.SETUP[mode].count : 10),
      timer: !!d.timer,
      playerName: d.name,
      name: d.name,
      seed: randSeed()
    };
    if (mode === "duel" || mode === "multi") {
      const arr = d.players.slice(0, mode === "duel" ? 2 : (d.pcount || 3)).filter(Boolean);
      while (arr.length < (mode === "duel" ? 2 : (d.pcount || 3))) arr.push(t("Joueur", "لاعب") + " " + (arr.length + 1));
      cfg.players = arr;
    }
    if (mode === "daily") { cfg.count = 7; cfg.timer = false; }
    if (NH.available({ source: cfg.source, level: cfg.level || null }) === 0 && mode !== "daily") {
      toast(t("Aucune question dans cette sélection.", "لا سؤال في هذا الاختيار."), "bad");
      return;
    }
    startQuiz(cfg);
  }

  /* ---------- Navigation ---------- */
  function go(hash) {
    if (location.hash === hash) { router(false); return; }
    location.hash = hash;
  }

  function setNav(key) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("is-active", a.dataset.nav === key);
    });
  }

  function parseHash() {
    const raw = location.hash.replace(/^#/, "") || "/";
    const parts = raw.split("?");
    const path = (parts[0] || "/").replace(/\/+$/, "") || "/";
    const seg = path.split("/").filter(Boolean);
    return {
      raw: raw,
      name: seg[0] || "home",
      seg: seg,
      params: new URLSearchParams(parts[1] || "")
    };
  }

  function render(keepScroll) {
    const r = state.route;
    const name = r.name;
    let html = "";
    let navKey = "home";
    let modal = null;

    if (name === "home" || name === "index") {
      html = V.home();
      navKey = "home";
    } else if (name === "play") {
      html = V.play();
      navKey = "play";
    } else if (name === "setup") {
      const mode = r.seg[1] || "training";
      html = V.setup(mode, state.drafts[mode]);
      navKey = "play";
    } else if (name === "quiz") {
      if (!state.quiz) { go("#/play"); return; }
      html = V.quiz(state.quiz);
      navKey = "play";
    } else if (name === "results") {
      if (!state.quiz) { go("#/play"); return; }
      html = V.results(state.quiz);
      navKey = "play";
    } else if (name === "atelier") {
      html = V.atelier();
      navKey = "atelier";
    } else if (name === "codex") {
      html = V.codex(state);
      navKey = "codex";
      if (r.seg[1]) {
        const n = +r.seg[1];
        if (NH.rule(n)) modal = V.ruleModal(n);
      }
    } else if (name === "lexique" || name === "lex") {
      if (r.seg[1]) {
        html = V.lexLesson(+r.seg[1], state);
        navKey = "lexique";
      } else {
        html = V.lex(state);
        navKey = "lexique";
      }
    } else if (name === "leaderboard") {
      html = V.leaderboard();
      navKey = "leaderboard";
    } else if (name === "account") {
      html = V.account();
      navKey = "account";
    } else if (name === "about") {
      html = V.about();
      navKey = "about";
    } else {
      html = V.notFound();
      navKey = "";
    }

    appEl.innerHTML = html;
    document.body.classList.toggle("is-quiz", name === "quiz");
    setNav(navKey);
    bindRoute();
    if (!keepScroll) window.scrollTo(0, 0);
    if (modal) openModal(modal, t("Fiche de règle", "بطاقة قاعدة"));
  }

  function bindRoute() {
    const r = state.route;
    if (r.name === "setup") bindSetup();
    if (r.name === "quiz") startTimer();
    if (r.name === "codex") {
      const input = document.getElementById("codexSearch");
      if (input) input.addEventListener("input", function () {
        state.codexQuery = input.value;
        applyCodexFilter();
      });
      applyCodexFilter();
    }
    if (r.name === "lexique" || r.name === "lex") {
      if (!r.seg[1]) {
        const input = document.getElementById("lexSearch");
        if (input) input.addEventListener("input", function () {
          state.lexQuery = input.value;
          applyLexFilter();
        });
        applyLexFilter();
      }
    }
  }

  function router(keepScroll) {
    stopTimer();
    const next = parseHash();
    const prev = state.route;

    /* Une navigation ferme toute fiche ouverte */
    if (modalEl && !modalEl.hidden && next.raw !== prev.raw) hideModal();

    if (prev.name === "quiz" && next.name !== "quiz" && next.name !== "results") {
      stopTimer();
      state.quiz = null;
    }

    if (next.name === "quiz") {
      if (!state.quiz || state.quiz.sig !== next.raw) {
        const qz = quizFromParams(next.params, next.raw);
        if (!qz) {
          toast(t("Cette partie n'existe plus.", "هذه الجولة لم تعد موجودة."), "bad");
          state.route = { name: "play", seg: ["play"], params: new URLSearchParams(""), raw: "/play" };
          history.replaceState(null, "", "#/play");
          render(keepScroll);
          return;
        }
      }
    }

    if (next.name === "results" && !state.quiz) {
      toast(t("Aucun bilan à afficher.", "لا حصيلة للعرض."), "bad");
      state.route = { name: "play", seg: ["play"], params: new URLSearchParams(""), raw: "/play" };
      history.replaceState(null, "", "#/play");
      render(keepScroll);
      return;
    }

    state.route = next;
    render(keepScroll);
  }

  /* ---------- Filtres ---------- */
  function applyCodexFilter() {
    const grid = document.getElementById("ruleGrid");
    if (!grid) return;
    const query = state.codexQuery ? V.norm(state.codexQuery) : "";
    const station = state.codexStation || "all";
    let visible = 0;
    Array.prototype.forEach.call(grid.querySelectorAll("[data-filter-station]"), function (card) {
      const okStation = station === "all" || card.dataset.filterStation === station;
      const okQuery = !query || (card.dataset.search || "").indexOf(query) !== -1;
      const show = okStation && okQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const empty = document.getElementById("codexEmpty");
    if (empty) empty.hidden = visible > 0;
  }

  function applyLexFilter() {
    const grid = document.getElementById("lessonGrid");
    if (!grid) return;
    const query = state.lexQuery ? V.norm(state.lexQuery) : "";
    let visible = 0;
    Array.prototype.forEach.call(grid.querySelectorAll(".lesson-card"), function (card) {
      const show = !query || (card.dataset.search || "").indexOf(query) !== -1;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const empty = document.getElementById("lexEmpty");
    if (empty) empty.hidden = visible > 0;
  }

  /* ---------- Démarrages contextuels ---------- */
  function startStation(id) {
    const st = NH.STATIONS.filter(function (s) { return s.id === id; })[0];
    if (!st) return;
    startQuiz({ mode: "atelier", station: st.id, count: 10, timer: false, seed: randSeed() });
  }
  function startRule(n) {
    const r = NH.rule(n);
    if (!r) return;
    startQuiz({ mode: "review", rule: r.n, count: 10, timer: false, seed: randSeed() });
  }
  function startLesson(n) {
    const l = NH.lesson(n);
    if (!l) return;
    startQuiz({ mode: "review", lesson: l.n, count: 10, timer: false, seed: randSeed() });
  }

  /* ---------- Cloud (Supabase) ---------- */
  function cloudClient() {
    const C = window.NH_CLOUD;
    return C && typeof C.available === "function" ? C : null;
  }
  function cloudErrText(code) {
    const m = {
      invalid_credentials: t("E-mail ou mot de passe incorrect.", "البريد الإلكتروني أو كلمة المرور غير صحيحة."),
      email_not_confirmed: t("Confirmez d'abord votre adresse e-mail grâce au lien reçu.", "أكّد بريدك الإلكتروني أولًا عبر الرابط الذي وصلك."),
      user_exists: t("Un compte existe déjà avec cet e-mail. Connectez-vous.", "يوجد حساب بهذا البريد. سجّل الدخول."),
      weak_password: t("Mot de passe trop faible : 6 caractères minimum.", "كلمة المرور ضعيفة: ٦ أحرف على الأقل."),
      rate_limit: t("Trop de tentatives. Réessayez dans quelques minutes.", "محاولات كثيرة. أعد المحاولة بعد دقائق."),
      invalid_email: t("Adresse e-mail invalide.", "بريد إلكتروني غير صالح."),
      network: t("Connexion impossible. Vérifiez votre accès Internet.", "تعذّر الاتصال. تحقّق من الإنترنت."),
      sdk: t("Le service de connexion n'a pas pu être chargé.", "تعذّر تحميل خدمة الدخول."),
      provider_disabled: t("La connexion Google n'est pas encore activée dans Supabase.", "الدخول بحساب Google غير مفعّل بعد في Supabase."),
      signup_disabled: t("La création de compte par e-mail est désactivée.", "إنشاء الحساب بالبريد معطّل."),
      unavailable: t("Connexion cloud indisponible sur cette version.", "الدخول السحابي غير متاح في هذه النسخة."),
      unknown: t("Connexion impossible. Réessayez.", "تعذّر الدخول. أعد المحاولة.")
    };
    return m[code] || m.unknown;
  }

  /* ---------- Événements ---------- */
  function onClick(e) {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;

    if (action === "answer") {
      e.preventDefault();
      answer(+el.dataset.i);
      return;
    }
    if (action === "next") { e.preventDefault(); nextQuestion(); return; }
    if (action === "quit") { e.preventDefault(); quitQuiz(); return; }
    if (action === "replay") {
      e.preventDefault();
      const qz = state.quiz;
      if (!qz || !qz.replayConfig) return;
      const cfg = Object.assign({}, qz.replayConfig, { seed: randSeed() });
      startQuiz(cfg);
      return;
    }
    if (action === "retry-weak") { e.preventDefault(); retryWeak(); return; }
    if (action === "start-rule") {
      e.preventDefault();
      const n = +el.dataset.rule;
      closeModal();
      startRule(n);
      return;
    }
    if (action === "start-station") {
      e.preventDefault();
      const id = el.dataset.station;
      closeModal();
      startStation(id);
      return;
    }
    if (action === "start-lesson") {
      e.preventDefault();
      startLesson(+el.dataset.lesson);
      return;
    }
    if (action === "open-rule") {
      e.preventDefault();
      const n = +el.dataset.n;
      if (!NH.rule(n)) return;
      openModal(V.ruleModal(n), t("Fiche de règle", "بطاقة قاعدة"));
      if (state.route.name === "codex") {
        history.replaceState(null, "", "#/codex/" + n);
        state.route.seg = ["codex", String(n)];
      }
      return;
    }
    if (action === "open-station") {
      e.preventDefault();
      const st = NH.STATIONS.filter(function (s) { return s.id === el.dataset.station; })[0];
      if (st) openModal(V.stationModal(st), NH.getLang() === "ar" ? st.ar : st.fr);
      return;
    }
    if (action === "close-modal") { e.preventDefault(); closeModal(); return; }
    if (action === "codex-station") {
      e.preventDefault();
      state.codexStation = el.dataset.station;
      document.querySelectorAll('[data-action="codex-station"]').forEach(function (b) {
        b.classList.toggle("is-active", b === el);
      });
      applyCodexFilter();
      return;
    }
    if (action === "lex-mode") {
      e.preventDefault();
      state.lexMode = el.dataset.mode;
      state.flashFlip = false;
      render(true);
      return;
    }
    if (action === "flip") {
      e.preventDefault();
      state.flashFlip = !state.flashFlip;
      render(true);
      return;
    }
    if (action === "flash-prev" || action === "flash-next") {
      e.preventDefault();
      const n = +(state.route.seg[1] || 1);
      const l = NH.lesson(n);
      if (!l) return;
      const delta = action === "flash-next" ? 1 : -1;
      state.flashIdx = (state.flashIdx + delta + l.w.length) % l.w.length;
      state.flashFlip = false;
      render(true);
      return;
    }
    if (action === "reset-board") {
      e.preventDefault();
      if (window.confirm(t("Effacer tous les scores enregistrés ?", "حذف كل النتائج المحفوظة؟"))) {
        NH.resetBoard();
        toast(t("Classement réinitialisé.", "تم تصفير الترتيب."), "ok");
        render(true);
      }
      return;
    }
    if (action === "account-google") {
      e.preventDefault();
      toast(t("La connexion Google s'active en publiant le jeu en ligne avec Supabase (voir GUIDE.md).", "يُفعَّل الدخول بحساب Google بنشر اللعبة على الإنترنت مع Supabase (انظر GUIDE.md)."), "bad");
      return;
    }
    if (action === "cloud-google") {
      e.preventDefault();
      const C = cloudClient();
      if (!C || !C.available()) { toast(cloudErrText("unavailable"), "bad"); return; }
      el.disabled = true;
      C.signInWithGoogle().then(function (r) {
        el.disabled = false;
        if (!r.ok) toast(cloudErrText(r.error), "bad");
        /* Succès : le navigateur est redirigé vers Google */
      });
      return;
    }
    if (action === "account-sync") {
      e.preventDefault();
      const C = cloudClient();
      if (!C || !C.signedIn()) return;
      el.disabled = true;
      C.syncNow().then(function (r) {
        el.disabled = false;
        toast(r.ok
          ? t("Progression synchronisée.", "تمت مزامنة التقدّم.")
          : t("Synchronisation impossible. Vérifiez votre connexion.", "تعذّرت المزامنة. تحقّق من اتصالك."), r.ok ? "ok" : "bad");
        render(true);
      });
      return;
    }
    if (action === "account-signout") {
      e.preventDefault();
      const C = cloudClient();
      const finish = function () {
        NH.signOut();
        toast(t("Vous êtes déconnecté. Votre progression reste conservée.", "تم تسجيل الخروج. بقي تقدّمك محفوظًا."), "ok");
        render(true);
      };
      if (C && C.signedIn()) {
        el.disabled = true;
        C.signOutCloud().then(finish, finish);
      } else {
        finish();
      }
      return;
    }
    if (action === "account-export") {
      e.preventDefault();
      const data = JSON.stringify(NH.exportData(), null, 2);
      const blob = new Blob([data], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "miftah-progression-" + NH.todayKey() + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      toast(t("Sauvegarde exportée.", "تم تصدير النسخة الاحتياطية."), "ok");
      return;
    }
    if (action === "account-import") {
      e.preventDefault();
      const input = document.getElementById("importFile");
      if (input) input.click();
      return;
    }
    if (action === "import-merge" || action === "import-replace") {
      e.preventDefault();
      if (!state.importPayload) return;
      const result = NH.importData(state.importPayload, action === "import-replace" ? "replace" : "merge");
      state.importPayload = null;
      closeModal();
      if (result.ok) {
        toast(t("Progression importée.", "تم استيراد التقدّم."), "ok");
        render(true);
      }
      return;
    }
    if (action === "account-reset") {
      e.preventDefault();
      closeModal();
      openModal(V.confirmModal({
        title: t("Réinitialiser la progression ?", "تصفير التقدّم؟"),
        text: t("Toutes les réponses, stations et scores de ce profil seront supprimés. Cette action est irréversible.", "سيتم حذف كل الإجابات والمحطات والنتائج لهذا الحساب. لا يمكن التراجع."),
        action: "confirm-account-reset",
        label: t("Réinitialiser", "تصفير"),
        danger: true
      }), t("Réinitialiser la progression", "تصفير التقدّم"));
      return;
    }
    if (action === "confirm-account-reset") {
      e.preventDefault();
      NH.resetProgress();
      closeModal();
      toast(t("Progression réinitialisée.", "تم تصفير التقدّم."), "ok");
      render(true);
      return;
    }
  }

  function onSubmit(e) {
    const cform = e.target.closest("#cloudAuthForm");
    if (cform) {
      e.preventDefault();
      const C = cloudClient();
      const errEl = document.getElementById("authError");
      const infoEl = document.getElementById("authInfo");
      const showErr = function (msg) {
        if (infoEl) infoEl.hidden = true;
        if (errEl) { errEl.hidden = false; errEl.textContent = msg; }
      };
      const showInfo = function (msg) {
        if (errEl) errEl.hidden = true;
        if (infoEl) { infoEl.hidden = false; infoEl.textContent = msg; }
      };
      if (infoEl) infoEl.hidden = true;
      if (errEl) errEl.hidden = true;
      if (!C || !C.available()) { showErr(cloudErrText("unavailable")); return; }
      const fd = new FormData(cform);
      const email = String(fd.get("email") || "").trim();
      const password = String(fd.get("password") || "");
      const name = String(fd.get("name") || "").trim();
      const intent = (e.submitter && e.submitter.value) || fd.get("intent") || "signin";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr(t("Saisissez une adresse e-mail valide.", "أدخل بريدًا إلكترونيًا صحيحًا.")); return; }
      if (password.length < 6) { showErr(t("Le mot de passe doit contenir au moins 6 caractères.", "يجب أن تحتوي كلمة المرور على ٦ أحرف على الأقل.")); return; }
      const btns = Array.prototype.slice.call(cform.querySelectorAll('button[type="submit"]'));
      const restore = function () { btns.forEach(function (b) { b.disabled = false; }); };
      btns.forEach(function (b) { b.disabled = true; });
      const job = intent === "signup" ? C.signUpWithEmail(email, password, name) : C.signInWithEmail(email, password);
      job.then(function (r) {
        restore();
        if (!r || !r.ok) { showErr(cloudErrText(r && r.error)); return; }
        if (intent === "signup" && r.signedIn === false) {
          showInfo(t("Compte créé. Un e-mail de confirmation vous a été envoyé : ouvrez-le, puis revenez vous connecter.", "تم إنشاء الحساب. أُرسل إليك بريد تأكيد: افتحه ثم عُد لتسجيل الدخول."));
          toast(t("Vérifiez votre boîte e-mail pour confirmer votre compte.", "تحقّق من بريدك لتأكيد حسابك."), "ok");
          return;
        }
        toast(t("Connexion réussie. Progression synchronisée.", "تم الدخول بنجاح. تمت مزامنة التقدّم."), "ok");
        if (r.warning === "sync") toast(t("Connexion réussie, mais la synchronisation est momentanément indisponible. Vos données restent sur cet appareil.", "تم الدخول، لكن المزامنة غير متاحة مؤقتًا. بياناتك باقية على هذا الجهاز."), "bad");
        if (state.route.name !== "account") go("#/account"); else render(true);
      }, function () {
        restore();
        showErr(cloudErrText("unknown"));
      });
      return;
    }
    const auth = e.target.closest("#localAuthForm");
    if (auth) {
      e.preventDefault();
      const fd = new FormData(auth);
      const result = NH.signIn(fd.get("email"), fd.get("name"));
      const error = document.getElementById("authError");
      if (!result.ok) {
        if (error) {
          error.hidden = false;
          error.textContent = t("Saisissez une adresse e-mail valide.", "أدخل بريدًا إلكترونيًا صحيحًا.");
        }
        return;
      }
      toast(result.created ? t("Profil créé. Votre progression est sauvegardée.", "تم إنشاء الحساب. تقدّمك محفوظ.") : t("Bienvenue !", "مرحبًا بك!"), "ok");
      go("#/account");
      return;
    }
    const form = e.target.closest("#setupForm");
    if (!form) return;
    e.preventDefault();
    launchSetup(form);
  }

  function onChange(e) {
    if (e.target.id === "importFile") {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        let payload;
        try { payload = JSON.parse(reader.result); } catch (err) { payload = null; }
        const info = NH.inspectImport(payload);
        if (!info.ok) {
          toast(t("Ce fichier de sauvegarde est invalide ou vide.", "ملف النسخة الاحتياطية غير صالح أو فارغ."), "bad");
          return;
        }
        state.importPayload = payload;
        openModal(V.importModal(info), t("Importer une sauvegarde", "استيراد نسخة احتياطية"));
      };
      reader.readAsText(file);
      return;
    }
    const form = e.target.closest("#setupForm");
    if (!form) return;
    if (e.target.name === "pcount") {
      const n = +e.target.value;
      const box = document.getElementById("playerInputs");
      if (box) {
        const existing = Array.prototype.map.call(box.querySelectorAll("input"), function (i) { return i.value; });
        box.innerHTML = "";
        for (let i = 0; i < n; i++) {
          const input = document.createElement("input");
          input.className = "input";
          input.type = "text";
          input.name = "player";
          input.maxLength = 24;
          input.value = existing[i] || t("Joueur", "لاعب") + " " + (i + 1);
          input.setAttribute("aria-label", t("Joueur", "لاعب") + " " + (i + 1));
          box.appendChild(input);
        }
      }
    }
    updateAvailability(form);
  }

  function onKey(e) {
    if (e.key === "Escape") {
      if (modalEl && !modalEl.hidden) { closeModal(); return; }
    }
    if (modalEl && !modalEl.hidden) return;
    const qz = state.quiz;
    if (!qz) return;
    if (/^[1-4]$/.test(e.key) && qz.phase === "ask") {
      const idx = +e.key - 1;
      if (idx < qz.items[qz.idx].o.length) {
        e.preventDefault();
        answer(idx);
      }
    } else if (e.key === "Enter" && qz.phase === "answered") {
      const active = document.activeElement;
      if (active && active.dataset && active.dataset.action === "next") return;
      e.preventDefault();
      nextQuestion();
    }
  }

  /* ---------- Init ---------- */
  function init() {
    applyLang();

    const snd = document.getElementById("soundToggle");
    if (snd) snd.addEventListener("click", function () {
      const s = NH.load();
      s.sound = !s.sound;
      NH.save();
      snd.setAttribute("aria-pressed", String(s.sound));
      if (s.sound) NH.sound(660, 0.12);
      toast(s.sound ? t("Sons activés", "أُفعِلت الأصوات") : t("Sons coupés", "أُوقفت الأصوات"));
    });

    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        if (NH.getLang() === b.dataset.lang) return;
        const form = document.getElementById("setupForm");
        if (form) state.drafts[form.dataset.mode] = readDraft(form);
        NH.setLang(b.dataset.lang);
        applyLang();
        render(true);
      });
    });

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    document.addEventListener("change", onChange);
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", function () { router(false); });

    router(false);

    /* Connexion cloud : uniquement si config.js est renseigné et la page en http(s) */
    const C = cloudClient();
    if (C && C.available()) {
      C.onChange(function (reason) {
        if (reason === "pushed") return;
        if (state.route.name !== "account") return;
        const ae = document.activeElement;
        if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
        render(true);
      });
      C.init().then(function (ok) {
        const issue = typeof C.authIssue === "function" ? C.authIssue() : "";
        if (issue === "oauth_denied") {
          toast(t("Connexion Google annulée.", "تم إلغاء الدخول بحساب Google."), "bad");
        } else if (issue === "exchange_failed") {
          toast(t("La connexion n'a pas pu aboutir. Réessayez.", "تعذّر إكمال الدخول. أعد المحاولة."), "bad");
        } else if (!ok && typeof C.lastError === "function" && C.lastError()) {
          toast(cloudErrText(C.lastError()), "bad");
        }
      });
    }
  }

  init();
})();
