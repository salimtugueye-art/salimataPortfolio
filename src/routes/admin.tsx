import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ImagePlus,
  LoaderCircle,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Moon,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { hasAdminAccess } from "@/lib/admin-access";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PersonalLogo } from "@/components/project-visual";
import { useSitePreferences } from "@/lib/site-preferences";
import { DEFAULT_SITE_SETTINGS, fetchSiteSettings, type SiteSettings } from "@/lib/site-settings";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Administration — Salimata Gueye" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type TableName =
  | "categories"
  | "projects"
  | "project_media"
  | "profil"
  | "skills"
  | "education_experience"
  | "contact_settings"
  | "social_links"
  | "site_settings";
type FieldKind = "text" | "email" | "url" | "textarea" | "number" | "checkbox" | "date" | "select" | "list";
type Field = { name: string; label: string; kind?: FieldKind; options?: { value: string; label: string }[]; hint?: string };
type Section = { table: TableName; label: string; singular: string; fields: Field[]; singleton?: boolean };
type Row = Record<string, unknown> & { id?: string | number; user_id?: string; is_published?: boolean };

const sections: Section[] = [
  { table: "site_settings", label: "Paramètres du site", singular: "paramètres du site", singleton: true, fields: [
    { name: "site_title", label: "Titre SEO du site" },
    { name: "site_description", label: "Description SEO", kind: "textarea" },
    { name: "og_image_url", label: "Image d’aperçu (URL)", kind: "url", hint: "Lien public vers une image de partage, au format JPG, PNG ou WebP." },
    { name: "default_language", label: "Langue par défaut", kind: "select", options: [{ value: "fr", label: "Français" }, { value: "en", label: "Anglais" }] },
    { name: "default_theme", label: "Thème par défaut", kind: "select", options: [{ value: "light", label: "Clair" }, { value: "dark", label: "Sombre" }] },
  ] },
  { table: "projects", label: "Projets", singular: "projet", fields: [
    { name: "category_id", label: "Catégorie", kind: "select" },
    { name: "title", label: "Titre" }, { name: "slug", label: "Adresse courte", hint: "Ex. mon-projet" },
    { name: "summary", label: "Résumé", kind: "textarea" }, { name: "description", label: "Description", kind: "textarea" },
    { name: "intention", label: "Intention", kind: "textarea" }, { name: "technologies", label: "Outils utilisés", kind: "list", hint: "Séparer les éléments par des virgules" },
    { name: "deliverables", label: "Éléments livrés", kind: "list", hint: "Séparer les éléments par des virgules" },
    { name: "demo_url", label: "Lien de présentation", kind: "url" }, { name: "source_url", label: "Lien du code", kind: "url" },
    { name: "is_fictional", label: "Projet fictif", kind: "checkbox" }, { name: "is_published", label: "Publié sur le site", kind: "checkbox" },
    { name: "sort_order", label: "Ordre d’affichage", kind: "number" },
  ] },
  { table: "categories", label: "Catégories", singular: "catégorie", fields: [
    { name: "name", label: "Nom" }, { name: "slug", label: "Adresse courte" }, { name: "description", label: "Description", kind: "textarea" },
    { name: "is_published", label: "Visible sur le site", kind: "checkbox" }, { name: "sort_order", label: "Ordre d’affichage", kind: "number" },
  ] },
  { table: "project_media", label: "Médias des projets", singular: "média", fields: [
    { name: "project_id", label: "Projet associé", kind: "select" }, { name: "alt_text", label: "Description de l’image pour l’accessibilité" },
    { name: "caption", label: "Légende", kind: "textarea" }, { name: "is_cover", label: "Image de couverture", kind: "checkbox" },
    { name: "is_published", label: "Visible sur le site", kind: "checkbox" }, { name: "sort_order", label: "Ordre d’affichage", kind: "number" },
  ] },
  { table: "profil", label: "Profil et présentation", singular: "profil", singleton: true, fields: [
    { name: "display_name", label: "Nom affiché" }, { name: "professional_title", label: "Titre professionnel" },
    { name: "tagline", label: "Accroche", kind: "textarea" }, { name: "about_text", label: "À propos", kind: "textarea" },
    { name: "photo_url", label: "Adresse d’une photo externe (facultatif)", kind: "url", hint: "Une photo envoyée ci-dessus remplacera cette adresse." }, { name: "photo_alt", label: "Description de la photo", hint: "Décris brièvement la photo pour les personnes qui ne la voient pas." },
    { name: "logo_url", label: "Adresse du logo", kind: "url" }, { name: "cv_url", label: "Adresse du CV", kind: "url" },
    { name: "is_published", label: "Visible sur le site", kind: "checkbox" },
  ] },
  { table: "skills", label: "Compétences", singular: "compétence", fields: [
    { name: "category_id", label: "Catégorie (facultative)", kind: "select" }, { name: "name", label: "Nom" },
    { name: "description", label: "Description", kind: "textarea" }, { name: "level_description", label: "Niveau ou précision honnête", kind: "textarea" },
    { name: "icon_name", label: "Nom de l’icône (facultatif)" }, { name: "tools", label: "Outils", kind: "list" },
    { name: "is_published", label: "Visible sur le site", kind: "checkbox" }, { name: "sort_order", label: "Ordre d’affichage", kind: "number" },
  ] },
  { table: "education_experience", label: "Parcours et formations", singular: "entrée de parcours", fields: [
    { name: "entry_type", label: "Type", kind: "select", options: [{ value: "education", label: "Formation" }, { value: "experience", label: "Expérience" }] },
    { name: "title", label: "Intitulé" }, { name: "organization", label: "Établissement ou organisation" }, { name: "location", label: "Lieu" },
    { name: "description", label: "Description", kind: "textarea" }, { name: "start_date", label: "Date de début", kind: "date" },
    { name: "end_date", label: "Date de fin", kind: "date" }, { name: "is_current", label: "En cours", kind: "checkbox" },
    { name: "is_published", label: "Visible sur le site", kind: "checkbox" }, { name: "sort_order", label: "Ordre d’affichage", kind: "number" },
  ] },
  { table: "social_links", label: "Liens sociaux", singular: "lien social", fields: [
    { name: "platform", label: "Réseau" }, { name: "label", label: "Libellé" }, { name: "url", label: "Adresse du lien", kind: "url" },
    { name: "is_published", label: "Visible sur le site", kind: "checkbox" }, { name: "sort_order", label: "Ordre d’affichage", kind: "number" },
  ] },
  { table: "contact_settings", label: "Contact", singular: "paramètre de contact", singleton: true, fields: [
    { name: "public_email", label: "E-mail public", kind: "email" }, { name: "whatsapp_number", label: "Numéro WhatsApp (facultatif)" },
    { name: "contact_intro", label: "Texte d’introduction", kind: "textarea" }, { name: "is_published", label: "Visible sur le site", kind: "checkbox" },
  ] },
];

