import { createFileRoute } from "@tanstack/react-router";
import {
  Hero,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  JourneySection,
  ContactSection,
} from "@/components/portfolio-sections";
import { pageHead } from "@/lib/portfolio-data";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Portfolio",
      "Découvrez le portfolio de Salimata Gueye, Référente Digitale en formation : design graphique, photographie, communication et UX/UI Design.",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <JourneySection />
      <ContactSection />
    </>
  );
}
