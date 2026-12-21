import { supabase } from "@/integrations/supabase/client";

export type SiteSettingsLanguage = "fr" | "en";
export type SiteSettingsTheme = "light" | "dark";

export type SiteSettings = {
  id: number;
  site_title: string;
  site_description: string;
  og_image_url: string | null;
  default_language: SiteSettingsLanguage;
  default_theme: SiteSettingsTheme;
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  site_title: "Salimata Gueye — Référente Digitale",
  site_description: "Le portfolio professionnel de Salimata Gueye, entre création, communication et numérique.",
  og_image_url: null,
  default_language: "fr",
  default_theme: "light",
};

export function normalizeSiteSettings(value: Partial<SiteSettings> | null | undefined): SiteSettings {
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...value,
    id: 1,
    site_title: value?.site_title?.trim() || DEFAULT_SITE_SETTINGS.site_title,
    site_description: value?.site_description?.trim() || DEFAULT_SITE_SETTINGS.site_description,
    og_image_url: value?.og_image_url?.trim() || null,
    default_language: value?.default_language === "en" ? "en" : "fr",
    default_theme: value?.default_theme === "dark" ? "dark" : "light",
  };
}

type SiteSettingsTable = {
  select: (columns: string) => {
    eq: (column: string, value: number) => {
      maybeSingle: () => Promise<{ data: SiteSettings | null; error: unknown }>;
    };
  };
};

export async function fetchSiteSettings() {
  const client = supabase as unknown as { from: (table: "site_settings") => SiteSettingsTable };
  const { data, error } = await client.from("site_settings").select("*").eq("id", 1).maybeSingle();
  return { settings: data, error };
}
