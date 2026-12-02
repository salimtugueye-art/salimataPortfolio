import { describe, expect, it } from "vitest";
import { projects, rawPhotographyFiles } from "@/lib/portfolio-data";
import { validateContact } from "@/lib/contact-validation";

describe("Projets autorisés", () => {
  it("conserve les treize réalisations et ajoute la vidéo", () => {
    expect(projects.map((project) => project.slug)).toEqual([
      "affiche-gamou-2026",
      "affiche-hdkh-ngontou-soxna",
      "guide-de-marque-aisha-chicken",
      "humeur-cafe",
      "la-vie-a-dakar",
      "desmos-digital",
      "octobre-rose",
      "ma-photo",
      "making-off-free-mind",
      "photographie-mg-3264",
      "photographie-mg-3297",
      "photographie-mg-3303",
      "photographie-mg-3323",
      "photographie-mg-3498",
    ]);
  });
  it("classe les sept projets graphiques avec des couvertures locales distinctes", () => {
    const identityProjects = projects.filter(
      (project) => project.category === "Identité visuelle & direction artistique",
    );

    expect(identityProjects.map((project) => project.title)).toEqual([
      "Affiche Gamou 2026",
      "Affiche HDKH Ngontou Soxna",
      "Guide de marque Aisha Chicken",
      "HUMEUR CAFÉ",
      "La vie à DAKAR",
      "DESMOS DIGITAL",
      "OCTOBRE ROSE",
    ]);
    expect(identityProjects.map((project) => project.coverImage)).toEqual([
      "/image/%27Affiche%20Gamou%202026%27.png",
      "/image/Affiche%20hdkh%20ngontou%20soxna.png",
      "/image/Guide%20de%20marque%20Aisha%20Chicken.png",
      "/image/Humeur%20Caf%C3%A9.png",
      "/image/la%20vie%20%C3%A0%20DAKAR.png",
      "/image/Marque%20Desmos%20Digital.png",
      "/image/OCTOBRE%20ROSE.png",
    ]);
    expect(
      new Set(projects.map((project) => project.videoSources?.[0]?.src ?? project.coverImage)).size,
    ).toBe(14);
  });
  it("ajoute la vidéo Making OFF Free Mind à la catégorie audiovisuelle", () => {
    expect(projects.find((project) => project.slug === "making-off-free-mind")).toMatchObject({
      title: "Making OFF Free Mind",
      category: "Audiovisuelle",
      realizationType: "Vidéo",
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
    });
  });
  it("classe les photographies dans la catégorie audiovisuelle", () => {
    const photographyProjects = projects.filter(
      (project) => project.category === "Audiovisuelle" && !project.videoSources,
    );

    expect(photographyProjects.map((project) => project.coverImage)).toEqual([
      "/image/Ma%20photo.JPEG",
      "/Photographie/_MG_3264.JPG",
      "/Photographie/_MG_3297.JPG",
      "/Photographie/_MG_3303.JPG",
      "/Photographie/_MG_3323.JPG",
      "/Photographie/_MG_3498.JPG",
    ]);
    expect(new Set(photographyProjects.map((project) => project.coverImage)).size).toBe(6);
  });
  it("expose les fichiers RAW sans les utiliser comme aperçus", () => {
    expect(rawPhotographyFiles.map((file) => file.fileName)).toEqual([
      "_MG_3318.CR3",
      "_MG_3358.CR3",
      "_MG_3486.CR3",
    ]);
    expect(
      rawPhotographyFiles.every(
        (file) => !projects.some((project) => project.coverImage === file.src),
      ),
    ).toBe(true);
  });
  it("n’inclut pas le projet UX/UI exclu de la galerie demandée", () => {
    expect(projects.some((project) => project.slug === "trouve-ton-activite")).toBe(false);
  });
  it("exclut Maison Coquine", () => {
    expect(projects.some((project) => /maison.?coquine/i.test(project.title))).toBe(false);
  });
});

describe("Formulaire de la maquette", () => {
  const valid = {
    name: "Visiteur de test",
    email: "test@example.org",
    subject: "Un projet",
    message: "Bonjour, je souhaite échanger.",
  };
  for (const field of ["name", "email", "subject", "message"] as const) {
    it(`exige le champ ${field}`, () => {
      expect(validateContact({ ...valid, [field]: "  " })[field]).toBeDefined();
    });
  }
  it("refuse une adresse e-mail sans domaine", () => {
    expect(validateContact({ ...valid, email: "adresse-invalide" }).email).toBeDefined();
  });
  it("accepte les quatre champs valides", () => {
    expect(validateContact(valid)).toEqual({});
  });
});
