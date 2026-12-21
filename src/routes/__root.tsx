import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader, SiteFooter } from "@/components/portfolio-shell";
import { Button } from "@/components/ui/button";
import { SitePreferencesProvider, useSitePreferences } from "@/lib/site-preferences";
import { DEFAULT_SITE_SETTINGS, fetchSiteSettings, normalizeSiteSettings } from "@/lib/site-settings";
import { supabase } from "@/integrations/supabase/client";

function NotFoundComponent() {
  const { t } = useSitePreferences();
  return (
    <div className="page-width not-found">
      <span className="eyebrow justify-center">{t("Un petit détour")}</span>
      <h1>404</h1>
      <h2>{t("Cette page reste à trouver.")}</h2>
      <p>{t("Le lien a peut-être changé. Retrouvons-nous à l’accueil.")}</p>
      <Button variant="portfolio" size="portfolio" asChild>
        <Link to="/">{t("Retour à l’accueil")}</Link>
      </Button>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Cette page n’a pas pu s’afficher
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Vous pouvez réessayer ou revenir à l’accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button
            variant="portfolio"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Réessayer
          </Button>
          <Button variant="portfolio-secondary" asChild>
            <Link to="/">Retour à l’accueil</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => {
    try {
      const { settings } = await fetchSiteSettings();
      return normalizeSiteSettings(settings);
    } catch {
      return DEFAULT_SITE_SETTINGS;
    }
  },
  head: ({ loaderData }) => ({
    // Site title, description, and social preview are managed from the admin settings.
    // Content routes can still override these defaults with page-specific metadata.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: loaderData.site_title },
      {
        name: "description",
        content: loaderData.site_description,
      },
      { name: "author", content: loaderData.site_title },
      { property: "og:title", content: loaderData.site_title },
      { property: "og:description", content: loaderData.site_description },
      ...(loaderData.og_image_url ? [{ property: "og:image", content: loaderData.og_image_url }] : []),
      ...(loaderData.og_image_url ? [{ name: "twitter:image", content: loaderData.og_image_url }] : []),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const siteSettings = Route.useLoaderData();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <SitePreferencesProvider initialSiteSettings={siteSettings}>
        {isAdminRoute ? <Outlet /> : <>
          <PortfolioVisitTracker />
          <SiteHeader />
          <main id="contenu"><Outlet /></main>
          <SiteFooter />
        </>}
      </SitePreferencesProvider>
    </QueryClientProvider>
  );
}

function PortfolioVisitTracker() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const key = "portfolio-visit-recorded";
    try {
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, "1");
      void supabase.rpc("record_portfolio_visit").then(({ error }) => {
        if (error) window.sessionStorage.removeItem(key);
      });
    } catch {
      // Storage can be unavailable in privacy-restricted browser contexts.
    }
  }, [pathname]);
  return null;
}

