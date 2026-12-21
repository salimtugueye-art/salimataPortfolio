import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/portfolio-sections";
import { pageHeadFromMatches } from "@/lib/portfolio-data";
export const Route = createFileRoute("/a-propos")({
  head: ({ matches }) =>
    pageHeadFromMatches(
      matches,
      "À propos",
      "Faites connaissance avec Salimata Gueye, Référente Digitale en formation, curieuse de design, communication et expérience utilisateur.",
    ),
  component: AboutPage,
});
function AboutPage() {
  return (
    <div className="leaf-page">
      <AboutSection standalone />
    </div>
  );
}
