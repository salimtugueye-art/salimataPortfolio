import { fireEvent, render, screen, within } from "@testing-library/react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ProjectsSection } from "@/components/portfolio-sections";
import { ProjectDetail } from "@/components/project-detail";
import { projects } from "@/lib/portfolio-data";

vi.mock("@tanstack/react-router", () => ({
  Link: ({
    children,
    to,
    params,
    ...props
  }: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    children: ReactNode;
    to: string;
    params?: { slug: string };
  }) => (
    <a href={params ? to.replace("$slug", params.slug) : to} {...props}>
      {children}
    </a>
  ),
}));

describe("Filtres de projets", () => {
  it("affiche toutes les réalisations puis filtre la catégorie UX/UI vide", () => {
    render(<ProjectsSection />);

    expect(screen.getAllByRole("article")).toHaveLength(14);
    expect(screen.queryByText("Photographies originales au format RAW")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /\.CR3$/ })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "HUMEUR CAFÉ" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "DESMOS DIGITAL" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ma photo" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "UX/UI Design" }));

    expect(screen.queryByRole("heading", { name: "HUMEUR CAFÉ" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "DESMOS DIGITAL" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Ma photo" })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Aucun projet n’est encore présenté dans cette catégorie.",
    );
    expect(screen.queryByText("Photographies originales au format RAW")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "UX/UI Design" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("affiche uniquement les projets d’identité visuelle dans leur filtre", () => {
    render(<ProjectsSection />);

    fireEvent.click(
      screen.getByRole("button", { name: "Identité visuelle & direction artistique" }),
    );

    expect(
      within(screen.getByRole("group", { name: "Filtrer les projets par catégorie" })).getByRole(
        "button",
        { name: "Identité visuelle & direction artistique" },
      ),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(7);
    expect(screen.getByRole("heading", { name: "Affiche Gamou 2026" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Affiche HDKH Ngontou Soxna" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Guide de marque Aisha Chicken" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "HUMEUR CAFÉ" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "La vie à DAKAR" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "DESMOS DIGITAL" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "OCTOBRE ROSE" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Ma photo" })).not.toBeInTheDocument();
    expect(screen.queryByText("Photographies originales au format RAW")).not.toBeInTheDocument();
  });

  it("affiche les projets audiovisuels sans les téléchargements RAW", () => {
    render(<ProjectsSection />);

    fireEvent.click(screen.getByRole("button", { name: "Audiovisuelle" }));

    expect(screen.getAllByRole("article")).toHaveLength(7);
    expect(screen.getByRole("heading", { name: "Ma photo" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Making OFF Free Mind" })).toBeInTheDocument();
    const video = screen.getByLabelText("Lecteur vidéo : Making OFF Free Mind");
    expect(video).toHaveAttribute("preload", "none");
    expect(video).toHaveAttribute("playsinline");
    expect(video).not.toHaveAttribute("autoplay");
    const sources = video.querySelectorAll("source");
    expect(sources).toHaveLength(2);
    expect(sources[0]).toHaveAttribute("src", "/Photographie/Making%20OFF%20Free%20Mind.mp4");
    expect(sources[1]).toHaveAttribute(
      "src",
      "/Photographie/Making%20OFF%20Free%20Mind%20H264.mp4",
    );
    expect(screen.getByRole("heading", { name: "Photo _MG_3264" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Photo _MG_3297" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Photo _MG_3303" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Photo _MG_3323" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Photo _MG_3498" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Audiovisuelle" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.queryByRole("button", { name: "Photographie" })).not.toBeInTheDocument();
    const maPhotoLink = screen
      .getAllByRole("link", { name: /Voir le projet/ })
      .find((link) => link.getAttribute("href") === "/projets/ma-photo");
    expect(maPhotoLink).toBeDefined();
    expect(screen.queryByText("Photographies originales au format RAW")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /\.CR3$/ })).not.toBeInTheDocument();
  });

  it("réaffiche toutes les réalisations après avoir sélectionné Tous les projets", () => {
    render(<ProjectsSection />);

    fireEvent.click(screen.getByRole("button", { name: "Community Management" }));
    expect(screen.getByRole("status")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Tous les projets" }));

    expect(screen.getAllByRole("article")).toHaveLength(14);
    expect(screen.queryByText("Photographies originales au format RAW")).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /\.CR3$/ })).not.toBeInTheDocument();
    expect(
      within(screen.getByRole("group", { name: "Filtrer les projets par catégorie" })).getByRole(
        "button",
        { name: "Tous les projets" },
      ),
    ).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Détail d’un projet", () => {
  it("affiche le visuel sans les blocs de texte descriptifs", () => {
    const project = projects.find((item) => item.slug === "affiche-gamou-2026");
    if (!project) throw new Error("Projet de test introuvable.");

    render(<ProjectDetail project={project} />);

    expect(screen.getByRole("link", { name: /Tous les projets/ })).toHaveAttribute(
      "href",
      "/projets",
    );
    expect(screen.getByRole("heading", { name: project.title, level: 1 })).toHaveClass("sr-only");
    expect(screen.getByRole("img", { name: project.coverAlt })).toBeInTheDocument();
    expect(screen.queryByText(project.description)).not.toBeInTheDocument();
    expect(screen.queryByText("Informations")).not.toBeInTheDocument();
    expect(screen.queryByText("Présentation du projet")).not.toBeInTheDocument();
  });
});
