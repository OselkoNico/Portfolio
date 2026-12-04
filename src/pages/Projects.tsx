import ProjectsGrid from "../sections/ProjectsGrid";
import ProjectsHeader from "../sections/ProjectsHeader";
import { projects } from "../data/projects";
import { useProjectFilter } from "../hooks/useProjectFilter";

export default function Projects() {
    const { activeFilter, setActiveFilter, filteredProjects } = useProjectFilter(projects);

    return (
        <>
            <ProjectsHeader activeFilter={activeFilter} onFilterChange={setActiveFilter} />
            <ProjectsGrid projects={filteredProjects} isFiltered={activeFilter !== "Todos"} />
        </>
    );
}
