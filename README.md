# Portfolio — Joseph Bebi

Portfolio immersif de **Joseph Bebi**, développeur web, développeur d’applications et administrateur de bases de données.

> Ce projet est autonome et vit dans `atelier-lukala/portfolio/`. Il ne modifie pas l’application Atelier Lukala située à la racine du dépôt.

## Stack

- **React 18 + TypeScript + Vite**
- **Tailwind CSS v4** (design system dark premium)
- **Motion (Framer Motion)** pour les interactions d’interface
- **GSAP + ScrollTrigger** pour les animations avancées
- **Three.js / React Three Fiber / drei** pour les scènes 3D
- **Lenis** pour le défilement fluide, synchronisé avec GSAP
- **Lucide React** pour les icônes
- **React Hook Form + Zod** pour le formulaire
- **Express** pour l’API de contact

## Démarrage

```bash
cd portfolio
npm install
cp .env.example .env   # Windows : Copy-Item .env.example .env
npm run dev
```

- Site : `http://localhost:5174`
- API contact : `http://localhost:4001/api`

Pour lancer le front **et** l’API en parallèle :

```bash
npm run dev:api
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Frontend Vite |
| `npm run server` | API Express seule |
| `npm run dev:api` | API + frontend |
| `npm run typecheck` | Vérification TypeScript |
| `npm run build` | Typecheck + build de production |
| `npm run preview` | Prévisualisation du build |

## Configuration centrale

L’identité et les coordonnées sont dans **`src/config/site.ts`** :

- identité, rôles, disponibilité, localisation ;
- e-mail, téléphone, numéro WhatsApp ;
- **réseaux sociaux** (URLs centralisées dans `src/data/socialLinks.ts`).

⚠️ **Aucune coordonnée n’est inventée.** Les réseaux dont `url` est vide sont automatiquement masqués dans l’interface. Renseignez uniquement les liens réels dans `src/data/socialLinks.ts` :

```ts
export const socialLinks = {
  whatsapp: 'https://wa.me/…',
  instagram: 'https://instagram.com/…',
  facebook: 'https://facebook.com/…',
  tiktok: 'https://tiktok.com/@…',
  snapchat: '',
  linkedin: '',
  github: '',
};
```

Vérifiez également l’e-mail et la localisation avant publication. Le numéro WhatsApp doit être au format international, sans `+` ni espaces.

## Contenus modifiables

| Fichier | Contenu |
| --- | --- |
| `src/data/projects.ts` | Projets (démonstration clairement identifiée) |
| `src/data/skills.ts` | Catégories de compétences |
| `src/data/services.ts` | Services |
| `src/data/experience.ts` | Parcours et timeline |
| `src/data/lab.ts` | Expériences du laboratoire créatif |

### Projets de démonstration

Les projets fournis sont **fictifs et clairement marqués « Démonstration »**. Aucun client ni référence réelle n’est inventé. Remplacez titres, descriptions, stack et liens. Les boutons « Voir le projet » et « Code source » n’apparaissent que si `demoUrl` / `repoUrl` sont renseignés : aucun bouton inactif n’est affiché.

### Dates du parcours

Les champs `period` sont volontairement vides (aucune date inventée). Renseignez-les dans `src/data/experience.ts` pour les afficher. Le champ `current: true` affiche le badge « En cours ».

## Formulaire de contact / API

Le formulaire valide les champs côté client (Zod) puis envoie un `POST /api/contact`.

Le serveur Express :

- valide à nouveau les données (Zod) ;
- limite les envois (6 messages / 15 min / IP) ;
- enregistre le message dans `server/data/messages.json` (non versionné) ;
- envoie le message par e-mail à `CONTACT_TO_EMAIL` si SMTP est configuré ;
- renvoie un identifiant et une confirmation.

L’adresse de réception est `josephbebi48@gmail.com` par défaut. Pour activer l’envoi réel des e-mails, renseignez `SMTP_PASS` dans `.env` avec un **mot de passe d’application Gmail** (validation en 2 étapes activée). Sans ce mot de passe, les messages restent enregistrés localement dans `server/data/messages.json`.

### Développement vs production

- En dev, Vite proxy `/api` vers `http://localhost:4001` (voir `vite.config.ts`).
- En production, hébergez l’API et définissez `VITE_API_URL` (ex. `https://api.josephbebi.dev`) avant le build. `CLIENT_URL` doit contenir l’origine du site pour CORS.

### Déploiement Vercel

Le projet est prêt pour Vercel :

- `vercel.json` : preset Vite, build `npm run build`, sortie `dist`, et fallback SPA vers `index.html` (les routes `/api/*` restent des fonctions).
- `api/contact.js` : fonction serverless d’envoi d’e-mail (Nodemailer/SMTP) — remplace l’API Express en production.
- `api/health.js` : endpoint de santé `/api/health`.
- Le serveur `server/index.js` reste utilisé uniquement en local (`npm run server`).

