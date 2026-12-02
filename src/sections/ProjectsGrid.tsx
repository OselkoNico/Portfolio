import type { Project } from "../types/project"
import ProjectCard from "../components/ui/ProjectCard"
import { PROJECTS_PAGE } from "../data/projectsPage"

interface ProjectsGridProps {
    projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
    if (projects.length === 0) {
        return(
            <section className="px-4 sm:px-6 lg:px-8 py-6 pb-16 max-w-screen-2xl mx-auto">
                <p className="text-slate-400">{PROJECTS_PAGE.emptyMessage}</p>
            </section>
        )
    }

    return(
        <section className="px-4 sm:px-6 lg:px-8 py-6 pb-16 max-w-screen-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, index) => {
                    const spansTwoColumns = index === 0;

                    return (
                        <div key={project.id} className={spansTwoColumns ? "md:col-span-2" : ""}>
                            <ProjectCard project={project} detailed githubLinkLabel={PROJECTS_PAGE.githubLinkLabel} spansTwoColumns={spansTwoColumns} />
                        </div>
                    );
                })}
            </div>
        </section>
    )
}
