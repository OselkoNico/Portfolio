import PipeDivider from "../components/ui/PipeDivider";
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
    const hasDivider = featuredProject !== undefined && moreProjects.length > 0;

    return (
        <div className="pt-2 pb-8">
            <p className="sr-only" role="status">{resultCount}</p>
            {featuredProject && (
                <div className="inner-page-width">
                    <ProjectListing project={featuredProject} />
                </div>
            )}
            {hasDivider && <PipeDivider />}
            {moreProjects.length > 0 && (
                <section aria-labelledby="more-projects" className="inner-page-width">
                    <h2 id="more-projects" className="section-title">{listTitle}</h2>
                    <ul role="list" className="mt-6">
                        {moreProjects.map((project) => (
                            <li key={project.id} className="pipe-branch pb-10">
                                <ProjectListing project={project} />
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {projects.length === 0 && <p className="inner-page-width text-slate-300">{copy.emptyMessage}</p>}
        </div>
    );
}
