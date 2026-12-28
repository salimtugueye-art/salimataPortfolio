import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from "@/lib/site-settings";

export type SiteLanguage = "fr" | "en";
export type SiteTheme = "light" | "dark";

const englishUi: Record<string, string> = {
  "Aller au contenu": "Skip to content",
  "Navigation principale": "Main navigation",
  "Accueil": "Home",
  "Compétences": "Skills",
  "Projets": "Projects",
  "Parcours": "Background",
  "Formations & parcours": "Education & experience",
  "Mes projets": "My projects",
  "Mon parcours": "My background",
  "Contact": "Contact",
  "Échangeons": "Let’s talk",
  "Fermer le menu": "Close menu",
  "Ouvrir le menu": "Open menu",
  "Navigation mobile": "Mobile navigation",
  "Navigation de pied de page": "Footer navigation",
  "Portfolio professionnel": "Professional portfolio",
  "Tous droits réservés.": "All rights reserved.",
  "Changer la langue en anglais": "Switch language to English",
  "Changer la langue en français": "Switch language to French",
  "Activer le mode sombre": "Turn on dark mode",
  "Activer le mode clair": "Turn on light mode",
  "Bonjour, je suis": "Hello, I’m",
  "Création, communication & numérique": "Creative, communication & digital",
  "Découvrir mes projets": "Explore my work",
  "Me contacter": "Get in touch",
  "Un regard créatif.": "A creative perspective.",
  "Portrait de Salimata Gueye.": "Portrait of Salimata Gueye.",
  "Une approche humaine du digital.": "A human approach to digital.",
  "Un peu plus sur moi": "A little more about me",
  "À propos": "About",
  "Curieuse par nature.": "Curious by nature.",
  "Créative par conviction.": "Creative by conviction.",
  "Faire connaissance": "Get to know me",
  "Le numérique, à hauteur humaine.": "Digital, with people at its heart.",
  "Je souhaite relier la création visuelle et la communication à une meilleure compréhension des usages. Ce portfolio rassemble mes domaines d’apprentissage et les projets que je souhaite partager.": "I connect visual creativity and communication with a thoughtful understanding of how people use digital products. This portfolio brings together the fields I am learning and the projects I want to share.",
  "Découvrir mon parcours": "Explore my background",
  "Mes domaines": "My fields",
  "Une créativité, plusieurs expressions.": "One creative spirit, many expressions.",
  "Quatre domaines que j’explore au fil de ma formation. Mes apprentissages se construisent progressivement, par la pratique et les projets.": "Four fields I am exploring through my studies. I am building my skills step by step through practice and projects.",
  "Projets & réalisations": "Projects & work",
  "Des idées qui prennent forme.": "Ideas taking shape.",
  "Une sélection de projets, une même envie de créer avec du sens.": "A selection of projects, united by a desire to create with purpose.",
  "Tous mes projets": "All projects",
  "Tous les projets": "All projects",
  "Portfolio": "Portfolio",
  "Identité visuelle & direction artistique": "Visual identity & art direction",
  "Audiovisuelle": "Audiovisual",
  "Filtrer les projets par catégorie": "Filter projects by category",
  "Découvrir": "Explore",
  "Voir le projet": "View project",
  "Découvrir le projet": "Explore project",
  "Aucun projet publié dans cette catégorie pour le moment.": "There are no published projects in this category yet.",
  "Apprendre, explorer, avancer.": "Learn, explore, move forward.",
  "Mon parcours se construit autour du numérique et de la création.": "My journey is shaped by digital work and creativity.",
  "En cours": "In progress",
  "Établissement et période à compléter": "Institution and dates to be added",
  "À compléter": "To be completed",
  "La suite de mon parcours": "What comes next",
  "Les formations et expériences complémentaires seront présentées avec leurs établissements, leurs dates et leurs descriptions après validation.": "Additional education and experience will be added with their institutions, dates and descriptions once confirmed.",
  "Voir mon parcours": "View my background",
  "Et si nous faisions connaissance ?": "Let’s get to know each other.",
  "Mes coordonnées et mes réseaux seront ajoutés une fois validés.": "My contact details and social links will be added once confirmed.",
  "Ce formulaire n’envoie pas encore de message.": "This form does not send messages yet.",
  "Votre message est prêt.": "Your message is ready.",
  "Les champs sont valides. Dans cette maquette, aucun message n’est envoyé et aucune information n’est enregistrée.": "The fields are valid. This demo does not send messages or save any information.",
  "Revenir à mon message": "Back to my message",
  "Votre nom": "Your name",
  "Nom et prénom": "First and last name",
  "Adresse e-mail": "Email address",
  "Sujet": "Subject",
  "De quoi souhaitez-vous parler ?": "What would you like to discuss?",
  "Votre message": "Your message",
  "Parlez-moi de votre projet ou de votre envie d’échanger…": "Tell me about your project or what you would like to discuss…",
  "vous@exemple.fr": "you@example.com",
  "Contenu original à ajouter.": "Original content to be added.",
  "obligatoire": "required",
  "* Champs obligatoires.": "* Required fields.",
  "Aucun envoi dans cette maquette.": "This demo does not send messages.",
  "Envoyer le message": "Send message",
  "Le projet": "The project",
  "L’intention": "The intention",
  "Les éléments à découvrir": "Deliverables",
  "Voir la présentation": "View presentation",
  "Voir le code": "View source code",
  "Échanger sur ce projet": "Discuss this project",
  "Projet suivant :": "Next project:",
  "Un petit détour": "A small detour",
  "Cette page reste à trouver.": "This page could not be found.",
  "Le lien a peut-être changé. Retrouvons-nous à l’accueil.": "The link may have changed. Let’s head back home.",
  "Retour à l’accueil": "Back to home",
  "Cette page n’a pas pu s’afficher": "This page could not be displayed",
  "Vous pouvez réessayer ou revenir à l’accueil.": "You can try again or return to the homepage.",
  "Réessayer": "Try again",
  "Référente Digitale en formation": "Digital Communications Specialist in Training",
  "Je donne forme aux idées et du sens aux expériences digitales. En formation, j’explore le design, la communication et les usages du numérique.": "I bring ideas to life and make digital experiences meaningful. Through my training, I explore design, communication and the ways people use digital tools.",
  "Je suis Salimata Gueye, Référente Digitale en formation. Je m’intéresse aux métiers du numérique et à la création digitale, là où les idées prennent forme et les échanges prennent tout leur sens. La communication, le design et l’expérience utilisateur nourrissent ma curiosité. J’apprends à créer des univers visuels et à imaginer des expériences utiles, avec une attention particulière aux personnes auxquelles elles s’adressent.": "I am Salimata Gueye, a digital communications specialist in training. I am interested in digital careers and creative work, where ideas take shape and communication becomes meaningful. Communication, design and user experience fuel my curiosity. I am learning to create visual worlds and useful experiences, with a particular focus on the people they are designed for.",
  "Design graphique": "Graphic Design",
  "Photographie": "Photography",
  "Explorer les couleurs, les typographies et la composition pour donner une identité aux idées.": "Exploring colour, typography and composition to give ideas a visual identity.",
  "Travailler le regard, la lumière et le cadrage pour raconter une histoire par l’image.": "Using perspective, light and framing to tell stories through images.",
  "Comprendre les communautés et imaginer des contenus qui invitent à l’échange.": "Understanding communities and creating content that encourages conversation.",
  "Comprendre les besoins et concevoir des interfaces claires, utiles et accessibles.": "Understanding user needs and designing clear, useful and accessible interfaces.",
  "En cours d’apprentissage": "Currently learning",
  "Formation de Référente Digitale": "Digital Communications Training",
  "Je développe mes connaissances en design graphique, photographie, Community Management et UX/UI Design.": "I am developing my skills in graphic design, photography, community management and UX/UI design.",
  "Un projet, une opportunité ou simplement l’envie d’échanger ? Je serai ravie de découvrir votre message.": "Have a project or opportunity, or simply want to connect? I would be happy to hear from you.",
  "Indiquez votre nom.": "Please enter your name.",
  "Indiquez votre adresse e-mail.": "Please enter your email address.",
  "Indiquez une adresse e-mail valide.": "Please enter a valid email address.",
  "Indiquez le sujet de votre message.": "Please enter a subject.",
  "Écrivez votre message.": "Please write your message.",
  "Espace sécurisé": "Secure workspace",
  "Administration": "Administration",
  "Paramètres du site": "Site settings",
  "Réglages généraux du portfolio.": "General portfolio settings.",
  "Référencement et aperçu social": "SEO and social preview",
  "Titre SEO du site": "Website SEO title",
  "Description SEO": "SEO description",
  "Image d’aperçu (URL)": "Preview image (URL)",
  "Lien public vers une image de partage, au format JPG, PNG ou WebP.": "Public link to a share image in JPG, PNG or WebP format.",
  "Langue par défaut": "Default language",
  "Thème par défaut": "Default theme",
  "Français": "French",
  "Anglais": "English",
  "Clair": "Light",
  "Sombre": "Dark",
  "Paramètres globaux enregistrés. Les visiteurs pourront toujours choisir leur langue et leur thème.": "Global settings saved. Visitors can still choose their own language and theme.",
  "La table des paramètres du site doit d’abord être créée dans Supabase via Lovable.": "The site settings table must first be created in Supabase through Lovable.",
  "Actif": "Active",
  "Gère les informations déjà fournies pour ton portfolio.": "Manage the information already provided for your portfolio.",
  "Déconnexion": "Sign out",
  "Rubriques à gérer": "Sections to manage",
  "Projets": "Projects",
  "Catégories": "Categories",
  "Médias des projets": "Project media",
  "Profil et présentation": "Profile and introduction",
  "Compétences": "Skills",
  "Parcours et formations": "Education and experience",
  "Liens sociaux": "Social links",
  "Contact": "Contact",
  "Une seule fiche peut être enregistrée.": "Only one record can be saved here.",
  "Les contenus non publiés restent invisibles sur le site.": "Unpublished content stays hidden from the website.",
  "Actualiser": "Refresh",
  "Ajouter": "Add",
  "Chargement…": "Loading…",
  "Aucun élément enregistré dans cette rubrique.": "No entries saved in this section.",
  "Ajoute d’abord un projet, puis tu pourras lui associer une image ou une vidéo.": "Add a project first, then you can attach an image or video to it.",
  "Les droits sont contrôlés par Supabase à chaque opération. L’interface ne donne aucun droit supplémentaire à ton compte.": "Supabase checks permissions for every operation. This interface does not grant your account any additional access.",
  "Publié": "Published",
  "Brouillon": "Draft",
  "Modifier": "Edit",
  "Supprimer": "Delete",
  "Changer l’image": "Change image",
  "Choisir une image pour": "Choose an image for",
  "Remplacer l’image de couverture de": "Replace the cover image for",
  "L’image doit faire 30 Mo maximum.": "The image must be 30 MB or smaller.",
  "L’image actuelle n’a pas pu être vérifiée. Réessaie.": "The current image could not be checked. Please try again.",
  "Visuel du projet": "Project visual",
  "L’image n’a pas pu être envoyée. Vérifie le format et réessaie.": "The image could not be uploaded. Check its format and try again.",
  "L’image n’a pas pu être associée au projet. Réessaie.": "The image could not be attached to the project. Please try again.",
  "Image remplacée. L’ancien fichier n’a pas pu être nettoyé.": "Image replaced. The previous file could not be cleaned up.",
  "Image du projet mise à jour.": "Project image updated.",
  "Accès réservé": "Restricted access",
  "Connexion à l’espace admin": "Sign in to the admin area",
  "Connecte-toi avec le compte autorisé dans Supabase.": "Sign in with the account authorized in Supabase.",
  "Mot de passe": "Password",
  "Se connecter": "Sign in",
  "La création de compte est réservée à la propriétaire du portfolio.": "Account creation is reserved for the portfolio owner.",
  "Vérification de l’accès…": "Checking access…",
  "Activer le mode sombre": "Turn on dark mode",
  "Activer le mode clair": "Turn on light mode",
  "Changer la langue en anglais": "Switch language to English",
  "Changer la langue en français": "Switch language to French",
  "Total des visites": "Total visits",
  "Les visites du site s’afficheront ici après la mise à jour Supabase.": "Website visits will appear here after the Supabase update.",
  "Statistiques indisponibles pour le moment.": "Statistics are unavailable right now.",
  "Titre": "Title",
  "Adresse courte": "Slug",
  "Résumé": "Summary",
  "Description": "Description",
  "Intention": "Intent",
  "Outils utilisés": "Tools used",
  "Éléments livrés": "Deliverables",
  "Lien de présentation": "Presentation link",
  "Lien du code": "Source code link",
  "Projet fictif": "Fictional project",
  "Publié sur le site": "Published on the website",
  "Ordre d’affichage": "Display order",
  "Visible sur le site": "Visible on the website",
  "Nom": "Name",
  "Catégorie": "Category",
  "Projet associé": "Related project",
  "Description de l’image pour l’accessibilité": "Image description for accessibility",
  "Légende": "Caption",
  "Image de couverture": "Cover image",
  "Nom affiché": "Display name",
  "Titre professionnel": "Professional title",
  "Accroche": "Tagline",
  "À propos": "About",
  "Adresse d’une photo externe (facultatif)": "External photo URL (optional)",
  "Description de la photo": "Photo description",
  "Adresse du logo": "Logo URL",
  "Adresse du CV": "CV URL",
  "Catégorie (facultative)": "Category (optional)",
  "Niveau ou précision honnête": "Skill level or honest detail",
  "Nom de l’icône (facultatif)": "Icon name (optional)",
  "Outils": "Tools",
  "Type": "Type",
  "Intitulé": "Title",
  "Établissement ou organisation": "Institution or organisation",
  "Lieu": "Location",
  "Date de début": "Start date",
  "Date de fin": "End date",
  "En cours": "Current",
  "Réseau": "Platform",
  "Libellé": "Label",
  "Adresse du lien": "Link URL",
  "E-mail public": "Public email",
  "Numéro WhatsApp (facultatif)": "WhatsApp number (optional)",
  "Texte d’introduction": "Introduction text",
  "Séparer les éléments par des virgules": "Separate items with commas",
  "Choisir…": "Choose…",
  "Sans catégorie": "No category",
  "Nouvelle fiche": "New record",
  "Modification": "Editing",
  "Fermer": "Close",
  "Choisis un fichier image ou vidéo.": "Choose an image or video file.",
  "Le fichier doit faire 30 Mo maximum.": "The file must be 30 MB or smaller.",
  "Choisis une image JPG, PNG ou WebP.": "Choose a JPG, PNG or WebP image.",
  "La photo doit faire 30 Mo maximum.": "The photo must be 30 MB or smaller.",
  "Ajoute une description accessible de la photo.": "Add an accessible description of the photo.",
  "Image ou vidéo": "Image or video",
  "Fichier actuel :": "Current file:",
  "Annuler": "Cancel",
  "Enregistrer": "Save",
  "Photo du Hero": "Hero photo",
  "Aperçu de la photo du Hero": "Hero photo preview",
  "Ajoute une nouvelle photo ou remplace celle affichée. JPG, PNG ou WebP — 30 Mo maximum.": "Add a new photo or replace the current one. JPG, PNG or WebP — 30 MB maximum.",
  "JPG, PNG, WebP, MP4 ou WebM — 30 Mo maximum.": "JPG, PNG, WebP, MP4 or WebM — 30 MB maximum.",
  "Supprimer la fiche ? Cette action ne peut pas être annulée.": "Delete this record? This action cannot be undone.",
  "Statistiques des visites": "Visit statistics",
  "projet": "project",
  "catégorie": "category",
  "média": "media item",
  "compétence": "skill",
  "entrée de parcours": "background entry",
  "lien social": "social link",
  "paramètre de contact": "contact setting",
  "Média": "Media",
  "Vidéo": "Video",
  "Je n’ai pas pu vérifier les droits de ce compte. Réessaie dans un instant.": "I could not verify this account’s access. Please try again in a moment.",
  "Ce compte n’a pas encore été autorisé comme administrateur.": "This account has not been authorized as an administrator yet.",
  "Le contenu n’a pas pu être chargé. Vérifie la connexion puis réessaie.": "The content could not be loaded. Check your connection and try again.",
  "Connexion impossible. Vérifie ton adresse e-mail et ton mot de passe.": "Sign-in failed. Check your email address and password.",
  "Le fichier n’a pas pu être envoyé. Vérifie son format et réessaie.": "The file could not be uploaded. Check its format and try again.",
  "La photo n’a pas pu être envoyée. Vérifie le format et réessaie.": "The photo could not be uploaded. Check its format and try again.",
  "L’enregistrement a échoué. Vérifie les champs obligatoires et réessaie.": "The changes could not be saved. Check the required fields and try again.",
  "Modifications enregistrées.": "Changes saved.",
  "La photo est remplacée, mais l’ancien fichier privé n’a pas pu être nettoyé.": "The photo was replaced, but the previous private file could not be removed.",
  "Les médias associés n’ont pas pu être vérifiés. Le projet est conservé.": "The related media could not be checked. The project was kept.",
  "La suppression a échoué. Cette fiche est peut-être utilisée ailleurs.": "Deletion failed. This record may be in use elsewhere.",
  "Fiche supprimée. Un fichier privé associé n’a pas pu être nettoyé ; contacte l’assistance pour le retirer.": "Record deleted. A related private file could not be removed; contact support to remove it.",
  "Fiche supprimée.": "Record deleted.",
  "Choisis un fichier image ou vidéo.": "Choose an image or video file.",
  "Le fichier doit faire 30 Mo maximum.": "The file must be 30 MB or smaller.",
  "Choisis une image JPG, PNG ou WebP.": "Choose a JPG, PNG or WebP image.",
  "La photo doit faire 30 Mo maximum.": "The photo must be 30 MB or smaller.",
  "Ajoute une description accessible de la photo.": "Add an accessible description of the photo.",
};

