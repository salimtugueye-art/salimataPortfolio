# Portfolio de Salimata Gueye

Première étape : maquette du site public. Le projet conserve la structure native de Lovable, sans migration vers Next.js.

## Technologies réellement utilisées

- TanStack Start 1.168.61 et TanStack Router 1.170.42 : pages et navigation.
- React 19.2 : interface et interactions.
- TypeScript 5.8 : types et vérification du code.
- Vite 8.1.7 : environnement de développement fourni par le projet.
- Tailwind CSS 4.3 et composants shadcn/ui : styles et contrôles cohérents.
- Lucide React : icônes cohérentes et légères.
- Vitest 4.1 et Playwright : vérifications des règles et navigation réelle.

Les versions exactes résolues sont enregistrées dans `bun.lock`. Aucune dépendance n’a été ajoutée pour la maquette.

## Installation locale

```sh
bun install
bun run dev
```

Tests : `bun run test --maxWorkers=2`.

## Organisation

- `src/routes/` : route d’accueil qui rassemble toute la landing page, avec les routes natives déjà présentes conservées.
- `src/components/portfolio-*` : présentation et sections réutilisées.
- `src/components/contact-form.tsx` : formulaire de démonstration.
- `src/lib/portfolio-data.ts` : contenu connu des deux projets et navigation.
- `src/styles.css` : charte centralisée et adaptations aux écrans.
- `REGLES_DESIGN.md` et `REGLES_PROJET.md` : références fournies par Salimata.

## Périmètre et utilisation

L’accueil est une landing page unique : le menu, les boutons d’action et le pied de page utilisent des ancres pour rejoindre les sections. Les routes TanStack déjà présentes sont conservées, mais la navigation principale reste sur la landing page.
Le formulaire vérifie les champs obligatoires et l’adresse e-mail. Après validation, il indique explicitement que rien n’est envoyé ni enregistré. Les valeurs restent uniquement dans la mémoire de la page.

**Aucun espace Admin, aucune base de données, aucune authentification et aucun envoi de message ne sont développés à cette étape.**

## Éléments à fournir et valider

- Le logo original Salimtou, le portrait et les visuels de HUMEUR CAFÉ et Trouve ton activité sont référencés comme médias fournis et réutilisés tels quels.
- Établissement, dates, formations et expériences complémentaires.
- Coordonnées, réseaux sociaux, CV et liens de prototype éventuels.

Les informations personnelles ou professionnelles manquantes ne sont pas inventées ; elles restent à compléter après validation.

## Publication

Le site n’est pas publié à cette étape. Le déploiement Vercel, l’évaluation Lighthouse, les services de données et la sécurité de l’Admin seront traités séparément après validation. Aucun score Lighthouse ni accès Admin n’est annoncé sans vérification réelle.