Si vous importez le dépôt racine `atelier-lukala`, définissez **Root Directory** sur `portfolio` dans Vercel. Sinon, le build échouera car le `package.json` n’est pas à la racine.

Dans **Vercel → Project → Settings → Environment Variables**, ajoutez :

| Variable | Valeur |
| --- | --- |
| `CONTACT_TO_EMAIL` | `josephbebi48@gmail.com` |
| `CONTACT_FROM_EMAIL` | `josephbebi48@gmail.com` |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `josephbebi48@gmail.com` |
| `SMTP_PASS` | mot de passe d’application Gmail (secret) |
| `VITE_SITE_URL` | URL finale du site, ex. `https://joseph-bebi.vercel.app` ou `https://josephbebi.dev` |

`VITE_API_URL` et `CLIENT_URL` peuvent rester vides sur Vercel puisque le frontend et l’API partagent le même domaine. Après avoir défini ou modifié `VITE_SITE_URL`, **redéployez** : cette variable est injectée au build dans le canonical, Open Graph et le JSON-LD.

⚠️ Sur Vercel, le système de fichiers est éphémère : `server/data/messages.json` n’est pas utilisé. Le formulaire envoie directement le message par e-mail. Sans `SMTP_PASS`, l’API répond par une erreur invitant à écrire à `josephbebi48@gmail.com`.

## Internationalisation

L’architecture est prête pour l’anglais : `src/i18n/` centralise les libellés de navigation et les textes communs. Pour ajouter une langue, dupliquez `fr.ts`, traduisez, puis ajoutez l’entrée dans `locales` et branchez un sélecteur si besoin. Les contenus métier des fichiers `src/data/` peuvent être dupliqués par locale.

## 3D, animations et performance

- Scènes 3D adaptatives : DPR limité, nombre de particules et de nœuds réduit sur mobile / appareils peu puissants.
- Le laboratoire ne monte **qu’une seule scène à la fois** (onglets) pour limiter la charge WebGL.
- `prefers-reduced-motion` est respecté : intro raccourcie, animations CSS désactivées, scènes 3D remplacées par un visuel statique, défilement natif.
- Scènes 3D et Laboratoire chargés à la demande (`React.lazy` + `Suspense`) pour ne pas bloquer le premier rendu.
- Code splitting manuel de Three.js, Motion et GSAP dans `vite.config.ts`.
- Curseur personnalisé uniquement sur pointeur fin (`pointer: fine`) et hors réduction des animations.

## SEO & accessibilité

- HTML sémantique, `lang="fr"`, métadonnées Open Graph / Twitter, JSON-LD `Person`.
- `public/sitemap.xml`, `public/robots.txt`, favicon SVG.
- Navigation clavier, skip link, focus visibles, `aria-*` sur les composants interactifs.
- Contrastes et libellés de formulaires explicites.

> Remplacez `https://josephbebi.dev/` dans `index.html`, `sitemap.xml`, `robots.txt` et `src/config/site.ts` par le domaine réel avant mise en production. L’image Open Graph est fournie en SVG (`public/og-image.svg`) ; pour une compatibilité maximale, exportez-la en PNG 1200×630 et mettez à jour les balises.

## Structure

```
portfolio/
├── public/                 # favicon, og-image, robots, sitemap
├── server/                 # API Express (contact)
├── src/
│   ├── components/
│   │   ├── three/          # Canvas, HeroScene, AboutScene
│   │   ├── lab/            # 7 expériences interactives
│   │   ├── Navbar, Footer, Loader, CustomCursor, …
│   ├── config/site.ts      # coordonnées & réseaux
│   ├── data/               # projets, skills, services, parcours, lab
│   ├── i18n/               # libellés FR + architecture i18n
│   ├── lib/                # hooks, smooth scroll, utilitaires
│   ├── sections/           # Hero → Contact
│   ├── App.tsx
│   └── main.tsx
└── vite.config.ts
```

## Build & déploiement

```bash
npm run build
```

Le dossier `dist/` est statique. En hébergement statique, configurez une **réécriture SPA** vers `index.html` (une seule page ici, mais utile pour les futurs ajouts). Hébergez l’API séparément (Node 20+) et renseignez `VITE_API_URL` + `CLIENT_URL`.

Vérifiez avant publication :

1. `src/config/site.ts` (coordonnées réelles, réseaux).
2. Liens des projets et dates du parcours.
3. Domaine dans les fichiers SEO.
4. API de contact déployée et testée.
#   P o r t f o l i o  
 #   m o n - p o r t f o l i o  
 #   p o r t f o l i o  
 #   p o r t f o l i o  
 #   p o r t f o l i o  
 