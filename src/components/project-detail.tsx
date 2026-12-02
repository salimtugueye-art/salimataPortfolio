import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import type { Project } from "@/lib/portfolio-data";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="page-width page-top">
      <Link to="/projets" className="back-link">
        <ArrowLeft size={16} />
        Tous les projets
      </Link>
      <h1 className="sr-only">{project.title}</h1>
      <div className="detail-cover">
        <ProjectVisual project={project} />
      </div>
      {project.galleryImages.length > 0 && (
        <div
          className="project-detail-gallery-grid"
          role="group"
          aria-label={`Visuels complémentaires de ${project.title}`}
        >
          {project.galleryImages.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          ))}
        </div>
      )}
    </div>
  );
}
