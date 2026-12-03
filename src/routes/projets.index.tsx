import { createFileRoute } from "@tanstack/react-router";
import { ProjectsSection } from "@/components/portfolio-sections";
import { pageHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/projets/")({
  head: () =>
    pageHead(
      "Projets & réalisations",
      "Découvrez HUMEUR CAFÉ, projet d’identité visuelle, et Trouve ton activité, projet UX/UI, dans le portfolio de Salimata Gueye.",
    ),
  component: ProjectsPage,
});
function ProjectsPage() {
  return (
    <div className="leaf-page">
      <ProjectsSection standalone />
    </div>
  );
}