const englishProjects: Record<string, Partial<Record<"title" | "summary" | "description" | "intention", string>> & { deliverables?: string[] }> = {
  "humeur-cafe": {
    summary: "A graphic identity for a café with a retro artistic feel, inspired by conviviality, calm and local flavours.",
    description: "The identity board brings together the logo and its variations, a colour palette, typography, graphic elements and applications for the café’s retro artistic world.",
    intention: "With HUMEUR CAFÉ, I explore how a visual identity can express an atmosphere: a welcoming, calm place rooted in local flavours.",
    deliverables: ["Logo and identity", "Colour palette", "Typography", "Graphic applications"],
  },
  "trouve-ton-activite": {
    summary: "A digital experience that helps people discover activities based on their interests, budget, location and availability.",
    description: "A digital experience designed to help people find activities that suit their interests and practical constraints.",
    intention: "How can we help everyone find an activity that suits them, while considering their interests and constraints?",
    deliverables: ["User research", "User journey", "Wireframes", "Prototype"],
  },
  "affiche-gamou-2026": { summary: "A poster celebrating Gamou 2026.", description: "The poster combines a central composition, ornamental details and a message celebrating Gamou 2026.", intention: "A celebratory poster for Gamou 2026." },
  "affiche-hdkh-ngontou-soxna": { summary: "A poster for Ngontou Soxna Diarra for HDKH.", description: "The poster presents the event, its location and date in a green-led composition.", intention: "A poster presenting Ngontou Soxna Diarra for HDKH." },
  "guide-de-marque-aisha-chicken": { summary: "A brand guide for Aisha Chicken.", description: "The visual brings together the logo and variations, colour palette, typography and brand applications.", intention: "A presentation of the Aisha Chicken brand identity." },
  "la-vie-a-dakar": { title: "Life in Dakar", summary: "Graphic work about everyday life in Dakar.", description: "The composition brings together illustrated visuals about housing, food, transport and the cost of living in Dakar.", intention: "A series of visuals about everyday life in Dakar." },
  "desmos-digital": { summary: "Visual identity and communications for a digital brand.", description: "The board presents the logo and variations, brand palette, typography, graphic elements and communications materials for the digital world.", intention: "Developing a visual identity and communications materials for DESMOS DIGITAL.", deliverables: ["Primary logo and variations", "Colour palette", "Typography", "Graphic elements and applications"] },
  "octobre-rose": { title: "Pink October", summary: "A poster for Pink October.", description: "The poster features the pink ribbon and messages about screening, prevention and support.", intention: "A poster dedicated to Pink October." },
  "ma-photo": { title: "My photo", summary: "A portrait photograph of Salimata Gueye.", description: "A portrait photograph of Salimata Gueye.", intention: "A portrait photograph of Salimata Gueye." },
  "making-off-free-mind": { summary: "Making OFF Free Mind video.", description: "Making OFF Free Mind.", intention: "Making OFF Free Mind video." },
  "photographie-mg-3264": { title: "Photo _MG_3264", summary: "Outdoor group photograph featuring people wearing orange T-shirts.", description: "Outdoor group photograph featuring people wearing orange T-shirts.", intention: "Outdoor group photograph featuring people wearing orange T-shirts." },
  "photographie-mg-3297": { title: "Photo _MG_3297", summary: "Portrait of a man holding a microphone.", description: "Portrait of a man holding a microphone.", intention: "Portrait of a man holding a microphone." },
  "photographie-mg-3303": { title: "Photo _MG_3303", summary: "Portrait of a participant wearing a Dakar 2026 T-shirt.", description: "Portrait of a participant wearing a Dakar 2026 T-shirt.", intention: "Portrait of a participant wearing a Dakar 2026 T-shirt." },
  "photographie-mg-3323": { title: "Photo _MG_3323", summary: "Portrait of a participant wearing a Dakar 2026 T-shirt.", description: "Portrait of a participant wearing a Dakar 2026 T-shirt.", intention: "Portrait of a participant wearing a Dakar 2026 T-shirt." },
  "photographie-mg-3498": { title: "Photo _MG_3498", summary: "Outdoor portrait of a participant.", description: "Outdoor portrait of a participant.", intention: "Outdoor portrait of a participant." },
};

