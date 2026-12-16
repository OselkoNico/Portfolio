import ContactCTA from "../sections/ContactCTA";
import ProjectsGrid from "../sections/ProjectsGrid";
import ProjectsHeader from "../sections/ProjectsHeader";
import { projects } from "../data/projects";
import { useLanguage } from "../hooks/useLanguage";
import { useProjectFilter } from "../hooks/useProjectFilter";

export default function Projects() {
    const { activeFilter, setActiveFilter, filteredProjects } = useProjectFilter(projects[useLanguage()]);

    return (
        <>
            <ProjectsHeader activeFilter={activeFilter} onFilterChange={setActiveFilter} />
            <ProjectsGrid projects={filteredProjects} />
            <ContactCTA />
        </>
    );
}
