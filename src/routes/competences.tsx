import { createFileRoute } from "@tanstack/react-router";
import { SkillsSection } from "@/components/portfolio-sections";
import { pageHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/competences")({
  head: () =>
    pageHead(
      "Compétences",
      "Les domaines d’apprentissage de Salimata Gueye : design graphique, photographie, Community Management et UX/UI Design.",
    ),
  component: SkillsPage,
});
function SkillsPage() {
  return (
    <div className="leaf-page">
      <SkillsSection standalone />
    </div>
  );
}
