# Vérifications — maquette publique

Vérifications exécutées le 30 novembre 2026 sur l’aperçu local.

## Résultats

- **Tests automatisés :** 9 tests réussis sur 2 fichiers. Accueil reconnu, deux projets autorisés, exclusion de Maison Coquine, quatre champs obligatoires, adresse e-mail invalide refusée et données valides acceptées.
- **Navigation réelle :** accueil → projets → HUMEUR CAFÉ → Trouve ton activité. Les titres de niveau 1 et les URL des pages de détail ont été confirmés après affichage.
- **Pages dédiées :** À propos, Compétences, Parcours, Contact et détail de Trouve ton activité ouverts directement ; titres et métadonnées spécifiques vérifiés.
- **404 :** une adresse inconnue affiche 404 et le retour à l’accueil fonctionne.
- **Formulaire :** soumission vide affiche quatre erreurs ; saisie complète affiche une confirmation explicitement sans envoi ; retour au formulaire conserve la saisie. Aucune requête POST lors de la validation.
- **Écrans :** captures sur ordinateur 1440 × 1000, tablette 768 × 1024 et téléphones 390 × 844 et 320 × 740. Aucun débordement horizontal sur l’accueil et les projets. Menu mobile ouvert, navigation vers Projets, puis fermeture vérifiés.
- **Captures examinées :** accueil ordinateur et mobile, détail HUMEUR CAFÉ et confirmation du formulaire.
- **Erreurs :** aucune erreur JavaScript observée durant le parcours sur ordinateur. Dernier contrôle de compilation disponible : « build OK ».

## Limites explicites

- Le logo et les images originales ne sont pas disponibles ; leur intégration reste en attente.
- Le contenu de parcours et les coordonnées restent à compléter et valider.
- Aucun envoi de message, stockage ou accès Admin n’est prévu à cette étape.
- Aucun audit Lighthouse ou audit WCAG complet n’a été exécuté ; aucun score ni conformité globale n’est revendiqué.
- Aucun déploiement Vercel ni publication publique n’a été effectué.