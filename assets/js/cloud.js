/* =========================================================
   Cloud — connexion Google / e-mail et synchronisation Supabase
   Optionnel : actif uniquement si assets/js/config.js est renseigné
   et si la page est servie en http(s). En file:// ou sans clés,
   le jeu reste en mode « profil local » (core.js).
   ========================================================= */
(function () {
  "use strict";

  const CFG = window.NH_CONFIG || {};
  /* Version épinglée + empreinte SRI : le SDK ne peut pas être remplacé côté CDN */
  const SDK_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1";
  const SDK_SRI = "sha384-V+KTTH5qFQ2FKXkwDJbJkd5KhuoOBeWMCGwL6IS/ahG129RyLqS6OGJVfo2DPCyJ";
  const META_KEY = "nh.cloud.v1";
  const TABLE = "progress";

  let client = null;
  let user = null;
  let meta = readMeta();
  let initPromise = null;
  let clientPromise = null;
  let initError = "";
  let authIssue = "";
  let adopting = null;
  let pushTimer = null;
  let syncing = false;
  let pendingPush = false;
  let lastError = "";
  const listeners = [];

  /* ---------- Disponibilité ---------- */
  function configured() {
    return !!(CFG.supabaseUrl && CFG.supabaseAnonKey && /^https:\/\//.test(String(CFG.supabaseUrl)));
  }
  function isHttp() {
    return location.protocol === "http:" || location.protocol === "https:";
  }
  function available() {
    return configured() && isHttp();
  }
  function redirectUrl() {
    return CFG.redirectUrl || (location.origin + location.pathname);
  }

  /* ---------- Métadonnées locales du compte cloud ---------- */
  function readMeta() {
    try { return JSON.parse(localStorage.getItem(META_KEY) || "null") || {}; } catch (e) { return {}; }
  }
  function writeMeta(m) {
    meta = m || {};
    try {
      if (meta && meta.uid) localStorage.setItem(META_KEY, JSON.stringify(meta));
      else localStorage.removeItem(META_KEY);
    } catch (e) { /* stockage indisponible */ }
  }

  function onChange(fn) { if (typeof fn === "function") listeners.push(fn); }
  function notify(reason) {
    listeners.forEach(function (fn) { try { fn(reason || "change"); } catch (e) { /* ignore */ } });
  }

  function displayName(u) {
    const m = (u && u.user_metadata) || {};
    return m.display_name || m.full_name || m.name || (u && u.email ? String(u.email).split("@")[0] : "");
  }
  function signedIn() { return !!(client && user && meta.uid); }
  function info() {
    if (!user) return null;
    return { uid: user.id, email: user.email || meta.email || "", lastSync: meta.lastSync || "", error: lastError };
  }
  function authIssueCode() { return authIssue; }
  function lastErrorCode() { return initError || lastError; }

  /* ---------- URL de retour OAuth (nettoyage de ?code=…) ---------- */
  const AUTH_PARAMS = ["code", "state", "error", "error_code", "error_description"];
  function readUrlAuth() {
    const q = new URLSearchParams(location.search);
    return {
      code: q.get("code"),
      error: q.get("error") || q.get("error_code"),
      desc: q.get("error_description") || ""
    };
  }
  function cleanUrlAuth() {
    const q = new URLSearchParams(location.search);
    let had = false;
    AUTH_PARAMS.forEach(function (k) { if (q.has(k)) { q.delete(k); had = true; } });
    if (!had) return;
    const rest = q.toString();
    try {
      history.replaceState(null, "", location.pathname + (rest ? "?" + rest : "") + location.hash);
    } catch (e) { /* ignore */ }
  }

  /* ---------- Erreurs ---------- */
  function errorCode(err) {
    const msg = String((err && (err.message || err.error_description || err.msg || err)) || "").toLowerCase();
    const code = String((err && (err.code || err.error_code)) || "").toLowerCase();
    if (code === "invalid_credentials" || msg.indexOf("invalid login credentials") !== -1) return "invalid_credentials";
    if (code === "email_not_confirmed" || msg.indexOf("email not confirmed") !== -1) return "email_not_confirmed";
    if (code === "user_already_exists" || code === "email_exists" || msg.indexOf("already registered") !== -1 || msg.indexOf("already been registered") !== -1) return "user_exists";
    if (code === "weak_password" || msg.indexOf("password should be") !== -1 || msg.indexOf("password is too short") !== -1) return "weak_password";
    if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit" || msg.indexOf("rate limit") !== -1 || msg.indexOf("too many") !== -1) return "rate_limit";
    if (code === "validation_failed" || code === "email_address_invalid" || msg.indexOf("invalid email") !== -1 || msg.indexOf("unable to validate email") !== -1) return "invalid_email";
    if (code === "signup_disabled" || code === "email_provider_disabled") return "signup_disabled";
    if (code === "provider_disabled" || code === "oauth_provider_disabled") return "provider_disabled";
    if (msg.indexOf("failed to fetch") !== -1 || msg.indexOf("network") !== -1 || msg.indexOf("load failed") !== -1) return "network";
    return "unknown";
  }

  /* ---------- Chargement du SDK (uniquement si configuré) ---------- */
  function loadSdk() {
    return new Promise(function (resolve, reject) {
      if (window.supabase && window.supabase.createClient) { resolve(); return; }
      const s = document.createElement("script");
      s.src = SDK_URL;
      s.integrity = SDK_SRI;
      s.crossOrigin = "anonymous";
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error("sdk")); };
      document.head.appendChild(s);
    });
  }

  /* ---------- Synchronisation ---------- */
  function pushNow(u) {
    const target = u || user;
    return Promise.resolve().then(function () {
      if (!client || !target) throw new Error("signed_out");
      return client.from(TABLE).upsert({
        user_id: target.id,
        data: window.NH.exportData().data,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" });
    }).then(function (res) {
      if (res && res.error) throw res.error;
      lastError = "";
      return true;
    }).catch(function (e) {
      lastError = errorCode(e);
      return false;
    });
  }

  function pullAndPush(u) {
    return Promise.resolve().then(function () {
      if (!client || !u) throw new Error("signed_out");
      return client.from(TABLE).select("data").eq("user_id", u.id).maybeSingle();
    }).then(function (res) {
      if (res && res.error) throw res.error;
      if (res && res.data && res.data.data) window.NH.importData(res.data.data, "merge");
      return pushNow(u);
    }).then(function (ok) {
      return !!ok;
    }).catch(function (e) {
      lastError = errorCode(e);
      return false;
    });
  }

  function adopt(u) {
    if (!u) return Promise.resolve(null);
    const uid = u.id;
    if (adopting && adopting.uid === uid) return adopting.promise;
    const promise = Promise.resolve().then(function () {
      const email = String(u.email || "").toLowerCase();
      if (!email) return { ok: false, error: "email" };
      window.NH.signIn(email, displayName(u));
      writeMeta({ uid: uid, email: email, lastSync: meta.uid === uid ? (meta.lastSync || "") : "" });
      return pullAndPush(u).then(function (ok) {
        if (ok) writeMeta({ uid: uid, email: email, lastSync: new Date().toISOString() });
        notify("adopt");
        return { ok: ok };
      });
    });
    adopting = { uid: uid, promise: promise };
    const clear = function () { if (adopting && adopting.promise === promise) adopting = null; };
    promise.then(clear, clear);
    return promise;
  }

  function schedulePush(delay) {
    if (!client || !user || !meta.uid) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(flushPush, typeof delay === "number" ? delay : 1400);
  }
  function flushPush() {
    if (!client || !user || !meta.uid) return;
    if (syncing) { pendingPush = true; return; }
    syncing = true;
    pushNow(user).then(function (ok) {
      syncing = false;
      if (ok) {
        writeMeta({ uid: user.id, email: String(user.email || meta.email || "").toLowerCase(), lastSync: new Date().toISOString() });
        notify("pushed");
      } else {
        notify("error");
      }
      if (pendingPush) { pendingPush = false; schedulePush(700); }
    });
  }
  /* Appelé par core.js après chaque sauvegarde locale */
  function onLocalSave() {
    if (!client || !user || !meta.uid) return;
    schedulePush();
  }

  /* ---------- Initialisation ---------- */
  function init() {
    if (!available()) return Promise.resolve(false);
    if (initPromise) return initPromise;
    initPromise = Promise.resolve().then(function () {
      return loadSdk();
    }).then(function () {
      if (!window.supabase || !window.supabase.createClient) throw new Error("sdk");
      client = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {
        auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true }
      });
      return client.auth.getSession().catch(function () { return { data: { session: null } }; });
    }).then(function (res) {
      const session = res && res.data ? res.data.session : null;
      user = session && session.user ? session.user : null;
      if (client && client.auth && client.auth.onAuthStateChange) {
        client.auth.onAuthStateChange(function (event, s) {
          const u = s && s.user ? s.user : null;
          if (event === "SIGNED_OUT") {
            if (user) { user = null; writeMeta({}); notify("signout"); }
          } else if (u) {
            user = u;
          }
        });
      }
      const url = readUrlAuth();
      if (url.error) { authIssue = "oauth_denied"; cleanUrlAuth(); }
      const flow = user ? adopt(user) : Promise.resolve(null);
      return flow.then(function () {
        if (!user && url.code) { authIssue = "exchange_failed"; }
        if (url.code || url.error) cleanUrlAuth();
        notify("ready");
        return true;
      });
    }).catch(function (e) {
      initError = (e && e.message === "sdk") ? "sdk" : errorCode(e);
      client = null;
      notify("error");
      return false;
    });
    return initPromise;
  }

  function ensure() {
    if (!available()) return Promise.resolve(null);
    return init().then(function () { return client; });
  }

  /* ---------- Connexion Google ---------- */
  function signInWithGoogle() {
    return ensure().then(function (c) {
      if (!c) return { ok: false, error: initError || "unavailable" };
      return c.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: redirectUrl(), queryParams: { prompt: "select_account" } }
      }).then(function (res) {
        if (res && res.error) return { ok: false, error: errorCode(res.error) };
        return { ok: true, redirecting: true };
      });
    }).catch(function (e) { return { ok: false, error: errorCode(e) }; });
  }

  /* ---------- Connexion e-mail / mot de passe ---------- */
  function signInWithEmail(email, password) {
    return ensure().then(function (c) {
      if (!c) return { ok: false, error: initError || "unavailable" };
      return c.auth.signInWithPassword({ email: String(email || "").trim(), password: String(password || "") }).then(function (res) {
        if (res && res.error) return { ok: false, error: errorCode(res.error) };
        const u = res && res.data ? (res.data.user || (res.data.session && res.data.session.user)) : null;
        if (!u) return { ok: false, error: "unknown" };
        user = u;
        return adopt(u).then(function (r) {
          return r && r.ok ? { ok: true } : { ok: true, warning: "sync" };
        });
      });
    }).catch(function (e) { return { ok: false, error: errorCode(e) }; });
  }

  function signUpWithEmail(email, password, name) {
    return ensure().then(function (c) {
      if (!c) return { ok: false, error: initError || "unavailable" };
      return c.auth.signUp({
        email: String(email || "").trim(),
        password: String(password || ""),
        options: {
          data: { display_name: String(name || "").trim().slice(0, 40) },
          emailRedirectTo: redirectUrl()
        }
      }).then(function (res) {
        if (res && res.error) return { ok: false, error: errorCode(res.error) };
        const data = (res && res.data) || {};
        const u = data.user || (data.session && data.session.user) || null;
        if (data.session && u) {
          user = u;
          return adopt(u).then(function (r) {
            return r && r.ok ? { ok: true, signedIn: true } : { ok: true, signedIn: true, warning: "sync" };
          });
        }
        return { ok: true, signedIn: false };
      });
    }).catch(function (e) { return { ok: false, error: errorCode(e) }; });
  }

  function signOutCloud() {
    return Promise.resolve().then(function () {
      if (client && client.auth) return client.auth.signOut();
      return null;
    }).catch(function () { /* ignore */ }).then(function () {
      clearTimeout(pushTimer);
      pendingPush = false;
      user = null;
      lastError = "";
      writeMeta({});
      notify("signout");
      return { ok: true };
    });
  }

  /* ---------- Synchronisation manuelle (pull + fusion + push) ---------- */
  function syncNow() {
    if (!client || !user) return Promise.resolve({ ok: false, error: "signed_out" });
    if (syncing) { pendingPush = true; return Promise.resolve({ ok: true, queued: true }); }
    syncing = true;
    return pullAndPush(user).then(function (ok) {
      syncing = false;
      if (ok) writeMeta({ uid: user.id, email: String(user.email || meta.email || "").toLowerCase(), lastSync: new Date().toISOString() });
      notify("sync");
      if (pendingPush) { pendingPush = false; schedulePush(700); }
      return ok ? { ok: true } : { ok: false, error: lastError || "sync" };
    });
  }

  window.NH_CLOUD = {
    configured: configured, available: available, init: init, onChange: onChange,
    signedIn: signedIn, info: info, redirectUrl: redirectUrl,
    authIssue: authIssueCode, lastError: lastErrorCode,
    signInWithGoogle: signInWithGoogle, signInWithEmail: signInWithEmail,
    signUpWithEmail: signUpWithEmail, signOutCloud: signOutCloud,
    syncNow: syncNow, onLocalSave: onLocalSave
  };
})();