type ApiError = { message: string };
type TableApi = {
  select: (columns?: string) => { order: (column: string, options: { ascending: boolean }) => Promise<{ data: unknown[] | null; error: ApiError | null }> };
  insert: (values: Record<string, unknown>) => { select: () => { single: () => Promise<{ data: unknown; error: ApiError | null }> } };
  update: (values: Record<string, unknown>) => { eq: (column: string, value: string | number) => { select: () => { single: () => Promise<{ data: unknown; error: ApiError | null }> } } };
  delete: () => { eq: (column: string, value: string | number) => Promise<{ error: ApiError | null }> };
};

function tableApi(table: TableName): TableApi {
  return supabase.from(table as "categories") as unknown as TableApi;
}

function titleFor(row: Row, section: Section): string {
  const keys = ["title", "site_title", "name", "display_name", "platform", "alt_text", "professional_title"];
  for (const key of keys) if (typeof row[key] === "string" && row[key]) return row[key] as string;
  if (typeof row.storage_path === "string") return row.storage_path.split("/").pop() ?? section.singular;
  return section.singular;
}

function AdminPage() {
  const { t, theme, setSiteSettings } = useSitePreferences();
  const router = useRouter();
  const [authState, setAuthState] = useState<"checking" | "signed-out" | "not-admin" | "admin">("checking");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTable, setActiveTable] = useState<TableName>("projects");
  const [rows, setRows] = useState<Row[]>([]);
  const [categories, setCategories] = useState<Row[]>([]);
  const [projects, setProjects] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);
  const [loadingRows, setLoadingRows] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [notice, setNotice] = useState("");
  const [totalVisits, setTotalVisits] = useState<number | null>(null);
  const [statsUnavailable, setStatsUnavailable] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const section = useMemo(() => sections.find((item) => item.table === activeTable)!, [activeTable]);

  async function verifyMembership(userId: string) {
    const { data, error } = await supabase
      .from("admin_users")
      .select("is_active")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) {
      setAuthError(t("Je n’ai pas pu vérifier les droits de ce compte. Réessaie dans un instant."));
      setAuthState("signed-out");
      return false;
    }
    if (!hasAdminAccess(data)) {
      setAuthError(t("Ce compte n’a pas encore été autorisé comme administrateur."));
      setAuthState("not-admin");
      return false;
    }
    setAuthError("");
    setAuthState("admin");
    return true;
  }

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(async ({ data, error }) => {
      if (!active) return;
      if (error || !data.session) {
        setAuthState("signed-out");
        return;
      }
      await verifyMembership(data.session.user.id);
    });
    return () => { active = false; };
    // Membership is checked once when the route opens. RLS remains authoritative for every query.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (authState !== "admin") return;
    let active = true;
    setLoadingRows(true);
    const activeRowsRequest: Promise<{ data: unknown[] | null; error: ApiError | null }> = activeTable === "site_settings"
      ? fetchSiteSettings().then(({ settings, error }) => ({
          data: settings ? [settings] : [],
          error: error ? { message: "Settings could not be loaded." } : null,
        }))
      : tableApi(activeTable).select("*").order("sort_order", { ascending: true });
    void Promise.all([
      activeRowsRequest,
      tableApi("categories").select("*").order("sort_order", { ascending: true }),
      tableApi("projects").select("*").order("sort_order", { ascending: true }),
    ]).then(([result, categoryResult, projectResult]) => {
      if (!active) return;
      if (result.error) {
        setRows([]);
        setNotice(t("Le contenu n’a pas pu être chargé. Vérifie la connexion puis réessaie."));
      }
      else setRows((result.data ?? []) as Row[]);
      if (!categoryResult.error) setCategories((categoryResult.data ?? []) as Row[]);
      if (!projectResult.error) setProjects((projectResult.data ?? []) as Row[]);
      setLoadingRows(false);
    });
    return () => { active = false; };
  }, [authState, activeTable, reloadKey]);

  useEffect(() => {
    if (authState !== "admin") return;
    let active = true;
    void supabase.from("portfolio_stats").select("total_visits").eq("id", 1).single().then(({ data, error }) => {
      if (!active) return;
      if (error) setStatsUnavailable(true);
      else setTotalVisits(data.total_visits);
    });
    return () => { active = false; };
  }, [authState]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setAuthError("");
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error || !data.user) {
      setAuthError(t("Connexion impossible. Vérifie ton adresse e-mail et ton mot de passe."));
      setBusy(false);
      return;
    }
    const allowed = await verifyMembership(data.user.id);
    if (!allowed) await supabase.auth.signOut();
    setBusy(false);
  }

  async function signOut() {
    setBusy(true);
    await supabase.auth.signOut();
    setRows([]);
    setAuthState("signed-out");
    setBusy(false);
  }

  async function saveRow(values: Record<string, unknown>, file?: File) {
    setBusy(true);
    setNotice("");
    let payload = { ...values };
    let uploadedPath = "";
    const previousProfilePhoto = activeTable === "profil" && typeof editing?.photo_storage_path === "string"
      ? editing.photo_storage_path
      : "";
    if (activeTable === "project_media" && file && editing?.id == null) {
      const mediaType = file.type.startsWith("video/") ? "video" : "image";
      const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9.-]+/g, "-").toLowerCase();
      uploadedPath = `${String(values.project_id)}/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from("portfolio-project-media").upload(uploadedPath, file, { upsert: false });
      if (uploadError) {
        setNotice(t("Le fichier n’a pas pu être envoyé. Vérifie son format et réessaie."));
        setBusy(false);
        return;
      }
      payload = { ...payload, bucket_id: "portfolio-project-media", storage_path: uploadedPath, media_type: mediaType, is_cover: mediaType === "image" && payload.is_cover === true };
    }
    if (activeTable === "profil" && file) {
      const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9.-]+/g, "-").toLowerCase();
      uploadedPath = `profile/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from("portfolio-project-media").upload(uploadedPath, file, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });
      if (uploadError) {
        setNotice(t("La photo n’a pas pu être envoyée. Vérifie le format et réessaie."));
        setBusy(false);
        return;
      }
      payload = { ...payload, photo_url: null, photo_storage_path: uploadedPath };
    } else if (activeTable === "profil") {
      const externalPhotoUrl = typeof payload.photo_url === "string" ? payload.photo_url.trim() : "";
      if (externalPhotoUrl) payload.photo_storage_path = null;
      else if (previousProfilePhoto) delete payload.photo_url;
      else payload.photo_url = null;
    }
    if (activeTable === "profil" || activeTable === "contact_settings" || activeTable === "site_settings") payload = { id: 1, ...payload };
    const result = editing?.id != null
      ? await tableApi(activeTable).update(payload).eq("id", editing.id).select().single()
      : await tableApi(activeTable).insert(payload).select().single();
    if (result.error) {
      if (uploadedPath) await supabase.storage.from("portfolio-project-media").remove([uploadedPath]);
      setNotice(t("L’enregistrement a échoué. Vérifie les champs obligatoires et réessaie."));
      setBusy(false);
      return;
    }
    let savedNotice = activeTable === "site_settings"
      ? t("Paramètres globaux enregistrés. Les visiteurs pourront toujours choisir leur langue et leur thème.")
      : t("Modifications enregistrées.");
    if (activeTable === "profil" && previousProfilePhoto && previousProfilePhoto !== payload.photo_storage_path) {
      const { error: cleanupError } = await supabase.storage.from("portfolio-project-media").remove([previousProfilePhoto]);
      if (cleanupError) savedNotice = t("La photo est remplacée, mais l’ancien fichier privé n’a pas pu être nettoyé.");
    }
    setEditing(null);
    if (activeTable === "site_settings") {
      setSiteSettings({ id: 1, ...payload } as SiteSettings);
      void router.invalidate();
    }
    setNotice(savedNotice);
    setRows((current) => editing?.id != null
      ? current.map((row) => row.id === editing.id ? result.data as Row : row)
      : [...current, result.data as Row]);
    setBusy(false);
  }

  async function replaceProjectCover(project: Row, file?: File) {
    if (!file || typeof project.id !== "string") return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setNotice(t("Choisis une image JPG, PNG ou WebP."));
      return;
    }
    if (file.size > 30 * 1024 * 1024) {
      setNotice(t("L’image doit faire 30 Mo maximum."));
      return;
    }

    setBusy(true);
    setNotice("");
    const { data: currentCover, error: lookupError } = await supabase
      .from("project_media")
      .select("id, storage_path, alt_text, caption, is_published, sort_order")
      .eq("project_id", String(project.id))
      .eq("media_type", "image")
      .eq("is_cover", true)
      .order("sort_order", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (lookupError) {
      setNotice(t("L’image actuelle n’a pas pu être vérifiée. Réessaie."));
      setBusy(false);
      return;
    }

    const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9.-]+/g, "-").toLowerCase();
    const uploadedPath = `${String(project.id)}/${crypto.randomUUID()}-${safeName}`;
    const { error: uploadError } = await supabase.storage.from("portfolio-project-media").upload(uploadedPath, file, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: false,
    });
    if (uploadError) {
      setNotice(t("L’image n’a pas pu être envoyée. Vérifie le format et réessaie."));
      setBusy(false);
      return;
    }

    let saveError: { message: string } | null;
    if (currentCover) {
      const result = await supabase.from("project_media").update({
        bucket_id: "portfolio-project-media", storage_path: uploadedPath, media_type: "image",
      }).eq("id", currentCover.id);
      saveError = result.error;
    } else {
      const projectTitle = typeof project["title"] === "string" ? project["title"] : t("projet");
      const result = await supabase.from("project_media").insert({
        project_id: project.id, bucket_id: "portfolio-project-media", storage_path: uploadedPath,
        media_type: "image", is_cover: true, is_published: project["is_published"] === true,
        alt_text: `${t("Visuel du projet")} ${projectTitle}`,
        caption: null, sort_order: 0,
      });
      saveError = result.error;
    }
    if (saveError) {
      await supabase.storage.from("portfolio-project-media").remove([uploadedPath]);
      setNotice(t("L’image n’a pas pu être associée au projet. Réessaie."));
      setBusy(false);
      return;
    }

    const oldPath = currentCover?.storage_path;
    const { error: cleanupError } = oldPath
      ? await supabase.storage.from("portfolio-project-media").remove([oldPath])
      : { error: null };
    setNotice(t(cleanupError ? "Image remplacée. L’ancien fichier n’a pas pu être nettoyé." : "Image du projet mise à jour."));
    setBusy(false);
  }

  async function deleteRow(row: Row) {
    const label = titleFor(row, section);
    if (!window.confirm(`Supprimer « ${label} » ? Cette action ne peut pas être annulée.`)) return;
    if (row.id == null) return;
    setBusy(true);
    let mediaPaths: string[] = [];
    if (activeTable === "project_media" && typeof row.storage_path === "string") mediaPaths = [row.storage_path];
    if (activeTable === "projects") {
      const { data, error: mediaError } = await supabase.from("project_media").select("storage_path").eq("project_id", row.id);
      if (mediaError) {
        setNotice(t("Les médias associés n’ont pas pu être vérifiés. Le projet est conservé."));
        setBusy(false);
        return;
      }
      mediaPaths = (data ?? []).map((media) => media.storage_path);
    }
    const { error } = await tableApi(activeTable).delete().eq("id", row.id);
    if (error) setNotice(t("La suppression a échoué. Cette fiche est peut-être utilisée ailleurs."));
    else {
      if (mediaPaths.length > 0) {
        const { error: storageError } = await supabase.storage.from("portfolio-project-media").remove(mediaPaths);
        if (storageError) setNotice(t("Fiche supprimée. Un fichier privé associé n’a pas pu être nettoyé ; contacte l’assistance pour le retirer."));
        else setNotice(t("Fiche supprimée."));
      } else setNotice(t("Fiche supprimée."));
      setRows((current) => current.filter((item) => item.id !== row.id));
    }
    setBusy(false);
  }

  if (authState === "checking") return <main className="admin-page"><p role="status">{t("Vérification de l’accès…")}</p><AdminPreferenceControls /></main>;
  if (authState !== "admin") return <LoginPanel email={email} password={password} setEmail={setEmail} setPassword={setPassword} error={authError} busy={busy} onSubmit={signIn} />;

  return (
    <main className="admin-page">
      <div className="admin-topbar">
        <div className="admin-title-group"><PersonalLogo dark={theme === "dark"} /><div className="admin-title-copy"><span className="admin-eyebrow"><ShieldCheck size={16} aria-hidden="true" /> {t("Espace sécurisé")}</span><h1>{t("Administration")}</h1><p>{t("Gère les informations déjà fournies pour ton portfolio.")}</p></div></div>
        <div className="admin-topbar-actions"><AdminPreferenceControls /><Button variant="outline" onClick={signOut} disabled={busy}><LogOut size={16} aria-hidden="true" /> {t("Déconnexion")}</Button></div>
      </div>
      <section className="admin-stats" aria-label={t("Statistiques des visites")}><div><span>{t("Total des visites")}</span><strong>{statsUnavailable ? "—" : totalVisits?.toLocaleString() ?? "…"}</strong></div>{statsUnavailable && <p>{t("Les visites du site s’afficheront ici après la mise à jour Supabase.")}</p>}</section>
      <div className="admin-layout">
        <nav className="admin-nav" aria-label={t("Rubriques à gérer")}>
          {sections.map((item) => <button key={item.table} className={activeTable === item.table ? "admin-nav-item active" : "admin-nav-item"} onClick={() => { setActiveTable(item.table); setNotice(""); }} aria-current={activeTable === item.table ? "page" : undefined}>{t(item.label)}</button>)}
        </nav>
        <section className="admin-content" aria-labelledby="admin-section-title">
          <div className="admin-section-heading"><div><h2 id="admin-section-title">{t(section.label)}</h2><p>{t(section.singleton ? "Une seule fiche peut être enregistrée." : "Les contenus non publiés restent invisibles sur le site.")}</p></div>
            <div className="admin-actions"><Button variant="outline" onClick={() => setReloadKey((key) => key + 1)} disabled={loadingRows} aria-label={t("Actualiser")}><RefreshCw size={16} aria-hidden="true" /></Button>{!(section.singleton && rows.length > 0) && <Button onClick={() => setEditing({})} disabled={busy}><Plus size={16} aria-hidden="true" /> {t("Ajouter")}</Button>}</div>
          </div>
          {activeTable === "site_settings" && <p className="admin-security-note">{t("Réglages généraux du portfolio.")} {t("Référencement et aperçu social")}</p>}
          {notice && <p className="admin-notice" role="status">{notice}</p>}
          {editing && <RecordEditor section={section} row={editing} categories={categories} projects={projects} busy={busy} onCancel={() => setEditing(null)} onSave={saveRow} />}
          {loadingRows ? <p className="admin-loading" role="status"><LoaderCircle className="admin-spin" size={18} aria-hidden="true" /> {t("Chargement…")}</p> : rows.length === 0 ? <div className="admin-empty"><p>{t("Aucun élément enregistré dans cette rubrique.")}</p>{activeTable === "project_media" && <p>{t("Ajoute d’abord un projet, puis tu pourras lui associer une image ou une vidéo.")}</p>}</div> : <div className="admin-record-list">
            {rows.map((row) => <article className="admin-record" key={String(row.id ?? row.user_id)}><div className="admin-record-main"><h3>{titleFor(row, section)}</h3><p>{section.table === "project_media" ? t(String(row.media_type ?? "Média")) : typeof row.slug === "string" ? row.slug : typeof row.organization === "string" ? row.organization : ""}</p></div><span className={section.table === "site_settings" || row.is_published ? "admin-status published" : "admin-status"}>{t(section.table === "site_settings" ? "Actif" : row.is_published ? "Publié" : "Brouillon")}</span><div className="admin-record-actions">
              {section.table === "projects" && <><input id={`project-cover-${row.id}`} hidden type="file" accept="image/jpeg,image/png,image/webp" aria-label={`${t("Choisir une image pour")} ${titleFor(row, section)}`} onChange={(event) => { const file = event.currentTarget.files?.[0]; event.currentTarget.value = ""; void replaceProjectCover(row, file); }} /><Button variant="outline" size="sm" disabled={busy} onClick={() => document.getElementById(`project-cover-${row.id}`)?.click()} aria-label={`${t("Remplacer l’image de couverture de")} ${titleFor(row, section)}`}><ImagePlus size={15} aria-hidden="true" /><span>{t("Changer l’image")}</span></Button></>}
              <Button variant="outline" size="sm" onClick={() => setEditing(row)} aria-label={`${t("Modifier")} ${titleFor(row, section)}`}><Pencil size={15} aria-hidden="true" /><span>{t("Modifier")}</span></Button>{section.table !== "site_settings" && <Button variant="outline" size="sm" onClick={() => void deleteRow(row)} disabled={busy} aria-label={`${t("Supprimer")} ${titleFor(row, section)}`}><Trash2 size={15} aria-hidden="true" /><span>{t("Supprimer")}</span></Button>}</div></article>)}
          </div>}
          <p className="admin-security-note">{t("Les droits sont contrôlés par Supabase à chaque opération. L’interface ne donne aucun droit supplémentaire à ton compte.")}</p>
        </section>
      </div>
    </main>
  );
}

