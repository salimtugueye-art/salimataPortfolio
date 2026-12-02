import { Link } from "@tanstack/react-router";
import { useState } from "react";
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
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { Portrait, ProjectVisual } from "@/components/project-visual";
import { projectCategories, projects } from "@/lib/portfolio-data";

export function Hero() {
  return (
    <section id="accueil" className="hero page-width" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div>
          <span className="eyebrow">Création, communication & numérique</span>
          <h1 id="hero-title">
            Salimata
            <br />
            Gueye<span className="text-secondary">.</span>
          </h1>
          <p className="hero-role">Référente Digitale</p>
          <p className="hero-copy">
            Je donne forme aux idées et du sens aux expériences digitales. En formation, j’explore
            le design, la communication et les usages du numérique.
          </p>
          <div className="hero-actions">
            <Button variant="portfolio" size="portfolio" asChild>
              <a href="#projets">
                Découvrir mes projets <ArrowUpRight />
              </a>
            </Button>
            <Button variant="portfolio-secondary" size="portfolio" asChild>
              <a href="#contact">
                Me contacter <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
        <div className="portrait-composition">
          <Portrait priority />
          <div className="portrait-note">
            <Sparkles strokeWidth={1.3} />
            <div>
              <strong>Un regard créatif.</strong>Une approche humaine du digital.
            </div>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="domain-list">
          <span>Design graphique</span>
          <span>Photographie</span>
          <span>Community Management</span>
          <span>UX/UI Design</span>
        </div>
        <a className="scroll-cue" href="#a-propos">
          <span>Un peu plus sur moi</span>
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="a-propos" className="section-band section-peach" aria-labelledby="about-title">
      <div className="page-width about-grid">
        <div>
          <span className="eyebrow">À propos</span>
          <Heading id="about-title" className="about-title">
            Curieuse par nature.
            <br />
            Créative par conviction.
          </Heading>
        </div>
        <div className="about-copy">
          <p>
            Je suis Salimata Gueye, Référente Digitale en formation. Je m’intéresse aux métiers du
            numérique et à la création digitale, là où les idées prennent forme et les échanges
            prennent tout leur sens.
          </p>
          <p>
            La communication, le design et l’expérience utilisateur nourrissent ma curiosité.
            J’apprends à créer des univers visuels et à imaginer des expériences utiles, avec une
            attention particulière aux personnes auxquelles elles s’adressent.
          </p>
          <div className="about-facts">
            <div className="about-fact">
              <span>Mon parcours</span>
              <strong>Référente Digitale en formation</strong>
            </div>
            <div className="about-fact">
              <span>Ce qui m’anime</span>
              <strong>Créer, apprendre et communiquer</strong>
            </div>
          </div>
          {!standalone && (
            <Button asChild variant="link" className="mt-6 px-0">
              <a href="#parcours">
                Découvrir mon parcours <ArrowRight />
              </a>
            </Button>
          )}
        </div>
      </div>
      {standalone && (
        <div className="page-width mt-12 grid gap-8 md:grid-cols-2">
          <div className="max-w-xs">
            <Portrait />
          </div>
          <div className="self-center">
            <h2 className="font-display text-2xl font-medium">Le numérique, à hauteur humaine.</h2>
            <p className="section-intro">
              Je souhaite relier la création visuelle et la communication à une meilleure
              compréhension des usages. Ce portfolio rassemble mes domaines d’apprentissage et les
              projets que je souhaite partager.
            </p>
            <Button asChild variant="portfolio" size="portfolio" className="mt-6">
              <Link to="/parcours">
                Découvrir mon parcours <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

const skills = [
  {
    name: "Design graphique",
    icon: PenTool,
    description:
      "Explorer les couleurs, les typographies et la composition pour donner une identité aux idées.",
  },
  {
    name: "Photographie",
    icon: Camera,
    description:
      "Travailler le regard, la lumière et le cadrage pour raconter une histoire par l’image.",
  },
  {
    name: "Community Management",
    icon: MessageSquare,
    description: "Comprendre les communautés et imaginer des contenus qui invitent à l’échange.",
  },
  {
    name: "UX/UI Design",
    icon: Frame,
    description:
      "Comprendre les besoins et concevoir des interfaces claires, utiles et accessibles.",
  },
];

export function SkillsSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="competences" className="section-band">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Mes domaines</span>
            <Heading className="font-display text-4xl font-medium mt-4">
              Une créativité, plusieurs expressions.
            </Heading>
            {standalone && (
              <p className="section-intro">
                Quatre domaines que j’explore au fil de ma formation. Mes apprentissages se
                construisent progressivement, par la pratique et les projets.
              </p>
            )}
          </div>
        </div>
        <div className="skill-grid">
          {skills.map(({ name, icon: Icon, description }) => (
            <article className="skill-item" key={name}>
              <div className="skill-icon">
                <Icon />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
              <span className="skill-status">En cours d’apprentissage</span>
              {standalone && <p>Outils et exemples de travaux à compléter.</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const projectFilters = ["Tous les projets", ...projectCategories] as const;
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof projectFilters)[number]>("Tous les projets");
  const visibleProjects =
    selectedCategory === "Tous les projets"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projets" className="section-band section-peach">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Projets & réalisations</span>
            <Heading className="font-display text-4xl font-medium mt-4">
              Des idées qui prennent forme.
            </Heading>
            <p className="section-intro">
              Des univers créatifs à découvrir à travers mes réalisations.
            </p>
          </div>
        </div>
        <div
          className="project-filters"
          role="group"
          aria-label="Filtrer les projets par catégorie"
        >
          {projectFilters.map((category) => (
            <button
              key={category}
              type="button"
              className={`project-filter${selectedCategory === category ? " is-active" : ""}`}
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <article className="project-card" key={project.slug}>
              <div className="project-artwork">
                <ProjectVisual project={project} />
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="project-meta">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
                <span className="project-arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </div>
              <p className="project-description">{project.description}</p>
              {project.category !== projectCategories[1] ? (
                <Link
                  className="project-detail-link"
                  to="/projets/$slug"
                  params={{ slug: project.slug }}
                >
                  Voir le projet <ArrowRight />
                </Link>
              ) : (
                <a className="project-detail-link" href="#contact">
                  Échanger à propos du projet <ArrowRight />
                </a>
              )}
            </article>
          ))}
          {visibleProjects.length === 0 && (
            <p className="project-empty" role="status">
              Aucun projet n’est encore présenté dans cette catégorie.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function JourneySection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="parcours" className="section-band">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Formations & parcours</span>
            <Heading className="font-display text-4xl font-medium mt-4">
              Apprendre, explorer, avancer.
            </Heading>
            <p className="section-intro">
              Mon parcours se construit autour du numérique et de la création.
            </p>
          </div>
        </div>
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-date">En cours</div>
            <div>
              <h3>Formation de Référente Digitale</h3>
              <small>Établissement et période à compléter</small>
              <p>
                Je développe mes connaissances en design graphique, photographie, Community
                Management et UX/UI Design.
              </p>
            </div>
          </article>
          {standalone && (
            <article className="timeline-item">
              <div className="timeline-date">À compléter</div>
              <div>
                <h3>La suite de mon parcours</h3>
                <p>
                  Les formations et expériences complémentaires seront présentées avec leurs
                  établissements, leurs dates et leurs descriptions après validation.
                </p>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="contact" className="section-band section-peach">
      <div className="page-width contact-grid">
        <div>
          <span className="eyebrow">Contact</span>
          <Heading className="font-display text-[40px] leading-snug font-medium mt-5">
            Et si nous faisions
            <br />
            connaissance ?
          </Heading>
          <p className="contact-copy">
            Un projet, une opportunité ou simplement l’envie d’échanger ? Je serai ravie de
            découvrir votre message.
          </p>
          <div className="contact-note">
            <Info />
            <span>
              Mes coordonnées et mes réseaux seront ajoutés une fois validés. Ce formulaire n’envoie
              pas encore de message.
            </span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
