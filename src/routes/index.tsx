import { createFileRoute } from "@tanstack/react-router";
import {
  Hero,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  JourneySection,
  ContactSection,
} from "@/components/portfolio-sections";
export const Route = createFileRoute("/")({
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
