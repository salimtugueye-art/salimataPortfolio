import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/portfolio-sections";
import { pageHeadFromMatches } from "@/lib/portfolio-data";
export const Route = createFileRoute("/contact")({
  head: ({ matches }) =>
    pageHeadFromMatches(
      matches,
      "Contact",
      "Un projet ou une opportunité ? Retrouvez l’espace de contact de Salimata Gueye, Référente Digitale. Formulaire en phase de maquette.",
    ),
  component: ContactPage,
});
function ContactPage() {
  return (
    <div className="leaf-page">
      <ContactSection standalone />
    </div>
  );
}
