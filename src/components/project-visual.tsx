import type { Project } from "@/lib/portfolio-data";
import { Film } from "lucide-react";

export function PersonalLogo({ src = "/image/salimtou-logo.png" }: { src?: string }) {
  return (
    <span className="personal-logo">
      <img src={src} alt="Logo personnel Salimtou de Salimata Gueye" width={6234} height={6123} />
    </span>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  const isActivity = project.slug === "trouve-ton-activite";
  const isVideo = Boolean(project.videoSources?.length);
  return (
    <div
      className={`project-visual ${isActivity ? "activity" : ""}${isVideo ? " project-visual-video" : ""}`}
    >
      {project.videoSources?.length ? (
        <>
          <video
            aria-label={`Lecteur vidéo : ${project.title}`}
            controls
            playsInline
            preload="none"
          >
            {project.videoSources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
            Votre navigateur ne prend pas en charge la lecture vidéo.
          </video>
          <span className="video-indicator">
            <Film size={14} aria-hidden="true" />
            Vidéo
          </span>
        </>
      ) : project.coverImage ? (
        <img
          src={project.coverImage}
          alt={project.coverAlt ?? project.title}
          loading="lazy"
          decoding="async"
        />
      ) : null}
    </div>
  );
}

export function Portrait({ priority = false }: { priority?: boolean }) {
  return (
    <div className="portrait-slot">
      <img
        src="/image/Ma%20photo.JPEG"
        alt="Portrait de Salimata Gueye, souriante, portant un foulard et un polo noir."
        width={4000}
        height={6000}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </div>
  );
}
