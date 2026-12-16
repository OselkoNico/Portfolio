import type { Project } from "../types/project";
import { useLanguage } from "../hooks/useLanguage";
import { CHALK_PROJECT } from "../data/projects";
import { PROJECTS_PAGE } from "../data/projectsPage";
import ChalkFeature from "./ChalkFeature";
import ProjectListing from "./ProjectListing";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
    const language = useLanguage();
    const copy = PROJECTS_PAGE[language];
    const chalkId = CHALK_PROJECT[language].id;
    const others = projects.filter(project => project.id !== chalkId);
    const hasChalk = projects.length > others.length;
    const resultCount = projects.length === 1 ? copy.singularResult : `${projects.length} ${copy.pluralResult}`;

    return (
        <>
            <p className="sr-only" role="status">{resultCount}</p>
            {hasChalk && <ChalkFeature />}
            {others.length > 0 && (
                <section className="inner-page-width inner-page-intro">
                    <h2 className="section-title">{copy.moreTitle}</h2>
                    <ProjectListing projects={others} detailsLabel={copy.details} />
                </section>
            )}
            {projects.length === 0 && <p className="inner-page-width py-12 text-slate-300">{copy.emptyMessage}</p>}
        </>
    );
}
