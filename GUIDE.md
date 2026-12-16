# مِفتاحُ العربية — La Clé de l'arabe

Jeu de quiz bilingue (français / arabe) pour apprendre, réviser et tester la
grammaire et le vocabulaire du **Tome 1 de Médine**. Le contenu suit les 42 fiches
de grammaire du programme et les listes de vocabulaire du manuel ; chaque réponse
renvoie à une fiche ou à une leçon, avec exemples vocalisés et, lorsqu'il existe,
un verset et sa référence.

> Ouvrir simplement `index.html` dans un navigateur moderne. Aucune installation,
> aucun serveur, aucun build : le jeu fonctionne aussi en `file://`.

---

## 1. Contenu

| Élément | Nombre |
|---|---|
| Règles de grammaire (fiches) | 42 |
| Leçons de vocabulaire | 23 |
| Mots du lexique | 314 |
| Questions de grammaire rédigées | 168 |
| Questions de vocabulaire générées | ~790 |
| Questions disponibles au total | 961 |
| Stations de l'atelier | 8 |
| Niveaux | 3 |

Chaque fiche de règle contient : un titre arabe, un titre français, un résumé
mnémotechnique, la règle rédigée en français, deux exemples vocalisés et deux
versets avec leur référence (sauf lorsque la fiche n'en fournit pas). Chaque mot
du lexique contient l'arabe vocalisé, la glose française et, quand il existe, le
pluriel.

### Les 8 stations de l'atelier

| # | Station | Règles |
|---|---|---|
| `s1` | Fondations — الأُسُس | 1, 2, 3, 4, 5, 9, 15 |
| `s2` | La phrase nominale — الْجُمْلَةُ الاِسْمِيَّة | 6, 7, 14, 16, 35 |
| `s3` | Le cas indirect — الْجَرّ | 8, 13, 17, 18, 21, 42 |
| `s4` | Décrire — النَّعْت | 19, 20, 36 |
| `s5` | Les pronoms — الضَّمَائِر | 10, 23, 24, 25, 31, 33 |
| `s6` | Nombre et genre — الْعَدَدُ وَالْجِنْس | 11, 28, 29, 30, 34, 38, 41 |
| `s7` | Relier et conjuguer — الرَّبْطُ وَالْفِعْل | 12, 22, 26, 27, 32 |
| `s8` | Compter — الْأَعْدَاد | 37, 39, 40 |

Les 42 règles sont ainsi couvertes exactement une fois.

### Les 3 niveaux

| ID | Français | Arabe |
|---|---|---|
| `1` | Découverte | تَمْهِيدِيّ |
| `2` | Application | تَطْبِيقِيّ |
| `3` | Maîtrise | إِتْقَان |

Le niveau sert à filtrer les questions et à moduler le barème. Les questions de
vocabulaire sont de niveau 1 (sens) ou 2 (pluriel) ; les questions de grammaire
sont réparties sur les trois niveaux.

---

## 2. Modes de jeu

| Mode | Description |
|---|---|
| **Entraînement** | 10 à 20 questions, sans chronomètre, explication après chaque réponse. |
| **Examen** | 20 ou 30 questions, chronomètre de 45 s par question activable. |
| **Duel** | Deux joueurs, questions alternées, scores séparés. |
| **Multijoueur** | 2 à 6 joueurs sur le même écran, chacun son tour. |
| **Défi du jour** | 7 questions tirées de la date du jour (même tirage pour toute la journée). |
| **Atelier** | Parcours guidé en 8 stations de 10 questions ; 70 % requis pour ouvrir la suivante. |
| **Révision ciblée** | 10 questions sur une règle précise ou une leçon précise. |
| **Codex** | Les 42 fiches consultables, filtrables par station et par recherche. |
| **Lexique** | Les 23 leçons, en liste ou en cartes à retourner. |
| **Classement** | Les 40 derniers scores enregistrés sur l'appareil. |

Le classement enregistre les scores de **tous les modes joués** (y compris
l'entraînement et les révisions ciblées), avec le mode, le nom, le score, le
pourcentage et la date. Les données restent locales (`localStorage`, clé
`nh.v1`).

### Atelier et déblocage

Une station est accessible si la précédente est validée à **70 % ou plus**. Le
meilleur pourcentage obtenu est conservé. Le défi du jour et les révisions
ciblées ne dépendent pas de l'atelier.

---

## 3. Barème et progression

- Bonne réponse : **+10 points**.
- Bonne réponse à une question de niveau **Maîtrise** (`l === 3`) : **+20 points**.
- Mauvaise réponse ou temps écoulé : **0 point**, sans pénalité.
- **5 bonnes réponses consécutives : bonus de +20 points** (la série continue
  ensuite ; un nouveau bonus est accordé tous les 5 succès).

Le bilan affiche le score, le nombre de réponses justes, la précision, le
classement de la partie (en multijoueur) et une revue question par question avec
la réponse donnée, la réponse attendue et le lien vers la fiche ou la leçon.

La page d'accueil affiche :

- le pourcentage du programme couvert (questions déjà vues / total) ;
- le taux de réussite (bonnes réponses / questions vues) ;
- les stations validées ;
- l'état du défi du jour et le meilleur score du jour.

---

## 4. Structure du projet

```
index.html
.nojekyll                      désactive Jekyll pour GitHub Pages
assets/
  css/style.css                 Design noir & or, RTL, responsive, composants
  js/
    config.js                   clés Supabase (vides = mode local)
    cloud.js                    connexion Google / e-mail + synchronisation
    data/regles.js              42 fiches de grammaire (NH_RULES)
    data/lexique.js             23 leçons / 314 mots (NH_LEX)
    data/questions.js           168 questions de grammaire (NH_QUESTIONS)
    core.js                     données dérivées, i18n, stockage, tirage, barème
    view.js                     rendu HTML des écrans
    app.js                      routeur, états de partie, interactions
supabase/schema.sql             table de progression + règles RLS
GUIDE.md
kitab/Tome-1-Medine-Livre-de-grammaire-1.pdf   (source du lexique)
```

Aucune dépendance externe hormis les polices Google Fonts (Amiri, Cormorant
Garamond, Inter) et, uniquement si la connexion cloud est configurée, le SDK
Supabase chargé depuis jsDelivr. Des polices de repli sont définies pour le
hors-ligne ; sans clés Supabase, la page ne fait aucune requête réseau.

### Navigation

Routeur par hash :

| Route | Écran |
|---|---|
| `#/` | Accueil |
| `#/play` | Choix du mode |
| `#/setup/:mode` | Réglages de la partie (`training`, `exam`, `duel`, `multi`, `daily`) |
| `#/quiz?...` | Partie en cours (paramètres dans l'URL) |
| `#/results` | Bilan de la dernière partie |
| `#/atelier` | Parcours guidé |
| `#/codex` et `#/codex/:n` | Codex et fiche ouverte |
| `#/lexique` et `#/lexique/:n` | Lexique et leçon ouverte |
| `#/leaderboard` | Classement local |
| `#/account` | Compte (Google / e-mail, ou profil local) et tableau de progression |
| `#/about` | À propos, sources et notes |

Raccourcis en partie : **1–4** pour répondre, **Entrée** pour continuer,
**Échap** pour fermer une fiche. Sur mobile, une barre de navigation basse
remplace le menu ; elle est masquée pendant une partie pour rester concentré.

### Paramètres d'URL d'une partie

`mode`, `seed`, `count`, `source` (`all`, `gram`, `lex`), `level`, `rule`,
`lesson`, `station`, `timer` (`1`), `players` (noms séparés par `~`), `name`.
Le `seed` rend le tirage reproductible ; les propositions sont mélangées à la
préparation, avec un index de bonne réponse recalculé.

---

## 5. Ajouter ou modifier du contenu

Les données sont séparées du moteur : il suffit de modifier les fichiers de
`assets/js/data/`. Les compteurs, filtres, fiches et tirages se recalculent au
rechargement.

### Ajouter une règle

```js
window.NH_RULES = (window.NH_RULES || []).concat([
  {
    n: 43,                                  // numéro unique
    ar: "الْعَطْفُ",                        // titre arabe vocalisé
    fr: "La coordination",
    short: "وَ / فَ / ثُمَّ",               // aide-mémoire
    def: "…",                              // règle rédigée en français
    ex: [
      { ar: "…", fr: "…" },
      { ar: "…", fr: "…" }
    ],
    vs: [                                  // versets, références vérifiées
      { ar: "…", fr: "…", ref: "Sourate n:n" }
    ],
    note: "…"                              // facultatif
  }
]);
```

Puis ajouter le numéro de la règle au tableau `rules` d'une station dans
`STATIONS` (`core.js`) pour qu'elle entre dans l'atelier et le Codex.

### Ajouter une leçon ou un mot

```js
window.NH_LEX = (window.NH_LEX || []).concat([
  {
    n: 24, fr: "Les outils", ar: "الْأَدَوَات",
    w: [
      { ar: "مِطْرَقَةٌ", fr: "un marteau", pl: "مَطَارِقُ" },
      { ar: "مِفَكٌّ", fr: "un tournevis" }   // pl facultatif
    ]
  }
]);
```

Les questions de vocabulaire (français → arabe, arabe → français, pluriel) sont
générées automatiquement à partir de ces listes. Les mauvaises propositions sont
tirées dans la même leçon ; éviter les doublons de glose et les synonymes exacts
pour garder des distracteurs honnêtes.

### Ajouter une question de grammaire

```js
window.NH_QUESTIONS = (window.NH_QUESTIONS || []).concat([
  {
    i: "g43-1",             // identifiant unique
    r: 43,                  // règle associée (doit exister)
    k: "rule",              // rule, irab, haraka, fill, tf, concept
    l: 2,                   // niveau 1, 2 ou 3
    q: "… ?",               // énoncé (français avec arabe vocalisé)
    o: ["…", "…", "…", "…"], // 4 propositions (2 pour vrai/faux)
    a: 0,                   // index de la bonne réponse dans o
    e: "…"                  // explication affichée après la réponse
  }
]);
```

Règles de validation utilisées :

- `i` unique ; `r` doit correspondre à une fiche existante ;
- `o` : 4 propositions (2 pour `tf`), `a` : index valide ;
- `l` : 1, 2 ou 3 ;
- les propositions sont **remélangées à chaque préparation** (`prepare`) et
  l'index `a` est recalculé : la bonne réponse ne reste jamais en position A ;
- le champ `ans` interne reçoit le texte correct, jamais un index fragile.

Après ajout, vérifier les compteurs et l'absence de règle non couverte :

```js
// dans la console du navigateur
NH.RULES.length;                 // 42
NH.allQuestions().length;        // 961
NH.STATIONS.map(s => s.rules);   // couverture des 42 règles
```

---

## 6. Sources et méthode

- **Grammaire** : « Les règles de grammaire de la méthode de Médine (Tome 1) —
  42 fiches », *arabereussite.com*, version 4.2 (avril 2022). Les titres, les
  résumés, les exemples et les références coraniques sont repris de ces fiches.
- **Vocabulaire** : listes du « Tome 1 de Médine — Livre de grammaire »
  (`kitab/Tome-1-Medine-Livre-de-grammaire-1.pdf`), regroupées par leçon.
- Les deux PDF sources sont des **scans sans couche texte** : l'arabe a été
  ressaisi et vocalisé manuellement, puis contrôlé. Les traductions françaises
  sont des traductions pédagogiques de sens ; elles ne remplacent ni un
  dictionnaire ni le commentaire d'un professeur.
- Aucun verset, hadith ou citation n'est inventé : chaque verset est accompagné
  de sa sourate et de son numéro ; en cas de doute, la mention est omise plutôt
  que complétée.
- Les questions sont originales et portent sur la règle ; elles ne sont pas
  présentées comme des paroles de savants.

---

## 7. Affichage, langue et accessibilité

- Trois modes de langue : **FR · ع** (bilingue), **FR**, **ع** (arabe, interface
  RTL). Le choix est mémorisé.
- Design noir & or, motifs géométriques discrets, calligraphie arabe (Amiri).
- Mise en page responsive : ordinateur, tablette, mobile (barre de navigation
  basse, masquée pendant une partie).
- Navigation clavier, libellés ARIA, contrastes soignés.
- Sons de validation optionnels (bouton haut-parleur), **désactivés par défaut**.
- Les textes français restent en lecture gauche-droite même lorsque l'interface
  est en arabe (attribut `dir="ltr"` sur les blocs concernés).

---

## 8. Profils et progression

La route `#/account` propose un **compte** identifié par adresse e-mail. Sans
clés Supabase (ou en `file://`), il s'agit d'un **profil local** : aucune adresse
ni progression ne quitte le navigateur. Plusieurs profils peuvent être conservés
sur le même appareil, chacun avec sa propre progression, ses scores, ses stations
et son défi du jour.

Le tableau de bord affiche :

- la couverture du programme et le taux de réussite ;
- les points cumulés, les parties jouées et le meilleur score ;
- la progression par station et par type de contenu ;
- les résultats par mode et les dernières parties.

Les boutons **Exporter** et **Importer** utilisent un fichier JSON. L'import
propose une fusion avec les données existantes ou un remplacement complet du
profil actif. Les données sont stockées dans `localStorage` sous `nh.v1`.

## 9. Connexion cloud (Supabase + GitHub Pages)

La connexion **Google**, la connexion **e-mail / mot de passe** et la
synchronisation entre appareils sont déjà codées (`assets/js/cloud.js`,
`supabase/schema.sql`). Elles s'activent dès que deux champs sont renseignés dans
`assets/js/config.js`, sur une page servie en `https://` (ou `http://localhost`).
Tant que les champs sont vides, l'interface affiche le profil local et le bouton
Google explique que le cloud sera activé à la publication.

### Étapes de mise en service

1. **Créer le projet Supabase** sur <https://supabase.com> (offre gratuite).
2. **Créer la table** : dans *SQL Editor*, coller le contenu de
   `supabase/schema.sql` puis *Run*. La table `public.progress` contient une
   ligne par utilisateur (`user_id`, `data` JSONB, `updated_at`) et n'est
   lisible/modifiable que par son propriétaire (RLS `auth.uid() = user_id`).
3. **Activer les fournisseurs** dans *Authentication > Providers* :
   - *Email* : activé par défaut. Si « Confirm email » est coché, l'utilisateur
     reçoit un lien de confirmation avant sa première connexion.
   - *Google* : créer un client OAuth dans Google Cloud Console, ajouter
     l'URL de redirection `https://<ref>.supabase.co/auth/v1/callback`, puis
     coller l'ID client et le secret dans Supabase.
4. **URL de redirection** : dans *Authentication > URL Configuration*, ajouter
   l'adresse du jeu (ex. `https://<utilisateur>.github.io/<depot>/`) en *Site URL*
   et dans *Redirect URLs*.
5. **Renseigner `assets/js/config.js`** :
   ```js
   window.NH_CONFIG = {
     supabaseUrl: "https://<ref>.supabase.co",
     supabaseAnonKey: "<clé anon public>",
     redirectUrl: ""   // facultatif
   };
   ```
   La clé « anon / publishable » est publique par conception : la sécurité repose
   sur les règles RLS. Ne jamais mettre la clé `service_role` dans ce fichier.
6. **Publier en HTTPS** : pousser le dossier sur GitHub puis *Settings > Pages >
   Deploy from a branch* (branche `main`, dossier racine `/`). Le fichier
   `.nojekyll` est déjà présent. Toute autre hébergement statique HTTPS
   (Netlify, Cloudflare Pages, Vercel…) fonctionne aussi.

### Fonctionnement

- **Google** : `signInWithOAuth({ provider: "google" })` avec flux PKCE et
  redirection vers l'URL du jeu ; au retour, `?code=…` est échangé contre une
  session puis retiré de l'URL.
- **E-mail** : « Créer un compte » (`signUp`) puis « Se connecter »
  (`signInWithPassword`). Le nom affiché est stocké dans les métadonnées.
- **Adoption** : à la connexion, la progression anonyme de l'appareil est
  rattachée au profil local correspondant à l'e-mail ; la ligne distante est
  lue, **fusionnée** avec la progression locale (même logique que l'import :
  union des questions vues, meilleurs scores, meilleures stations, dernières
  parties) puis renvoyée vers Supabase.
- **Synchronisation** : chaque sauvegarde locale (`NH.save()`) programme un
  envoi différé (~1,4 s) vers `public.progress` ; le bouton **Synchroniser**
  force lecture + fusion + écriture. En cas d'échec réseau, les données restent
  sur l'appareil et un message invite à réessayer.
- **Déconnexion** : `signOut` Supabase puis retour au profil local anonyme.
- **Mode local conservé** : sans configuration, en `file://`, ou si le SDK ne
  charge pas, le jeu fonctionne exactement comme avant (profil local + export /
  import JSON). Le SDK n'est chargé que si `supabaseUrl` (https) et
  `supabaseAnonKey` sont renseignés et la page servie en http(s).

### Fichiers concernés

| Fichier | Rôle |
|---|---|
| `assets/js/config.js` | URL + clé anon Supabase, URL de retour (vides par défaut) |
| `assets/js/cloud.js` | SDK, OAuth Google, e-mail/mot de passe, pull + fusion + push, synchronisation différée |
| `supabase/schema.sql` | table `progress`, politiques RLS, trigger `updated_at` |
| `assets/js/core.js` | `save()` appelle `NH_CLOUD.onLocalSave()` ; `importData(…, "merge")` sert à la fusion distante |
| `assets/js/view.js` | formulaires cloud / local, état de synchronisation du tableau de bord |
| `assets/js/app.js` | actions `cloud-google`, `account-sync`, `account-signout`, soumission `#cloudAuthForm` |

### Limites connues

- Pas de réinitialisation de mot de passe ni de suppression de compte depuis le
  jeu (à faire dans le tableau de bord Supabase ou via *Mot de passe oublié* à
  ajouter).
- La synchronisation est « dernier envoi gagnant » après fusion ; deux appareils
  hors ligne qui jouent en même temps fusionnent leurs acquis à la reconnexion
  (les scores des parties sont conservés dans la limite des 40 dernières).
- La progression distante n'est pas chiffrée de bout en bout (HTTPS + RLS).

## 10. Remarques

- Projet éducatif indépendant, sans affiliation institutionnelle.
- Les fiches, le manuel et les versets appartiennent à leurs auteurs et éditeurs.
- Les scores, la progression et le défi du jour sont stockés localement ; effacer
  les données du navigateur réinitialise le classement et l'atelier.
- Le jeu ne remplace ni le cours d'un professeur ni l'étude du manuel.

﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾ — Coran, Taha 20:114
