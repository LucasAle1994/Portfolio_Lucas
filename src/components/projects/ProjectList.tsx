import ProjectCard from './ProjectCard';
import { ProjectType } from '@/modules/projects/types/project';

interface ProjectListProps {
  projects: ProjectType[];
}

export default function ProjectList({ projects }: ProjectListProps) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

