# REGLES_PROJET.md

## Portfolio professionnel --- Salimata Gueye

> L'assistant de développement doit lire ce document et
> `REGLES_DESIGN.md` avant chaque tâche.

## 1. Objectif du projet

Créer un portfolio professionnel pour **Salimata Gueye, Référente
Digitale**, comprenant : 1. Un site public présentant profil,
compétences, parcours et projets. 2. Un espace Admin privé et sécurisé
permettant de gérer les contenus sans modifier le code. 3. Une base de
données pour les contenus et les messages. 4. Un déploiement public sur
Vercel. 5. Un dépôt GitHub avec un historique de commits clair. 6. Une
documentation et un journal de prompts.

Le site doit être responsive, accessible, performant et compréhensible
par sa propriétaire.

## 2. Outils et environnement

Outils retenus : - **Lovable :** outil de Vibe Coding pour construire
l'application à partir de prompts. - **GitHub :** dépôt du code et
historique des modifications. - **Supabase :** base de données,
authentification et stockage des fichiers si ces services sont retenus
et configurés. - **Vercel :** hébergement et déploiement.

### Stack technique

Le document de formation cite comme exemple : Next.js, TypeScript,
Tailwind CSS et shadcn/ui, avec Supabase et Vercel.

La stack réellement générée par Lovable doit être inspectée et confirmée
au démarrage. Ne pas imposer une migration ni remplacer le framework
généré sans expliquer les conséquences et obtenir la validation de
Salimata. Documenter les technologies et versions effectivement
utilisées dans `README.md`.

Principes : - Utiliser TypeScript lorsque la stack le permet. - Utiliser
des composants réutilisables. - Centraliser les styles conformément à
`REGLES_DESIGN.md`. - Éviter les dépendances inutiles. - Expliquer
l'utilité de toute technologie ajoutée.

## 3. Méthode de travail obligatoire

Travailler par petites étapes, dans l'ordre du document de formation.

Pour chaque tâche : 1. Lire `REGLES_PROJET.md` et `REGLES_DESIGN.md`. 2.
Rappeler le contexte et l'étape actuelle. 3. Définir un seul objectif
par prompt. 4. Décrire contraintes et critères d'acceptation. 5.
Examiner le résultat. 6. Tester le comportement concerné. 7. Expliquer
en français simple ce qui a été modifié et comment le vérifier. 8.
Enregistrer un commit après chaque étape validée.

Ne jamais demander de générer tout le portfolio en une seule
instruction. Expliquer les termes techniques et les actions importantes
à Salimata.

## 4. Organisation fonctionnelle

### Site public

Sections : - Accueil / présentation principale - À propos -
Compétences - Projets et réalisations - Expériences et formations -
Contact

Prévoir une page de détail pour chaque projet publié et une page 404
personnalisée.

### Espace Admin

L'administratrice autorisée doit pouvoir : - Se connecter et se
déconnecter. - Consulter un tableau de bord. - Créer, modifier, publier,
masquer et supprimer les contenus autorisés. - Gérer les informations du
profil. - Gérer les compétences. - Gérer les projets et leurs images. -
Gérer les expériences et formations. - Gérer les liens sociaux. -
Consulter et gérer les messages. - Modifier les paramètres d'apparence
autorisés. - Modifier les informations SEO.

Toute modification publiée doit être visible sur le site public après
enregistrement et actualisation des données.

## 5. Modèle de données indicatif

Adapter les noms et types au modèle réellement retenu.

### `profil`

Nom, titre, accroche, photo, texte « À propos », e-mail public, WhatsApp
si fourni et validé, URL du CV si disponible.

### `competences`

Nom, catégorie, niveau ou description honnête, icône facultative, ordre
d'affichage.

Catégories initiales : Design graphique, Photographie, Community
Management et UX/UI Design.

### `projets`

Titre, description courte, description longue, images, technologies
réellement utilisées, lien de démonstration si disponible, lien du code
si disponible, statut publié ou masqué, ordre d'affichage.

Projets envisagés : - HUMEUR CAFÉ - Trouve ton activité

Ne pas créer de faux liens ou de fausses réalisations. **Maison Coquine
est exclu du portfolio.**

### `experiences`

Intitulé, organisation, dates, description, type (expérience ou
formation).

### `liens_sociaux`

Réseau, URL, ordre d'affichage.

### `messages`

Nom, e-mail, message, date de réception, statut lu ou non lu.

### `apparence`

Couleurs autorisées, polices autorisées, mode sombre actif ou non
uniquement si cette fonctionnalité est validée.

### `seo`

Titre du site, description, image de partage.

## 6. Règles de gestion du contenu

-   Seule l'administratrice authentifiée peut créer, modifier ou
    supprimer les contenus.
-   Le public peut lire uniquement les contenus publiés.
-   Un projet masqué ne doit jamais apparaître sur le site public.
-   Toute suppression demande une confirmation explicite.
-   Valider les champs obligatoires côté interface et côté serveur
    lorsque le backend le permet.
-   Limiter les images téléversées aux formats nécessaires (JPG, PNG,
    WebP) et à une taille maximale définie.
-   Les erreurs ne doivent pas exposer d'informations techniques
    sensibles.
-   Valider les liens externes.
-   Ne publier des données personnelles qu'après validation de Salimata.

## 7. Sécurité

### Authentification et autorisations

-   L'espace Admin doit être inaccessible aux visiteurs non
    authentifiés.
-   Ne pas se contenter de masquer les boutons Admin : protéger aussi
    les données et opérations côté serveur et base de données.
