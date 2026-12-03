import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export async function fetchPortfolioContent() {
  const [profile, categories, projects, media, skills, education, contact, socials] =
    await Promise.all([
      supabase.from("profil").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("categories").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("projects").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("project_media").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("skills").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("education_experience").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("contact_settings").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("social_links").select("*").eq("is_published", true).order("sort_order"),
    ]);

  const result = [profile, categories, projects, media, skills, education, contact, socials].find(
    (item) => item.error,
  );
  if (result?.error) throw result.error;

  const categoryById = new Map((categories.data ?? []).map((item) => [item.id, item]));
  const profileRow = profile.data?.[0] ?? null;
  let signedProfilePhotoUrl: string | null = null;
  if (profileRow?.photo_storage_path) {
    const { data } = await supabase.storage
      .from("portfolio-project-media")
      .createSignedUrl(profileRow.photo_storage_path, 3600);
    signedProfilePhotoUrl = data?.signedUrl ?? null;
  }
  const publishedProfile = profileRow ? { ...profileRow, photo_signed_url: signedProfilePhotoUrl } : null;
  const signedMedia = await Promise.all(
    (media.data ?? []).map(async (item) => {
      const { data } = await supabase.storage
        .from(item.bucket_id)
        .createSignedUrl(item.storage_path, 3600);
      return { ...item, publicUrl: data?.signedUrl ?? null };
    }),
  );

  return {
    profile: publishedProfile,
    categories: categories.data ?? [],
    projects: (projects.data ?? []).map((project) => ({
      ...project,
      category: categoryById.get(project.category_id)?.name ?? "",
      media: signedMedia.filter((item) => item.project_id === project.id && item.publicUrl),
    })),
    skills: skills.data ?? [],
    education: education.data ?? [],
    contact: contact.data?.[0] ?? null,
    socials: socials.data ?? [],
  };
}

export type PortfolioContent = Awaited<ReturnType<typeof fetchPortfolioContent>>;
export type PortfolioProject = PortfolioContent["projects"][number];

export function usePortfolioContent() {
  return useQuery({
    queryKey: ["published-portfolio"],
    queryFn: fetchPortfolioContent,
    staleTime: 30_000,
    retry: 1,
  });
}

export function projectToCard(project: PortfolioProject) {
  return {
    ...project,
    description: project.description ?? project.summary ?? "",
    intention: project.intention ?? "",
    deliverables: project.deliverables ?? [],
  };
}
