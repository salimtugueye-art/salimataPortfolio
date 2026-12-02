import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/projets")({ component: ProjectsLayout });
function ProjectsLayout() {
  return <Outlet />;
}
