import GridZone from "../components/ui/GridZone"
import ProjectsGrid from "../sections/ProjectsGrid"
import ProjectsHeader from "../sections/ProjectsHeader"
import { projects } from "../data/projects"
import { useProjectFilter } from "../hooks/useProjectFilter"

export default function Projects() {
    const { activeFilter, setActiveFilter, filteredProjects } = useProjectFilter(projects);

    return(
        <GridZone variant="page">
            <ProjectsHeader activeFilter={activeFilter} onFilterChange={setActiveFilter} />
            <ProjectsGrid projects={filteredProjects} />
        </GridZone>
    )
}