const englishAlt: Record<string, string> = {
  "humeur-cafe": "HUMEUR CAFÉ logo: cream cup and steam, red lettering on a brown background.",
  "trouve-ton-activite": "Trouve ton activité interface mockup: discover activities by interests, budget, location and availability.",
  "affiche-gamou-2026": "Bon Gamou 2026 poster with a green and gold composition.",
  "affiche-hdkh-ngontou-soxna": "HDKH Ngontou Soxna Diarra poster, dated 17 October 2026.",
  "guide-de-marque-aisha-chicken": "Aisha Chicken brand guide showing its logo, variations, palette, typography and applications.",
  "la-vie-a-dakar": "Illustrated board about life in Dakar and the cost of housing, food and transport.",
  "desmos-digital": "DESMOS DIGITAL brand board showing the logo, variations, palette, typography and applications.",
  "octobre-rose": "Pink October poster featuring a pink ribbon and prevention messages.",
  "ma-photo": "Portrait photograph of Salimata Gueye.",
  "making-off-free-mind": "Making OFF Free Mind video.",
  "photographie-mg-3264": "Group wearing orange T-shirts, photographed outdoors.",
  "photographie-mg-3297": "A man holding a microphone during a speech.",
  "photographie-mg-3303": "Portrait of a participant wearing a Dakar 2026 T-shirt.",
  "photographie-mg-3323": "Portrait of a participant wearing a Dakar 2026 T-shirt.",
  "photographie-mg-3498": "Outdoor portrait of a participant.",
};

