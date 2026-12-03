const logoUrl = "/image/portfolio/salimtou-logo.png";
const whiteLogoUrl = "/image/portfolio/salimtou-logo-white.png";
const portraitUrl = "/image/portfolio/salimata-portrait.jpeg";
const cafeUrl = "/image/portfolio/humeur-cafe.png";
const activityUrl = "/image/portfolio/trouve-ton-activite-dakar.png";

function fallbackToLocalImage(event: { currentTarget: HTMLImageElement }, fallbackUrl: string) {
  const image = event.currentTarget;
  if (image.getAttribute("src") !== fallbackUrl) image.src = fallbackUrl;
}

export function PersonalLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="personal-logo">
      {/* Frame only the transparent margins; the original artwork is unchanged. */}
      <img
        src={dark ? whiteLogoUrl : logoUrl}
        alt="Salimtou, logo personnel de Salimata Gueye"
        width={6234}
        height={6123}
      />
    </span>
  );
}

type ProjectVisualMedia = { publicUrl: string | null; media_type: string; alt_text: string; is_cover: boolean };

export function ProjectVisual({ kind, title, media = [] }: { kind: string; title?: string; media?: ProjectVisualMedia[] }) {
  const isCafe = kind === "humeur-cafe";
  const fallbackUrl = isCafe ? cafeUrl : activityUrl;
  const selected = media.find((item) => item.is_cover) ?? media[0];
  if (selected?.publicUrl) {
    return <div className={`project-visual ${isCafe ? "" : "activity"}`}>
      {selected.media_type === "video" ? <video src={selected.publicUrl} poster={fallbackUrl} controls preload="metadata" aria-label={selected.alt_text || title} /> :
        <img src={selected.publicUrl} data-fallback-src={fallbackUrl} onError={(event) => fallbackToLocalImage(event, fallbackUrl)} alt={selected.alt_text || title || "Média du projet"} loading="lazy" decoding="async" />}
    </div>;
  }
  if (kind !== "humeur-cafe" && kind !== "trouve-ton-activite") {
    return <div className="project-visual" role="img" aria-label={title || "Projet sans média"} />;
  }
  return (
    <div className={`project-visual ${isCafe ? "" : "activity"}`}>
      <img
        src={fallbackUrl}
        alt={
          isCafe
            ? "Logo HUMEUR CAFÉ : tasse et volutes crème, lettrage rouge sur fond brun."
            : "Maquette Trouve ton activité à Dakar : recherche par centres d’intérêt, budget, localisation et disponibilités."
        }
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export function Portrait({ priority = false, src = portraitUrl, alt }: { priority?: boolean; src?: string; alt?: string }) {
  return (
    <div className="portrait-slot">
      <img
        src={src}
        onError={(event) => fallbackToLocalImage(event, portraitUrl)}
        alt={alt ?? "Portrait de Salimata Gueye."}
        width={768}
        height={1152}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </div>
  );
}

