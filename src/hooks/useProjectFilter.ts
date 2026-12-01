import { useState } from "react";
import type { Project, ProjectCategory } from "../types/project";

export type ProjectFilter = "Todos" | ProjectCategory;

export const PROJECT_FILTERS: ProjectFilter[] = ["Todos", "Angular", "React", "Node.js & Backend", "Full Stack"];

// Función pura y exportada para poder probarla sin React
export function filterProjects(projects: Project[], filter: ProjectFilter): Project[] {
    if (filter === "Todos") return projects;
    return projects.filter((project) => project.category.includes(filter));
}

export function useProjectFilter(projects: Project[]) {
    const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Todos");
    const filteredProjects = filterProjects(projects, activeFilter);

    return { activeFilter, setActiveFilter, filteredProjects };
}
