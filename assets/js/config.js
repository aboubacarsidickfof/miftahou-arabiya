/* =========================================================
   Configuration de la synchronisation cloud (Supabase)
   ---------------------------------------------------------
   Laissez ces deux champs vides pour jouer en mode local :
   le compte et la progression restent dans le navigateur.

   Pour activer la connexion Google et e-mail synchronisée :
   1. créez un projet sur https://supabase.com ;
   2. exécutez le fichier supabase/schema.sql dans l'éditeur SQL ;
   3. activez les fournisseurs Email et Google (Authentication > Providers) ;
   4. renseignez ci-dessous l'URL du projet et la clé « anon public » ;
   5. publiez le jeu en HTTPS (GitHub Pages, Netlify…) et déclarez l'URL
      dans Authentication > URL Configuration.

   Détails complets dans GUIDE.md, section « Connexion cloud ».
   ========================================================= */
window.NH_CONFIG = {
  supabaseUrl: "https://gcvyvivquqzyaewgvctl.supabase.co",      // ex. "https://abcdefghijkl.supabase.co"
  supabaseAnonKey: "sb_publishable_STXZQJ8FX1YySy2cRy8ClQ_-XMwczg-",  // clé publique « anon / publishable », jamais la clé service_role
  redirectUrl: ""       // facultatif : URL de retour après connexion Google
};
