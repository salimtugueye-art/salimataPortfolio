import { createFileRoute } from "@tanstack/react-router";
import { JourneySection } from "@/components/portfolio-sections";
import { pageHeadFromMatches } from "@/lib/portfolio-data";
export const Route = createFileRoute("/parcours")({
  head: ({ matches }) =>
    pageHeadFromMatches(
      matches,
      "Formations & parcours",
      "Le parcours de formation de Salimata Gueye, Référente Digitale en formation, dans les métiers du numérique et de la création.",
    ),
  component: JourneyPage,
});
function JourneyPage() {
  return (
    <div className="leaf-page">
      <JourneySection standalone />
    </div>
  );
}
