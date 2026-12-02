import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/lib/portfolio-data";
import { PersonalLogo } from "@/components/project-visual";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
        const current = visibleSections[0]?.target.id;
        if (current) setActiveSection(current);
      },
      { rootMargin: "-18% 0px -68% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const anchorHref = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);
  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <header className="site-header">
        <div className="page-width header-inner">
          <Link
            to="/"
            className="wordmark"
            aria-label="Salimata Gueye — Accueil"
            onClick={() => setOpen(false)}
          >
            <PersonalLogo />
            <small>Référente Digitale</small>
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navigation.slice(0, -1).map((item) => (
              <a
                key={item.id}
                href={anchorHref(item.id)}
                className="nav-link"
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button variant="portfolio" asChild>
              <a href={anchorHref("contact")}>
                Échangeons <ArrowUpRight />
              </a>
            </Button>
          </nav>
          <Button
            className="mobile-toggle"
            variant="ghost"
            size="icon"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav id="menu-mobile" className="mobile-nav" aria-label="Navigation mobile">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={anchorHref(item.id)}
                className="nav-link"
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-main">
          <Link to="/" className="wordmark" aria-label="Salimata Gueye — Accueil">
            <PersonalLogo src="/image/salimtou.png" />
            <small>Référente Digitale · Création & communication</small>
          </Link>
          <nav className="footer-nav" aria-label="Navigation de pied de page">
            <a href="/#a-propos">À propos</a>
            <a href="/#projets">Mes projets</a>
            <a href="/#parcours">Formations</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Salimata Gueye. Tous droits réservés.</span>
          <span>Portfolio professionnel</span>
        </div>
      </div>
    </footer>
  );
}
