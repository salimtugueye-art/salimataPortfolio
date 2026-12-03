export const projects = [
  {
    slug: "humeur-cafe",
    title: "HUMEUR CAFÉ",
    category: "Identité visuelle & direction artistique",
    description:
      "Création d’un univers graphique pour un café à l’identité rétro artistique, inspiré par la convivialité, la tranquillité et les saveurs locales.",
    intention:
      "Avec HUMEUR CAFÉ, je m’intéresse à la façon dont une identité visuelle peut traduire une ambiance : un lieu convivial, tranquille et ancré dans les saveurs locales.",
    deliverables: [
      "Logo et identité",
      "Palette de couleurs",
      "Typographies",
      "Applications graphiques",
    ],
  },
  {
    slug: "trouve-ton-activite",
    title: "Trouve ton activité",
    category: "UX/UI Design",
    description:
      "Conception d’une expérience numérique pour découvrir des activités selon ses centres d’intérêt, son budget, sa localisation et ses disponibilités.",
    intention:
      "Avec Trouve ton activité, je m’intéresse à une question simple : comment aider chacun à trouver une activité qui lui correspond, en tenant compte de ses envies et de ses contraintes ?",
    deliverables: ["Recherche utilisateur", "Parcours utilisateur", "Maquettes", "Prototype"],
  },
] as const;

export type Project = (typeof projects)[number];

export const navigation = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/a-propos" },
  { label: "Compétences", to: "/competences" },
  { label: "Projets", to: "/projets" },
  { label: "Parcours", to: "/parcours" },
  { label: "Contact", to: "/contact" },
] as const;

export function pageHead(title: string, description: string) {
  const fullTitle = `${title} — Salimata Gueye, Référente Digitale`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

