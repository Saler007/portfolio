import ProjectsShowcase from "@/app/components/ProjectsShowcase";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects",
  description:
    "Selected web, robotics, hardware, and design projects built by CHHUN PICHPISAL.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#171717]">
      <ProjectsShowcase projects={projects} />
    </main>
  );
}
