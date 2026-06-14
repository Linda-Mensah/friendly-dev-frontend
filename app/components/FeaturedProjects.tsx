import type { Project } from "~/types";
import ProjectCard from "./ProjectCard";

type featuredProjectsProps = {
  projects: Project[];
  count: number;
};
const FeaturedProjects = ({ projects, count = 2 }: featuredProjectsProps) => {
  if (projects.length === 0) return null;

  const featured = projects.slice(0, count);
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-200">
        ⭐ Featured Projects
      </h2>
      <div className="grid gap-6 grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
