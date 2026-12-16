import ProjectCard from "../components/ui/ProjectCard";
import type { Project } from "../types/project";

interface ProjectListingProps {
    projects: Project[];
    detailsLabel?: string;
}

export default function ProjectListing({ projects, detailsLabel }: ProjectListingProps) {
    return (
        <div className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map(project => (
                <ProjectCard key={project.id} project={project} detailsLabel={detailsLabel} />
            ))}
        </div>
    );
}
