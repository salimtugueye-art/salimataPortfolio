import { createFileRoute } from "@tanstack/react-router";
import { ProjectsSection } from "@/components/portfolio-sections";
import { pageHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/projets/")({
  head: () =>
    pageHead(
      "Projets & réalisations",
      "Découvrez les projets d’identité visuelle, les affiches et le portrait photographique de Salimata Gueye.",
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
