# BomaNews — installation sur un projet create-next-app

## 1. Créer l’application (sur ta machine, avec internet)

```bash
npx create-next-app@latest boma-news --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
cd boma-news
npm install lucide-react
```

> Le nom doit être en minuscules, sans espace : `boma-news`.
> Si l’assistant te pose des questions au lieu des options : TypeScript **Oui**, ESLint **Oui**,
> Tailwind **Oui**, dossier `src/` **Oui**, App Router **Oui**, alias `@/*` **Oui**.

## 2. Ajouter le code BomaNews

Décompresse `bomanews-overlay.zip` **à la racine du projet** (là où se trouve `package.json`)
et accepte de remplacer les fichiers existants :

```bash
unzip -o ../bomanews-overlay.zip
```

Il remplace `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
et ajoute tout le reste (`src/components`, `src/lib`, `src/app/(auth)`, `src/app/(habitant)`, icônes PWA).
Tu peux supprimer les images d’exemple de `public/` (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).

## 3. Lancer

```bash
npm run dev
```

Ouvre http://localhost:3000 → redirige vers `/connexion`.

## Notes
- Le thème (couleurs, ombre) est dans `src/app/globals.css` (bloc `@theme`, Tailwind v4).
- Police Poppins : `src/app/layout.tsx` (`next/font/google`).
- Données d’exemple : `src/lib/mock-data.ts` · appels API à brancher : `src/lib/auth.ts`.
