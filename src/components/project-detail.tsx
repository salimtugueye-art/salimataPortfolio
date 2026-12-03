import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectVisual } from "@/components/project-visual";
import { projectToCard, usePortfolioContent } from "@/lib/use-portfolio-content";
import { localizeProject, translateContent, useSitePreferences } from "@/lib/site-preferences";

export function ProjectDetail({ project }: { project: ReturnType<typeof projectToCard> }) {
  const { data } = usePortfolioContent();
  const { language, t } = useSitePreferences();
  const localizedProject = localizeProject(project, language);
  const next = (data?.projects ?? []).map(projectToCard).find((item) => item.slug !== project.slug);
  const localizedNext = next ? localizeProject(next, language) : null;
  return (
    <div className="page-width page-top">
      <Link to="/projets" className="back-link">
        <ArrowLeft size={16} />
        {t("Tous les projets")}
      </Link>
      <div className="detail-heading">
        <span className="eyebrow">{localizedProject.category}</span>
        <h1>{localizedProject.title}</h1>
        <p>{translateContent(localizedProject.description, language)}</p>
      </div>
      <div className="detail-cover">
        <ProjectVisual kind={localizedProject.slug} title={localizedProject.title} media={localizedProject.media} />
      </div>
      {localizedProject.media.length > 1 && <div className="detail-media-gallery">
        {localizedProject.media.filter((item) => item.id !== (localizedProject.media.find((media) => media.is_cover) ?? localizedProject.media[0])?.id).map((item) => <figure key={item.id}>
          <ProjectVisual kind={localizedProject.slug} title={localizedProject.title} media={[item]} />
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>)}
      </div>}
      <div className="detail-content">
        <aside>
          <span className="eyebrow">Le projet</span>
          <p>{localizedProject.category}</p>
          <p>{translateContent(localizedProject.summary || localizedProject.description, language)}</p>
          {localizedProject.technologies.length > 0 && <p>{localizedProject.technologies.join(" · ")}</p>}
          {localizedProject.demo_url && <p><a href={localizedProject.demo_url} target="_blank" rel="noreferrer">{t("Voir la présentation")}</a></p>}
          {localizedProject.source_url && <p><a href={localizedProject.source_url} target="_blank" rel="noreferrer">{t("Voir le code")}</a></p>}
        </aside>
        <div>
          {localizedProject.intention && <><h2>{t("L’intention")}</h2><p>{translateContent(localizedProject.intention, language)}</p></>}
          {localizedProject.deliverables.length > 0 && <>
            <h2 className="mt-10">{t("Les éléments à découvrir")}</h2>
            <div className="detail-deliverables">
              {localizedProject.deliverables.map((item) => (
                <div className="deliverable" key={item}>
                  <h3>{item}</h3>
                  <p>{t("Contenu original à ajouter.")}</p>
                </div>
              ))}
            </div>
          </>}
        </div>
      </div>
      <div className="detail-next">
        <Button variant="portfolio-secondary" size="portfolio" asChild>
          <Link to="/contact">
            {t("Échanger sur ce projet")} <ArrowUpRight />
          </Link>
        </Button>
        {localizedNext && (
          <Button variant="link" asChild>
            <Link to="/projets/$slug" params={{ slug: next.slug }}>
              {t("Projet suivant :")} {localizedNext.title} <ArrowUpRight />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