function LoginPanel({ email, password, setEmail, setPassword, error, busy, onSubmit }: {
  email: string; password: string; setEmail: (value: string) => void; setPassword: (value: string) => void;
  error: string; busy: boolean; onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const { t, theme } = useSitePreferences();
  return <main className="admin-page admin-login-page"><div className="admin-login-toolbar"><PersonalLogo dark={theme === "dark"} /><AdminPreferenceControls /></div><section className="admin-login-card" aria-labelledby="admin-login-title">
    <span className="admin-eyebrow"><ShieldCheck size={16} aria-hidden="true" /> {t("Accès réservé")}</span><h1 id="admin-login-title">{t("Connexion à l’espace admin")}</h1><p>{t("Connecte-toi avec le compte autorisé dans Supabase.")}</p>
    <form className="admin-form" onSubmit={onSubmit}>
      <label htmlFor="admin-email">{t("Adresse e-mail")}</label><Input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
      <label htmlFor="admin-password">{t("Mot de passe")}</label><Input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
      {error && <p className="admin-error" role="alert">{error}</p>}
      <Button type="submit" disabled={busy} className="admin-submit">{busy ? <LoaderCircle className="admin-spin" size={16} aria-hidden="true" /> : <ShieldCheck size={16} aria-hidden="true" />} {t("Se connecter")}</Button>
    </form><p className="admin-login-footnote">{t("La création de compte est réservée à la propriétaire du portfolio.")}</p>
  </section></main>;
}

function AdminPreferenceControls() {
  const { language, setLanguage, theme, toggleTheme, t } = useSitePreferences();
  return <div className="admin-preference-controls">
    <Button variant="ghost" size="icon" aria-label={t(theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre")} title={t(theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre")} onClick={toggleTheme}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</Button>
    <Button variant="ghost" size="sm" aria-label={t(language === "fr" ? "Changer la langue en anglais" : "Changer la langue en français")} onClick={() => setLanguage(language === "fr" ? "en" : "fr")}>{language === "fr" ? "EN" : "FR"}</Button>
  </div>;
}

function RecordEditor({ section, row, categories, projects, busy, onCancel, onSave }: {
  section: Section; row: Row; categories: Row[]; projects: Row[]; busy: boolean; onCancel: () => void;
  onSave: (values: Record<string, unknown>, file?: File) => Promise<void>;
}) {
  const { t } = useSitePreferences();
  const [values, setValues] = useState<Record<string, unknown>>(() => {
    const initial: Record<string, unknown> = {};
    for (const field of section.fields) {
      const value = row[field.name];
      const defaultValue = section.table === "site_settings"
        ? DEFAULT_SITE_SETTINGS[field.name as keyof SiteSettings]
        : undefined;
      initial[field.name] = field.kind === "checkbox" ? value === true
        : field.kind === "list" && Array.isArray(value) ? value.join(", ")
        : value == null ? defaultValue ?? (field.kind === "number" ? 0 : "") : value;
    }
    if (section.singleton) initial.id = 1;
    return initial;
  });
  const [file, setFile] = useState<File>();
  const [formError, setFormError] = useState("");
  const isNew = row.id == null;

  function setValue(name: string, value: unknown) { setValues((current) => ({ ...current, [name]: value })); }
  function optionsFor(field: Field) {
    if (field.options) return field.options;
    const source = field.name === "category_id" ? categories : projects;
    return source.map((item) => ({ value: String(item.id ?? ""), label: titleFor(item, { table: "categories", label: "", singular: "" , fields: [] }) }));
  }
  function preparePayload(): Record<string, unknown> {
    const output: Record<string, unknown> = {};
    for (const field of section.fields) {
      const value = values[field.name];
      if (field.kind === "list") output[field.name] = String(value ?? "").split(",").map((item) => item.trim()).filter(Boolean);
      else if (field.kind === "number") output[field.name] = Number(value || 0);
      else if (field.kind === "checkbox") output[field.name] = value === true;
      else output[field.name] = value === "" ? null : value;
    }
    return output;
  }

  return <div className="admin-editor-backdrop"><section className="admin-editor" role="dialog" aria-modal="true" aria-labelledby="admin-editor-title">
    <div className="admin-editor-heading"><div><span className="admin-eyebrow">{t(isNew ? "Nouvelle fiche" : "Modification")}</span><h3 id="admin-editor-title">{isNew ? `${t("Ajouter")} ${t(section.singular)}` : `${t("Modifier")} ${titleFor(row, section)}`}</h3></div><button type="button" className="admin-icon-button" onClick={onCancel} aria-label={t("Fermer")}><X size={18} /></button></div>
    <form className="admin-form admin-record-form" onSubmit={(event) => {
      event.preventDefault();
      const payload = preparePayload();
      if (section.table === "project_media" && isNew && !file) { setFormError("Choisis un fichier image ou vidéo."); return; }
      if (section.table === "project_media" && file && file.size > 30 * 1024 * 1024) { setFormError("Le fichier doit faire 30 Mo maximum."); return; }
      if (section.table === "profil" && file && !["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setFormError("Choisis une image JPG, PNG ou WebP."); return; }
      if (section.table === "profil" && file && file.size > 30 * 1024 * 1024) { setFormError("La photo doit faire 30 Mo maximum."); return; }
      if (section.table === "profil" && (file || String(payload.photo_url ?? "").trim()) && !String(payload.photo_alt ?? "").trim()) { setFormError("Ajoute une description accessible de la photo."); return; }
      setFormError("");
      void onSave(payload, file);
    }}>
      {section.table === "profil" && <ProfilePhotoField row={row} values={values} file={file} onFileChange={setFile} />}
      {section.table === "project_media" && isNew && <div className="admin-file-field"><label htmlFor="media-file">{t("Image ou vidéo")}</label><Input id="media-file" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" required onChange={(event) => setFile(event.target.files?.[0])} /><span>{t("JPG, PNG, WebP, MP4 ou WebM — 30 Mo maximum.")}</span></div>}
      {section.table === "project_media" && !isNew && <p className="admin-current-file">{t("Fichier actuel :")} {String(row.storage_path ?? "")}</p>}
      {section.fields.filter((field) => !(section.table === "project_media" && field.name === "is_cover" && (row.media_type === "video" || file?.type.startsWith("video/")))).map((field) => <label key={field.name} className={field.kind === "checkbox" ? "admin-check-field" : "admin-field"}>
        {field.kind === "checkbox" ? <><input type="checkbox" checked={values[field.name] === true} onChange={(event) => setValue(field.name, event.target.checked)} />{t(field.label)}</> : <>{t(field.label)}
          {field.kind === "textarea" ? <Textarea required={field.name === "description" && section.table === "projects" || field.name === "site_description"} rows={3} value={String(values[field.name] ?? "")} onChange={(event) => setValue(field.name, event.target.value)} />
            : field.kind === "select" ? <select value={String(values[field.name] ?? "")} required={field.name === "category_id" && section.table === "projects" || field.name === "project_id" || section.table === "site_settings" && ["default_language", "default_theme"].includes(field.name)} onChange={(event) => setValue(field.name, event.target.value || null)}><option value="">{t(field.name === "category_id" ? "Sans catégorie" : "Choisir…")}</option>{optionsFor(field).map((option) => <option key={option.value} value={option.value}>{t(option.label)}</option>)}</select>
              : <Input type={field.kind === "list" ? "text" : field.kind ?? "text"} min={field.kind === "number" ? 0 : undefined} required={["title", "site_title", "site_description", "name", "slug", "alt_text", "entry_type", "platform", "url", "display_name", "professional_title"].includes(field.name)} value={String(values[field.name] ?? "")} onChange={(event) => setValue(field.name, event.target.value)} />}
          {field.hint && <span className="admin-field-hint">{t(field.hint)}</span>}</>}
      </label>)}
      {formError && <p className="admin-error" role="alert">{formError}</p>}
      <div className="admin-editor-actions"><Button type="button" variant="outline" onClick={onCancel} disabled={busy}>{t("Annuler")}</Button><Button type="submit" disabled={busy}>{busy ? <LoaderCircle className="admin-spin" size={16} aria-hidden="true" /> : section.table === "project_media" ? <ImagePlus size={16} aria-hidden="true" /> : <Save size={16} aria-hidden="true" />} {t("Enregistrer")}</Button></div>
    </form>
  </section></div>;
}

function ProfilePhotoField({ row, values, file, onFileChange }: {
  row: Row;
  values: Record<string, unknown>;
  file?: File;
  onFileChange: (file?: File) => void;
}) {
  const { t } = useSitePreferences();
  const [storedPreview, setStoredPreview] = useState("");
  const localPreview = useMemo(() => file ? URL.createObjectURL(file) : "", [file]);

  useEffect(() => {
    return () => { if (localPreview) URL.revokeObjectURL(localPreview); };
  }, [localPreview]);

  useEffect(() => {
    let active = true;
    const path = row.photo_storage_path;
    if (typeof path === "string" && path) {
      void supabase.storage.from("portfolio-project-media").createSignedUrl(path, 3600).then(({ data }) => {
        if (active) setStoredPreview(data?.signedUrl ?? "/image/portfolio/salimata-portrait.jpeg");
      });
    } else {
      setStoredPreview(typeof row.photo_url === "string" ? row.photo_url : "/image/portfolio/salimata-portrait.jpeg");
    }
    return () => { active = false; };
  }, [row.photo_storage_path, row.photo_url]);

  return <div className="admin-file-field admin-profile-photo-field">
    <label htmlFor="profile-photo-file">{t("Photo du Hero")}</label>
    {(localPreview || storedPreview) && <img className="admin-photo-preview" src={localPreview || storedPreview} onError={(event) => { const fallback = "/image/portfolio/salimata-portrait.jpeg"; if (event.currentTarget.getAttribute("src") !== fallback) event.currentTarget.src = fallback; }} alt={String(values.photo_alt || t("Aperçu de la photo du Hero"))} />}
    <Input id="profile-photo-file" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => onFileChange(event.target.files?.[0])} />
    <span>{t("Ajoute une nouvelle photo ou remplace celle affichée. JPG, PNG ou WebP — 30 Mo maximum.")}</span>
  </div>;
}
