import { useState } from "react";
import { ALL_PROJECTS_FILTER } from "../data/projectsPage";
import type { Project, ProjectFilter } from "../types/project";

// Función pura y exportada para poder probarla sin React
export function filterProjects(projects: Project[], filter: ProjectFilter): Project[] {
    if (filter === ALL_PROJECTS_FILTER) return projects;
    return projects.filter((project) => project.category.includes(filter));
}

export function useProjectFilter(projects: Project[]) {
    const [activeFilter, setActiveFilter] = useState<ProjectFilter>(ALL_PROJECTS_FILTER);
    const filteredProjects = filterProjects(projects, activeFilter);

    return { activeFilter, setActiveFilter, filteredProjects, isFiltered: activeFilter !== ALL_PROJECTS_FILTER };
}
