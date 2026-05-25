# AgriBox Demo

Prototype web dynamique AgriBox construit avec `React + Vite`, à partir d’une base visuelle exportée depuis Figma Make.

## Objectif

Cette démo met en scène le parcours suivant :

1. Jean déclare une récolte.
2. Jean publie une offre.
3. Marie passe une commande.
4. Le paiement est simulé avec escrow.
5. La livraison est confirmée.
6. Les fonds sont libérés.
7. Le score crédit de Jean évolue.
8. Jean peut demander un microcrédit.
9. L’admin visualise les statistiques calculées.

## Stack actuelle

- `React`
- `Vite`
- `TypeScript` dans les composants `.tsx`
- `Tailwind CSS`
- `Zustand` avec persistance `localStorage`
- `MSW` pour la fake API en développement
- `React Hook Form`
- `Zod`

## Lancer le projet

```bash
npm install
npm run dev
```

Build production :

```bash
npm run build
```

## Navigation de démo

L’application contient une barre de navigation flottante dédiée à la démonstration :

- elle suit le scénario investisseur principal ;
- elle synchronise automatiquement le profil actif `Jean`, `Marie` ou `Admin` selon l’écran ;
- elle permet de faire un `Reset démo` pour recharger les seeds initiales.

## Données de démonstration

Les données initiales sont centralisées dans :

- [src/lib/seed/demo-data.ts](src/lib/seed/demo-data.ts)

Elles servent uniquement de point de départ. Une fois la démo lancée :

- les données vivent dans le store Zustand ;
- elles persistent après refresh via `localStorage` ;
- le bouton `Reset démo` remet l’état initial.

## Fake API MSW

En développement, MSW démarre automatiquement depuis :

- [src/main.tsx](src/main.tsx)
- [src/lib/msw/browser.ts](src/lib/msw/browser.ts)
- [src/lib/msw/handlers.ts](src/lib/msw/handlers.ts)

Le worker navigateur se trouve dans :

- [public/mockServiceWorker.js](public/mockServiceWorker.js)

## Déploiement Vercel

Le projet reste une application Vite statique. Pour Vercel :

- framework preset : `Vite`
- build command : `npm run build`
- output directory : `dist`

## État du repo

- la boucle métier principale est démontrable visuellement ;
- le store métier est dynamique et persistant ;
- les formulaires critiques sont validés avec RHF + Zod ;
- la fake API MSW est en place ;
- il n’y a pas encore de script `lint` ni `typecheck`.