-   Appliquer les règles d'accès Supabase (RLS) si Supabase est utilisé.
-   Autoriser uniquement le compte administrateur prévu à gérer le
    contenu.
-   Vérifier les autorisations pour chaque création, modification et
    suppression.

### Secrets et variables d'environnement

-   Ne jamais écrire mot de passe, clé privée, token ou secret dans le
    code source.
-   Ne jamais envoyer de secrets dans un prompt.
-   Ne jamais committer un fichier `.env` contenant des secrets.
-   Utiliser les variables d'environnement localement et dans les
    réglages de déploiement.
-   Seules les clés explicitement prévues pour un usage public côté
    navigateur peuvent être exposées ; les clés privées restent côté
    serveur.

### Validation et protection

-   Valider les données reçues côté serveur.
-   Limiter types et tailles des fichiers.
-   Protéger le formulaire de contact contre le spam.
-   Ne pas afficher les détails internes des erreurs aux visiteurs.
-   Ne pas stocker de données personnelles inutiles.

## 8. Structure des dossiers

La structure exacte dépend de la stack réellement créée par Lovable. La
garder simple et documenter toute différence dans `README.md`.

Organisation logique souhaitée :

``` text
portfolio-salimata/
├── public/
│   ├── images/
│   └── logo/
├── src/
│   ├── components/
│   ├── pages/ ou app/
│   ├── features/
│   │   ├── profil/
│   │   ├── competences/
│   │   ├── projets/
│   │   ├── experiences/
│   │   ├── contact/
│   │   └── admin/
│   ├── lib/
│   ├── hooks/
│   ├── types/
│   └── styles/
├── REGLES_DESIGN.md
├── REGLES_PROJET.md
├── README.md
└── .env.example
```

Ne pas créer de dossiers artificiels si la structure native du framework
est différente.

## 9. Conventions de code

-   Utiliser des noms de fichiers et composants explicites et cohérents.
-   Préférer des composants petits, réutilisables et faciles à
    expliquer.
-   Éviter les duplications.
-   Utiliser TypeScript et des types explicites lorsque disponible.
-   Garder les commentaires utiles et cohérents.
-   Respecter les conventions du framework réellement utilisé.
-   Ne pas modifier des modules sans rapport avec la tâche demandée.

## 10. Règles de modification

-   Un prompt = une tâche principale.
-   Avant une modification, identifier le rôle du fichier et ses
    dépendances.
-   Ne pas réécrire une fonctionnalité qui fonctionne pour corriger un
    problème localisé.
-   Ne pas supprimer de fichier, donnée ou fonctionnalité sans
    confirmation.
-   Ne pas changer la stack, la structure globale, les règles de design
    ou le modèle de données sans expliquer le besoin et demander
    validation.
-   En cas d'erreur, commencer par diagnostiquer et expliquer avant de
    modifier.
-   Corriger le problème ciblé sans multiplier les changements non
    demandés.

## 11. Tests et critères de validation

Vérifier progressivement : - Affichage sur ordinateur, tablette et
téléphone. - Navigation entre les pages. - Fonctionnement des liens,
boutons et formulaires. - Connexion, déconnexion et protection de
l'Admin. - Droits d'accès aux données. - Création, modification,
publication et masquage d'un projet. - Confirmation avant suppression. -
Téléversement et affichage des images. - Mise à jour du site public
après modification dans l'Admin. - Absence de secrets dans le dépôt. -
Accessibilité et performance avec Lighthouse.

Objectif Lighthouse : viser au moins 90 en accessibilité et bonnes
pratiques, conformément au document de formation. Ne déclarer un test
réussi que s'il a réellement été exécuté et vérifié.

## 12. Déploiement

-   Versionner le code dans GitHub.
-   Déployer le projet sur Vercel.
-   Configurer les variables d'environnement dans les paramètres Vercel.
-   Ne jamais copier les secrets dans GitHub ou dans les prompts.
-   Configurer les URL autorisées pour l'authentification Supabase si
    Supabase est utilisé.
-   Vérifier le site public et la connexion Admin après déploiement.
-   Tester une modification réelle depuis l'Admin sur la version en
    ligne.

## 13. Documentation et livrables

Maintenir : - `REGLES_DESIGN.md` : règles visuelles. -
`REGLES_PROJET.md` : règles techniques et fonctionnelles. - `README.md`
: présentation, stack réelle, installation locale et utilisation de
l'Admin. - Journal de prompts : prompts initiaux, résultats, problèmes,
prompts améliorés et vérifications. - Historique Git : commits clairs
après chaque étape validée. - Mini-rapport de sécurité. - Rapport
Lighthouse. - URL publique du portfolio. - Accès de démonstration à
l'Admin, sans publier de mot de passe ou de secret dans les documents
publics.

## 14. Format obligatoire des prompts

Chaque prompt important doit préciser : 1. **Contexte :** projet et
étape actuelle. 2. **Règles à lire :** `REGLES_PROJET.md` et
`REGLES_DESIGN.md`. 3. **Objectif :** une seule tâche précise. 4.
**Contraintes :** technologies, sécurité et comportement attendu. 5.
**Critères d'acceptation :** comment vérifier la réussite. 6.
**Interdits :** ne pas modifier les autres modules, ne pas ajouter de
couleurs ou polices non autorisées, ne pas supprimer sans confirmation.

## 15. Règle finale

L'IA est un assistant de réalisation, pas le décideur du projet. Elle
doit expliquer ses choix, signaler ses incertitudes et respecter les
validations de Salimata.

Aucune étape n'est terminée sans vérification. Salimata doit pouvoir
expliquer simplement les fonctionnalités réalisées et démontrer le
fonctionnement du portfolio et de son espace Admin.
