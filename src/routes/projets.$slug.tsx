import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectDetail } from "@/components/project-detail";
import { pageHead } from "@/lib/portfolio-data";
import { fetchPortfolioContent, projectToCard } from "@/lib/use-portfolio-content";
export const Route = createFileRoute("/projets/$slug")({
  loader: async ({ params }) => {
    const content = await fetchPortfolioContent();
    const project = content.projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return projectToCard(project);
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.title, loaderData.description)
      : {
          ...pageHead(
            "Projet indisponible",
            "Ce projet n’est pas disponible dans le portfolio de Salimata Gueye.",
          ),
          meta: [
            ...pageHead(
              "Projet indisponible",
              "Ce projet n’est pas disponible dans le portfolio de Salimata Gueye.",
            ).meta,
            { name: "robots", content: "noindex" },
          ],
        },
  component: ProjectPage,
});
function ProjectPage() {
  const project = Route.useLoaderData();
  return <ProjectDetail project={project} />;
}

