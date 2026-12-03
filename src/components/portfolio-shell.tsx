import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { navigation } from "@/lib/portfolio-data";
import { PersonalLogo } from "@/components/project-visual";
import { usePortfolioContent } from "@/lib/use-portfolio-content";
import { localizeProject, translateContent, useSitePreferences } from "@/lib/site-preferences";

export function SiteHeader() {
  const { data } = usePortfolioContent();
  const profile = data?.profile;
  const { language, setLanguage, theme, toggleTheme, t } = useSitePreferences();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    const projectSlug = pathname.startsWith("/projets/") ? pathname.slice("/projets/".length) : "";
    const project = data?.projects.find((item) => item.slug === projectSlug);
    const frenchTitle = project?.title ?? ({
      "/": "Portfolio",
      "/a-propos": "À propos",
      "/competences": "Compétences",
      "/projets": "Projets & réalisations",
      "/parcours": "Formations & parcours",
      "/contact": "Contact",
    }[pathname] ?? "Portfolio");
    const title = language === "en" && project
      ? localizeProject(project, language).title
      : t(frenchTitle);
    const role = translateContent(profile?.professional_title, language);
    document.title = `${title} — Salimata Gueye${role ? `, ${role}` : ""}`;
  }, [data?.projects, language, pathname, profile?.professional_title, t]);
  return (
    <>
      <a className="skip-link" href="#contenu">
        {t("Aller au contenu")}
      </a>
      <header className="site-header">
        <div className="page-width header-inner">
          <Link
            to="/"
            className="wordmark"
            aria-label={`${profile?.display_name ?? "Portfolio"} — ${t("Accueil")}`}
            onClick={() => setOpen(false)}
          >
            <PersonalLogo dark={theme === "dark"} />
            {profile?.professional_title && <small>{translateContent(profile.professional_title, language)}</small>}
          </Link>
          <nav className="desktop-nav" aria-label={t("Navigation principale")}>
            {navigation
              .filter((item) => item.to !== "/contact")
              .map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="nav-link"
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {t(item.label)}
                </Link>
              ))}
            <Button variant="portfolio" asChild>
              <Link to="/contact">
                {t("Échangeons")} <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <div className="header-tools">
            <Button variant="ghost" size="icon" aria-label={t(theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre")} title={t(theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre")} onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <Button variant="ghost" size="sm" aria-label={t(language === "fr" ? "Changer la langue en anglais" : "Changer la langue en français")} onClick={() => setLanguage(language === "fr" ? "en" : "fr")}>
              {language === "fr" ? "EN" : "FR"}
            </Button>
          </div>
          <Button
            className="mobile-toggle"
            variant="ghost"
            size="icon"
            aria-label={t(open ? "Fermer le menu" : "Ouvrir le menu")}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav id="menu-mobile" className="mobile-nav" aria-label={t("Navigation mobile")}>
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                aria-current={pathname === item.to ? "page" : undefined}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  const { data } = usePortfolioContent();
  const profile = data?.profile;
  const { language, theme, t } = useSitePreferences();
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-main">
          <Link to="/" className="wordmark" aria-label={`${profile?.display_name ?? "Portfolio"} — ${t("Accueil")}`}>
            <PersonalLogo dark={theme === "dark"} />
            {profile?.professional_title && <small>{translateContent(profile.professional_title, language)}</small>}
          </Link>
          <nav className="footer-nav" aria-label={t("Navigation de pied de page")}>
            <Link to="/a-propos">{t("À propos")}</Link>
            <Link to="/projets">{t("Mes projets")}</Link>
            <Link to="/parcours">{t("Mon parcours")}</Link>
            <Link to="/contact">{t("Contact")}</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {profile?.display_name ?? "Portfolio"}. {t("Tous droits réservés.")}</span>
          <span>{t("Portfolio professionnel")}</span>
        </div>
      </div>
    </footer>
  );
}

