# Portfolio de Salimata Gueye

Portfolio professionnel de Salimata Gueye. Le projet conserve sa structure TanStack Start et se poursuit dans VS Code.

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

- `src/routes/` : accueil, à propos, compétences, projets, détails de projet, parcours et contact.
- `src/components/portfolio-*` : présentation et sections réutilisées.
- `src/components/contact-form.tsx` : formulaire de démonstration.
- `src/lib/use-portfolio-content.ts` : lecture des contenus publiés depuis Supabase.
- `src/lib/portfolio-data.ts` : navigation et métadonnées générales des pages.
- `src/styles.css` : charte centralisée et adaptations aux écrans.
- `REGLES_DESIGN.md` et `REGLES_PROJET.md` : références fournies par Salimata.

## Périmètre et utilisation

La navigation ouvre des pages dédiées. L’accueil présente aussi toutes les sections et permet de défiler vers la présentation.
Le formulaire vérifie les champs obligatoires et l’adresse e-mail. Après validation, il indique explicitement que rien n’est envoyé ni enregistré. Les valeurs restent uniquement dans la mémoire de la page.

Les pages publiques lisent les catégories, projets, médias, profil, compétences, parcours, coordonnées et liens sociaux dans Supabase. Elles filtrent les contenus publiés et les politiques RLS restent la protection principale. Les médias de projet sont privés et leurs liens temporaires ne sont créés que pour les médias visibles.

La route `/admin` comprend une connexion sans inscription publique, la vérification de l’appartenance à `admin_users` et des écrans de gestion des tables de contenu. Les requêtes utilisent le client Supabase public avec la session de l’utilisateur ; la base applique les droits RLS. Le client `service_role` n’est pas utilisé dans cette interface.

Dans **Profil et présentation**, l’administratrice peut ajouter ou remplacer la photo du Hero en envoyant un fichier JPG, PNG ou WebP (30 Mo maximum) et renseigner son texte alternatif. Le fichier est conservé dans le bucket privé Supabase ; le site public reçoit un lien temporaire uniquement lorsque le profil est publié. Une adresse HTTPS existante reste également prise en charge.

**État de cette copie locale :** le site public et `/admin` sont reliés à Supabase dans le code local de VS Code. Aucun déploiement n’a été effectué. Le formulaire de contact reste une simulation : ses données ne sont pas enregistrées.

Un compte administrateur est maintenant actif. Le profil, les deux projets déjà présents dans le code, trois catégories, quatre compétences, la formation déjà affichée et le texte de contact ont été copiés dans Supabase et publiés. L’adresse e-mail, le numéro WhatsApp, les liens sociaux et les médias vidéo restent à fournir.

## Éléments à fournir et valider

- Informations de profil, compétences et parcours à confirmer ou compléter dans l’admin avant publication.
- Vidéo Making OFF Free Mind et autres médias originaux à ajouter dans le stockage Supabase privé.
- Établissement, dates, formations et expériences complémentaires.
- Coordonnées, réseaux sociaux, CV et liens de prototype éventuels.

Les visuels déjà fournis pour HUMEUR CAFÉ et Trouve ton activité restent disponibles pour ces projets publiés. Les autres projets n’affichent pas d’image de remplacement.

## Publication

Le dépôt GitHub est relié à Vercel : une mise à jour de `main` déclenche le déploiement du site. La route `/admin` exige une connexion Supabase et un compte autorisé. Le compteur global de visites nécessite la table et la fonction de comptage disponibles dans Supabase.

