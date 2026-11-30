# BomaNews — Projet Next.js (TypeScript)

Application d'information locale pour la ville de Boma, construite avec **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, la police **Poppins** et les icônes **lucide-react**.

---

## 🛠️ Stack Technique

- **Framework** : [Next.js](https://nextjs.org/) (App Router, React 19)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Style** : [Tailwind CSS v4](https://tailwindcss.com/)
- **Typographie** : **Poppins** via `next/font/google`
- **Icônes** : [Lucide React](https://lucide.dev/) (`lucide-react`)

---

## 📁 Architecture du projet

```text
boma-news/
├── public/                 # Fichiers statiques et médias
├── src/
│   ├── app/
│   │   ├── (auth)/         # Espace authentification (Connexion, Inscription, Récupération)
│   │   │   ├── connexion/
│   │   │   │   ├── code/
│   │   │   │   └── page.tsx
│   │   │   ├── inscription/
│   │   │   ├── mot-de-passe-oublie/
│   │   │   └── layout.tsx
│   │   ├── (habitant)/     # Espace habitant & fil d'actualités
│   │   │   ├── categories/
│   │   │   ├── devenir-prestataire/
│   │   │   ├── fil/
│   │   │   ├── moi/
│   │   │   ├── prestataire/[slug]/
│   │   │   ├── publication/[id]/
│   │   │   ├── suivis/
│   │   │   ├── videos/
│   │   │   └── layout.tsx
│   │   ├── globals.css     # Thème Tailwind CSS v4 & variables de marque
│   │   ├── layout.tsx      # Layout racine avec injection de la police Poppins
│   │   ├── manifest.ts     # Configuration PWA Web App Manifest
│   │   ├── not-found.tsx   # Page 404 personnalisée
│   │   └── page.tsx        # Redirection d'accueil
│   ├── components/
│   │   ├── auth/           # Formulaires et étapes d'inscription
│   │   ├── habitant/       # Composants d'actualités, navigation, cartes, profils
│   │   ├── illustrations/  # Illustrations SVG
│   │   └── ui/             # Composants d'interface (Button, Field, Checkbox, Logo...)
│   └── lib/
│       ├── auth.ts         # Fonctions et types d'authentification
│       ├── constants.ts    # Catégories et constantes globales
│       ├── format.ts       # Formatage de nombres et dates
│       ├── legal.ts        # Documents légaux (CGU, confidentialité)
│       └── mock-data.ts    # Données de démonstration (publications, prestataires)
├── next.config.ts          # Configuration Next.js
├── package.json            # Dépendances et scripts npm
├── tsconfig.json           # Configuration TypeScript
└── eslint.config.mjs       # Configuration ESLint
```

---

## 🚀 Démarrage rapide

### 1. Lancer le serveur de développement

```bash
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

### 2. Construire pour la production

```bash
npm run build
```

### 3. Démarrer en production

```bash
npm start
```
