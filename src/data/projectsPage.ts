import type { Localized } from "../types/language";
import type { ProjectsPageContent } from "../types/projectsPage";
import type { ProjectFilter } from "../types/project";

export const ALL_PROJECTS_FILTER = "all";
export const PROJECT_FILTERS: ProjectFilter[] = [ALL_PROJECTS_FILTER, "Full Stack", "Frontend", "Backend", "AI"];
export const FILTER_LABELS: Localized<Record<"all" | "AI", string>> = {
    es: { all: "Todos", AI: "IA" },
    en: { all: "All", AI: "AI" }
};

export const PROJECTS_PAGE: Localized<ProjectsPageContent> = {
    es: {
        title: "Proyectos",
        description: "De una API para un catálogo industrial a una aplicación que coordina agentes de IA.",
        filterLabel: "Filtrar proyectos por categoría",
        moreTitle: "Aplicaciones y APIs",
        details: "Detalles técnicos",
        emptyMessage: "Todavía no hay proyectos en esta categoría.",
        singularResult: "1 proyecto",
        pluralResult: "proyectos"
    },
    en: {
        title: "Projects",
        description: "From an industrial catalogue API to a desktop app that coordinates AI agents.",
        filterLabel: "Filter projects by category",
        moreTitle: "Applications and APIs",
        details: "Technical details",
        emptyMessage: "No projects in this category yet.",
        singularResult: "1 project",
        pluralResult: "projects"
    }
};
