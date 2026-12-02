export const projectCategories = [
  "Identité visuelle & direction artistique",
  "UX/UI Design",
  "Audiovisuelle",
  "Community Management",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export interface ProjectGalleryImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  intention: string;
  presentation?: string;
  deliverables: string[];
  coverImage?: string;
  coverAlt?: string;
  videoSources?: { src: string; type: string }[];
  galleryImages: ProjectGalleryImage[];
  realizationType?: string;
  year?: number;
  tools?: string[];
}

export interface RawPhotographyFile {
  fileName: string;
  src: string;
}

export const rawPhotographyFiles: RawPhotographyFile[] = [
  { fileName: "_MG_3318.CR3", src: "/Photographie/_MG_3318.CR3" },
  { fileName: "_MG_3358.CR3", src: "/Photographie/_MG_3358.CR3" },
  { fileName: "_MG_3486.CR3", src: "/Photographie/_MG_3486.CR3" },
];

export const projects: Project[] = [
  {
    slug: "affiche-gamou-2026",
    title: "Affiche Gamou 2026",
    category: "Identité visuelle & direction artistique",
    description: "Affiche autour du Gamou 2026.",
    intention: "Une affiche de célébration du Gamou 2026.",
    presentation:
      "L’affiche associe une composition centrale, des ornements et un message de célébration du Gamou 2026.",
    realizationType: "Affiche",
    deliverables: [],
    coverImage: "/image/%27Affiche%20Gamou%202026%27.png",
    coverAlt: "Affiche Bon Gamou 2026, avec une composition verte et dorée.",
    galleryImages: [],
    year: 2026,
  },
  {
    slug: "affiche-hdkh-ngontou-soxna",
    title: "Affiche HDKH Ngontou Soxna",
    category: "Identité visuelle & direction artistique",
    description: "Affiche de Ngontou Soxna Diarra pour HDKH.",
    intention: "Une affiche présentant Ngontou Soxna Diarra pour HDKH.",
    presentation:
      "L’affiche présente l’événement, son lieu et sa date dans une composition à dominante verte.",
    realizationType: "Affiche",
    deliverables: [],
    coverImage: "/image/Affiche%20hdkh%20ngontou%20soxna.png",
    coverAlt: "Affiche HDKH Ngontou Soxna Diarra, datée du 17 octobre 2026.",
    galleryImages: [],
  },
  {
    slug: "guide-de-marque-aisha-chicken",
    title: "Guide de marque Aisha Chicken",
    category: "Identité visuelle & direction artistique",
    description: "Guide de marque Aisha Chicken.",
    intention: "Une présentation de l’identité de marque Aisha Chicken.",
    presentation:
      "Le visuel rassemble le logo et ses variantes, une palette de couleurs, une typographie et plusieurs applications de la marque.",
    realizationType: "Guide de marque",
    deliverables: [],
    coverImage: "/image/Guide%20de%20marque%20Aisha%20Chicken.png",
    coverAlt:
      "Guide de marque Aisha Chicken montrant le logo, ses variantes, la palette, la typographie et des applications.",
    galleryImages: [],
  },
  {
    slug: "humeur-cafe",
    title: "HUMEUR CAFÉ",
    category: "Identité visuelle & direction artistique",
    description:
      "Création d’un univers graphique pour un café à l’identité rétro artistique, inspiré par la convivialité, la tranquillité et les saveurs locales.",
    intention:
      "Avec HUMEUR CAFÉ, je m’intéresse à la façon dont une identité visuelle peut traduire une ambiance : un lieu convivial, tranquille et ancré dans les saveurs locales.",
    presentation:
      "La planche rassemble le logo et ses variantes, une palette de couleurs, des choix typographiques, des éléments graphiques et des applications autour de l’univers rétro artistique du café.",
    realizationType: "Identité visuelle & direction artistique",
    deliverables: [
      "Logo et identité",
      "Palette de couleurs",
      "Typographies",
      "Applications graphiques",
    ],
    coverImage: "/image/Humeur%20Caf%C3%A9.png",
    coverAlt:
      "Planche d’identité visuelle HUMEUR CAFÉ présentant le logo, ses variantes, la palette, la typographie et ses applications.",
    galleryImages: [],
  },
  {
    slug: "la-vie-a-dakar",
    title: "La vie à DAKAR",
    category: "Identité visuelle & direction artistique",
    description: "Création graphique autour de la vie à Dakar.",
    intention: "Une série de visuels autour du quotidien à Dakar.",
    presentation:
      "La composition rassemble plusieurs visuels illustrés autour du logement, de l’alimentation, des transports et du coût de la vie à Dakar.",
    realizationType: "Création graphique",
    deliverables: [],
    coverImage: "/image/la%20vie%20%C3%A0%20DAKAR.png",
    coverAlt:
      "Planche de visuels illustrés sur la vie à Dakar et le coût du logement, de l’alimentation et des transports.",
    galleryImages: [],
  },
  {
    slug: "desmos-digital",
    title: "DESMOS DIGITAL",
    category: "Identité visuelle & direction artistique",
    description: "Identité visuelle et communication d’une marque digitale.",
    intention:
      "Conception d’une identité visuelle et de supports de communication pour DESMOS DIGITAL.",
    presentation:
      "La planche présente le logo et ses variantes, la palette de marque, la typographie, des éléments graphiques et des supports de communication associés à l’univers digital.",
    realizationType: "Identité visuelle & communication",
    deliverables: [
      "Logo principal et variantes",
      "Palette de couleurs",
      "Typographie",
      "Éléments graphiques et applications",
    ],
    coverImage: "/image/Marque%20Desmos%20Digital.png",
    coverAlt:
      "Planche de marque DESMOS DIGITAL présentant le logo, ses variantes, la palette, la typographie et des applications.",
    galleryImages: [],
  },
  {
    slug: "octobre-rose",
    title: "OCTOBRE ROSE",
    category: "Identité visuelle & direction artistique",
    description: "Affiche autour d’Octobre Rose.",
    intention: "Une affiche consacrée à Octobre Rose.",
    presentation:
      "L’affiche met en scène le ruban rose et des messages de dépistage, de prévention et de soutien.",
    realizationType: "Affiche",
    deliverables: [],
    coverImage: "/image/OCTOBRE%20ROSE.png",
    coverAlt: "Affiche Octobre Rose avec un ruban rose et des messages de prévention.",
    galleryImages: [],
  },
  {
    slug: "ma-photo",
    title: "Ma photo",
    category: "Audiovisuelle",
    description: "Portrait photographique de Salimata Gueye.",
    intention: "Un portrait photographique de Salimata Gueye.",
    presentation: "Portrait photographique de Salimata Gueye.",
    realizationType: "Portrait photographique",
    deliverables: [],
    coverImage: "/image/Ma%20photo.JPEG",
    coverAlt: "Portrait photographique de Salimata Gueye.",
    galleryImages: [],
  },
  {
    slug: "making-off-free-mind",
    title: "Making OFF Free Mind",
    category: "Audiovisuelle",
    description: "Vidéo « Making OFF Free Mind ».",
    intention: "Vidéo « Making OFF Free Mind ».",
    presentation: "Making OFF Free Mind.",
    realizationType: "Vidéo",
    deliverables: [],
    videoSources: [
      {
        src: "/Photographie/Making%20OFF%20Free%20Mind.mp4",
        type: 'video/mp4; codecs="hvc1, mp4a.40.2"',
      },
      {
        src: "/Photographie/Making%20OFF%20Free%20Mind%20H264.mp4",
        type: 'video/mp4; codecs="avc1.640028, mp4a.40.2"',
      },
    ],
    galleryImages: [],
  },
  {
    slug: "photographie-mg-3264",
    title: "Photo _MG_3264",
    category: "Audiovisuelle",
    description: "Photographie de groupe en tee-shirts orange, en extérieur.",
    intention: "Photographie de groupe en tee-shirts orange, en extérieur.",
    presentation: "Photographie de groupe en tee-shirts orange, en extérieur.",
    realizationType: "Photographie",
    deliverables: [],
    coverImage: "/Photographie/_MG_3264.JPG",
    coverAlt: "Groupe de personnes portant des tee-shirts orange, photographié en extérieur.",
    galleryImages: [],
  },
  {
    slug: "photographie-mg-3297",
    title: "Photo _MG_3297",
    category: "Audiovisuelle",
    description: "Portrait d’un homme tenant un microphone.",
    intention: "Portrait d’un homme tenant un microphone.",
    presentation: "Portrait d’un homme tenant un microphone.",
    realizationType: "Photographie",
    deliverables: [],
    coverImage: "/Photographie/_MG_3297.JPG",
    coverAlt: "Un homme tient un microphone lors d’une prise de parole.",
    galleryImages: [],
  },
  {
    slug: "photographie-mg-3303",
    title: "Photo _MG_3303",
    category: "Audiovisuelle",
    description: "Portrait d’un participant portant un tee-shirt Dakar 2026.",
    intention: "Portrait d’un participant portant un tee-shirt Dakar 2026.",
    presentation: "Portrait d’un participant portant un tee-shirt Dakar 2026.",
    realizationType: "Photographie",
    deliverables: [],
    coverImage: "/Photographie/_MG_3303.JPG",
    coverAlt: "Portrait d’un participant portant un tee-shirt Dakar 2026.",
    galleryImages: [],
  },
  {
    slug: "photographie-mg-3323",
    title: "Photo _MG_3323",
    category: "Audiovisuelle",
    description: "Portrait d’une participante portant un tee-shirt Dakar 2026.",
    intention: "Portrait d’une participante portant un tee-shirt Dakar 2026.",
    presentation: "Portrait d’une participante portant un tee-shirt Dakar 2026.",
    realizationType: "Photographie",
    deliverables: [],
    coverImage: "/Photographie/_MG_3323.JPG",
    coverAlt: "Portrait d’une participante portant un tee-shirt Dakar 2026.",
    galleryImages: [],
  },
  {
    slug: "photographie-mg-3498",
    title: "Photo _MG_3498",
    category: "Audiovisuelle",
    description: "Portrait d’une participante en extérieur.",
    intention: "Portrait d’une participante en extérieur.",
    presentation: "Portrait d’une participante en extérieur.",
    realizationType: "Photographie",
    deliverables: [],
    coverImage: "/Photographie/_MG_3498.JPG",
    coverAlt: "Portrait d’une participante en extérieur.",
    galleryImages: [],
  },
];

export const navigation = [
  { label: "Accueil", id: "accueil" },
  { label: "À propos", id: "a-propos" },
  { label: "Compétences", id: "competences" },
  { label: "Projets", id: "projets" },
  { label: "Formations", id: "parcours" },
  { label: "Contact", id: "contact" },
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
