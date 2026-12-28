import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Frame,
  Info,
  MessageSquare,
  PenTool,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { Portrait, ProjectVisual } from "@/components/project-visual";
import { projectToCard, usePortfolioContent } from "@/lib/use-portfolio-content";
import { localizeProject, translateContent, useSitePreferences } from "@/lib/site-preferences";

export function Hero() {
  const { data } = usePortfolioContent();
  const { language, t } = useSitePreferences();
  const profile = data?.profile;
  return (
    <section className="hero page-width" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div>
          <span className="eyebrow">{t("Bonjour, je suis")}</span>
          <h1 id="hero-title">
            {profile?.display_name?.split(" ")[0] ?? ""}
            <br />
            {profile?.display_name?.split(" ").slice(1).join(" ") ?? ""}
            <span className="text-secondary">.</span>
          </h1>
          <p className="hero-role">{translateContent(profile?.professional_title, language)}</p>
          {profile?.tagline && (
            <p className="hero-copy">{translateContent(profile.tagline, language)}</p>
          )}
          <div className="hero-actions">
            <Button variant="portfolio" size="portfolio" asChild>
              <Link to="/projets">
                {t("Découvrir mes projets")} <ArrowUpRight />
              </Link>
            </Button>
            <Button variant="portfolio-secondary" size="portfolio" asChild>
              <Link to="/contact">
                {t("Me contacter")} <ArrowUpRight />
              </Link>
            </Button>
          </div>
          {(data?.socials ?? []).length > 0 && (
            <nav className="hero-socials" aria-label={t("Liens sociaux")}>
              {data?.socials.map((social) => (
                <a key={social.id} href={social.url} target="_blank" rel="noreferrer">
                  {translateContent(social.label ?? social.platform, language)}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </nav>
          )}
        </div>
        <div className="portrait-composition">
          {profile && (
            <Portrait
              priority
              src={profile.photo_signed_url ?? profile.photo_url ?? undefined}
              alt={translateContent(profile.photo_alt, language) || undefined}
            />
          )}
          <div className="portrait-note">
            <Sparkles strokeWidth={1.3} />
            <div>
              <strong>{t("Un regard créatif.")}</strong>{t("Une approche humaine du digital.")}
            </div>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="domain-list">
          {(data?.skills ?? []).map((skill) => (
            <span key={skill.id}>{skill.name}</span>
          ))}
        </div>
        <a className="scroll-cue" href="#a-propos">
          <span>{t("Un peu plus sur moi")}</span>
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  const { data } = usePortfolioContent();
  const { language, t } = useSitePreferences();
  const profile = data?.profile;
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="a-propos" className="section-band section-peach" aria-labelledby="about-title">
      <div className="page-width about-grid">
        <div>
          <span className="eyebrow">{t("À propos")}</span>
          <Heading id="about-title" className="about-title">
            {t("Curieuse par nature.")}
            <br />
            {t("Créative par conviction.")}
          </Heading>
        </div>
        <div className="about-copy">
          {profile?.about_text && <p>{translateContent(profile.about_text, language)}</p>}
          {!standalone && (
            <Button asChild variant="link" className="mt-6 px-0">
              <Link to="/a-propos">
                {t("Faire connaissance")} <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
      {standalone && (
        <div className="page-width mt-12 grid gap-8 md:grid-cols-2">
          <div className="max-w-xs">
            {profile && <Portrait src={profile.photo_signed_url ?? profile.photo_url ?? undefined} alt={translateContent(profile.photo_alt, language) || undefined} />}
          </div>
          <div className="self-center">
            <h2 className="font-display text-2xl font-medium">{t("Le numérique, à hauteur humaine.")}</h2>
            <p className="section-intro">
                {t("Je souhaite relier la création visuelle et la communication à une meilleure compréhension des usages. Ce portfolio rassemble mes domaines d’apprentissage et les projets que je souhaite partager.")}
            </p>
            <Button asChild variant="portfolio" size="portfolio" className="mt-6">
              <Link to="/parcours">
                {t("Découvrir mon parcours")} <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

export function SkillsSection({ standalone = false }: { standalone?: boolean }) {
  const { data } = usePortfolioContent();
  const { language, t } = useSitePreferences();
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="competences" className="section-band">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t("Mes domaines")}</span>
            <Heading className="font-display text-4xl font-medium mt-4">
              {t("Une créativité, plusieurs expressions.")}
            </Heading>
            {standalone && (
              <p className="section-intro">
                {t("Quatre domaines que j’explore au fil de ma formation. Mes apprentissages se construisent progressivement, par la pratique et les projets.")}
              </p>
            )}
          </div>
        </div>
        <div className="skill-grid">
          {(data?.skills ?? []).map((skill) => {
            const Icon = skill.icon_name === "Camera" ? Camera : skill.icon_name === "MessageSquare" ? MessageSquare : skill.icon_name === "Frame" ? Frame : PenTool;
            return <article className="skill-item" key={skill.id}>
              <div className="skill-icon">
                <Icon />
              </div>
              <h3>{translateContent(skill.name, language)}</h3>
              {skill.description && <p>{translateContent(skill.description, language)}</p>}
              {skill.level_description && <span className="skill-status">{translateContent(skill.level_description, language)}</span>}
              {skill.tools.length > 0 && <p>{skill.tools.map((tool) => translateContent(tool, language)).join(" · ")}</p>}
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection({ standalone = false }: { standalone?: boolean }) {
  const { data } = usePortfolioContent();
  const { language, t } = useSitePreferences();
  const sourceProjects = (data?.projects ?? []).map(projectToCard);
  const categories = [
    "Identité visuelle & direction artistique",
    "UX/UI Design",
    "Audiovisuelle",
    "Community Management",
  ];
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const visibleProjects = (selectedCategory
    ? sourceProjects.filter((project) => project.category === selectedCategory)
    : sourceProjects).map((project) => localizeProject(project, language));
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="projets" className="section-band section-peach">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t("Projets & réalisations")}</span>
            <Heading className="font-display text-4xl font-medium mt-4">
              {t("Des idées qui prennent forme.")}
            </Heading>
            <p className="section-intro">
              {t("Une sélection de projets, une même envie de créer avec du sens.")}
            </p>
          </div>
          {!standalone && (
            <Button asChild variant="link" className="px-0">
              <Link to="/projets">
                {t("Tous mes projets")} <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
        {standalone && (
          <div className="project-filters" role="group" aria-label={t("Filtrer les projets par catégorie")}>
            <button
              type="button"
              className="project-filter"
              aria-pressed={selectedCategory === null}
              onClick={() => setSelectedCategory(null)}
            >
              {t("Tous les projets")}
            </button>
            {categories.map((category) => (
              <button
                type="button"
                className="project-filter"
                key={category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {t(category)}
              </button>
            ))}
          </div>
        )}
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.slug}>
              <Link
                to="/projets/$slug"
                params={{ slug: project.slug }}
                aria-label={`${t("Découvrir")} ${project.title}`}
              >
                <ProjectVisual kind={project.slug} title={project.title} media={project.media} />
              </Link>
              <div className="project-meta">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>
                    <Link to="/projets/$slug" params={{ slug: project.slug }}>
                      {project.title}
                    </Link>
                  </h3>
                </div>
                <Button asChild variant="outline" size="icon">
                  <Link
                    to="/projets/$slug"
                    params={{ slug: project.slug }}
                    aria-label={`${t("Voir le projet")} ${project.title}`}
                  >
                    <ArrowUpRight />
                  </Link>
                </Button>
              </div>
              <p className="project-description">{project.description}</p>
              <Button variant="link" asChild className="project-detail-link px-0">
                <Link to="/projets/$slug" params={{ slug: project.slug }}>
                  {t("Découvrir le projet")} <ArrowRight />
                </Link>
              </Button>
            </article>
          ))}
        </div>
        {visibleProjects.length === 0 && (
          <p className="projects-empty-state" role="status">
            {t("Aucun projet publié dans cette catégorie pour le moment.")}
          </p>
        )}
      </div>
    </section>
  );
}

export function JourneySection({ standalone = false }: { standalone?: boolean }) {
  const { data } = usePortfolioContent();
  const { language, t } = useSitePreferences();
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="parcours" className="section-band">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t("Formations & parcours")}</span>
            <Heading className="font-display text-4xl font-medium mt-4">
              {t("Apprendre, explorer, avancer.")}
            </Heading>
            <p className="section-intro">
              {t("Mon parcours se construit autour du numérique et de la création.")}
            </p>
          </div>
        </div>
        <div className="timeline">
          {(data?.education ?? []).map((item) => <article className="timeline-item" key={item.id}>
            <div className="timeline-date">{item.is_current ? t("En cours") : [item.start_date, item.end_date].filter(Boolean).join(" – ")}</div>
            <div><h3>{translateContent(item.title, language)}</h3>
              {(item.organization || item.location) && <small>{[item.organization, item.location].map((value) => translateContent(value, language)).filter(Boolean).join(" · ")}</small>}
              {!item.organization && !item.location && <small>{t("Établissement et période à compléter")}</small>}
              {item.description && <p>{translateContent(item.description, language)}</p>}
            </div>
          </article>)}
          {standalone && (
            <article className="timeline-item">
              <div className="timeline-date">{t("À compléter")}</div>
              <div>
                <h3>{t("La suite de mon parcours")}</h3>
                <p>
                  {t("Les formations et expériences complémentaires seront présentées avec leurs établissements, leurs dates et leurs descriptions après validation.")}
                </p>
              </div>
            </article>
          )}
        </div>
        {!standalone && (
          <Button variant="link" asChild className="mt-4 px-0">
            <Link to="/parcours">
              {t("Voir mon parcours")} <ArrowRight />
            </Link>
          </Button>
        )}
      </div>
    </section>
  );
}

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const { data } = usePortfolioContent();
  const { language, t } = useSitePreferences();
  const Heading = standalone ? "h1" : "h2";
  const whatsappNumber = data?.contact?.whatsapp_number?.replace(/\D/g, "");
  return (
    <section id="contact" className="section-band section-peach">
      <div className="page-width contact-grid">
        <div>
          <span className="eyebrow">{t("Contact")}</span>
          <Heading className="font-display text-[40px] leading-snug font-medium mt-5">
            {t("Et si nous faisions connaissance ?")}
          </Heading>
          {data?.contact?.contact_intro && <p className="contact-copy">{translateContent(data.contact.contact_intro, language)}</p>}
          <div className="contact-note">
            <Info />
            <span>
              {data?.contact?.public_email ? <a href={`mailto:${data.contact.public_email}`}>{data.contact.public_email}</a> : t("Mes coordonnées et mes réseaux seront ajoutés une fois validés.")} {t("Ce formulaire n’envoie pas encore de message.")}
            </span>
          </div>
          <div className="contact-actions">
            {whatsappNumber && (
              <Button className="whatsapp-button" asChild>
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
                  <MessageSquare aria-hidden="true" />
                  WhatsApp
                </a>
              </Button>
            )}
            {(data?.socials ?? []).length > 0 && (
              <ul className="contact-socials">
                {data.socials.map((social) => {
                  const isWhatsApp = social.platform?.toLowerCase().includes("whatsapp");
                  return (
                    <li key={social.id} className={isWhatsApp ? "whatsapp-social" : undefined}>
                      <a href={social.url} target="_blank" rel="noreferrer">
                        {translateContent(social.label ?? social.platform, language)}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