type Preferences = {
  language: SiteLanguage;
  theme: SiteTheme;
  setLanguage: (language: SiteLanguage) => void;
  toggleTheme: () => void;
  t: (text: string) => string;
  siteSettings: SiteSettings;
  setSiteSettings: (settings: SiteSettings) => void;
};

const PreferencesContext = createContext<Preferences | null>(null);

export function SitePreferencesProvider({ children, initialSiteSettings = DEFAULT_SITE_SETTINGS }: { children: ReactNode; initialSiteSettings?: SiteSettings }) {
  const [language, setLanguage] = useState<SiteLanguage>("fr");
  const [theme, setTheme] = useState<SiteTheme>("light");
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(initialSiteSettings);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("portfolio-language");
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    setSiteSettings(initialSiteSettings);
    setLanguage(savedLanguage === "en" || savedLanguage === "fr" ? savedLanguage : initialSiteSettings.default_language);
    setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : initialSiteSettings.default_theme);
    setReady(true);
  }, [initialSiteSettings]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = language;
    window.localStorage.setItem("portfolio-language", language);
  }, [language, ready]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme, ready]);

  const value = useMemo<Preferences>(() => ({
    language,
    theme,
    setLanguage,
    toggleTheme: () => setTheme((current) => current === "dark" ? "light" : "dark"),
    t: (text) => language === "en" ? englishUi[text] ?? text : text,
    siteSettings,
    setSiteSettings,
  }), [language, theme, siteSettings]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function useSitePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("useSitePreferences must be used inside SitePreferencesProvider");
  return context;
}

export function translateContent(text: string | null | undefined, language: SiteLanguage) {
  if (!text || language === "fr") return text ?? "";
  const normalized = text.trim().replace(/\s+/g, " ");
  return englishUi[normalized] ?? text;
}

export function localizeProject<T extends { slug: string; title: string; category: string; media: { alt_text?: string }[] }>(project: T, language: SiteLanguage) {
  if (language === "fr") return project;
  const copy = englishProjects[project.slug];
  return {
    ...project,
    ...copy,
    category: englishUi[project.category] ?? project.category,
    media: project.media.map((item) => ({ ...item, alt_text: englishAlt[project.slug] ?? item.alt_text })),
  };
}
