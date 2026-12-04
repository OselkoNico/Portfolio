import type { Project } from "../types/project";
import { useLanguage } from "../hooks/useLanguage";
import { PROJECTS_PAGE } from "../data/projectsPage";
import ProjectListing from "./ProjectListing";

interface ProjectsGridProps {
    projects: Project[];
    isFiltered: boolean;
}

export default function ProjectsGrid({ projects, isFiltered }: ProjectsGridProps) {
    const language = useLanguage();
    const copy = PROJECTS_PAGE[language];
    const featuredProject = projects.find(({ listing }) => listing.isFeatured);
    const moreProjects = projects.filter(({ listing }) => !listing.isFeatured);
    const resultCount = projects.length === 1 ? copy.singularResult : `${projects.length} ${copy.pluralResult}`;
    const listTitle = isFiltered ? copy.resultsTitle : copy.moreTitle;

    return (
        <div className="inner-page-width pb-16">
            <p className="sr-only" role="status">{resultCount}</p>
            {featuredProject && <ProjectListing project={featuredProject} />}
            {moreProjects.length > 0 && (
                <section aria-labelledby="more-projects" className="mt-10">
                    <h2 id="more-projects" className="section-rule">{listTitle}</h2>
                    {moreProjects.map((project) => <ProjectListing key={project.id} project={project} />)}
                </section>
            )}
            {projects.length === 0 && <p className="text-slate-300">{copy.emptyMessage}</p>}
        </div>
    );
}
